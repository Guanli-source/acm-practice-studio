const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { spawn } = require('child_process');

const ioProblems = require('./data/problems');
const hot100Problems = require('./data/hot100');
const extraProblems = require('./data/extra');

const TRACKS = {
  io: ioProblems.map((p) => ({ ...p, track: 'io' })),
  hot100: hot100Problems.map((p) => ({ ...p, track: 'hot100' })),
  extra: extraProblems.map((p) => ({ ...p, track: 'extra' })),
};
const ALL_PROBLEMS = [...TRACKS.io, ...TRACKS.hot100, ...TRACKS.extra];

const PORT = process.env.PORT || 3456;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 1024 * 1024) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function normalizeOutput(str) {
  return str
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .trimEnd();
}

function compileJava(code) {
  return new Promise((resolve) => {
    const tmpId = `acm-java-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const workDir = path.join(os.tmpdir(), tmpId);
    fs.mkdirSync(workDir, { recursive: true });
    const javaFile = path.join(workDir, 'Main.java');
    fs.writeFileSync(javaFile, code, 'utf8');

    const proc = spawn('javac', ['-encoding', 'UTF-8', 'Main.java'], {
      cwd: workDir,
      windowsHide: true,
    });

    let stderr = '';
    let stdout = '';
    let finished = false;

    const timer = setTimeout(() => {
      if (!finished) {
        finished = true;
        proc.kill('SIGKILL');
        resolve({
          ok: false,
          workDir,
          error: '编译超时（超过 10 秒）',
        });
      }
    }, 10000);

    proc.stdout.on('data', (d) => (stdout += d.toString('utf8')));
    proc.stderr.on('data', (d) => (stderr += d.toString('utf8')));

    proc.on('error', (err) => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        resolve({
          ok: false,
          workDir,
          error: `无法启动 javac，请检查 JDK 环境：${err.message}`,
        });
      }
    });

    proc.on('close', (exitCode) => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        if (exitCode === 0) {
          resolve({ ok: true, workDir });
        } else {
          resolve({
            ok: false,
            workDir,
            error: (stderr || stdout || `编译失败，退出码 ${exitCode}`).trim(),
          });
        }
      }
    });
  });
}

function runJavaCase(workDir, stdinText, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const start = process.hrtime.bigint();
    const proc = spawn(
      'java',
      ['-Dfile.encoding=UTF-8', '-Xms32m', '-Xmx256m', 'Main'],
      {
        cwd: workDir,
        windowsHide: true,
      }
    );

    let stdout = '';
    let stderr = '';
    let finished = false;
    let timedOut = false;
    let outputOverflow = false;
    const MAX_OUT = 2 * 1024 * 1024;

    const timer = setTimeout(() => {
      if (!finished) {
        timedOut = true;
        finished = true;
        try {
          proc.kill('SIGKILL');
        } catch (_) {}
        const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
        resolve({
          status: 'TLE',
          stdout,
          stderr: `运行超时（超过 ${timeoutMs}ms），请检查是否出现死循环，或改用 BufferedReader / StringTokenizer 替代 Scanner。`,
          timeMs: Math.round(elapsedMs),
          exitCode: -1,
        });
      }
    }, timeoutMs);

    proc.stdout.on('data', (d) => {
      if (stdout.length < MAX_OUT) {
        stdout += d.toString('utf8');
      } else {
        outputOverflow = true;
      }
    });

    proc.stderr.on('data', (d) => {
      if (stderr.length < MAX_OUT) {
        stderr += d.toString('utf8');
      }
    });

    proc.on('error', (err) => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        resolve({
          status: 'RE',
          stdout,
          stderr: `无法启动 java：${err.message}`,
          timeMs: 0,
          exitCode: -1,
        });
      }
    });

    proc.on('close', (exitCode) => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
        if (timedOut) return;
        if (outputOverflow) {
          resolve({
            status: 'OLE',
            stdout: stdout.slice(0, 4000) + '\n... (输出过长已截断)',
            stderr: '输出超限（超过 2MB）',
            timeMs: Math.round(elapsedMs),
            exitCode,
          });
          return;
        }
        if (exitCode !== 0) {
          resolve({
            status: 'RE',
            stdout,
            stderr: stderr.trim() || `程序异常退出（exitCode=${exitCode}）`,
            timeMs: Math.round(elapsedMs),
            exitCode,
          });
        } else {
          resolve({
            status: 'OK',
            stdout,
            stderr: stderr.trim(),
            timeMs: Math.round(elapsedMs),
            exitCode: 0,
          });
        }
      }
    });

    proc.stdin.on('error', () => {
      // Ignore EPIPE when Java exits early
    });
    proc.stdin.end(stdinText, 'utf8');
  });
}

function cleanupDir(dirPath) {
  if (!dirPath) return;
  try {
    fs.rmSync(dirPath, { recursive: true, force: true });
  } catch (_) {}
}

function getProblemListSummary(track = 'io') {
  const list = TRACKS[track] || TRACKS.io;
  return list.map((p) => ({
    id: p.id,
    track: p.track,
    lcNumber: p.lcNumber || null,
    order: p.order,
    title: p.title,
    stage: p.stage,
    stageLabel: p.stageLabel,
    difficulty: p.difficulty,
    tags: p.tags,
    ioPattern: p.ioPattern,
    timeLimitMs: p.timeLimitMs,
  }));
}

function getProblemDetail(id) {
  const p = ALL_PROBLEMS.find((item) => item.id === id);
  if (!p) return null;
  return {
    id: p.id,
    track: p.track,
    lcNumber: p.lcNumber || null,
    order: p.order,
    title: p.title,
    stage: p.stage,
    stageLabel: p.stageLabel,
    difficulty: p.difficulty,
    tags: p.tags,
    ioPattern: p.ioPattern,
    timeLimitMs: p.timeLimitMs,
    description: p.description,
    inputFormat: p.inputFormat,
    outputFormat: p.outputFormat,
    constraints: p.constraints,
    samples: p.samples,
    pitfalls: p.pitfalls,
    starterCode: p.starterCode,
    solutionCode: p.solutionCode,
    solutionNote: p.solutionNote,
    testCaseCount: p.getTestCases().length,
  };
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;

  try {
    // API Routes
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, language: 'Java', runtime: 'local-jdk' });
    }

    if (pathname === '/api/problems' && req.method === 'GET') {
      const track = urlObj.searchParams.get('track') || 'io';
      return sendJson(res, 200, { track, problems: getProblemListSummary(track) });
    }

    if (pathname.startsWith('/api/problems/') && req.method === 'GET') {
      const id = decodeURIComponent(pathname.replace('/api/problems/', ''));
      const detail = getProblemDetail(id);
      if (!detail) return sendJson(res, 404, { error: '题目不存在' });
      return sendJson(res, 200, detail);
    }

    if (pathname === '/api/run' && req.method === 'POST') {
      const body = await readBody(req);
      const { code, stdin = '', timeoutMs = 2000 } = body;
      if (!code || typeof code !== 'string') {
        return sendJson(res, 400, { error: '代码不能为空' });
      }
      const compiled = await compileJava(code);
      if (!compiled.ok) {
        cleanupDir(compiled.workDir);
        return sendJson(res, 200, {
          verdict: 'CE',
          compileError: compiled.error,
        });
      }
      try {
        const result = await runJavaCase(
          compiled.workDir,
          String(stdin),
          Math.min(Math.max(Number(timeoutMs) || 2000, 500), 5000)
        );
        return sendJson(res, 200, {
          verdict: result.status,
          stdout: result.stdout,
          stderr: result.stderr,
          timeMs: result.timeMs,
        });
      } finally {
        cleanupDir(compiled.workDir);
      }
    }

    if (pathname === '/api/submit' && req.method === 'POST') {
      const body = await readBody(req);
      const { problemId, code } = body;
      const problem = ALL_PROBLEMS.find((p) => p.id === problemId);
      if (!problem) {
        return sendJson(res, 404, { error: '题目不存在' });
      }
      if (!code || typeof code !== 'string') {
        return sendJson(res, 400, { error: '代码不能为空' });
      }

      const compiled = await compileJava(code);
      if (!compiled.ok) {
        cleanupDir(compiled.workDir);
        return sendJson(res, 200, {
          verdict: 'CE',
          compileError: compiled.error,
          passed: 0,
          total: problem.getTestCases().length,
          cases: [],
        });
      }

      try {
        const testCases = problem.getTestCases();
        const caseResults = [];
        let passed = 0;
        let overallVerdict = 'AC';
        let maxTimeMs = 0;

        for (let i = 0; i < testCases.length; i++) {
          const tc = testCases[i];
          const runRes = await runJavaCase(
            compiled.workDir,
            tc.input,
            problem.timeLimitMs || 2000
          );
          maxTimeMs = Math.max(maxTimeMs, runRes.timeMs);

          let status = runRes.status;
          if (status === 'OK') {
            const actualNorm = normalizeOutput(runRes.stdout);
            const expectedNorm = normalizeOutput(tc.expected);
            if (actualNorm === expectedNorm) {
              status = 'AC';
              passed++;
            } else {
              status = 'WA';
            }
          }

          if (status !== 'AC' && overallVerdict === 'AC') {
            overallVerdict = status;
          }

          const previewLimit = 800;
          caseResults.push({
            index: i + 1,
            name: tc.name || `测试点 #${i + 1}`,
            isHidden: Boolean(tc.hidden),
            status,
            timeMs: runRes.timeMs,
            inputPreview: tc.hidden
              ? '(隐藏大数据/边界用例)'
              : tc.input.length > previewLimit
              ? tc.input.slice(0, previewLimit) + '\n... (已截断)'
              : tc.input,
            expectedPreview: tc.hidden
              ? '(隐藏预期输出)'
              : tc.expected.length > previewLimit
              ? tc.expected.slice(0, previewLimit) + '\n... (已截断)'
              : tc.expected,
            actualPreview:
              runRes.stdout.length > previewLimit
                ? runRes.stdout.slice(0, previewLimit) + '\n... (已截断)'
                : runRes.stdout,
            stderr: runRes.stderr || '',
          });
        }

        return sendJson(res, 200, {
          verdict: overallVerdict,
          passed,
          total: testCases.length,
          maxTimeMs,
          cases: caseResults,
        });
      } finally {
        cleanupDir(compiled.workDir);
      }
    }

    // Static files
    let filePath = pathname === '/' ? '/index.html' : pathname;
    const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
    const fullPath = path.join(PUBLIC_DIR, safePath);

    if (!fullPath.startsWith(PUBLIC_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }

    const ext = path.extname(fullPath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  } catch (err) {
    console.error('Server error:', err);
    sendJson(res, 500, { error: err.message || '服务器内部错误' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`ACM Practice Studio running at http://127.0.0.1:${PORT}`);
});
