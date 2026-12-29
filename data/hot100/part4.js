const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写 LeetCode Hot 100 的 ACM 模式完整代码

    }
}
`;

module.exports = [
  // ==================== 九、图论 ====================
  {
    id: 'lc-200-number-of-islands',
    lcNumber: 200,
    order: 51,
    title: '岛屿数量',
    stage: 9,
    stageLabel: '九、图论',
    difficulty: '中等',
    tags: ['LC 200', '图论', 'BFS', 'DFS'],
    ioPattern: '第一行 m n，接下来 m 行长度为 n 的 0/1 字符串；输出岛屿数量',
    timeLimitMs: 1500,
    description:
      '给你一个由 \'1\'（陆地）和 \'0\'（水）组成的 m × n 二维网格，请你计算网格中岛屿的数量。\n\n岛屿总是被水包围，并且每座岛屿只能由水平方向和/或竖直方向上相邻的陆地连接形成。此外，你可以假设该网格的四条边均被水包围。',
    inputFormat:
      '第一行两个整数 m 和 n（1 ≤ m, n ≤ 300）。\n接下来 m 行，每行一个长度为 n、仅由字符 \'0\' 和 \'1\' 组成的字符串。',
    outputFormat: '输出一行一个整数，表示岛屿的数量。',
    constraints: '1 ≤ m, n ≤ 300\ngrid[i][j] 为 \'0\' 或 \'1\'',
    samples: [
      {
        input: '4 5\n11110\n11010\n11000\n00000',
        output: '1',
        explanation: '所有陆地都通过上下左右连通，构成 1 座岛屿。',
      },
    ],
    pitfalls: [
      '网格规模最大 300×300，递归 DFS 在极端蛇形路径下可能触发栈溢出，ACM 模式下建议优先使用迭代 BFS（ArrayDeque）。',
      '入队时立即把网格标记为 \'0\'，而不是出队时才标记，否则同一个格子会被重复入队导致超时或爆内存。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int n = Integer.parseInt(st.nextToken());
        char[][] grid = new char[m][n];
        for (int i = 0; i < m; i++) {
            grid[i] = br.readLine().trim().toCharArray();
        }
        int ans = 0;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        ArrayDeque<int[]> q = new ArrayDeque<>();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == '1') {
                    ans++;
                    grid[i][j] = '0';
                    q.offer(new int[]{i, j});
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0];
                            int nc = cur[1] + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '1') {
                                grid[nr][nc] = '0';
                                q.offer(new int[]{nr, nc});
                            }
                        }
                    }
                }
            }
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '遍历网格，每遇到一个未访问的 \'1\' 就将答案加 1，并通过迭代 BFS 将整座岛屿原地淹没为 \'0\'，时间复杂度 O(mn)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（单岛屿）',
        input: '4 5\n11110\n11010\n11000\n00000\n',
        expected: '1\n',
      },
      {
        name: '测试点 #2：多座岛屿',
        input: '4 5\n11000\n11000\n00100\n00011\n',
        expected: '3\n',
      },
      {
        name: '测试点 #3：全水域',
        input: '1 1\n0\n',
        expected: '0\n',
      },
      {
        name: '测试点 #4：对角线不连通',
        input: '3 3\n101\n010\n101\n',
        expected: '5\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-994-rotting-oranges',
    lcNumber: 994,
    order: 52,
    title: '腐烂的橘子',
    stage: 9,
    stageLabel: '九、图论',
    difficulty: '中等',
    tags: ['LC 994', '图论', '多源 BFS'],
    ioPattern: '第一行 m n，接下来 m 行每行 n 个 0/1/2 整数；输出最少分钟数或 -1',
    timeLimitMs: 1500,
    description:
      '在给定的 m × n 网格中，每个单元格可以有以下三个值之一：\n- 值 0 代表空单元格；\n- 值 1 代表新鲜橘子；\n- 值 2 代表腐烂的橘子。\n\n每分钟，腐烂的橘子周围 4 个方向上相邻的新鲜橘子都会腐烂。返回直到单元格中没有新鲜橘子为止所必须经过的最小分钟数。如果不可能，返回 -1。',
    inputFormat:
      '第一行两个整数 m 和 n（1 ≤ m, n ≤ 100）。\n接下来 m 行，每行 n 个用空格分隔的整数（0、1 或 2）。',
    outputFormat: '输出一行一个整数，表示最少分钟数；若存在无法腐烂的新鲜橘子，输出 -1。',
    constraints: '1 ≤ m, n ≤ 100\ngrid[i][j] ∈ {0, 1, 2}',
    samples: [
      {
        input: '3 3\n2 1 1\n1 1 0\n0 1 1',
        output: '4',
        explanation: '经过 4 分钟后所有新鲜橘子全部腐烂。',
      },
    ],
    pitfalls: [
      '若初始时就已经没有新鲜橘子（fresh == 0），答案是 0 而不是 -1。',
      '多源 BFS 应按层推进，且只有在 fresh > 0 时才继续扩展，避免最后一层空转多算 1 分钟。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int n = Integer.parseInt(st.nextToken());
        int[][] grid = new int[m][n];
        ArrayDeque<int[]> q = new ArrayDeque<>();
        int fresh = 0;
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                grid[i][j] = Integer.parseInt(st.nextToken());
                if (grid[i][j] == 2) {
                    q.offer(new int[]{i, j});
                } else if (grid[i][j] == 1) {
                    fresh++;
                }
            }
        }
        int minutes = 0;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty() && fresh > 0) {
            int size = q.size();
            minutes++;
            for (int k = 0; k < size; k++) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0];
                    int nc = cur[1] + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        q.offer(new int[]{nr, nc});
                    }
                }
            }
        }
        System.out.println(fresh == 0 ? minutes : -1);
    }
}
`,
    solutionNote: '经典多源 BFS：初始将所有腐烂橘子同时入队，按层扩展并递减 fresh 计数，循环结束后检查 fresh 是否归零。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3 3\n2 1 1\n1 1 0\n0 1 1\n',
        expected: '4\n',
      },
      {
        name: '测试点 #2：存在孤立新鲜橘子',
        input: '3 3\n2 1 1\n0 1 1\n1 0 1\n',
        expected: '-1\n',
      },
      {
        name: '测试点 #3：初始无新鲜橘子',
        input: '1 2\n0 2\n',
        expected: '0\n',
      },
      {
        name: '测试点 #4：双源同时扩散',
        input: '2 3\n2 1 1\n1 1 2\n',
        expected: '1\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-207-course-schedule',
    lcNumber: 207,
    order: 53,
    title: '课程表',
    stage: 9,
    stageLabel: '九、图论',
    difficulty: '中等',
    tags: ['LC 207', '图论', '拓扑排序', 'BFS'],
    ioPattern: '第一行 numCourses m，接下来 m 行每行 a b（先修 b 再修 a）；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '你这个学期必须选修 numCourses 门课程，记为 0 到 numCourses - 1。\n\n在选修某些课程之前需要一些先修课程。先修课程按数组 prerequisites 给出，其中每对 (a, b) 表示如果要学习课程 a，则必须先学习课程 b。\n\n请你判断是否可能完成所有课程的学习？如果可以，输出 true；否则输出 false。',
    inputFormat:
      '第一行两个整数 numCourses 和 m（1 ≤ numCourses ≤ 2000，0 ≤ m ≤ 5000）。\n接下来 m 行，每行两个整数 a 和 b，表示学习 a 之前必须先学习 b。',
    outputFormat: '输出一行 true 或 false。',
    constraints: '1 ≤ numCourses ≤ 2000\n0 ≤ m ≤ 5000\n0 ≤ a, b < numCourses',
    samples: [
      {
        input: '2 1\n1 0',
        output: 'true',
        explanation: '先学习课程 0，再学习课程 1，可以完成所有课程。',
      },
    ],
    pitfalls: [
      '注意有向边方向：先修 b 再修 a，意味着边是 b -> a，入度增加的是 indegree[a]。',
      'm 可能为 0（没有任何先修约束），此时所有课程入度均为 0，直接返回 true。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }
        int[] indegree = new int[n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken());
            int b = Integer.parseInt(st.nextToken());
            graph.get(b).add(a);
            indegree[a]++;
        }
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                q.offer(i);
            }
        }
        int visited = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            visited++;
            for (int v : graph.get(u)) {
                if (--indegree[v] == 0) {
                    q.offer(v);
                }
            }
        }
        System.out.println(visited == n ? "true" : "false");
    }
}
`,
    solutionNote: 'Kahn 算法（入度表 + BFS 拓扑排序）：统计出队节点数，若等于 numCourses 说明有向图无环。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（无环）',
        input: '2 1\n1 0\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #2：二元环',
        input: '2 2\n1 0\n0 1\n',
        expected: 'false\n',
      },
      {
        name: '测试点 #3：无先修约束',
        input: '4 0\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #4：部分节点成环',
        input: '4 4\n1 0\n2 1\n3 2\n1 3\n',
        expected: 'false\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-208-implement-trie',
    lcNumber: 208,
    order: 54,
    title: '实现 Trie (前缀树)',
    stage: 9,
    stageLabel: '九、图论',
    difficulty: '中等',
    tags: ['LC 208', 'Trie', '前缀树', '数据结构设计'],
    ioPattern: '第一行 q，接下来 q 行操作 insert/search/startsWith；对查询操作逐行输出 true/false',
    timeLimitMs: 1500,
    description:
      'Trie（发音类似 "try"）或者说前缀树，是一种树形数据结构，用于高效地存储和检索字符串数据集中的键。\n\n请你实现 Trie 的三种操作：\n- insert word：向前缀树中插入字符串 word。\n- search word：如果字符串 word 在前缀树中（即之前完整插入过），输出 true；否则输出 false。\n- startsWith prefix：如果之前已经插入的字符串中有以 prefix 为前缀的，输出 true；否则输出 false。',
    inputFormat:
      '第一行一个整数 q（1 ≤ q ≤ 30000），表示操作次数。\n接下来 q 行，每行形如 "insert word"、"search word" 或 "startsWith prefix"，字符串仅包含小写英文字母。',
    outputFormat: '对每次 search 和 startsWith 操作，各输出一行 true 或 false。',
    constraints: '1 ≤ q ≤ 30000\n1 ≤ word.length, prefix.length ≤ 2000\n所有字符串仅由小写英文字母组成',
    samples: [
      {
        input: '6\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app\nsearch app',
        output: 'true\nfalse\ntrue\ntrue',
        explanation: '先插入 apple，此时 search app 为 false 而 startsWith app 为 true；再插入 app 后 search app 为 true。',
      },
    ],
    pitfalls: [
      'search 与 startsWith 的唯一区别在于 search 必须检查终点节点的 isEnd 标记是否为 true。',
      '查询次数较多时，使用 StringBuilder 统一拼接输出，避免频繁 System.out.println 拖慢速度。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
    }

    static class Trie {
        TrieNode root = new TrieNode();

        void insert(String word) {
            TrieNode cur = root;
            for (int i = 0; i < word.length(); i++) {
                int idx = word.charAt(i) - 'a';
                if (cur.children[idx] == null) {
                    cur.children[idx] = new TrieNode();
                }
                cur = cur.children[idx];
            }
            cur.isEnd = true;
        }

        boolean search(String word) {
            TrieNode node = find(word);
            return node != null && node.isEnd;
        }

        boolean startsWith(String prefix) {
            return find(prefix) != null;
        }

        private TrieNode find(String s) {
            TrieNode cur = root;
            for (int i = 0; i < s.length(); i++) {
                int idx = s.charAt(i) - 'a';
                if (cur.children[idx] == null) {
                    return null;
                }
                cur = cur.children[idx];
            }
            return cur;
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        Trie trie = new Trie();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            String arg = st.nextToken();
            if ("insert".equals(op)) {
                trie.insert(arg);
            } else if ("search".equals(op)) {
                sb.append(trie.search(arg)).append('\\n');
            } else if ("startsWith".equals(op)) {
                sb.append(trie.startsWith(arg)).append('\\n');
            }
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '26 叉前缀树节点 + 复用的 find(s) 辅助函数，单次插入/查询时间复杂度 O(|s|)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app\nsearch app\n',
        expected: 'true\nfalse\ntrue\ntrue\n',
      },
      {
        name: '测试点 #2：空树查询',
        input: '2\nsearch a\nstartsWith a\n',
        expected: 'false\nfalse\n',
      },
      {
        name: '测试点 #3：共享前缀多词',
        input: '7\ninsert car\ninsert card\ninsert care\nstartsWith ca\nsearch ca\nsearch card\nstartsWith cart\n',
        expected: 'true\nfalse\ntrue\nfalse\n',
      },
      {
        name: '测试点 #4：重复插入与单字母',
        input: '6\ninsert z\ninsert z\nsearch z\nstartsWith z\nsearch zz\nstartsWith zz\n',
        expected: 'true\ntrue\nfalse\nfalse\n',
        hidden: true,
      },
    ],
  },

  // ==================== 十、回溯 ====================
  {
    id: 'lc-46-permutations',
    lcNumber: 46,
    order: 55,
    title: '全排列',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 46', '回溯', '全排列'],
    ioPattern: '第一行 n，第二行 n 个升序不重复整数；按字典序每行输出一个排列',
    timeLimitMs: 1500,
    description:
      '给定一个不含重复数字的升序整数数组 nums，请你返回其所有可能的全排列，并按字典序从小到大逐行输出。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 6）。\n第二行 n 个按升序排列的互不相同整数。',
    outputFormat: '输出 n! 行，每行 n 个用单个空格分隔的整数，按字典序从小到大排列。',
    constraints: '1 ≤ n ≤ 6\n-10 ≤ nums[i] ≤ 10\nnums 中所有整数互不相同且已按升序排列',
    samples: [
      {
        input: '3\n1 2 3',
        output: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1',
        explanation: '共 3! = 6 种全排列，按字典序输出。',
      },
    ],
    pitfalls: [
      '若采用交换法（swap）生成全排列，输出顺序不是严格字典序！使用 boolean[] used 数组按升序枚举可选元素，才能天然保证字典序。',
      '注意每行末尾不要多打多余空格。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] nums;
    static int[] path;
    static boolean[] used;
    static StringBuilder sb = new StringBuilder();

    static void dfs(int depth) {
        if (depth == n) {
            for (int i = 0; i < n; i++) {
                if (i > 0) sb.append(' ');
                sb.append(path[i]);
            }
            sb.append('\\n');
            return;
        }
        for (int i = 0; i < n; i++) {
            if (!used[i]) {
                used[i] = true;
                path[depth] = nums[i];
                dfs(depth + 1);
                used[i] = false;
            }
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        nums = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        Arrays.sort(nums);
        path = new int[n];
        used = new boolean[n];
        dfs(0);
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '将数组排序后用 used[] 标记已选元素，每层从小到大遍历未选元素，生成的全排列天然满足严格字典序。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (n=3)',
        input: '3\n1 2 3\n',
        expected: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n',
      },
      {
        name: '测试点 #2：两元素',
        input: '2\n0 1\n',
        expected: '0 1\n1 0\n',
      },
      {
        name: '测试点 #3：单元素',
        input: '1\n5\n',
        expected: '5\n',
      },
      {
        name: '测试点 #4：含负数',
        input: '3\n-1 0 2\n',
        expected: '-1 0 2\n-1 2 0\n0 -1 2\n0 2 -1\n2 -1 0\n2 0 -1\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-78-subsets',
    lcNumber: 78,
    order: 56,
    title: '子集',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 78', '回溯', '子集'],
    ioPattern: '第一行 n，第二行 n 个升序不重复整数；按 DFS 字典序输出所有子集（空集输出 EMPTY）',
    timeLimitMs: 1500,
    description:
      '给你一个升序且元素互不相同的整数数组 nums，请你返回该数组所有可能的子集（幂集）。\n\n为保证 ACM 输出顺序唯一：请按标准前序回溯（DFS 字典序）输出所有 2^n 个子集，其中空集放在第一行并用字符串 EMPTY 表示，其余非空子集每行输出一个，元素之间用单个空格分隔。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 10）。\n第二行 n 个按升序排列的互不相同整数。',
    outputFormat: '输出 2^n 行，第一行为 EMPTY，后续每行一个非空子集（按 DFS 字典序排列）。',
    constraints: '1 ≤ n ≤ 10\n-10 ≤ nums[i] ≤ 10\nnums 中所有元素互不相同且已按升序排列',
    samples: [
      {
        input: '3\n1 2 3',
        output: 'EMPTY\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3',
        explanation: '每次进入 dfs(start) 时立即记录当前路径，再依次从 start..n-1 选入下一个元素。',
      },
    ],
    pitfalls: [
      '空集必须显式输出 EMPTY，不能输出空行，否则判题比对容易出错。',
      '只有「进入递归即记录当前路径 + for (int i = start; i < n; i++)」才能产生示例中的 DFS 字典序（而不是按子集长度或二进制掩码顺序）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] nums;
    static List<Integer> path = new ArrayList<>();
    static StringBuilder sb = new StringBuilder();

    static void dfs(int start) {
        if (path.isEmpty()) {
            sb.append("EMPTY\\n");
        } else {
            for (int i = 0; i < path.size(); i++) {
                if (i > 0) sb.append(' ');
                sb.append(path.get(i));
            }
            sb.append('\\n');
        }
        for (int i = start; i < n; i++) {
            path.add(nums[i]);
            dfs(i + 1);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        nums = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        dfs(0);
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '前序回溯模板：每个节点都对应一个合法子集，进入 dfs(start) 时先输出当前 path，再枚举下一个元素下标 i。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n1 2 3\n',
        expected: 'EMPTY\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3\n',
      },
      {
        name: '测试点 #2：单元素',
        input: '1\n0\n',
        expected: 'EMPTY\n0\n',
      },
      {
        name: '测试点 #3：两元素',
        input: '2\n1 2\n',
        expected: 'EMPTY\n1\n1 2\n2\n',
      },
      {
        name: '测试点 #4：含负数',
        input: '3\n-1 2 5\n',
        expected: 'EMPTY\n-1\n-1 2\n-1 2 5\n-1 5\n2\n2 5\n5\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-17-letter-combinations',
    lcNumber: 17,
    order: 57,
    title: '电话号码的字母组合',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 17', '回溯', '字符串'],
    ioPattern: '一行数字字符串（仅含 2-9，可能为空）；按字典序每行输出一个组合（空输入输出 EMPTY）',
    timeLimitMs: 1500,
    description:
      '给定一个仅包含数字 2-9 的字符串，返回所有它能表示的字母组合（与电话九宫格按键映射相同：2->abc, 3->def, 4->ghi, 5->jkl, 6->mno, 7->pqrs, 8->tuv, 9->wxyz）。\n\n请按字典序从小到大每行输出一个组合；如果输入为空字符串，请输出 EMPTY。',
    inputFormat: '一行字符串 digits（0 ≤ digits.length ≤ 4，仅含字符 \'2\' 到 \'9\'）。',
    outputFormat: '若 digits 为空，输出一行 EMPTY；否则按字典序每行输出一个字母组合。',
    constraints: '0 ≤ digits.length ≤ 4\ndigits[i] ∈ [\'2\', \'9\']',
    samples: [
      {
        input: '23',
        output: 'ad\nae\naf\nbd\nbe\nbf\ncd\nce\ncf',
        explanation: '2 对应 abc，3 对应 def，笛卡尔积共 9 个组合。',
      },
    ],
    pitfalls: [
      '空输入时 br.readLine() 可能返回 null 或空串 ""，必须判空并输出 EMPTY，切勿直接抛出 NullPointerException。',
      '注意按键 7 是 pqrs（4 个字母），按键 9 是 wxyz（4 个字母），不要漏写字母。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    static final String[] MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };
    static String digits;
    static char[] path;
    static StringBuilder sb = new StringBuilder();

    static void dfs(int idx) {
        if (idx == digits.length()) {
            sb.append(path).append('\\n');
            return;
        }
        String letters = MAP[digits.charAt(idx) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            path[idx] = letters.charAt(i);
            dfs(idx + 1);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null || line.trim().isEmpty()) {
            System.out.println("EMPTY");
            return;
        }
        digits = line.trim();
        path = new char[digits.length()];
        dfs(0);
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '每个按键对应的字母本身有序，按位置 idx 依次枚举字母即可直接得到严格字典序结果。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (23)',
        input: '23\n',
        expected: 'ad\nae\naf\nbd\nbe\nbf\ncd\nce\ncf\n',
      },
      {
        name: '测试点 #2：空输入',
        input: '\n',
        expected: 'EMPTY\n',
      },
      {
        name: '测试点 #3：单按键 (2)',
        input: '2\n',
        expected: 'a\nb\nc\n',
      },
      {
        name: '测试点 #4：四字母按键组合 (79)',
        input: '79\n',
        expected: 'pw\npx\npy\npz\nqw\nqx\nqy\nqz\nrw\nrx\nry\nrz\nsw\nsx\nsy\nsz\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-39-combination-sum',
    lcNumber: 39,
    order: 58,
    title: '组合总和',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 39', '回溯', '剪枝'],
    ioPattern: '第一行 n target，第二行 n 个升序互异正整数；按字典序输出所有和为 target 的组合（无解输出 EMPTY）',
    timeLimitMs: 1500,
    description:
      '给你一个无重复元素的升序正整数数组 candidates 和一个目标整数 target，找出 candidates 中可以使数字和为目标数 target 的所有不同组合。\n\ncandidates 中的同一个数字可以无限制重复被选取。每个组合内部按非降序排列，所有组合按字典序从小到大逐行输出；如果不存在任何组合，输出 EMPTY。',
    inputFormat:
      '第一行两个整数 n 和 target（1 ≤ n ≤ 30，1 ≤ target ≤ 40）。\n第二行 n 个升序且互不相同的正整数 candidates[i]。',
    outputFormat: '每行输出一个组合（元素用单个空格分隔）；若无解，输出一行 EMPTY。',
    constraints: '1 ≤ n ≤ 30\n1 ≤ target ≤ 40\n2 ≤ candidates[i] ≤ 40',
    samples: [
      {
        input: '4 7\n2 3 6 7',
        output: '2 2 3\n7',
        explanation: '2+2+3=7 和 7=7 为所有合法组合。',
      },
    ],
    pitfalls: [
      '允许重复选当前元素，因此下一层递归传入 i 而不是 i + 1；但不能传 0，否则会产生 [2, 3, 2] 这样的重复排列。',
      '数组已排序，当 candidates[i] > remain 时可以直接 break 剪枝。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] nums;
    static List<Integer> path = new ArrayList<>();
    static StringBuilder sb = new StringBuilder();

    static void dfs(int start, int remain) {
        if (remain == 0) {
            for (int i = 0; i < path.size(); i++) {
                if (i > 0) sb.append(' ');
                sb.append(path.get(i));
            }
            sb.append('\\n');
            return;
        }
        for (int i = start; i < n; i++) {
            if (nums[i] > remain) break;
            path.add(nums[i]);
            dfs(i, remain - nums[i]);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(st.nextToken());
        nums = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        Arrays.sort(nums);
        dfs(0, target);
        if (sb.length() == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.print(sb.toString());
        }
    }
}
`,
    solutionNote: '排序后回溯，通过维护起点下标 start 去重并支持无限复用当前元素，配合 nums[i] > remain 提前 break 剪枝。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '4 7\n2 3 6 7\n',
        expected: '2 2 3\n7\n',
      },
      {
        name: '测试点 #2：多组解',
        input: '3 8\n2 3 5\n',
        expected: '2 2 2 2\n2 3 3\n3 5\n',
      },
      {
        name: '测试点 #3：无解情况',
        input: '1 1\n2\n',
        expected: 'EMPTY\n',
      },
      {
        name: '测试点 #4：整除与单元素组合',
        input: '3 6\n2 3 6\n',
        expected: '2 2 2\n3 3\n6\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-22-generate-parentheses',
    lcNumber: 22,
    order: 59,
    title: '括号生成',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 22', '回溯', '卡特兰数'],
    ioPattern: '一行整数 n；按字典序（\'(\' 在 \')\' 前）每行输出一种合法括号组合',
    timeLimitMs: 1500,
    description:
      '数字 n 代表生成括号的对数，请你设计一个函数，用于能够生成所有可能的并且有效的括号组合，并按字典序（\'(\' 小于 \')\'）逐行输出。',
    inputFormat: '一行一个整数 n（1 ≤ n ≤ 8）。',
    outputFormat: '每行输出一个长度为 2n 的有效括号字符串，按字典序从小到大排列。',
    constraints: '1 ≤ n ≤ 8',
    samples: [
      {
        input: '3',
        output: '((()))\n(()())\n(())()\n()(())\n()()()',
        explanation: 'n = 3 时共有卡特兰数 C(3) = 5 种有效括号组合。',
      },
    ],
    pitfalls: [
      '只有当已放左括号数 open > 已放右括号数 close 时，才可以放右括号 \')\'。',
      '为了保证字典序，递归时必须先尝试放 \'(\'，再尝试放 \')\'。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    static int n;
    static char[] path;
    static StringBuilder sb = new StringBuilder();

    static void dfs(int open, int close) {
        int idx = open + close;
        if (idx == 2 * n) {
            sb.append(path).append('\\n');
            return;
        }
        if (open < n) {
            path[idx] = '(';
            dfs(open + 1, close);
        }
        if (close < open) {
            path[idx] = ')';
            dfs(open, close + 1);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        path = new char[2 * n];
        dfs(0, 0);
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '用定长 char[] 维护当前路径，open < n 时优先放 \'(\'，close < open 时再放 \')\'，零额外拼接开销且天然字典序。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (n=3)',
        input: '3\n',
        expected: '((()))\n(()())\n(())()\n()(())\n()()()\n',
      },
      {
        name: '测试点 #2：n=1',
        input: '1\n',
        expected: '()\n',
      },
      {
        name: '测试点 #3：n=2',
        input: '2\n',
        expected: '(())\n()()\n',
      },
      {
        name: '测试点 #4：n=4（14 种组合）',
        input: '4\n',
        expected:
          '(((())))\n((()()))\n((())())\n((()))()\n(()(()))\n(()()())\n(()())()\n(())(())\n(())()()\n()((()))\n()(()())\n()(())()\n()()(())\n()()()()\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-79-word-search',
    lcNumber: 79,
    order: 60,
    title: '单词搜索',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 79', '回溯', 'DFS', '网格'],
    ioPattern: '第一行 m n，接下来 m 行字符网格，最后一行目标单词；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给定一个 m × n 二维字符网格 board 和一个字符串单词 word。如果 word 存在于网格中，输出 true；否则输出 false。\n\n单词必须按照字母顺序，通过相邻的单元格内的字母构成，其中“相邻”单元格是那些水平相邻或垂直相邻的单元格。同一个单元格内的字母不允许被重复使用。',
    inputFormat:
      '第一行两个整数 m 和 n（1 ≤ m, n ≤ 6）。\n接下来 m 行，每行一个长度为 n 的英文字母字符串。\n最后一行一个字符串 word（1 ≤ word.length ≤ 15）。',
    outputFormat: '输出一行 true 或 false。',
    constraints: '1 ≤ m, n ≤ 6\n1 ≤ word.length ≤ 15\n仅包含大小写英文字母',
    samples: [
      {
        input: '3 4\nABCE\nSFCS\nADEE\nABCCED',
        output: 'true',
        explanation: '路径 (0,0)->(0,1)->(0,2)->(1,2)->(2,2)->(2,1) 拼出 ABCCED。',
      },
    ],
    pitfalls: [
      '回溯返回前一定要恢复现场（将 board[r][c] 还原为原字符），否则会影响后续起点的搜索。',
      '当 idx == word.length() - 1 且当前字符匹配时可直接返回 true，避免在 1×1 网格上越界无方向可走而误判 false。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int m, n;
    static char[][] board;
    static String word;
    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    static boolean dfs(int r, int c, int idx) {
        if (board[r][c] != word.charAt(idx)) return false;
        if (idx == word.length() - 1) return true;
        char saved = board[r][c];
        board[r][c] = '#';
        for (int[] d : DIRS) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#') {
                if (dfs(nr, nc, idx + 1)) {
                    board[r][c] = saved;
                    return true;
                }
            }
        }
        board[r][c] = saved;
        return false;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        m = Integer.parseInt(st.nextToken());
        n = Integer.parseInt(st.nextToken());
        board = new char[m][n];
        for (int i = 0; i < m; i++) {
            board[i] = br.readLine().trim().toCharArray();
        }
        word = br.readLine().trim();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (dfs(i, j, 0)) {
                    System.out.println("true");
                    return;
                }
            }
        }
        System.out.println("false");
    }
}
`,
    solutionNote: '枚举每个格子作为起点做 DFS 回溯，访问时原地置为 \'#\' 并在退出时还原，空间复杂度仅 O(|word|) 递归栈。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (ABCCED)',
        input: '3 4\nABCE\nSFCS\nADEE\nABCCED\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #2：可匹配 (SEE)',
        input: '3 4\nABCE\nSFCS\nADEE\nSEE\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #3：不可重复使用单元格 (ABCB)',
        input: '3 4\nABCE\nSFCS\nADEE\nABCB\n',
        expected: 'false\n',
      },
      {
        name: '测试点 #4：单格网格匹配',
        input: '1 1\nA\nA\n',
        expected: 'true\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-131-palindrome-partitioning',
    lcNumber: 131,
    order: 61,
    title: '分割回文串',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '中等',
    tags: ['LC 131', '回溯', '回文串', 'DP预处理'],
    ioPattern: '一行小写字符串 s；按 DFS 顺序每行输出一种回文分割方案（子串用空格分隔）',
    timeLimitMs: 1500,
    description:
      '给你一个字符串 s，请你将 s 分割成一些子串，使每个子串都是回文串。返回 s 所有可能的分割方案。\n\n请按标准 DFS 回溯顺序输出：在当前起始位置 start，按结束位置 end 从 start 到 n - 1 从短到长依次尝试回文前缀。每种方案占一行，各回文子串之间用单个空格分隔。',
    inputFormat: '一行一个仅由小写英文字母组成的字符串 s（1 ≤ s.length ≤ 16）。',
    outputFormat: '每行输出一种分割方案，子串之间用单个空格分隔。',
    constraints: '1 ≤ s.length ≤ 16\ns 仅由小写英文字母组成',
    samples: [
      {
        input: 'aab',
        output: 'a a b\naa b',
        explanation: '两种分割方案均为所有子串都是回文串。',
      },
    ],
    pitfalls: [
      '预先用 O(n^2) DP 表 isPal[i][j] 计算所有子串是否回文，回溯时即可 O(1) 判断。',
      'DP 填表时外层 i 需从右往左（n - 1 递减到 0），内层 j 从 i 到 n - 1，保证 isPal[i + 1][j - 1] 已经算好。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static String s;
    static int n;
    static boolean[][] isPal;
    static List<String> path = new ArrayList<>();
    static StringBuilder sb = new StringBuilder();

    static void dfs(int start) {
        if (start == n) {
            for (int i = 0; i < path.size(); i++) {
                if (i > 0) sb.append(' ');
                sb.append(path.get(i));
            }
            sb.append('\\n');
            return;
        }
        for (int end = start; end < n; end++) {
            if (isPal[start][end]) {
                path.add(s.substring(start, end + 1));
                dfs(end + 1);
                path.remove(path.size() - 1);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        s = br.readLine().trim();
        n = s.length();
        isPal = new boolean[n][n];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i; j < n; j++) {
                if (s.charAt(i) == s.charAt(j) && (j - i <= 2 || isPal[i + 1][j - 1])) {
                    isPal[i][j] = true;
                }
            }
        }
        dfs(0);
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '先用二维 DP 预处理所有区间是否为回文串，再按起始下标 start 做 DFS 分割，结构清晰且速度极快。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (aab)',
        input: 'aab\n',
        expected: 'a a b\naa b\n',
      },
      {
        name: '测试点 #2：单字符 (a)',
        input: 'a\n',
        expected: 'a\n',
      },
      {
        name: '测试点 #3：奇数回文 (aba)',
        input: 'aba\n',
        expected: 'a b a\naba\n',
      },
      {
        name: '测试点 #4：嵌套回文 (abba)',
        input: 'abba\n',
        expected: 'a b b a\na bb a\nabba\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-51-n-queens',
    lcNumber: 51,
    order: 62,
    title: 'N 皇后',
    stage: 10,
    stageLabel: '十、回溯',
    difficulty: '困难',
    tags: ['LC 51', '回溯', 'N 皇后'],
    ioPattern: '一行整数 n；第一行输出解的个数，随后按回溯顺序依次输出每个解的 n 行棋盘（. 与 Q）',
    timeLimitMs: 1500,
    description:
      '按照国际象棋的规则，皇后可以攻击与之处在同一行或同一列或同一斜线上的棋子。\n\nn 皇后问题研究的是如何将 n 个皇后放置在 n × n 的棋盘上，并且使皇后彼此之间不能相互攻击。\n\n给你一个整数 n，请你返回所有不同的 n 皇后问题的解决方案。第一行输出方案总数 count；随后按行优先、列从左到右（0 到 n - 1）的回溯顺序，依次输出每个方案的 n 行棋盘（\'Q\' 表示皇后，\'.\' 表示空位，方案之间不加空行）。若无解则仅输出 0。',
    inputFormat: '一行一个整数 n（1 ≤ n ≤ 9）。',
    outputFormat: '第一行一个整数 count，表示方案总数；随后 count × n 行，每 n 行表示一种合法棋盘布局。',
    constraints: '1 ≤ n ≤ 9',
    samples: [
      {
        input: '4',
        output: '2\n.Q..\n...Q\nQ...\n..Q.\n..Q.\nQ...\n...Q\n.Q..',
        explanation: '4 皇后问题共有 2 种解法，按回溯顺序各输出 4 行棋盘。',
      },
    ],
    pitfalls: [
      '主对角线（row - col）可能为负，用数组标记时需加偏移量 n - 1（即 row - col + n - 1），副对角线为 row + col。',
      '先收集完所有解再统一输出第一行的解总数 count，不要边搜边打印导致无法先输出总数。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static boolean[] cols, diag1, diag2;
    static int[] pos;
    static List<String> solutions = new ArrayList<>();

    static void dfs(int row) {
        if (row == n) {
            StringBuilder board = new StringBuilder();
            for (int r = 0; r < n; r++) {
                for (int c = 0; c < n; c++) {
                    board.append(pos[r] == c ? 'Q' : '.');
                }
                board.append('\\n');
            }
            solutions.add(board.toString());
            return;
        }
        for (int c = 0; c < n; c++) {
            int d1 = row - c + n - 1;
            int d2 = row + c;
            if (!cols[c] && !diag1[d1] && !diag2[d2]) {
                cols[c] = diag1[d1] = diag2[d2] = true;
                pos[row] = c;
                dfs(row + 1);
                cols[c] = diag1[d1] = diag2[d2] = false;
            }
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        cols = new boolean[n];
        diag1 = new boolean[2 * n];
        diag2 = new boolean[2 * n];
        pos = new int[n];
        dfs(0);
        StringBuilder sb = new StringBuilder();
        sb.append(solutions.size()).append('\\n');
        for (String s : solutions) {
            sb.append(s);
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '用三个 boolean 数组 O(1) 判断列、主对角线（r - c + n - 1）、副对角线（r + c）是否冲突，按行递归回溯。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (n=4)',
        input: '4\n',
        expected: '2\n.Q..\n...Q\nQ...\n..Q.\n..Q.\nQ...\n...Q\n.Q..\n',
      },
      {
        name: '测试点 #2：n=1',
        input: '1\n',
        expected: '1\nQ\n',
      },
      {
        name: '测试点 #3：无解 (n=3)',
        input: '3\n',
        expected: '0\n',
      },
      {
        name: '测试点 #4：n=5（10 组解）',
        input: '5\n',
        expected:
          '10\nQ....\n..Q..\n....Q\n.Q...\n...Q.\nQ....\n...Q.\n.Q...\n....Q\n..Q..\n.Q...\n...Q.\nQ....\n..Q..\n....Q\n.Q...\n....Q\n..Q..\nQ....\n...Q.\n..Q..\nQ....\n...Q.\n.Q...\n....Q\n..Q..\n....Q\n.Q...\n...Q.\nQ....\n...Q.\nQ....\n..Q..\n....Q\n.Q...\n...Q.\n.Q...\n....Q\n..Q..\nQ....\n....Q\n.Q...\n...Q.\nQ....\n..Q..\n....Q\n..Q..\nQ....\n...Q.\n.Q...\n',
        hidden: true,
      },
    ],
  },

  // ==================== 十一、二分查找 ====================
  {
    id: 'lc-35-search-insert-position',
    lcNumber: 35,
    order: 63,
    title: '搜索插入位置',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '简单',
    tags: ['LC 35', '二分查找', 'lower_bound'],
    ioPattern: '第一行 n target，第二行 n 个升序互异整数；输出插入下标',
    timeLimitMs: 1500,
    description:
      '给定一个升序排列且无重复元素的整数数组 nums 和一个目标值 target，在数组中找到目标值并返回其下标。如果目标值不存在于数组中，返回它将会被按顺序插入的位置（0-indexed）。\n\n请必须使用时间复杂度为 O(log n) 的算法。',
    inputFormat:
      '第一行两个整数 n 和 target（1 ≤ n ≤ 100000）。\n第二行 n 个升序排列的互不相同整数。',
    outputFormat: '输出一行一个整数（0 到 n 之间），表示目标值所在或应插入的下标。',
    constraints: '1 ≤ n ≤ 100000\n-10^9 ≤ nums[i], target ≤ 10^9',
    samples: [
      {
        input: '4 5\n1 3 5 6',
        output: '2',
        explanation: '5 位于下标 2。',
      },
    ],
    pitfalls: [
      '当 target 大于数组所有元素时，插入位置是 n，因此左闭右开区间 [0, n) 初始化 hi = n 最自然，不易漏掉边界。',
      '计算中点请用 lo + ((hi - lo) >>> 1)，避免 lo + hi 溢出。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(st.nextToken());
        int[] nums = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            if (nums[mid] < target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        System.out.println(lo);
    }
}
`,
    solutionNote: '标准 lower_bound 二分模板：在 [0, n) 上找第一个满足 nums[i] >= target 的下标。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（命中）',
        input: '4 5\n1 3 5 6\n',
        expected: '2\n',
      },
      {
        name: '测试点 #2：插入中间',
        input: '4 2\n1 3 5 6\n',
        expected: '1\n',
      },
      {
        name: '测试点 #3：插入末尾',
        input: '4 7\n1 3 5 6\n',
        expected: '4\n',
      },
      {
        name: '测试点 #4：插入开头',
        input: '4 0\n1 3 5 6\n',
        expected: '0\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-74-search-a-2d-matrix',
    lcNumber: 74,
    order: 64,
    title: '搜索二维矩阵',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '中等',
    tags: ['LC 74', '二分查找', '矩阵'],
    ioPattern: '第一行 m n target，接下来 m 行每行 n 个整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个满足下述两条属性的 m × n 整数矩阵：\n- 每行中的整数从左到右按非严格递增顺序排列。\n- 每行的第一个整数大于前一行的最后一个整数。\n\n给你一个整数 target，如果 target 在矩阵中，输出 true；否则输出 false。',
    inputFormat:
      '第一行三个整数 m、n 和 target（1 ≤ m, n ≤ 100）。\n接下来 m 行，每行 n 个用空格分隔的整数。',
    outputFormat: '输出一行 true 或 false。',
    constraints: '1 ≤ m, n ≤ 100\n-10^4 ≤ matrix[i][j], target ≤ 10^4',
    samples: [
      {
        input: '3 4 3\n1 3 5 7\n10 11 16 20\n23 30 34 60',
        output: 'true',
        explanation: '3 位于矩阵第 0 行第 1 列。',
      },
    ],
    pitfalls: [
      '把二维矩阵拉平成一维下标 mid 时，行列映射是 row = mid / n、col = mid % n，注意除以列数 n 而不是行数 m。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int n = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(st.nextToken());
        int[][] matrix = new int[m][n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                matrix[i][j] = Integer.parseInt(st.nextToken());
            }
        }
        int lo = 0, hi = m * n - 1;
        while (lo <= hi) {
            int mid = lo + ((hi - lo) >>> 1);
            int val = matrix[mid / n][mid % n];
            if (val == target) {
                System.out.println("true");
                return;
            } else if (val < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println("false");
    }
}
`,
    solutionNote: '整个矩阵按行优先展开就是一个严格有序的一维数组，直接做一次 O(log(mn)) 二分查找即可。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（命中）',
        input: '3 4 3\n1 3 5 7\n10 11 16 20\n23 30 34 60\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #2：未命中',
        input: '3 4 13\n1 3 5 7\n10 11 16 20\n23 30 34 60\n',
        expected: 'false\n',
      },
      {
        name: '测试点 #3：单元素矩阵',
        input: '1 1 1\n1\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #4：右下角边界值',
        input: '2 3 9\n1 2 3\n4 5 9\n',
        expected: 'true\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-34-find-first-and-last-position',
    lcNumber: 34,
    order: 65,
    title: '在排序数组中查找元素的第一个和最后一个位置',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '中等',
    tags: ['LC 34', '二分查找', '左右边界'],
    ioPattern: '第一行 n target（n 可能为 0），若 n > 0 第二行 n 个升序整数；输出 first last（不存在输出 -1 -1）',
    timeLimitMs: 1500,
    description:
      '给你一个按照非递减顺序排列的整数数组 nums 和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置（0-indexed）。\n\n如果数组中不存在目标值 target，输出 -1 -1。你必须设计并实现时间复杂度为 O(log n) 的算法。',
    inputFormat:
      '第一行两个整数 n 和 target（0 ≤ n ≤ 100000）。\n若 n > 0，第二行 n 个非递减排列的整数。',
    outputFormat: '输出一行两个整数 first 和 last，用单个空格分隔；不存在时输出 -1 -1。',
    constraints: '0 ≤ n ≤ 100000\n-10^9 ≤ nums[i], target ≤ 10^9',
    samples: [
      {
        input: '6 8\n5 7 7 8 8 10',
        output: '3 4',
        explanation: '8 首次出现在下标 3，最后出现在下标 4。',
      },
    ],
    pitfalls: [
      '注意 n == 0 时没有第二行数据，直接输出 -1 -1 并 return。',
      '求右边界时不要用 target + 1 传入 int 参数（target 为 Integer.MAX_VALUE 时会溢出），应单独写 upperBound（查找第一个 > target 的位置）再减 1。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int lowerBound(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int upperBound(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            if (nums[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(st.nextToken());
        if (n == 0) {
            System.out.println("-1 -1");
            return;
        }
        int[] nums = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int first = lowerBound(nums, target);
        if (first == n || nums[first] != target) {
            System.out.println("-1 -1");
        } else {
            int last = upperBound(nums, target) - 1;
            System.out.println(first + " " + last);
        }
    }
}
`,
    solutionNote: '分别用 lowerBound（首个 >= target）和 upperBound（首个 > target）两次二分即可精确求得闭区间 [first, last]。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6 8\n5 7 7 8 8 10\n',
        expected: '3 4\n',
      },
      {
        name: '测试点 #2：目标不存在',
        input: '6 6\n5 7 7 8 8 10\n',
        expected: '-1 -1\n',
      },
      {
        name: '测试点 #3：空数组 (n=0)',
        input: '0 0\n',
        expected: '-1 -1\n',
      },
      {
        name: '测试点 #4：全相同元素',
        input: '5 5\n5 5 5 5 5\n',
        expected: '0 4\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-33-search-in-rotated-sorted-array',
    lcNumber: 33,
    order: 66,
    title: '搜索旋转排序数组',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '中等',
    tags: ['LC 33', '二分查找', '旋转数组'],
    ioPattern: '第一行 n target，第二行 n 个互不相同的整数；输出目标下标或 -1',
    timeLimitMs: 1500,
    description:
      '整数数组 nums 按升序排列，数组中的值互不相同。在传递给函数之前，nums 在预先未知的某个下标 k 处进行了旋转（例如 [0,1,2,4,5,6,7] 变为 [4,5,6,7,0,1,2]）。\n\n给你旋转后的数组 nums 和一个整数 target，如果 nums 中存在这个目标值，输出它的下标（0-indexed），否则输出 -1。要求时间复杂度为 O(log n)。',
    inputFormat: '第一行两个整数 n 和 target（1 ≤ n ≤ 5000）。\n第二行 n 个互不相同的整数。',
    outputFormat: '输出一行一个整数，表示 target 的下标或 -1。',
    constraints: '1 ≤ n ≤ 5000\n-10^4 ≤ nums[i], target ≤ 10^4\nnums 中所有值互不相同',
    samples: [
      {
        input: '7 0\n4 5 6 7 0 1 2',
        output: '4',
        explanation: '目标值 0 位于下标 4。',
      },
    ],
    pitfalls: [
      '判断左半段是否有序时，必须写 nums[lo] <= nums[mid]（带等号），因为当区间只剩两个元素时 mid == lo。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(st.nextToken());
        int[] nums = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + ((hi - lo) >>> 1);
            if (nums[mid] == target) {
                System.out.println(mid);
                return;
            }
            if (nums[lo] <= nums[mid]) {
                if (nums[lo] <= target && target < nums[mid]) {
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[hi]) {
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
        }
        System.out.println(-1);
    }
}
`,
    solutionNote: '每次二分后，[lo, mid] 与 [mid, hi] 中必有一半严格有序，判断 target 是否落在有序半段内即可确定收缩方向。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '7 0\n4 5 6 7 0 1 2\n',
        expected: '4\n',
      },
      {
        name: '测试点 #2：目标不存在',
        input: '7 3\n4 5 6 7 0 1 2\n',
        expected: '-1\n',
      },
      {
        name: '测试点 #3：单元素未命中',
        input: '1 0\n1\n',
        expected: '-1\n',
      },
      {
        name: '测试点 #4：目标在旋转峰值处',
        input: '5 5\n3 4 5 1 2\n',
        expected: '2\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-153-find-minimum-in-rotated-sorted-array',
    lcNumber: 153,
    order: 67,
    title: '寻找旋转排序数组中的最小值',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '中等',
    tags: ['LC 153', '二分查找', '旋转数组'],
    ioPattern: '第一行 n，第二行 n 个互不相同的整数；输出数组最小值',
    timeLimitMs: 1500,
    description:
      '已知一个长度为 n 的升序互异数组，在预先未知的某个位置进行了 1 至 n 次旋转。请你找出并返回数组中的最小元素。\n\n你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 5000）。\n第二行 n 个互不相同的整数。',
    outputFormat: '输出一行一个整数，表示数组中的最小值。',
    constraints: '1 ≤ n ≤ 5000\n-5000 ≤ nums[i] ≤ 5000\nnums 中所有整数互不相同',
    samples: [
      {
        input: '5\n3 4 5 1 2',
        output: '1',
        explanation: '原数组为 [1, 2, 3, 4, 5]，旋转后最小值为 1。',
      },
    ],
    pitfalls: [
      '比较 nums[mid] 与右端点 nums[hi]（而不是 nums[lo]），这样无论数组是否真正旋转（如已完全有序），都能统一收敛到最小值。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] nums = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            if (nums[mid] > nums[hi]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        System.out.println(nums[lo]);
    }
}
`,
    solutionNote: '将 nums[mid] 与 nums[hi] 比较：若 nums[mid] > nums[hi]，最小值必在右半侧 (mid, hi]；否则在左半侧 [lo, mid]。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '5\n3 4 5 1 2\n',
        expected: '1\n',
      },
      {
        name: '测试点 #2：多元素旋转',
        input: '7\n4 5 6 7 0 1 2\n',
        expected: '0\n',
      },
      {
        name: '测试点 #3：完全有序未旋转',
        input: '4\n11 13 15 17\n',
        expected: '11\n',
      },
      {
        name: '测试点 #4：两元素旋转',
        input: '2\n2 1\n',
        expected: '1\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-4-median-of-two-sorted-arrays',
    lcNumber: 4,
    order: 68,
    title: '寻找两个正序数组的中位数',
    stage: 11,
    stageLabel: '十一、二分查找',
    difficulty: '困难',
    tags: ['LC 4', '二分查找', '分治'],
    ioPattern: '第一行 m n，随后两行分别给出两个正序数组（长度为 0 时不占行或为空行）；输出保留 1 位小数的中位数',
    timeLimitMs: 1500,
    description:
      '给定两个大小分别为 m 和 n 的正序（从小到大）数组 nums1 和 nums2。请你找出并返回这两个正序数组的中位数，结果保留 1 位小数（例如 2.0、2.5）。\n\n算法的时间复杂度应该为 O(log(m + n))。',
    inputFormat:
      '第一行两个整数 m 和 n（0 ≤ m, n ≤ 100000，1 ≤ m + n）。\n若 m > 0，下一行包含 m 个升序整数；若 n > 0，下一行包含 n 个升序整数。',
    outputFormat: '输出一行一个浮点数，保留 1 位小数（使用 Locale.US 的 %.1f 格式）。',
    constraints: '0 ≤ m, n ≤ 100000\n1 ≤ m + n ≤ 200000\n-10^6 ≤ nums1[i], nums2[i] ≤ 10^6',
    samples: [
      {
        input: '2 1\n1 3\n2',
        output: '2.0',
        explanation: '合并数组为 [1, 2, 3]，中位数为 2.0。',
      },
    ],
    pitfalls: [
      '可能出现其中一个数组长度为 0（m == 0 或 n == 0）的情况，读取输入时按 token 读取更稳妥，避免空行差异。',
      '始终在较短数组上二分切分点 i，并在越界侧使用 Integer.MIN_VALUE / Integer.MAX_VALUE 作为哨兵，代码最简洁不易越界。',
      '偶数个元素取平均时用 (maxLeft + minRight) / 2.0，防止整数除法截断，输出使用 String.format(Locale.US, "%.1f", ans)。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static double findMedian(int[] a, int[] b) {
        if (a.length > b.length) return findMedian(b, a);
        int m = a.length, n = b.length;
        int totalLeft = (m + n + 1) / 2;
        int lo = 0, hi = m;
        while (lo <= hi) {
            int i = lo + ((hi - lo) >>> 1);
            int j = totalLeft - i;
            int aLeft = (i == 0) ? Integer.MIN_VALUE : a[i - 1];
            int aRight = (i == m) ? Integer.MAX_VALUE : a[i];
            int bLeft = (j == 0) ? Integer.MIN_VALUE : b[j - 1];
            int bRight = (j == n) ? Integer.MAX_VALUE : b[j];
            if (aLeft <= bRight && bLeft <= aRight) {
                if (((m + n) & 1) == 1) {
                    return Math.max(aLeft, bLeft);
                } else {
                    return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2.0;
                }
            } else if (aLeft > bRight) {
                hi = i - 1;
            } else {
                lo = i + 1;
            }
        }
        return 0.0;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        List<Integer> tokens = new ArrayList<>();
        String line;
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line);
            while (st.hasMoreTokens()) {
                tokens.add(Integer.parseInt(st.nextToken()));
            }
        }
        int idx = 0;
        int m = tokens.get(idx++);
        int n = tokens.get(idx++);
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = tokens.get(idx++);
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = tokens.get(idx++);
        System.out.printf(Locale.US, "%.1f%n", findMedian(a, b));
    }
}
`,
    solutionNote: '在较短数组上二分划分点 i，使左半部分共 (m + n + 1) / 2 个元素且满足 aLeft <= bRight && bLeft <= aRight，时间复杂度 O(log(min(m, n)))。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（奇数总数）',
        input: '2 1\n1 3\n2\n',
        expected: '2.0\n',
      },
      {
        name: '测试点 #2：偶数总数',
        input: '2 2\n1 2\n3 4\n',
        expected: '2.5\n',
      },
      {
        name: '测试点 #3：含空数组 (m=0)',
        input: '0 2\n2 3\n',
        expected: '2.5\n',
      },
      {
        name: '测试点 #4：交错分布',
        input: '3 3\n1 3 8\n2 7 9\n',
        expected: '5.0\n',
        hidden: true,
      },
    ],
  },

  // ==================== 十二、栈 ====================
  {
    id: 'lc-20-valid-parentheses',
    lcNumber: 20,
    order: 69,
    title: '有效的括号',
    stage: 12,
    stageLabel: '十二、栈',
    difficulty: '简单',
    tags: ['LC 20', '栈', '字符串'],
    ioPattern: '第一行 T，接下来 T 行括号字符串；逐行输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给定 T 组测试数据，每组是一个只包括 \'(\'，\')\'，\'{\'，\'}\'，\'[\'，\']\' 的字符串 s，判断字符串是否有效。\n\n有效字符串需满足：\n1. 左括号必须用相同类型的右括号闭合。\n2. 左括号必须以正确的顺序闭合。\n3. 每个右括号都有一个对应的相同类型的左括号。',
    inputFormat:
      '第一行一个整数 T（1 ≤ T ≤ 100）。\n接下来 T 行，每行一个仅由括号字符组成的非空字符串（长度 ≤ 10000）。',
    outputFormat: '输出 T 行，每行为 true 或 false。',
    constraints: '1 ≤ T ≤ 100\n1 ≤ s.length ≤ 10000',
    samples: [
      {
        input: '3\n()\n()[]{}\n(]',
        output: 'true\ntrue\nfalse',
        explanation: '前两个合法，第三个左右括号类型不匹配。',
      },
    ],
    pitfalls: [
      '字符串长度为奇数时可直接判 false。',
      '遍历完整个字符串后，必须检查栈是否为空（防止出现 "((" 这种未闭合情况）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static boolean isValid(String s) {
        if ((s.length() & 1) == 1) return false;
        ArrayDeque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String s = br.readLine().trim();
            sb.append(isValid(s)).append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '遇到左括号时直接将期望匹配的右括号入栈，遇到右括号时只需比对栈顶字符是否一致，代码极其简洁。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n()\n()[]{}\n(]\n',
        expected: 'true\ntrue\nfalse\n',
      },
      {
        name: '测试点 #2：深层嵌套',
        input: '2\n({[]})\n([)]\n',
        expected: 'true\nfalse\n',
      },
      {
        name: '测试点 #3：未闭合与多余右括号',
        input: '3\n(((\n)))\n()(\n',
        expected: 'false\nfalse\nfalse\n',
      },
      {
        name: '测试点 #4：单字符与长组合',
        input: '2\n[\n{[()()]}[{}]\n',
        expected: 'false\ntrue\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-155-min-stack',
    lcNumber: 155,
    order: 70,
    title: '最小栈',
    stage: 12,
    stageLabel: '十二、栈',
    difficulty: '中等',
    tags: ['LC 155', '栈', '数据结构设计'],
    ioPattern: '第一行 q，接下来 q 行操作 push x / pop / top / getMin；对 top 和 getMin 逐行输出结果',
    timeLimitMs: 1500,
    description:
      '设计一个支持 push、pop、top 操作，并能在常数时间 O(1) 内检索到最小元素的栈。\n\n操作说明：\n- push x：将元素 x 推入栈中。\n- pop：删除栈顶元素。\n- top：输出栈顶元素。\n- getMin：输出栈中的最小元素。\n\n保证 pop、top、getMin 操作总是在非空栈上调用。',
    inputFormat:
      '第一行一个整数 q（1 ≤ q ≤ 30000）。\n接下来 q 行，每行为 push x、pop、top 或 getMin。',
    outputFormat: '对每次 top 和 getMin 操作，各输出一行一个整数。',
    constraints: '1 ≤ q ≤ 30000\n-2^31 ≤ x ≤ 2^31 - 1',
    samples: [
      {
        input: '7\npush -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin',
        output: '-3\n0\n-2',
        explanation: '压入 -2, 0, -3 后最小值为 -3；弹出 -3 后栈顶为 0，最小值为 -2。',
      },
    ],
    pitfalls: [
      '辅助最小栈若采用同步压栈（每次 push 都压入 Math.min(x, minStack.peek())），遇到重复最小值时 pop 不会出错，代码最稳妥。',
      '注意 x 可能取到 Integer.MIN_VALUE（-2147483648），不要用差值法导致 int 溢出。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        ArrayDeque<Integer> stack = new ArrayDeque<>();
        ArrayDeque<Integer> minStack = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if ("push".equals(op)) {
                int x = Integer.parseInt(st.nextToken());
                stack.push(x);
                if (minStack.isEmpty() || x < minStack.peek()) {
                    minStack.push(x);
                } else {
                    minStack.push(minStack.peek());
                }
            } else if ("pop".equals(op)) {
                stack.pop();
                minStack.pop();
            } else if ("top".equals(op)) {
                sb.append(stack.peek()).append('\\n');
            } else if ("getMin".equals(op)) {
                sb.append(minStack.peek()).append('\\n');
            }
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '同步双栈法：minStack 栈顶始终维护当前主栈中的最小值，所有操作均为严格 O(1)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '7\npush -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin\n',
        expected: '-3\n0\n-2\n',
      },
      {
        name: '测试点 #2：重复最小值',
        input: '8\npush 1\npush 1\ngetMin\npop\ngetMin\npush 0\ntop\ngetMin\n',
        expected: '1\n1\n0\n0\n',
      },
      {
        name: '测试点 #3：极值边界',
        input: '6\npush 2147483647\npush -2147483648\ngetMin\npop\ntop\ngetMin\n',
        expected: '-2147483648\n2147483647\n2147483647\n',
      },
      {
        name: '测试点 #4：清空后再压栈',
        input: '8\npush 5\npush 2\npop\npop\npush 10\npush 7\ngetMin\ntop\n',
        expected: '7\n7\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-394-decode-string',
    lcNumber: 394,
    order: 71,
    title: '字符串解码',
    stage: 12,
    stageLabel: '十二、栈',
    difficulty: '中等',
    tags: ['LC 394', '栈', '字符串'],
    ioPattern: '一行编码字符串；输出解码后的完整字符串',
    timeLimitMs: 1500,
    description:
      '给定一个经过编码的字符串，返回它解码后的字符串。\n\n编码规则为：k[encoded_string]，表示其中方括号内部的 encoded_string 正好重复 k 次。注意 k 保证为正整数。\n\n你可以认为输入字符串总是有效的，且原始数据不包含数字，所有数字只表示重复次数 k（可能为多位数，且括号可多层嵌套）。',
    inputFormat: '一行一个编码字符串 s（1 ≤ s.length ≤ 100）。',
    outputFormat: '输出一行解码后的字符串。',
    constraints: '1 ≤ s.length ≤ 100\n重复次数 k ∈ [1, 300]\n仅由小写英文字母、数字和方括号 \'[\'、\']\' 组成',
    samples: [
      {
        input: '3[a]2[bc]',
        output: 'aaabcbc',
        explanation: '3 个 a 拼接 2 个 bc。',
      },
    ],
    pitfalls: [
      '重复次数 k 可能是多位数（如 10[a] 或 100[ab]），必须用 k = k * 10 + (c - \'0\') 累加，不能只读一位数字。',
      '遇到 \'[\' 时将当前 k 和当前 StringBuilder 压栈并重置；遇到 \']\' 时弹出 prevStr 和 repeat，将 cur 重复 repeat 次拼到 prevStr 后成为新的 cur。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        ArrayDeque<Integer> countStack = new ArrayDeque<>();
        ArrayDeque<StringBuilder> strStack = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                countStack.push(k);
                strStack.push(cur);
                k = 0;
                cur = new StringBuilder();
            } else if (c == ']') {
                int repeat = countStack.pop();
                StringBuilder prev = strStack.pop();
                for (int r = 0; r < repeat; r++) {
                    prev.append(cur);
                }
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        System.out.println(cur.toString());
    }
}
`,
    solutionNote: '双栈（数字栈 + 字符串前缀栈）处理任意深度括号嵌套与多位重复次数。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3[a]2[bc]\n',
        expected: 'aaabcbc\n',
      },
      {
        name: '测试点 #2：嵌套括号',
        input: '3[a2[c]]\n',
        expected: 'accaccacc\n',
      },
      {
        name: '测试点 #3：混合普通字符',
        input: '2[abc]3[cd]ef\n',
        expected: 'abcabccdcdcdef\n',
      },
      {
        name: '测试点 #4：多位数与深层嵌套',
        input: '10[a]2[b3[c]]\n',
        expected: 'aaaaaaaaaabcccbccc\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-739-daily-temperatures',
    lcNumber: 739,
    order: 72,
    title: '每日温度',
    stage: 12,
    stageLabel: '十二、栈',
    difficulty: '中等',
    tags: ['LC 739', '单调栈', '数组'],
    ioPattern: '第一行 n，第二行 n 个整数温度；输出 n 个整数表示等待天数',
    timeLimitMs: 1500,
    description:
      '给定一个整数数组 temperatures，表示每天的温度，返回一个数组 answer，其中 answer[i] 是指对于第 i 天，下一个更高温度出现在几天后。如果气温在这之后都不会升高，请在该位置用 0 来代替。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的整数 temperatures[i]。',
    outputFormat: '输出一行 n 个整数，用单个空格分隔。',
    constraints: '1 ≤ n ≤ 100000\n30 ≤ temperatures[i] ≤ 100',
    samples: [
      {
        input: '8\n73 74 75 71 69 72 76 73',
        output: '1 1 4 2 1 1 0 0',
        explanation: '例如第 2 天（75 度）之后第一个更高温度在第 6 天（76 度），等待 6 - 2 = 4 天。',
      },
    ],
    pitfalls: [
      '必须是严格更高温度（temperatures[i] > temperatures[stack.peek()]），相等温度不能触发弹栈。',
      'n 最大 10^5，输出务必使用 StringBuilder 一次打印。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] temp = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            temp[i] = Integer.parseInt(st.nextToken());
        }
        int[] ans = new int[n];
        int[] stack = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && temp[i] > temp[stack[top - 1]]) {
                int idx = stack[--top];
                ans[idx] = i - idx;
            }
            stack[top++] = i;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '维护一个温度单调递减的下标栈，遇到更高温度时批量弹出栈顶并结算距离 i - idx，每个元素入栈出栈各一次，时间复杂度 O(n)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '8\n73 74 75 71 69 72 76 73\n',
        expected: '1 1 4 2 1 1 0 0\n',
      },
      {
        name: '测试点 #2：严格递增',
        input: '4\n30 40 50 60\n',
        expected: '1 1 1 0\n',
      },
      {
        name: '测试点 #3：含相等温度',
        input: '4\n70 70 70 71\n',
        expected: '3 2 1 0\n',
      },
      {
        name: '测试点 #4：严格递减',
        input: '5\n90 80 70 60 50\n',
        expected: '0 0 0 0 0\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-84-largest-rectangle-in-histogram',
    lcNumber: 84,
    order: 73,
    title: '柱状图中最大的矩形',
    stage: 12,
    stageLabel: '十二、栈',
    difficulty: '困难',
    tags: ['LC 84', '单调栈', '数组'],
    ioPattern: '第一行 n，第二行 n 个非负柱子高度；输出最大矩形面积',
    timeLimitMs: 1500,
    description:
      '给定 n 个非负整数，用来表示柱状图中各个柱子的高度。每个柱子彼此相邻，且宽度为 1。\n\n求在该柱状图中，能够勾勒出来的矩形的最大面积。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的非负整数 heights[i]。',
    outputFormat: '输出一行一个整数，表示最大矩形面积。',
    constraints: '1 ≤ n ≤ 100000\n0 ≤ heights[i] ≤ 10^4',
    samples: [
      {
        input: '6\n2 1 5 6 2 3',
        output: '10',
        explanation: '高度为 5 和 6 的两根相邻柱子可构成 5 × 2 = 10 的最大矩形。',
      },
    ],
    pitfalls: [
      '遍历到下标 n 时补一个高度为 0 的虚拟右哨兵，可以把栈中残留的所有柱子一次性弹出结算。',
      '面积可能接近 10^5 × 10^4 = 10^9，使用 long 存储面积更安全。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] heights = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            heights[i] = Integer.parseInt(st.nextToken());
        }
        int[] stack = new int[n + 1];
        int top = 0;
        long maxArea = 0;
        for (int i = 0; i <= n; i++) {
            int curH = (i == n) ? 0 : heights[i];
            while (top > 0 && curH < heights[stack[top - 1]]) {
                int h = heights[stack[--top]];
                int left = (top == 0) ? -1 : stack[top - 1];
                long width = i - left - 1;
                maxArea = Math.max(maxArea, (long) h * width);
            }
            stack[top++] = i;
        }
        System.out.println(maxArea);
    }
}
`,
    solutionNote: '单调递增栈：当 curH < 栈顶高度时，栈顶柱子的右边界即为 i、左边界即为新栈顶（栈空则为 -1），宽度 i - left - 1。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6\n2 1 5 6 2 3\n',
        expected: '10\n',
      },
      {
        name: '测试点 #2：两根柱子',
        input: '2\n2 4\n',
        expected: '4\n',
      },
      {
        name: '测试点 #3：等高柱子',
        input: '5\n1 1 1 1 1\n',
        expected: '5\n',
      },
      {
        name: '测试点 #4：波浪形柱状图',
        input: '5\n6 2 5 4 5\n',
        expected: '12\n',
        hidden: true,
      },
    ],
  },

  // ==================== 十三、堆 ====================
  {
    id: 'lc-215-kth-largest-element',
    lcNumber: 215,
    order: 74,
    title: '数组中的第 K 个最大元素',
    stage: 13,
    stageLabel: '十三、堆',
    difficulty: '中等',
    tags: ['LC 215', '堆', '优先队列', 'Top K'],
    ioPattern: '第一行 n k，第二行 n 个整数；输出第 k 大的元素',
    timeLimitMs: 1500,
    description:
      '给定整数数组 nums 和整数 k，请返回数组中第 k 个最大的元素。\n\n请注意，你需要找的是数组排序后的第 k 个最大的元素，而不是第 k 个不同的元素。',
    inputFormat: '第一行两个整数 n 和 k（1 ≤ k ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的整数。',
    outputFormat: '输出一行一个整数，表示第 k 大的元素。',
    constraints: '1 ≤ k ≤ n ≤ 100000\n-10^4 ≤ nums[i] ≤ 10^4',
    samples: [
      {
        input: '6 2\n3 2 1 5 6 4',
        output: '5',
        explanation: '降序排列为 [6, 5, 4, 3, 2, 1]，第 2 大元素为 5。',
      },
    ],
    pitfalls: [
      '求第 k 大元素应维护大小为 k 的小顶堆（PriorityQueue 默认即为小顶堆），堆顶就是当前前 k 大元素中最小的那个，即第 k 大。',
      '当堆已满 k 个元素且新元素 <= 堆顶时可以直接跳过，减少不必要的堆调整。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        PriorityQueue<Integer> pq = new PriorityQueue<>(k);
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            if (pq.size() < k) {
                pq.offer(x);
            } else if (x > pq.peek()) {
                pq.poll();
                pq.offer(x);
            }
        }
        System.out.println(pq.peek());
    }
}
`,
    solutionNote: '维护大小为 k 的小顶堆，时间复杂度 O(n log k)，空间复杂度 O(k)，不需要额外存完整数组且无快排最坏情况风险。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6 2\n3 2 1 5 6 4\n',
        expected: '5\n',
      },
      {
        name: '测试点 #2：含重复元素',
        input: '9 4\n3 2 3 1 2 4 5 5 6\n',
        expected: '4\n',
      },
      {
        name: '测试点 #3：单元素负数',
        input: '1 1\n-5\n',
        expected: '-5\n',
      },
      {
        name: '测试点 #4：k = n（最小值）',
        input: '6 6\n5 2 9 1 7 3\n',
        expected: '1\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-347-top-k-frequent-elements',
    lcNumber: 347,
    order: 75,
    title: '前 K 个高频元素',
    stage: 13,
    stageLabel: '十三、堆',
    difficulty: '中等',
    tags: ['LC 347', '堆', '哈希表', 'Top K'],
    ioPattern: '第一行 n k，第二行 n 个整数；按频次降序、值升序输出前 k 个高频元素',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 nums 和一个整数 k，请你返回其中出现频率前 k 高的元素。\n\n为保证 ACM 输出唯一：请将前 k 个高频元素按「出现频次从高到低」排序，频次相同时按「元素值从小到大」排序，用单个空格分隔输出。',
    inputFormat: '第一行两个整数 n 和 k（1 ≤ k ≤ 不同元素个数 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的整数。',
    outputFormat: '输出一行 k 个整数，按频次降序、值升序排列，用单个空格分隔。',
    constraints: '1 ≤ n ≤ 100000\n-10^4 ≤ nums[i] ≤ 10^4',
    samples: [
      {
        input: '6 2\n1 1 1 2 2 3',
        output: '1 2',
        explanation: '1 出现 3 次，2 出现 2 次，按频次降序输出 1 2。',
      },
    ],
    pitfalls: [
      '用小顶堆保留前 k 高频元素时，堆顶应是最“差”的元素（频次最小；频次相同时元素值最大），弹出后逆序输出即为频次降序、值升序。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        Map<Integer, Integer> freq = new HashMap<>();
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            if (fa != fb) return Integer.compare(fa, fb);
            return Integer.compare(b, a);
        });
        for (int key : freq.keySet()) {
            pq.offer(key);
            if (pq.size() > k) {
                pq.poll();
            }
        }
        int[] ans = new int[k];
        for (int i = k - 1; i >= 0; i--) {
            ans[i] = pq.poll();
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: 'HashMap 统计频次 + 大小为 k 的自定义小顶堆淘汰低频（同频时淘汰较大值）元素，最后倒序收集结果。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6 2\n1 1 1 2 2 3\n',
        expected: '1 2\n',
      },
      {
        name: '测试点 #2：单元素',
        input: '1 1\n1\n',
        expected: '1\n',
      },
      {
        name: '测试点 #3：同频次按值升序',
        input: '6 2\n4 4 2 2 3 3\n',
        expected: '2 3\n',
      },
      {
        name: '测试点 #4：含负数与多档频次',
        input: '7 3\n-1 -1 2 2 2 3 4\n',
        expected: '2 -1 3\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-295-find-median-from-data-stream',
    lcNumber: 295,
    order: 76,
    title: '数据流的中位数',
    stage: 13,
    stageLabel: '十三、堆',
    difficulty: '困难',
    tags: ['LC 295', '对顶堆', '优先队列', '数据结构设计'],
    ioPattern: '第一行 q，接下来 q 行操作 add x 或 find；对每次 find 输出保留 1 位小数的中位数',
    timeLimitMs: 1500,
    description:
      '中位数是有序整数列表中的中间值。如果列表的大小是偶数，则中位数是两个中间值的平均值。\n\n请实现一个支持动态添加整数并随时查询中位数的数据结构：\n- add x：将整数 x 添加到数据流中。\n- find：输出当前所有元素的中位数，保留 1 位小数（使用 Locale.US 的 %.1f 格式）。\n\n保证每次 find 操作前数据流中至少有一个元素。',
    inputFormat:
      '第一行一个整数 q（1 ≤ q ≤ 50000）。\n接下来 q 行，每行为 "add x" 或 "find"。',
    outputFormat: '对每次 find 操作，输出一行保留 1 位小数的浮点数。',
    constraints: '1 ≤ q ≤ 50000\n-10^5 ≤ x ≤ 10^5',
    samples: [
      {
        input: '5\nadd 1\nadd 2\nfind\nadd 3\nfind',
        output: '1.5\n2.0',
        explanation: '加入 1, 2 后中位数为 1.5；再加入 3 后中位数为 2.0。',
      },
    ],
    pitfalls: [
      '大顶堆（维护较小的一半）请使用 Collections.reverseOrder()，不要手写 (a, b) -> b - a 以免极端值相减溢出。',
      '保持不变式：maxHeap.size() == minHeap.size() 或 maxHeap.size() == minHeap.size() + 1，插入时先放入一侧再把堆顶转移到另一侧，逻辑最不易出错。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if ("add".equals(op)) {
                int x = Integer.parseInt(st.nextToken());
                if (maxHeap.size() == minHeap.size()) {
                    minHeap.offer(x);
                    maxHeap.offer(minHeap.poll());
                } else {
                    maxHeap.offer(x);
                    minHeap.offer(maxHeap.poll());
                }
            } else if ("find".equals(op)) {
                double median;
                if (maxHeap.size() > minHeap.size()) {
                    median = maxHeap.peek();
                } else {
                    median = (maxHeap.peek() + minHeap.peek()) / 2.0;
                }
                sb.append(String.format(Locale.US, "%.1f%n", median));
            }
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '经典对顶堆：maxHeap 存较小的一半（大小等于或比 minHeap 多 1），minHeap 存较大的一半；单次 add 为 O(log n)，find 为 O(1)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '5\nadd 1\nadd 2\nfind\nadd 3\nfind\n',
        expected: '1.5\n2.0\n',
      },
      {
        name: '测试点 #2：含负数',
        input: '6\nadd -1\nfind\nadd -2\nfind\nadd -3\nfind\n',
        expected: '-1.0\n-1.5\n-2.0\n',
      },
      {
        name: '测试点 #3：重复数字',
        input: '6\nadd 5\nadd 5\nfind\nadd 5\nadd 1\nfind\n',
        expected: '5.0\n5.0\n',
      },
      {
        name: '测试点 #4：逆序插入与交替查询',
        input: '9\nadd 10\nadd 4\nadd 8\nfind\nadd 2\nfind\nadd 6\nadd 12\nfind\n',
        expected: '8.0\n6.0\n7.0\n',
        hidden: true,
      },
    ],
  },
];
