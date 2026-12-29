const STORAGE_SOLVED_KEY = 'acm_studio_solved_v1';
const STORAGE_CODE_PREFIX = 'acm_studio_code_v1_';

const JAVA_TEMPLATES = {
  fast: `import java.io.*;
import java.util.*;

public class Main {
    static class FastScanner {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st;

        String next() throws IOException {
            while (st == null || !st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
            return st.nextToken();
        }

        int nextInt() throws IOException { return Integer.parseInt(next()); }
        long nextLong() throws IOException { return Long.parseLong(next()); }
        double nextDouble() throws IOException { return Double.parseDouble(next()); }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        StringBuilder out = new StringBuilder();

        // 在这里编写解题逻辑...

        System.out.print(out);
    }
}
`,
  buffered: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            line = line.trim();
            if (line.isEmpty()) continue;
            StringTokenizer st = new StringTokenizer(line);
            // 解析当前行...
        }
        System.out.print(out);
    }
}
`,
  scanner: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        StringBuilder out = new StringBuilder();

        // 在这里编写解题逻辑...

        System.out.print(out);
    }
}
`,
  minimal: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写你的 ACM 输入输出与解题代码

    }
}
`,
};

const VERDICT_LABELS = {
  AC: 'Accepted · 全部通过',
  WA: 'Wrong Answer · 答案错误',
  TLE: 'Time Limit Exceeded · 运行超时',
  RE: 'Runtime Error · 运行时错误',
  CE: 'Compile Error · 编译错误',
  OLE: 'Output Limit Exceeded · 输出超限',
};

const state = {
  track: 'io',
  problems: [],
  lastProblemByTrack: {},
  currentProblem: null,
  solvedSet: new Set(),
  searchQuery: '',
  isRunning: false,
};

// DOM elements
const els = {
  sidebar: document.getElementById('sidebar'),
  sidebarTitle: document.getElementById('sidebarTitle'),
  sidebarSub: document.getElementById('sidebarSub'),
  problemSearch: document.getElementById('problemSearch'),
  btnToggleSidebar: document.getElementById('btnToggleSidebar'),
  problemList: document.getElementById('problemList'),
  btnPrevProblem: document.getElementById('btnPrevProblem'),
  btnNextProblem: document.getElementById('btnNextProblem'),
  currentProblemBadge: document.getElementById('currentProblemBadge'),
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),

  pTitle: document.getElementById('pTitle'),
  pSolvedTag: document.getElementById('pSolvedTag'),
  pDifficulty: document.getElementById('pDifficulty'),
  pTimeLimit: document.getElementById('pTimeLimit'),
  pCaseCount: document.getElementById('pCaseCount'),
  pTags: document.getElementById('pTags'),
  pIoPattern: document.getElementById('pIoPattern'),
  pDescription: document.getElementById('pDescription'),
  pInputFormat: document.getElementById('pInputFormat'),
  pOutputFormat: document.getElementById('pOutputFormat'),
  pConstraints: document.getElementById('pConstraints'),
  pSamples: document.getElementById('pSamples'),
  pitfallCount: document.getElementById('pitfallCount'),
  pPitfallsList: document.getElementById('pPitfallsList'),
  pSolutionNote: document.getElementById('pSolutionNote'),
  pSolutionCode: document.getElementById('pSolutionCode'),
  btnCopySolution: document.getElementById('btnCopySolution'),
  btnApplySolution: document.getElementById('btnApplySolution'),

  codeEditor: document.getElementById('codeEditor'),
  codeHighlight: document.getElementById('codeHighlight'),
  lineNumbers: document.getElementById('lineNumbers'),
  templateSelect: document.getElementById('templateSelect'),
  btnResetCode: document.getElementById('btnResetCode'),
  saveStatus: document.getElementById('saveStatus'),
  btnRun: document.getElementById('btnRun'),
  btnSubmit: document.getElementById('btnSubmit'),

  customStdin: document.getElementById('customStdin'),
  customOutput: document.getElementById('customOutput'),
  runMeta: document.getElementById('runMeta'),
  btnFillSample1: document.getElementById('btnFillSample1'),

  judgeVerdictPill: document.getElementById('judgeVerdictPill'),
  judgeEmpty: document.getElementById('judgeEmpty'),
  judgeResultContainer: document.getElementById('judgeResultContainer'),
  judgeBanner: document.getElementById('judgeBanner'),
  judgeCompileError: document.getElementById('judgeCompileError'),
  judgeCasesList: document.getElementById('judgeCasesList'),

  btnCheatsheet: document.getElementById('btnCheatsheet'),
  cheatsheetModal: document.getElementById('cheatsheetModal'),
  btnCloseModal: document.getElementById('btnCloseModal'),

  leftPane: document.getElementById('leftPane'),
  consolePane: document.getElementById('consolePane'),
  vResizer: document.getElementById('vResizer'),
  hResizer: document.getElementById('hResizer'),
  toast: document.getElementById('toast'),
};

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2200);
}

function loadSolvedState() {
  try {
    const raw = localStorage.getItem(STORAGE_SOLVED_KEY);
    if (raw) {
      JSON.parse(raw).forEach((id) => state.solvedSet.add(id));
    }
  } catch (_) {}
}

function saveSolvedState() {
  try {
    localStorage.setItem(STORAGE_SOLVED_KEY, JSON.stringify([...state.solvedSet]));
  } catch (_) {}
}

function updateProgressUI() {
  const total = state.problems.length || 1;
  const done = state.problems.filter((p) => state.solvedSet.has(p.id)).length;
  els.progressText.textContent = `${done} / ${total} AC`;
  els.progressFill.style.width = `${Math.round((done / total) * 100)}%`;
}

const JAVA_KEYWORDS = new Set([
  'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
  'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
  'extends', 'final', 'finally', 'float', 'for', 'goto', 'if', 'implements',
  'import', 'instanceof', 'int', 'interface', 'long', 'native', 'new',
  'package', 'private', 'protected', 'public', 'return', 'short', 'static',
  'strictfp', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
  'transient', 'try', 'var', 'void', 'volatile', 'while',
]);

const JAVA_LITERALS = new Set(['true', 'false', 'null']);

function highlightJava(code) {
  const tokenRegex =
    /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b(?:0[xX][0-9a-fA-F_]+|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?\d+)?[lLfFdD]?)\b|\b[A-Za-z_]\w*\b)/g;
  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }
    const tok = match[0];
    const escaped = escapeHtml(tok);

    if (tok.startsWith('//') || tok.startsWith('/*')) {
      result += `<span class="tok-comment">${escaped}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      result += `<span class="tok-string">${escaped}</span>`;
    } else if (tok.startsWith('@')) {
      result += `<span class="tok-annotation">${escaped}</span>`;
    } else if (/^\d/.test(tok)) {
      result += `<span class="tok-number">${escaped}</span>`;
    } else if (JAVA_KEYWORDS.has(tok)) {
      result += `<span class="tok-keyword">${escaped}</span>`;
    } else if (JAVA_LITERALS.has(tok)) {
      result += `<span class="tok-literal">${escaped}</span>`;
    } else if (/^[A-Z]/.test(tok)) {
      result += `<span class="tok-type">${escaped}</span>`;
    } else {
      const nextChar = code.slice(tokenRegex.lastIndex).match(/^\s*\(/);
      if (nextChar) {
        result += `<span class="tok-method">${escaped}</span>`;
      } else {
        result += escaped;
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }
  return result;
}

function updateCodeHighlight() {
  const raw = els.codeEditor.value;
  els.codeHighlight.innerHTML = highlightJava(raw) + (raw.endsWith('\n') ? ' ' : '');
  els.codeHighlight.scrollTop = els.codeEditor.scrollTop;
  els.codeHighlight.scrollLeft = els.codeEditor.scrollLeft;
}

function updateLineNumbers() {
  const lines = els.codeEditor.value.split('\n').length;
  let nums = '';
  for (let i = 1; i <= lines; i++) {
    nums += i + (i === lines ? '' : '\n');
  }
  els.lineNumbers.textContent = nums;
  updateCodeHighlight();
}

function setEditorCode(code, persist = true) {
  els.codeEditor.value = code;
  updateLineNumbers();
  if (persist && state.currentProblem) {
    localStorage.setItem(STORAGE_CODE_PREFIX + state.currentProblem.id, code);
    els.saveStatus.textContent = '已自动保存';
  }
}

function switchLeftTab(tabName) {
  document.querySelectorAll('[data-left-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.leftTab === tabName);
  });
  document.getElementById('leftTabDesc').classList.toggle('active', tabName === 'desc');
  document.getElementById('leftTabPitfalls').classList.toggle('active', tabName === 'pitfalls');
  document.getElementById('leftTabSolution').classList.toggle('active', tabName === 'solution');
}

