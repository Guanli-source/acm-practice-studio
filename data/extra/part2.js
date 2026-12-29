// LeetCode CN Problem List mRa1uWYb (不在hot100中的常考题) — Part 2 (Orders 11–18, Java ACM Mode)

const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写你的 ACM 模式完整代码

    }
}
`;

module.exports = [
  {
    id: 'extra-lc-129-sum-root-to-leaf',
    lcNumber: 129,
    order: 11,
    title: '求根节点到叶节点数字之和',
    stage: 5,
    stageLabel: '五、二叉树进阶',
    difficulty: '中等',
    tags: ['LC 129', 'TreeNode', 'DFS'],
    ioPattern: '一行层序建树序列（0–9 或 null）；输出所有根到叶子数字之和',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的根节点（以层序序列给出），树中每个节点都存放有一个 0 到 9 之间的数字。每条从根节点到叶节点的路径都代表一个数字（例如路径 1 -> 2 -> 3 表示 123）。\n\n计算并返回从根节点到叶节点生成的所有数字之和。',
    inputFormat: '一行用空格分隔的层序序列标记（0–9 或 null），保证根节点非空。',
    outputFormat: '输出一行一个整数，表示所有根到叶子数字之和。',
    constraints: '1 ≤ 节点数 ≤ 1000\n0 ≤ node.val ≤ 9',
    samples: [
      {
        input: '4 9 0 5 1',
        output: '1026',
        explanation: '三条路径：495 + 491 + 40 = 1026。',
      },
    ],
    pitfalls: [
      '只有左右孩子都为 null 才是真正的叶节点，此时才累加路径数值！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    static TreeNode build(String[] tokens) {
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < tokens.length) {
            TreeNode cur = q.poll();
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.left = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.left);
            }
            idx++;
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.right = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.right);
            }
            idx++;
        }
        return root;
    }

    static long dfs(TreeNode node, long cur) {
        if (node == null) return 0;
        long next = cur * 10 + node.val;
        if (node.left == null && node.right == null) return next;
        return dfs(node.left, next) + dfs(node.right, next);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        System.out.println(dfs(build(tokens), 0));
    }
}
`,
    solutionNote: '队列建树 + 自顶向下传参 dfs(node, cur * 10 + val)，简洁无副作用。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4 9 0 5 1\n', expected: '1026\n' },
      { name: '测试点 #2：经典三节点', input: '1 2 3\n', expected: '25\n' },
      { name: '测试点 #3：单节点为 0', input: '0\n', expected: '0\n' },
      { name: '测试点 #4：隐藏非对称含 0 节点', input: '1 0 5 null 2\n', expected: '117\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-662-max-width-binary-tree',
    lcNumber: 662,
    order: 12,
    title: '二叉树最大宽度',
    stage: 5,
    stageLabel: '五、二叉树进阶',
    difficulty: '中等',
    tags: ['LC 662', 'TreeNode', 'BFS编号'],
    ioPattern: '一行层序建树序列（含 null）；输出二叉树的最大宽度',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列，请计算并返回该树的最大宽度。\n\n树的最大宽度是所有层中最大的宽度。每一层的宽度被定义为该层最左和最右的非空节点之间的长度（包含中间所有的空节点占位）。',
    inputFormat: '一行用空格分隔的层序序列标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行一个整数，表示最大宽度。',
    constraints: '1 ≤ 节点数 ≤ 3000\n题目保证答案在 32 位有符号整数范围内',
    samples: [
      {
        input: '1 3 2 5 3 null 9',
        output: '4',
        explanation: '最底层 [5, 3, null, 9] 的宽度为 4。',
      },
    ],
    pitfalls: [
      '如果树深超过 31/63 层，直接用 2*idx+1 编号会整数溢出！',
      '每层开始前记录第一个节点的编号 base，把该层所有节点相对偏移为 curIdx = idx - base，即可彻底防溢出！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    static class Pair {
        TreeNode node;
        long idx;
        Pair(TreeNode node, long idx) { this.node = node; this.idx = idx; }
    }

    static TreeNode build(String[] tokens) {
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < tokens.length) {
            TreeNode cur = q.poll();
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.left = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.left);
            }
            idx++;
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.right = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.right);
            }
            idx++;
        }
        return root;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);

        ArrayDeque<Pair> q = new ArrayDeque<>();
        q.offer(new Pair(root, 0));
        long maxWidth = 0;
        while (!q.isEmpty()) {
            int sz = q.size();
            long base = q.peekFirst().idx;
            long last = base;
            for (int i = 0; i < sz; i++) {
                Pair p = q.pollFirst();
                long norm = p.idx - base;
                last = p.idx;
                if (p.node.left != null) q.offerLast(new Pair(p.node.left, norm * 2));
                if (p.node.right != null) q.offerLast(new Pair(p.node.right, norm * 2 + 1));
            }
            maxWidth = Math.max(maxWidth, last - base + 1);
        }
        System.out.println(maxWidth);
    }
}
`,
    solutionNote: '利用 norm = p.idx - base 每层归零偏移，是解决 LC 662 溢出的标准技巧。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '1 3 2 5 3 null 9\n', expected: '4\n' },
      { name: '测试点 #2：首尾相隔空洞', input: '1 3 2 5 null null 9 6 null 7\n', expected: '7\n' },
      { name: '测试点 #3：单节点', input: '1\n', expected: '1\n' },
      { name: '测试点 #4：隐藏单枝斜树', input: '1 2 null 3 null 4\n', expected: '1\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-572-subtree-of-another-tree',
    lcNumber: 572,
    order: 13,
    title: '另一棵树的子树',
    stage: 5,
    stageLabel: '五、二叉树进阶',
    difficulty: '简单',
    tags: ['LC 572', 'TreeNode', '双树建构'],
    ioPattern: '第一行 root 层序序列，第二行 subRoot 层序序列；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你两棵二叉树 root 和 subRoot（分别以两行层序序列给出）。检验 root 中是否包含和 subRoot 具有相同结构和节点值的子树。如果存在，输出 true；否则输出 false。',
    inputFormat: '第一行：root 的层序序列（整数或 null）。\n第二行：subRoot 的层序序列（整数或 null）。',
    outputFormat: '输出一行 true 或 false。',
    constraints: '1 ≤ 节点数 ≤ 2000',
    samples: [
      {
        input: '3 4 5 1 2\n4 1 2',
        output: 'true',
      },
    ],
    pitfalls: [
      '子树必须一直延伸到叶节点，不能只是 root 内部的一小块匹配（例如 root = [3,4,5,1,2,null,null,null,null,0] 中 [4,1,2] 就不是子树）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    static TreeNode build(String line) {
        if (line == null) return null;
        line = line.trim();
        if (line.isEmpty()) return null;
        String[] tokens = line.split("\\\\s+");
        if ("null".equals(tokens[0])) return null;
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < tokens.length) {
            TreeNode cur = q.poll();
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.left = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.left);
            }
            idx++;
            if (idx < tokens.length && !"null".equals(tokens[idx])) {
                cur.right = new TreeNode(Integer.parseInt(tokens[idx]));
                q.offer(cur.right);
            }
            idx++;
        }
        return root;
    }

    static boolean isSame(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null || a.val != b.val) return false;
        return isSame(a.left, b.left) && isSame(a.right, b.right);
    }

    static boolean isSubtree(TreeNode root, TreeNode sub) {
        if (root == null) return false;
        return isSame(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        TreeNode root = build(br.readLine());
        TreeNode sub = build(br.readLine());
        System.out.println(isSubtree(root, sub));
    }
}
`,
    solutionNote: '把建树逻辑封装成 build(String line)，双树题只需调用两次即可。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 4 5 1 2\n4 1 2\n', expected: 'true\n' },
      { name: '测试点 #2：多出叶子不匹配', input: '3 4 5 1 2 null null null null 0\n4 1 2\n', expected: 'false\n' },
      { name: '测试点 #3：两棵树完全相同', input: '1 2 3\n1 2 3\n', expected: 'true\n' },
      { name: '测试点 #4：隐藏单节点叶匹配', input: '1 2 3 4 5\n5\n', expected: 'true\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-96-unique-bst',
    lcNumber: 96,
    order: 14,
    title: '不同的二叉搜索树',
    stage: 5,
    stageLabel: '五、二叉树进阶',
    difficulty: '中等',
    tags: ['LC 96', '卡特兰数', 'DP'],
    ioPattern: '一行输入整数 n；输出由 1..n 组成的结构不同 BST 数量',
    timeLimitMs: 1500,
    description:
      '给你一个整数 n，求恰由 n 个节点组成且节点值从 1 到 n 互不相同的二叉搜索树有多少种。',
    inputFormat: '一行一个整数 n（1 ≤ n ≤ 19）。',
    outputFormat: '输出一行一个整数，表示不同的二叉搜索树数量。',
    constraints: '1 ≤ n ≤ 19',
    samples: [
      {
        input: '3',
        output: '5',
      },
    ],
    pitfalls: [
      '枚举根节点 j (1 ≤ j ≤ i)，左子树有 j - 1 个节点，右子树有 i - j 个节点，状态转移 dp[i] += dp[j - 1] * dp[i - j]。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        long[] dp = new long[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        for (int i = 2; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                dp[i] += dp[j - 1] * dp[i - j];
            }
        }
        System.out.println(dp[n]);
    }
}
`,
    solutionNote: '第 n 项卡特兰数，用 long 存储防止更大 n 时溢出。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试 (n=3)', input: '3\n', expected: '5\n' },
      { name: '测试点 #2：最小边界 (n=1)', input: '1\n', expected: '1\n' },
      { name: '测试点 #3：n=5', input: '5\n', expected: '42\n' },
      { name: '测试点 #4：隐藏最大边界 (n=19)', input: '19\n', expected: '1767263190\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-221-maximal-square',
    lcNumber: 221,
    order: 15,
    title: '最大正方形',
    stage: 6,
    stageLabel: '六、动态规划与股票系列',
    difficulty: '中等',
    tags: ['LC 221', '二维DP', '字符网格'],
    ioPattern: '第一行 m n，接下来 m 行无空格 01 字符串；输出最大正方形面积',
    timeLimitMs: 1500,
    description:
      '在一个由 \'0\' 和 \'1\' 组成的 m × n 二维矩阵内，找到只包含 \'1\' 的最大正方形，并输出其面积。',
    inputFormat: '第一行两个整数 m 和 n（1 ≤ m, n ≤ 300）。\n接下来 m 行，每行一个长度为 n、仅由 \'0\' 和 \'1\' 组成的字符串。',
    outputFormat: '输出一行一个整数，表示最大正方形的面积（边长 × 边长）。',
    constraints: '1 ≤ m, n ≤ 300',
    samples: [
      {
        input: '4 5\n10100\n10111\n11111\n10010',
        output: '4',
      },
    ],
    pitfalls: [
      '别忘了题目要输出的是「面积 maxSide * maxSide」，而不是边长 maxSide！',
      'dp 数组多开一行一列（new int[m + 1][n + 1]）可以省去所有首行首列边界判断。',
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
        int[][] dp = new int[m + 1][n + 1];
        int maxSide = 0;
        for (int i = 1; i <= m; i++) {
            String row = br.readLine().trim();
            for (int j = 1; j <= n; j++) {
                if (row.charAt(j - 1) == '1') {
                    dp[i][j] = Math.min(Math.min(dp[i - 1][j], dp[i][j - 1]), dp[i - 1][j - 1]) + 1;
                    if (dp[i][j] > maxSide) maxSide = dp[i][j];
                }
            }
        }
        System.out.println(maxSide * maxSide);
    }
}
`,
    solutionNote: '经典转移方程：dp[i][j] = min(上, 左, 左上) + 1。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4 5\n10100\n10111\n11111\n10010\n', expected: '4\n' },
      { name: '测试点 #2：全 0 矩阵', input: '2 2\n00\n00\n', expected: '0\n' },
      { name: '测试点 #3：全 1 方阵', input: '3 3\n111\n111\n111\n', expected: '9\n' },
      { name: '测试点 #4：隐藏单行含 1', input: '1 4\n0101\n', expected: '1\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-122-stock-ii',
    lcNumber: 122,
    order: 16,
    title: '买卖股票的最佳时机 II',
    stage: 6,
    stageLabel: '六、动态规划与股票系列',
    difficulty: '中等',
    tags: ['LC 122', '贪心/DP', '股票系列'],
    ioPattern: '第一行 n，第二行 n 个股价整数；输出不限交易次数的最大利润',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 prices，其中 prices[i] 表示某支股票第 i 天的价格。在每一天，你可以决定是否购买和/或出售股票（最多同时持有一股），且允许不限次数的交易。\n\n返回你能获得的最大利润。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的非负整数 prices[i]。',
    outputFormat: '输出一行一个整数，表示最大利润。',
    constraints: '1 ≤ n ≤ 100000，0 ≤ prices[i] ≤ 10000',
    samples: [
      {
        input: '6\n7 1 5 3 6 4',
        output: '7',
        explanation: '在第 2 天买进(1)、第 3 天卖出(5) 赚 4；在第 4 天买进(3)、第 5 天卖出(6) 赚 3，共 7。',
      },
    ],
    pitfalls: [
      '不限交易次数时，贪心累加所有相邻正差值 Math.max(0, prices[i] - prices[i - 1]) 即是最优解。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long prev = Long.parseLong(st.nextToken());
        long profit = 0;
        for (int i = 1; i < n; i++) {
            long cur = Long.parseLong(st.nextToken());
            if (cur > prev) profit += cur - prev;
            prev = cur;
        }
        System.out.println(profit);
    }
}
`,
    solutionNote: 'O(n) 时间 O(1) 空间，边读入边结算相邻差值。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n7 1 5 3 6 4\n', expected: '7\n' },
      { name: '测试点 #2：持续上涨', input: '5\n1 2 3 4 5\n', expected: '4\n' },
      { name: '测试点 #3：持续下跌', input: '5\n7 6 4 3 1\n', expected: '0\n' },
      { name: '测试点 #4：隐藏单日价格', input: '1\n10\n', expected: '0\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-123-stock-iii',
    lcNumber: 123,
    order: 17,
    title: '买卖股票的最佳时机 III',
    stage: 6,
    stageLabel: '六、动态规划与股票系列',
    difficulty: '困难',
    tags: ['LC 123', '状态机DP', '股票系列'],
    ioPattern: '第一行 n，第二行 n 个股价整数；输出最多 2 笔交易的最大利润',
    timeLimitMs: 1500,
    description:
      '给定一个数组 prices，它的第 i 个元素是一支给定股票第 i 天的价格。你最多可以完成两笔交易（不能同时参与多笔交易），输出所能获取的最大利润。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的非负整数 prices[i]。',
    outputFormat: '输出一行一个整数，表示最大利润。',
    constraints: '1 ≤ n ≤ 100000，0 ≤ prices[i] ≤ 100000',
    samples: [
      {
        input: '8\n3 3 5 0 0 3 1 4',
        output: '6',
        explanation: '第 4 天买入(0)第 6 天卖出(3) 赚 3，第 7 天买入(1)第 8 天卖出(4) 赚 3，共 6。',
      },
    ],
    pitfalls: [
      '维护 4 个状态：buy1（第一次买入后最大收益）、sell1（第一次卖出后）、buy2（第二次买入后）、sell2（第二次卖出后）。',
      '初始值：buy1 = buy2 = -prices[0]，sell1 = sell2 = 0。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long p0 = Long.parseLong(st.nextToken());
        long buy1 = -p0, sell1 = 0, buy2 = -p0, sell2 = 0;
        for (int i = 1; i < n; i++) {
            long p = Long.parseLong(st.nextToken());
            buy1 = Math.max(buy1, -p);
            sell1 = Math.max(sell1, buy1 + p);
            buy2 = Math.max(buy2, sell1 - p);
            sell2 = Math.max(sell2, buy2 + p);
        }
        System.out.println(sell2);
    }
}
`,
    solutionNote: '状态机 DP 允许同一天买入再卖出（收益为 0），因此最终 sell2 一定包含了 0 次、1 次、2 次交易的最优解。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '8\n3 3 5 0 0 3 1 4\n', expected: '6\n' },
      { name: '测试点 #2：仅需 1 笔交易', input: '5\n1 2 3 4 5\n', expected: '4\n' },
      { name: '测试点 #3：持续下跌', input: '5\n7 6 4 3 1\n', expected: '0\n' },
      { name: '测试点 #4：隐藏多波峰选择最优两笔', input: '9\n1 2 4 2 5 7 2 4 9\n', expected: '13\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-188-stock-iv',
    lcNumber: 188,
    order: 18,
    title: '买卖股票的最佳时机 IV',
    stage: 6,
    stageLabel: '六、动态规划与股票系列',
    difficulty: '困难',
    tags: ['LC 188', '状态机DP', '股票系列'],
    ioPattern: '第一行 n k，第二行 n 个股价整数；输出最多 k 笔交易的最大利润',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 prices 和一个整数 k，其中 prices[i] 是某支给定股票第 i 天的价格。你最多可以完成 k 笔交易（不能同时参与多笔交易）。\n\n计算并返回你能获取的最大利润。',
    inputFormat: '第一行两个整数 n 和 k（1 ≤ n ≤ 10000，0 ≤ k ≤ 1000）。\n第二行 n 个用空格分隔的非负整数 prices[i]。',
    outputFormat: '输出一行一个整数，表示最大利润。',
    constraints: '1 ≤ n ≤ 10000，0 ≤ k ≤ 1000，0 ≤ prices[i] ≤ 10000',
    samples: [
      {
        input: '6 2\n3 2 6 5 0 3',
        output: '7',
      },
    ],
    pitfalls: [
      '当 k == 0 时直接输出 0；当 k >= n / 2 时退化为 LC 122（不限次数贪心），能省去大量内存和时间！',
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
        st = new StringTokenizer(br.readLine());
        long[] prices = new long[n];
        for (int i = 0; i < n; i++) prices[i] = Long.parseLong(st.nextToken());

        if (k == 0 || n <= 1) {
            System.out.println(0);
            return;
        }
        if (k >= n / 2) {
            long profit = 0;
            for (int i = 1; i < n; i++) {
                if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
            }
            System.out.println(profit);
            return;
        }

        long[] buy = new long[k + 1];
        long[] sell = new long[k + 1];
        Arrays.fill(buy, -prices[0]);
        for (int i = 1; i < n; i++) {
            long p = prices[i];
            for (int j = 1; j <= k; j++) {
                buy[j] = Math.max(buy[j], sell[j - 1] - p);
                sell[j] = Math.max(sell[j], buy[j] + p);
            }
        }
        System.out.println(sell[k]);
    }
}
`,
    solutionNote: '将 LC 123 的 buy1/sell1/buy2/sell2 推广到长度 k+1 的数组，一通百通！',
    getTestCases: () => [
      { name: '测试点 #1：样例测试 (k=2)', input: '6 2\n3 2 6 5 0 3\n', expected: '7\n' },
      { name: '测试点 #2：k=0 禁止交易', input: '4 0\n1 5 2 8\n', expected: '0\n' },
      { name: '测试点 #3：k >= n/2 不限次数', input: '6 10\n7 1 5 3 6 4\n', expected: '7\n' },
      { name: '测试点 #4：隐藏三笔交易最优', input: '8 3\n2 4 1 7 2 5 0 6\n', expected: '15\n', hidden: true },
    ],
  },
];