function switchConsoleTab(tabName) {
  document.querySelectorAll('[data-console-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.consoleTab === tabName);
  });
  document.getElementById('consoleTabCustom').classList.toggle('active', tabName === 'custom');
  document.getElementById('consoleTabJudge').classList.toggle('active', tabName === 'judge');
}

function renderSidebar() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = q
    ? state.problems.filter((p) => {
        const text = `${p.lcNumber ? 'lc' + p.lcNumber : ''} ${p.order} ${p.title} ${p.stageLabel} ${(p.tags || []).join(' ')}`.toLowerCase();
        return text.includes(q);
      })
    : state.problems;

  const stages = new Map();
  filtered.forEach((p) => {
    if (!stages.has(p.stageLabel)) stages.set(p.stageLabel, []);
    stages.get(p.stageLabel).push(p);
  });

  els.problemList.innerHTML = '';
  if (filtered.length === 0) {
    els.problemList.innerHTML = '<div class="empty-state" style="padding:20px 10px;font-size:12.5px;">没有匹配的题目</div>';
    return;
  }

  stages.forEach((items, stageLabel) => {
    const group = document.createElement('div');
    group.className = 'stage-group';

    const title = document.createElement('div');
    title.className = 'stage-title';
    title.textContent = stageLabel;
    group.appendChild(title);

    items.forEach((p) => {
      const btn = document.createElement('button');
      btn.className = 'problem-item';
      if (state.currentProblem && state.currentProblem.id === p.id) {
        btn.classList.add('active');
      }
      const isSolved = state.solvedSet.has(p.id);
      const displayTitle = p.lcNumber ? `${p.title}` : `${p.order}. ${p.title}`;
      const lcBadge = p.lcNumber ? `<span class="lc-num-badge">LC ${p.lcNumber}</span>` : '';
      btn.innerHTML = `
        <span class="p-status-dot ${isSolved ? 'solved' : ''}">✓</span>
        <div class="p-item-info">
          <div class="p-item-title">${lcBadge} ${escapeHtml(displayTitle)}</div>
          <div class="p-item-meta">
            <span class="diff-${p.difficulty}">${p.difficulty}</span>
            <span>·</span>
            <span>${escapeHtml(p.tags[p.lcNumber ? 1 : 0] || p.tags[0] || '')}</span>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => selectProblem(p.id));
      group.appendChild(btn);
    });

    els.problemList.appendChild(group);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function selectProblem(id) {
  try {
    const res = await fetch(`/api/problems/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error('加载题目失败');
    const detail = await res.json();
    state.currentProblem = detail;
    state.lastProblemByTrack[state.track] = detail.id;

    // Header badge & nav buttons
    const idx = state.problems.findIndex((p) => p.id === id);
    const prefix = detail.lcNumber ? `LC ${detail.lcNumber}` : `#${detail.order}`;
    els.currentProblemBadge.textContent = `${prefix} · ${detail.title}`;
    els.btnPrevProblem.disabled = idx <= 0;
    els.btnNextProblem.disabled = idx >= state.problems.length - 1;

    // Problem content
    els.pTitle.textContent = detail.lcNumber
      ? `LC ${detail.lcNumber}. ${detail.title}`
      : `${detail.order}. ${detail.title}`;
    els.pSolvedTag.classList.toggle('hidden', !state.solvedSet.has(detail.id));
    els.pDifficulty.textContent = detail.difficulty;
    els.pDifficulty.className = `diff-badge diff-${detail.difficulty}`;
    els.pTimeLimit.textContent = `⏱ ${detail.timeLimitMs}ms`;
    els.pCaseCount.textContent = `🧪 ${detail.testCaseCount} 个测试点`;

    els.pTags.innerHTML = detail.tags
      .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
      .join('');

    els.pIoPattern.textContent = detail.ioPattern;
    els.pDescription.textContent = detail.description;
    els.pInputFormat.textContent = detail.inputFormat;
    els.pOutputFormat.textContent = detail.outputFormat;
    els.pConstraints.textContent = detail.constraints;

    // Samples
    els.pSamples.innerHTML = '';
    detail.samples.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'sample-card';
      card.innerHTML = `
        <div class="sample-card-head">
          <span>样例 ${i + 1}</span>
          <div class="sample-actions">
            <button class="secondary-btn" data-fill-sample="${i}">填入自测</button>
            <button class="ghost-btn" data-copy-sample="${i}">复制输入</button>
          </div>
        </div>
        <div class="sample-grid">
          <div>
            <div class="sample-box-label">输入</div>
            <pre class="sample-pre">${escapeHtml(s.input)}</pre>
          </div>
          <div>
            <div class="sample-box-label">输出</div>
            <pre class="sample-pre">${escapeHtml(s.output)}</pre>
          </div>
        </div>
        ${s.explanation ? `<div class="sample-explain">💡 ${escapeHtml(s.explanation)}</div>` : ''}
      `;
      card.querySelector(`[data-fill-sample="${i}"]`).addEventListener('click', () => {
        els.customStdin.value = s.input;
        switchConsoleTab('custom');
        showToast(`已将样例 ${i + 1} 填入自测输入`);
      });
      card.querySelector(`[data-copy-sample="${i}"]`).addEventListener('click', () => {
        navigator.clipboard?.writeText(s.input);
        showToast(`已复制样例 ${i + 1} 输入`);
      });
      els.pSamples.appendChild(card);
    });

    // Pitfalls
    els.pitfallCount.textContent = detail.pitfalls.length;
    els.pPitfallsList.innerHTML = detail.pitfalls
      .map((tip) => `<li>${escapeHtml(tip)}</li>`)
      .join('');

    // Solution
    els.pSolutionNote.textContent = detail.solutionNote || '';
    els.pSolutionCode.innerHTML = highlightJava(detail.solutionCode || '');

    // Restore saved code or starter code
    const saved = localStorage.getItem(STORAGE_CODE_PREFIX + detail.id);
    setEditorCode(saved !== null ? saved : detail.starterCode, false);

    // Pre-fill sample 1 in custom stdin
    els.customStdin.value = detail.samples[0]?.input || '';
    els.customOutput.textContent = '点击「▶ 自测运行」查看你的 Java 程序输出。';
    els.runMeta.textContent = '';

    // Reset judge panel
    els.judgeVerdictPill.classList.add('hidden');
    els.judgeEmpty.classList.remove('hidden');
    els.judgeResultContainer.classList.add('hidden');

    switchLeftTab('desc');
    renderSidebar();
  } catch (err) {
    showToast(err.message);
  }
}

function setBusy(busy) {
  state.isRunning = busy;
  els.btnRun.disabled = busy;
  els.btnSubmit.disabled = busy;
  els.btnRun.textContent = busy ? '⏳ 运行中...' : '▶ 自测运行';
  els.btnSubmit.textContent = busy ? '⏳ 判题中...' : '🚀 提交判题';
}

async function runCustomCode() {
  if (state.isRunning || !state.currentProblem) return;
  setBusy(true);
  switchConsoleTab('custom');
  els.customOutput.textContent = '正在调用本地 javac 编译并运行 Main.java...';
  els.runMeta.textContent = '';

  try {
    const res = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: els.codeEditor.value,
        stdin: els.customStdin.value,
        timeoutMs: state.currentProblem.timeLimitMs || 2000,
      }),
    });
    const data = await res.json();
    if (data.error) {
      els.customOutput.textContent = `请求错误：${data.error}`;
      return;
    }

    if (data.verdict === 'CE') {
      els.runMeta.textContent = '编译失败 (CE)';
      els.customOutput.textContent = `[Compile Error]\n${data.compileError}`;
      return;
    }

    els.runMeta.textContent = `状态: ${data.verdict} · 耗时: ${data.timeMs} ms`;
    let outText = data.stdout || '';
    if (data.stderr) {
      outText += (outText ? '\n\n' : '') + `[stderr]\n${data.stderr}`;
    }
    if (!outText) {
      outText = '(程序正常结束，无标准输出)';
    }
    els.customOutput.textContent = outText;
  } catch (err) {
    els.customOutput.textContent = `网络或服务错误：${err.message}`;
  } finally {
    setBusy(false);
  }
}

async function submitCode() {
  if (state.isRunning || !state.currentProblem) return;
  setBusy(true);
  switchConsoleTab('judge');
  els.judgeEmpty.classList.add('hidden');
  els.judgeResultContainer.classList.remove('hidden');
  els.judgeCompileError.classList.add('hidden');
  els.judgeBanner.className = 'judge-banner';
  els.judgeBanner.innerHTML = '<span>⏳ 正在本地编译并依次执行所有测试点...</span><span></span>';
  els.judgeCasesList.innerHTML = '';

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problemId: state.currentProblem.id,
        code: els.codeEditor.value,
      }),
    });
    const data = await res.json();
    if (data.error) {
      els.judgeBanner.className = 'judge-banner CE';
      els.judgeBanner.innerHTML = `<span>请求失败：${escapeHtml(data.error)}</span><span></span>`;
      return;
    }

    const verdict = data.verdict;
    els.judgeVerdictPill.textContent = verdict;
    els.judgeVerdictPill.className = `verdict-mini verdict-${verdict}`;
    els.judgeVerdictPill.classList.remove('hidden');

    els.judgeBanner.className = `judge-banner ${verdict}`;
    const label = VERDICT_LABELS[verdict] || verdict;
    const stats =
      verdict === 'CE'
        ? '请检查语法、类名是否为 public class Main'
        : `通过 ${data.passed} / ${data.total} · 最大耗时 ${data.maxTimeMs} ms`;
    els.judgeBanner.innerHTML = `<span>${label}</span><span>${stats}</span>`;

    if (verdict === 'CE') {
      els.judgeCompileError.textContent = data.compileError || '未知编译错误';
      els.judgeCompileError.classList.remove('hidden');
      return;
    }

    if (verdict === 'AC') {
      state.solvedSet.add(state.currentProblem.id);
      saveSolvedState();
      updateProgressUI();
      els.pSolvedTag.classList.remove('hidden');
      renderSidebar();
      showToast('🎉 Accepted！本题已通过！');
    }

    data.cases.forEach((c) => {
      const card = document.createElement('div');
      card.className = 'case-card';
      const expandByDefault = c.status !== 'AC';
      card.innerHTML = `
        <div class="case-head">
          <div class="case-title">
            <span class="verdict-mini verdict-${c.status}">${c.status}</span>
            <span>${escapeHtml(c.name)}</span>
          </div>
          <span class="run-meta">${c.timeMs} ms · ${expandByDefault ? '收起' : '详情'}</span>
        </div>
        <div class="case-body ${expandByDefault ? '' : 'hidden'}">
          ${c.stderr ? `<pre class="error-box">${escapeHtml(c.stderr)}</pre>` : ''}
          <div class="diff-grid">
            <div class="diff-col">
              <div class="sample-box-label">输入</div>
              <pre>${escapeHtml(c.inputPreview)}</pre>
            </div>
            <div class="diff-col">
              <div class="sample-box-label">预期输出</div>
              <pre>${escapeHtml(c.expectedPreview)}</pre>
            </div>
            <div class="diff-col">
              <div class="sample-box-label">你的输出</div>
              <pre>${escapeHtml(c.actualPreview || '(空)')}</pre>
            </div>
          </div>
        </div>
      `;
      const head = card.querySelector('.case-head');
      const body = card.querySelector('.case-body');
      head.addEventListener('click', () => {
        body.classList.toggle('hidden');
      });
      els.judgeCasesList.appendChild(card);
    });
  } catch (err) {
    els.judgeBanner.className = 'judge-banner CE';
    els.judgeBanner.innerHTML = `<span>服务异常：${escapeHtml(err.message)}</span><span></span>`;
  } finally {
    setBusy(false);
  }
}

// Resizers
function initResizers() {
  let vDragging = false;
  els.vResizer.addEventListener('mousedown', () => {
    vDragging = true;
    els.vResizer.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
  });

  let hDragging = false;
  els.hResizer.addEventListener('mousedown', () => {
    hDragging = true;
    els.hResizer.classList.add('dragging');
    document.body.style.cursor = 'row-resize';
  });

  window.addEventListener('mousemove', (e) => {
    if (vDragging) {
      const containerRect = document.querySelector('.split-container').getBoundingClientRect();
      const newWidth = Math.min(Math.max(e.clientX - containerRect.left, 280), containerRect.width - 360);
      els.leftPane.style.width = `${newWidth}px`;
    }
    if (hDragging) {
      const rightRect = document.getElementById('rightPane').getBoundingClientRect();
      const newConsoleHeight = Math.min(Math.max(rightRect.bottom - e.clientY, 140), rightRect.height - 160);
      els.consolePane.style.height = `${newConsoleHeight}px`;
    }
  });

  window.addEventListener('mouseup', () => {
    if (vDragging || hDragging) {
      vDragging = false;
      hDragging = false;
      els.vResizer.classList.remove('dragging');
      els.hResizer.classList.remove('dragging');
      document.body.style.cursor = '';
    }
  });
}

// Editor enhancements (Tab, Enter auto-indent, line number sync, auto-save)
function initEditor() {
  let saveTimer = null;
  els.codeEditor.addEventListener('input', () => {
    updateLineNumbers();
    els.saveStatus.textContent = '保存中...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (state.currentProblem) {
        localStorage.setItem(STORAGE_CODE_PREFIX + state.currentProblem.id, els.codeEditor.value);
        els.saveStatus.textContent = '已自动保存';
      }
    }, 300);
  });

  els.codeEditor.addEventListener('scroll', () => {
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
    els.codeHighlight.scrollTop = els.codeEditor.scrollTop;
    els.codeHighlight.scrollLeft = els.codeEditor.scrollLeft;
  });

  els.codeEditor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = els.codeEditor.selectionStart;
      const end = els.codeEditor.selectionEnd;
      const val = els.codeEditor.value;
      els.codeEditor.value = val.slice(0, start) + '    ' + val.slice(end);
      els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 4;
      updateLineNumbers();
    } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      const start = els.codeEditor.selectionStart;
      const val = els.codeEditor.value;
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const currentLine = val.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      let indent = indentMatch ? indentMatch[0] : '';
      if (currentLine.trimEnd().endsWith('{')) {
        indent += '    ';
      }
      if (indent.length > 0) {
        e.preventDefault();
        const end = els.codeEditor.selectionEnd;
        els.codeEditor.value = val.slice(0, start) + '\n' + indent + val.slice(end);
        els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 1 + indent.length;
        updateLineNumbers();
      }
    }
  });
}

async function switchTrack(track) {
  if (!['io', 'hot100', 'extra'].includes(track)) track = 'io';
  state.track = track;
  state.searchQuery = '';
  els.problemSearch.value = '';
  window.location.hash = track;

  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.track === track);
  });

  if (track === 'hot100') {
    els.sidebarTitle.textContent = 'LeetCode Hot 100 · ACM';
    els.sidebarSub.textContent = '100 道官方热题';
  } else if (track === 'extra') {
    els.sidebarTitle.textContent = '不在 Hot 100 中的常考题';
    els.sidebarSub.textContent = '18 道高频补充';
  } else {
    els.sidebarTitle.textContent = '秋招高频 ACM 题单';
    els.sidebarSub.textContent = '按阶段递进';
  }

  const res = await fetch(`/api/problems?track=${encodeURIComponent(track)}`);
  const data = await res.json();
  state.problems = data.problems || [];
  updateProgressUI();
  renderSidebar();

  if (state.problems.length > 0) {
    const savedId = state.lastProblemByTrack[track];
    const targetId = state.problems.some((p) => p.id === savedId)
      ? savedId
      : state.problems[0].id;
    await selectProblem(targetId);
  }
}

function bindEvents() {
  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.track !== state.track) {
        switchTrack(btn.dataset.track);
      }
    });
  });

  els.problemSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSidebar();
  });

  els.btnToggleSidebar.addEventListener('click', () => {
    els.sidebar.classList.toggle('collapsed');
  });

  document.querySelectorAll('[data-left-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchLeftTab(btn.dataset.leftTab));
  });

  document.querySelectorAll('[data-console-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchConsoleTab(btn.dataset.consoleTab));
  });

  els.btnPrevProblem.addEventListener('click', () => {
    const idx = state.problems.findIndex((p) => p.id === state.currentProblem?.id);
    if (idx > 0) selectProblem(state.problems[idx - 1].id);
  });

  els.btnNextProblem.addEventListener('click', () => {
    const idx = state.problems.findIndex((p) => p.id === state.currentProblem?.id);
    if (idx >= 0 && idx < state.problems.length - 1) selectProblem(state.problems[idx + 1].id);
  });

  els.templateSelect.addEventListener('change', (e) => {
    const key = e.target.value;
    if (key && JAVA_TEMPLATES[key]) {
      setEditorCode(JAVA_TEMPLATES[key], true);
      showToast('已填入 Java IO 模板');
    }
    e.target.value = '';
  });

  els.btnResetCode.addEventListener('click', () => {
    if (!state.currentProblem) return;
    setEditorCode(state.currentProblem.starterCode, true);
    showToast('已重置为初始模板');
  });

  els.btnCopySolution.addEventListener('click', () => {
    if (!state.currentProblem) return;
    navigator.clipboard?.writeText(state.currentProblem.solutionCode);
    showToast('已复制 Java 参考题解');
  });

  els.btnApplySolution.addEventListener('click', () => {
    if (!state.currentProblem) return;
    setEditorCode(state.currentProblem.solutionCode, true);
    showToast('已将参考题解载入编辑器');
  });

  els.btnFillSample1.addEventListener('click', () => {
    if (!state.currentProblem?.samples?.length) return;
    els.customStdin.value = state.currentProblem.samples[0].input;
    showToast('已填入样例 1');
  });

  els.btnRun.addEventListener('click', runCustomCode);
  els.btnSubmit.addEventListener('click', submitCode);

  // Cheatsheet Modal
  els.btnCheatsheet.addEventListener('click', () => {
    els.cheatsheetModal.classList.remove('hidden');
  });
  els.btnCloseModal.addEventListener('click', () => {
    els.cheatsheetModal.classList.add('hidden');
  });
  els.cheatsheetModal.addEventListener('click', (e) => {
    if (e.target === els.cheatsheetModal) {
      els.cheatsheetModal.classList.add('hidden');
    }
  });
  document.querySelectorAll('[data-insert-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.insertTemplate;
      if (JAVA_TEMPLATES[key]) {
        setEditorCode(JAVA_TEMPLATES[key], true);
        els.cheatsheetModal.classList.add('hidden');
        showToast('已将模板填入编辑器');
      }
    });
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) {
        submitCode();
      } else {
        runCustomCode();
      }
    } else if (e.key === 'Escape') {
      els.cheatsheetModal.classList.add('hidden');
    }
  });
}

async function init() {
  loadSolvedState();
  initEditor();
  initResizers();
  bindEvents();

  // Highlight static Java snippets in cheatsheet modal
  document.querySelectorAll('#cheatsheetModal .code-preview').forEach((pre) => {
    pre.innerHTML = highlightJava(pre.textContent);
  });

  const hash = window.location.hash.replace('#', '');
  const initialTrack = ['io', 'hot100', 'extra'].includes(hash) ? hash : 'io';
  await switchTrack(initialTrack);
}

init();
