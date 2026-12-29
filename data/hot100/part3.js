const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写 LeetCode Hot 100 的 ACM 模式完整代码

    }
}
`;

module.exports = [
  {
    id: 'lc-94-inorder-traversal',
    lcNumber: 94,
    order: 36,
    title: '二叉树的中序遍历',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 94', 'TreeNode', '中序遍历', 'DFS/栈'],
    ioPattern: '输入一行层序建树序列（含 null，空树为 null）；输出中序遍历序列或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给定一棵二叉树的层序遍历序列（空节点用 null 表示，若整棵树为空则输入单个 null），请你重建该二叉树并输出它的中序遍历结果（左-根-右）。\n\n如果二叉树为空，请输出 EMPTY。',
    inputFormat: '一行用空格分隔的标记（整数或 null）。空树输入为单个 null。',
    outputFormat: '输出一行，为中序遍历的节点值（用单个空格分隔）；若为空树则输出 EMPTY。',
    constraints: '0 ≤ 节点数 ≤ 10000，-1000 ≤ Node.val ≤ 1000',
    samples: [
      {
        input: '1 null 2 3',
        output: '1 3 2',
      },
      {
        input: 'null',
        output: 'EMPTY',
      },
    ],
    pitfalls: [
      '空树时输入为 null（或空行），建树前务必先判断 tokens[0].equals("null")，避免 Integer.parseInt 报错。',
      '输出为空时按题目要求打印 EMPTY，而不是空行。',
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
        if (tokens.length == 0 || tokens[0].isEmpty() || "null".equals(tokens[0])) {
            return null;
        }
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

    static void inorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        inorder(node.left, res);
        res.add(node.val);
        inorder(node.right, res);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null || line.trim().isEmpty()) {
            System.out.println("EMPTY");
            return;
        }
        TreeNode root = build(line.trim().split("\\\\s+"));
        if (root == null) {
            System.out.println("EMPTY");
            return;
        }
        List<Integer> res = new ArrayList<>();
        inorder(root, res);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '标准队列层序建树 + 递归中序遍历，注意单独处理空树输出 EMPTY。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '1 null 2 3\n', expected: '1 3 2\n' },
      { name: '测试点 #2：空树', input: 'null\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：单节点', input: '42\n', expected: '42\n' },
      { name: '测试点 #4：满二叉树', input: '4 2 6 1 3 5 7\n', expected: '1 2 3 4 5 6 7\n', hidden: true },
    ],
  },
  {
    id: 'lc-104-max-depth',
    lcNumber: 104,
    order: 37,
    title: '二叉树的最大深度',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 104', 'TreeNode', '递归DFS'],
    ioPattern: '输入一行层序建树序列（含 null）；输出最大深度整数',
    timeLimitMs: 1500,
    description:
      '给定一棵二叉树的层序序列（空节点用 null 表示），请你重建该二叉树并求其最大深度。\n\n二叉树的最大深度是指从根节点到最远叶子节点的最长路径上的节点数。',
    inputFormat: '一行用空格分隔的标记（整数或 null）。空树输入为单个 null。',
    outputFormat: '输出一行一个整数，表示二叉树的最大深度。',
    constraints: '0 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '3 9 20 null null 15 7',
        output: '3',
      },
    ],
    pitfalls: [
      '空树的最大深度为 0，单节点的最大深度为 1。',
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
        if (tokens.length == 0 || tokens[0].isEmpty() || "null".equals(tokens[0])) {
            return null;
        }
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

    static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null || line.trim().isEmpty()) {
            System.out.println(0);
            return;
        }
        TreeNode root = build(line.trim().split("\\\\s+"));
        System.out.println(maxDepth(root));
    }
}
`,
    solutionNote: '自底向上递归：maxDepth(root) = 1 + max(maxDepth(left), maxDepth(right))。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 9 20 null null 15 7\n', expected: '3\n' },
      { name: '测试点 #2：空树', input: 'null\n', expected: '0\n' },
      { name: '测试点 #3：两节点', input: '1 null 2\n', expected: '2\n' },
      { name: '测试点 #4：链状斜树', input: '1 2 null 3 null 4 null 5\n', expected: '5\n', hidden: true },
    ],
  },
  {
    id: 'lc-226-invert-tree',
    lcNumber: 226,
    order: 38,
    title: '翻转二叉树',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 226', 'TreeNode', '递归/BFS'],
    ioPattern: '输入层序序列（含 null）；翻转后输出前序遍历结果',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列（含 null），请你重建这棵二叉树，将其左右子树完全翻转，然后输出翻转后二叉树的前序遍历结果（节点值之间用单个空格分隔）。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行，表示翻转后二叉树的前序遍历结果。',
    constraints: '1 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '4 2 7 1 3 6 9',
        output: '4 7 9 6 2 3 1',
      },
    ],
    pitfalls: [
      '翻转后输出的是「前序遍历」（根-左-右），不是层序遍历，注意审题！',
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

    static TreeNode invert(TreeNode root) {
        if (root == null) return null;
        TreeNode tmp = root.left;
        root.left = invert(root.right);
        root.right = invert(tmp);
        return root;
    }

    static void preorder(TreeNode node, List<Integer> out) {
        if (node == null) return;
        out.add(node.val);
        preorder(node.left, out);
        preorder(node.right, out);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = invert(build(tokens));
        List<Integer> res = new ArrayList<>();
        preorder(root, res);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '建树模板完全复用，递归交换左右子树后前序输出。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4 2 7 1 3 6 9\n', expected: '4 7 9 6 2 3 1\n' },
      { name: '测试点 #2：单节点', input: '10\n', expected: '10\n' },
      { name: '测试点 #3：含空子树', input: '1 2 null 3\n', expected: '1 2 3\n' },
      { name: '测试点 #4：不对称树', input: '1 2 3 null 4 5\n', expected: '1 3 5 2 4\n', hidden: true },
    ],
  },
  {
    id: 'lc-101-symmetric-tree',
    lcNumber: 101,
    order: 39,
    title: '对称二叉树',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 101', 'TreeNode', '镜像递归'],
    ioPattern: '输入一行层序建树序列（含 null）；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列（空节点用 null 表示），请你重建该二叉树并检查它是否轴对称。\n\n若轴对称输出 true，否则输出 false。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行，为 true 或 false。',
    constraints: '1 ≤ 节点数 ≤ 10000，-100 ≤ Node.val ≤ 100',
    samples: [
      {
        input: '1 2 2 3 4 4 3',
        output: 'true',
      },
      {
        input: '1 2 2 null 3 null 3',
        output: 'false',
      },
    ],
    pitfalls: [
      '对称比较的是左子树的左孩子与右子树的右孩子（外侧），以及左子树的右孩子与右子树的左孩子（内侧）。',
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
        if (tokens.length == 0 || tokens[0].isEmpty() || "null".equals(tokens[0])) {
            return null;
        }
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

    static boolean isMirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null || a.val != b.val) return false;
        return isMirror(a.left, b.right) && isMirror(a.right, b.left);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);
        System.out.println(root == null || isMirror(root.left, root.right));
    }
}
`,
    solutionNote: '双指针递归 isMirror(a, b)，同步向下校验外侧与内侧子树。',
    getTestCases: () => [
      { name: '测试点 #1：对称样例', input: '1 2 2 3 4 4 3\n', expected: 'true\n' },
      { name: '测试点 #2：不对称样例', input: '1 2 2 null 3 null 3\n', expected: 'false\n' },
      { name: '测试点 #3：单节点', input: '1\n', expected: 'true\n' },
      { name: '测试点 #4：结构对称但值不同', input: '1 2 2 3 4 5 3\n', expected: 'false\n', hidden: true },
    ],
  },
  {
    id: 'lc-543-diameter-of-binary-tree',
    lcNumber: 543,
    order: 40,
    title: '二叉树的直径',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 543', 'TreeNode', '后序DFS'],
    ioPattern: '输入一行层序建树序列（含 null）；输出直径（边数）',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列（空节点用 null 表示），请你重建该二叉树并返回它的直径。\n\n二叉树的直径是指树中任意两个节点之间最长路径的长度（以边数计）。这条路径可能经过也可能不经过根节点 root。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行一个整数，表示二叉树的直径（边数）。',
    constraints: '1 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '1 2 3 4 5',
        output: '3',
        explanation: '最长路径为 4 -> 2 -> 1 -> 3 或 5 -> 2 -> 1 -> 3，共 3 条边。',
      },
    ],
    pitfalls: [
      '直径计算的是「边数」而不是「节点数」：经过当前节点的最长路径边数等于 leftDepth + rightDepth。',
      '最长路径不一定经过整棵树的根节点，必须在每个节点处更新全局最大值。',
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

    static int ans = 0;

    static int depth(TreeNode node) {
        if (node == null) return 0;
        int l = depth(node.left);
        int r = depth(node.right);
        ans = Math.max(ans, l + r);
        return 1 + Math.max(l, r);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);
        depth(root);
        System.out.println(ans);
    }
}
`,
    solutionNote: '在求子树深度的后序 DFS 过程中顺便用 l + r 更新全局直径 ans，时间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '1 2 3 4 5\n', expected: '3\n' },
      { name: '测试点 #2：单节点', input: '1\n', expected: '0\n' },
      { name: '测试点 #3：两节点', input: '1 2\n', expected: '1\n' },
      { name: '测试点 #4：直径不经过根节点', input: '1 2 null 3 4 5 null null 6\n', expected: '4\n', hidden: true },
    ],
  },
  {
    id: 'lc-102-level-order',
    lcNumber: 102,
    order: 41,
    title: '二叉树的层序遍历',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 102', 'TreeNode', 'BFS分层'],
    ioPattern: '输入一行层序建树序列（含 null）；逐层输出，每层占一行',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序输入序列（用 null 表示空节点），请你重建该二叉树，并按层输出节点值（每一层占一行，同层节点值之间用单个空格分隔）。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证第一个标记为整数。',
    outputFormat: '共输出 H 行（H 为树高），第 i 行输出第 i 层从左到右的所有节点值。',
    constraints: '1 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '3 9 20 null null 15 7',
        output: '3\n9 20\n15 7',
      },
    ],
    pitfalls: [
      'BFS 分层输出的关键：每层开始前记录 int sz = q.size(); 然后只 poll 当前层的 sz 个节点。',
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

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);

        StringBuilder sb = new StringBuilder();
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                TreeNode cur = q.poll();
                if (i > 0) sb.append(' ');
                sb.append(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote: '队列建树 + 队列分层遍历，一题练熟两套 BFS 模板。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 9 20 null null 15 7\n', expected: '3\n9 20\n15 7\n' },
      { name: '测试点 #2：单节点', input: '1\n', expected: '1\n' },
      { name: '测试点 #3：斜树', input: '1 null 2 null 3\n', expected: '1\n2\n3\n' },
      { name: '测试点 #4：不对称多叉结构', input: '1 2 3 4 null null 5\n', expected: '1\n2 3\n4 5\n', hidden: true },
    ],
  },
  {
    id: 'lc-108-sorted-array-to-bst',
    lcNumber: 108,
    order: 42,
    title: '将有序数组转换为二叉搜索树',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '简单',
    tags: ['LC 108', 'BST', '分治递归'],
    ioPattern: '第一行 n，第二行 n 个升序整数；按 mid=(l+r)/2 建树并输出前序遍历',
    timeLimitMs: 1500,
    description:
      '给你一个严格升序排列的整数数组 nums，请你将其转换为一棵高度平衡的二叉搜索树（BST）。\n\n为了保证输出唯一，规定每次递归划分区间 [l, r] 时，均选取中间偏左的位置 mid = (l + r) / 2（向下取整）作为当前子树的根节点。请输出构造完成后 BST 的前序遍历结果。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 10000）。\n第二行 n 个用空格分隔的严格升序整数。',
    outputFormat: '输出一行 n 个用单个空格分隔的整数，表示所构造 BST 的前序遍历序列。',
    constraints: '1 ≤ n ≤ 10000，-10^5 ≤ nums[i] ≤ 10^5',
    samples: [
      {
        input: '5\n-10 -3 0 5 9',
        output: '0 -10 -3 5 9',
        explanation: 'mid=2 选 0 为根；左半 [-10,-3] 选 -10 为根、-3 为右子；右半 [5,9] 选 5 为根、9 为右子。',
      },
    ],
    pitfalls: [
      '必须严格使用 mid = (l + r) / 2（或 l + (r - l) / 2），如果选 (l + r + 1) / 2 会导致前序序列与期望不一致！',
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

    static TreeNode buildBST(int[] nums, int l, int r) {
        if (l > r) return null;
        int mid = l + (r - l) / 2;
        TreeNode root = new TreeNode(nums[mid]);
        root.left = buildBST(nums, l, mid - 1);
        root.right = buildBST(nums, mid + 1, r);
        return root;
    }

    static void preorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        res.add(node.val);
        preorder(node.left, res);
        preorder(node.right, res);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        TreeNode root = buildBST(nums, 0, n - 1);
        List<Integer> res = new ArrayList<>();
        preorder(root, res);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '分治选区间中点 mid = l + (r - l) / 2 作为根，递归构建左右子树，时间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n-10 -3 0 5 9\n', expected: '0 -10 -3 5 9\n' },
      { name: '测试点 #2：两元素', input: '2\n1 3\n', expected: '1 3\n' },
      { name: '测试点 #3：单元素', input: '1\n7\n', expected: '7\n' },
      { name: '测试点 #4：7个元素满树', input: '7\n1 2 3 4 5 6 7\n', expected: '4 2 1 3 6 5 7\n', hidden: true },
    ],
  },
  {
    id: 'lc-98-validate-bst',
    lcNumber: 98,
    order: 43,
    title: '验证二叉搜索树',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 98', 'BST', '上下界DFS', 'long防溢出'],
    ioPattern: '输入一行层序建树序列（含 null）；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列（空节点用 null 表示），请你重建该二叉树并判断其是否是一个有效的二叉搜索树（BST）。\n\n有效 BST 需满足：左子树所有节点值严格小于当前节点值，右子树所有节点值严格大于当前节点值，且左右子树本身也是有效 BST。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行，为 true 或 false。',
    constraints: '1 ≤ 节点数 ≤ 10000，-2^31 ≤ Node.val ≤ 2^31 - 1',
    samples: [
      {
        input: '2 1 3',
        output: 'true',
      },
      {
        input: '5 1 4 null null 3 6',
        output: 'false',
      },
    ],
    pitfalls: [
      '不能只比较父子节点！必须把开区间 (low, high) 一路向下传递。',
      '节点值可能取到 Integer.MIN_VALUE (-2147483648) 或 Integer.MAX_VALUE (2147483647)，上下界必须用 long（Long.MIN_VALUE / Long.MAX_VALUE）！',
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

    static boolean isValid(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return isValid(node.left, low, node.val) && isValid(node.right, node.val, high);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);
        System.out.println(isValid(root, Long.MIN_VALUE, Long.MAX_VALUE));
    }
}
`,
    solutionNote: '带 long 开区间上下界 (low, high) 的前序递归校验，完美覆盖 int 极值边界。',
    getTestCases: () => [
      { name: '测试点 #1：合法样例', input: '2 1 3\n', expected: 'true\n' },
      { name: '测试点 #2：非法样例', input: '5 1 4 null null 3 6\n', expected: 'false\n' },
      { name: '测试点 #3：int 极值边界', input: '2147483647 -2147483648\n', expected: 'true\n' },
      { name: '测试点 #4：跨层违背 BST', input: '5 4 6 null null 3 7\n', expected: 'false\n', hidden: true },
    ],
  },
  {
    id: 'lc-230-kth-smallest-bst',
    lcNumber: 230,
    order: 44,
    title: '二叉搜索树中第 K 小的元素',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 230', 'BST', '中序遍历'],
    ioPattern: '第一行层序建树序列，第二行整数 k；输出第 k 小的节点值',
    timeLimitMs: 1500,
    description:
      '给定一棵二叉搜索树（BST）的层序序列和一个正整数 k（1-indexed），请你重建该 BST 并找出其中第 k 小的元素值。',
    inputFormat: '第一行用空格分隔的层序序列（整数或 null）。\n第二行一个整数 k（1 ≤ k ≤ 节点数）。',
    outputFormat: '输出一行一个整数，表示第 k 小的节点值。',
    constraints: '1 ≤ k ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '3 1 4 null 2\n1',
        output: '1',
      },
      {
        input: '5 3 6 2 4 null null 1\n3',
        output: '3',
      },
    ],
    pitfalls: [
      'BST 的中序遍历即严格升序序列，用迭代栈或带计数的递归在访问到第 k 个节点时立即提前终止即可。',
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

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        int k = Integer.parseInt(br.readLine().trim());
        TreeNode root = build(tokens);

        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !stack.isEmpty()) {
            while (cur != null) {
                stack.push(cur);
                cur = cur.left;
            }
            cur = stack.pop();
            if (--k == 0) {
                System.out.println(cur.val);
                return;
            }
            cur = cur.right;
        }
    }
}
`,
    solutionNote: '显式栈迭代中序遍历，弹栈第 k 次直接输出并退出，时间 O(H + k)。',
    getTestCases: () => [
      { name: '测试点 #1：样例 1', input: '3 1 4 null 2\n1\n', expected: '1\n' },
      { name: '测试点 #2：样例 2', input: '5 3 6 2 4 null null 1\n3\n', expected: '3\n' },
      { name: '测试点 #3：最大元素', input: '4 2 6 1 3 5 7\n7\n', expected: '7\n' },
      { name: '测试点 #4：单节点', input: '99\n1\n', expected: '99\n', hidden: true },
    ],
  },
  {
    id: 'lc-199-right-side-view',
    lcNumber: 199,
    order: 45,
    title: '二叉树的右视图',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 199', 'TreeNode', 'BFS/DFS'],
    ioPattern: '输入一行层序建树序列（含 null）；输出右视图节点值（空格分隔）',
    timeLimitMs: 1500,
    description:
      '给定一棵二叉树的层序序列，想象自己站在它的右侧，按照从顶部到底部的顺序，输出从右侧所能看到的节点值（即每一层最右侧的节点值）。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行，从上到下依次输出每层最右侧的节点值，用单个空格分隔。',
    constraints: '1 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '1 2 3 null 5 null 4',
        output: '1 3 4',
      },
    ],
    pitfalls: [
      '不要误以为「一直往右走」就是右视图！当右子树较浅而左子树更深时，深层能看到的是左子树里的节点。',
      '层序 BFS 每层取 i == sz - 1 的最后一个节点，逻辑最稳妥。',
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

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);

        StringBuilder sb = new StringBuilder();
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        boolean first = true;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                TreeNode cur = q.poll();
                if (i == sz - 1) {
                    if (!first) sb.append(' ');
                    sb.append(cur.val);
                    first = false;
                }
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: 'BFS 按层遍历，每层只记录最后一个出队节点（i == sz - 1）的值。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '1 2 3 null 5 null 4\n', expected: '1 3 4\n' },
      { name: '测试点 #2：左子树更深露出', input: '1 2 3 4 null null null 5\n', expected: '1 3 4 5\n' },
      { name: '测试点 #3：只有左链', input: '1 2 null 3\n', expected: '1 2 3\n' },
      { name: '测试点 #4：单节点', input: '7\n', expected: '7\n', hidden: true },
    ],
  },
  {
    id: 'lc-114-flatten-binary-tree',
    lcNumber: 114,
    order: 46,
    title: '二叉树展开为链表',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 114', 'TreeNode', '前序展开', 'Morris思想'],
    ioPattern: '输入一行层序建树序列（含 null）；原地展开为右斜单链表并顺序输出',
    timeLimitMs: 1500,
    description:
      '给你一棵二叉树的层序序列，请你重建该二叉树并将其展开为一个单链表：\n- 展开后的单链表同样使用 TreeNode，其中 right 子指针指向链表中的下一个节点，而左子指针始终为 null。\n- 展开后的单链表应该与二叉树「先序遍历」顺序相同。\n\n请沿展开后链表的 right 指针依次输出所有节点值（用单个空格分隔）。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行，按展开后链表的顺序输出所有节点值，用单个空格分隔。',
    constraints: '1 ≤ 节点数 ≤ 10000',
    samples: [
      {
        input: '1 2 5 3 4 null 6',
        output: '1 2 3 4 5 6',
      },
    ],
    pitfalls: [
      '使用 O(1) 额外空间的 Morris 展开法时，记得把 cur.left 置为 null，否则就不是合法的单链表。',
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

    static void flatten(TreeNode root) {
        TreeNode cur = root;
        while (cur != null) {
            if (cur.left != null) {
                TreeNode prev = cur.left;
                while (prev.right != null) prev = prev.right;
                prev.right = cur.right;
                cur.right = cur.left;
                cur.left = null;
            }
            cur = cur.right;
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);
        flatten(root);

        StringBuilder sb = new StringBuilder();
        TreeNode cur = root;
        while (cur != null) {
            if (cur != root) sb.append(' ');
            sb.append(cur.val);
            cur = cur.right;
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '将右子树接到左子树最右节点之后，再将左子树移到右边并置空 left，O(1) 额外空间原地展开。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '1 2 5 3 4 null 6\n', expected: '1 2 3 4 5 6\n' },
      { name: '测试点 #2：单节点', input: '0\n', expected: '0\n' },
      { name: '测试点 #3：纯左斜树', input: '1 2 null 3 null 4\n', expected: '1 2 3 4\n' },
      { name: '测试点 #4：左右交错', input: '1 2 3 null 4 5 null\n', expected: '1 2 4 3 5\n', hidden: true },
    ],
  },
  {
    id: 'lc-105-build-tree-pre-in',
    lcNumber: 105,
    order: 47,
    title: '从前序与中序遍历序列构造二叉树',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 105', 'TreeNode', '哈希表', '分治构造'],
    ioPattern: '第一行 n，第二行前序序列，第三行中序序列；输出后序遍历序列',
    timeLimitMs: 1500,
    description:
      '给定两个整数数组 preorder 和 inorder，其中 preorder 是某棵二叉树的先序遍历，inorder 是同一棵树的中序遍历（所有节点值互不相同）。\n\n请你构造出这棵二叉树，并输出它的「后序遍历」序列（左-右-根，用单个空格分隔）。',
    inputFormat:
      '第一行一个整数 n（1 ≤ n ≤ 10000）。\n第二行 n 个整数，表示先序遍历序列 preorder。\n第三行 n 个整数，表示中序遍历序列 inorder。',
    outputFormat: '输出一行 n 个整数，表示重建二叉树的后序遍历序列。',
    constraints: '1 ≤ n ≤ 10000，节点值互不相同',
    samples: [
      {
        input: '5\n3 9 20 15 7\n9 3 15 20 7',
        output: '9 15 7 20 3',
      },
    ],
    pitfalls: [
      '一定要用 HashMap 预处理中序数组的值到下标的映射，否则每次线性查找会退化到 O(n^2)。',
      '左子树节点个数 leftSize = inRoot - inL，前序左区间为 [preL + 1, preL + leftSize]，切勿算错边界。',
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

    static int[] pre;
    static Map<Integer, Integer> inPos = new HashMap<>();

    static TreeNode build(int preL, int preR, int inL, int inR) {
        if (preL > preR) return null;
        int rootVal = pre[preL];
        int inRoot = inPos.get(rootVal);
        int leftSize = inRoot - inL;
        TreeNode root = new TreeNode(rootVal);
        root.left = build(preL + 1, preL + leftSize, inL, inRoot - 1);
        root.right = build(preL + leftSize + 1, preR, inRoot + 1, inR);
        return root;
    }

    static void postorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        postorder(node.left, res);
        postorder(node.right, res);
        res.add(node.val);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        pre = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) pre[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            inPos.put(Integer.parseInt(st.nextToken()), i);
        }

        TreeNode root = build(0, n - 1, 0, n - 1);
        List<Integer> res = new ArrayList<>();
        postorder(root, res);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '哈希表 O(1) 定位根节点在中序数组中的位置，分治建树后做后序遍历，整体 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n3 9 20 15 7\n9 3 15 20 7\n', expected: '9 15 7 20 3\n' },
      { name: '测试点 #2：单节点', input: '1\n-1\n-1\n', expected: '-1\n' },
      { name: '测试点 #3：左斜树', input: '4\n1 2 3 4\n4 3 2 1\n', expected: '4 3 2 1\n' },
      { name: '测试点 #4：满二叉树', input: '7\n1 2 4 5 3 6 7\n4 2 5 1 6 3 7\n', expected: '4 5 2 6 7 3 1\n', hidden: true },
    ],
  },
  {
    id: 'lc-437-path-sum-iii',
    lcNumber: 437,
    order: 48,
    title: '路径总和 III',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 437', 'TreeNode', '前缀和', 'DFS回溯'],
    ioPattern: '第一行层序建树序列，第二行整数 targetSum；输出满足条件的向下路径条数',
    timeLimitMs: 1500,
    description:
      '给定一棵二叉树的层序序列和一个整数 targetSum，求该二叉树里节点值之和等于 targetSum 的路径的数目。\n\n路径不需要从根节点开始，也不需要在叶子节点结束，但是路径方向必须是向下的（只能从父节点到子节点）。',
    inputFormat: '第一行用空格分隔的层序序列（整数或 null）。\n第二行一个整数 targetSum（可能较大，建议用 long 读入）。',
    outputFormat: '输出一行一个整数，表示满足条件的路径总数。',
    constraints: '1 ≤ 节点数 ≤ 10000，-10^9 ≤ Node.val, targetSum ≤ 10^9',
    samples: [
      {
        input: '10 5 -3 3 2 null 11 3 -2 null 1\n8',
        output: '3',
        explanation: '和为 8 的路径有 5->3、5->2->1、-3->11，共 3 条。',
      },
    ],
    pitfalls: [
      '路径和极易超过 int 范围，前缀和与 targetSum 必须全部使用 long！',
      'DFS 离开当前节点时必须对 prefixMap 中的计数减 1（回溯），避免兄弟子树互相污染。',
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
        if (tokens.length == 0 || tokens[0].isEmpty() || "null".equals(tokens[0])) {
            return null;
        }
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

    static Map<Long, Integer> prefix = new HashMap<>();
    static long target;

    static long dfs(TreeNode node, long curSum) {
        if (node == null) return 0;
        curSum += node.val;
        long cnt = prefix.getOrDefault(curSum - target, 0);
        prefix.put(curSum, prefix.getOrDefault(curSum, 0) + 1);
        cnt += dfs(node.left, curSum);
        cnt += dfs(node.right, curSum);
        prefix.put(curSum, prefix.get(curSum) - 1);
        return cnt;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        target = Long.parseLong(br.readLine().trim());
        TreeNode root = build(tokens);
        prefix.put(0L, 1);
        System.out.println(dfs(root, 0L));
    }
}
`,
    solutionNote: '树上前缀和 + HashMap 回溯，与「和为 K 的子数组」思想完全同源，时间复杂度 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '10 5 -3 3 2 null 11 3 -2 null 1\n8\n', expected: '3\n' },
      { name: '测试点 #2：经典示例 2', input: '5 4 8 11 null 13 4 7 2 null null 5 1\n22\n', expected: '3\n' },
      { name: '测试点 #3：全 0 与目标 0', input: '0 0 0\n0\n', expected: '5\n' },
      { name: '测试点 #4：大数防溢出', input: '1000000000 1000000000 null 294967296 null 1000000000 null 1000000000 null 1000000000\n0\n', expected: '0\n', hidden: true },
    ],
  },
  {
    id: 'lc-236-lca',
    lcNumber: 236,
    order: 49,
    title: '二叉树的最近公共祖先',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '中等',
    tags: ['LC 236', 'TreeNode', '后序DFS'],
    ioPattern: '第一行层序建树序列，第二行两个目标节点值 p 和 q；输出 LCA 节点值',
    timeLimitMs: 1500,
    description:
      '给定一棵所有节点值互不相同的二叉树（以层序序列给出），以及树中两个指定节点的值 p 和 q，请你找到该树中这两个指定节点的最近公共祖先（LCA），并输出其节点值。',
    inputFormat:
      '第一行用空格分隔的层序序列（整数或 null）。\n第二行两个整数 p 和 q，保证均存在于树中。',
    outputFormat: '输出一行一个整数，表示 p 和 q 的最近公共祖先节点值。',
    constraints: '2 ≤ 节点数 ≤ 10000，所有节点值互不相同。',
    samples: [
      {
        input: '3 5 1 6 2 0 8 null null 7 4\n5 1',
        output: '3',
      },
      {
        input: '3 5 1 6 2 0 8 null null 7 4\n5 4',
        output: '5',
      },
    ],
    pitfalls: [
      'ACM 输入里给的是节点值 p 和 q，而不是节点指针！递归时直接判断 root.val == p || root.val == q 即可。',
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

    static TreeNode lca(TreeNode root, int p, int q) {
        if (root == null || root.val == p || root.val == q) return root;
        TreeNode left = lca(root.left, p, q);
        TreeNode right = lca(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        StringTokenizer st = new StringTokenizer(br.readLine());
        int p = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        TreeNode root = build(tokens);
        System.out.println(lca(root, p, q).val);
    }
}
`,
    solutionNote: '所有节点值唯一时，直接传 int p, int q 给 lca() 比先找 TreeNode 引用更简洁。',
    getTestCases: () => [
      { name: '测试点 #1：样例 1 (5 和 1)', input: '3 5 1 6 2 0 8 null null 7 4\n5 1\n', expected: '3\n' },
      { name: '测试点 #2：样例 2 (祖先关系 5 和 4)', input: '3 5 1 6 2 0 8 null null 7 4\n5 4\n', expected: '5\n' },
      { name: '测试点 #3：同子树深层节点', input: '3 5 1 6 2 0 8 null null 7 4\n6 4\n', expected: '5\n' },
      { name: '测试点 #4：两节点树', input: '1 2\n1 2\n', expected: '1\n', hidden: true },
    ],
  },
  {
    id: 'lc-124-max-path-sum',
    lcNumber: 124,
    order: 50,
    title: '二叉树中的最大路径和',
    stage: 8,
    stageLabel: '八、二叉树',
    difficulty: '困难',
    tags: ['LC 124', 'TreeNode', '树形DP', '后序DFS'],
    ioPattern: '输入一行层序建树序列（含 null 与负数）；输出最大路径和',
    timeLimitMs: 1500,
    description:
      '二叉树中的「路径」被定义为一条节点序列，序列中每对相邻节点之间都存在一条边。同一个节点在一条路径序列中至多出现一次。该路径至少包含一个节点，且不一定经过根节点。\n\n给定一棵二叉树的层序序列（可能包含负数），请你计算并输出其最大路径和。',
    inputFormat: '一行用空格分隔的标记（整数或 null），保证根节点非空。',
    outputFormat: '输出一行一个整数，表示二叉树中的最大路径和。',
    constraints: '1 ≤ 节点数 ≤ 10000，-1000 ≤ Node.val ≤ 1000',
    samples: [
      {
        input: '-10 9 20 null null 15 7',
        output: '42',
        explanation: '最优路径是 15 -> 20 -> 7，路径和为 15 + 20 + 7 = 42。',
      },
    ],
    pitfalls: [
      '整棵树可能全是负数，全局答案 maxSum 必须初始化为 Integer.MIN_VALUE（或 Long.MIN_VALUE），绝不能初始化为 0！',
      '子节点对父节点的最大单边贡献若为负，则直接舍弃（取 Math.max(0, dfs(child))）。',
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

    static int maxSum = Integer.MIN_VALUE;

    static int maxGain(TreeNode node) {
        if (node == null) return 0;
        int leftGain = Math.max(0, maxGain(node.left));
        int rightGain = Math.max(0, maxGain(node.right));
        maxSum = Math.max(maxSum, node.val + leftGain + rightGain);
        return node.val + Math.max(leftGain, rightGain);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] tokens = br.readLine().trim().split("\\\\s+");
        TreeNode root = build(tokens);
        maxGain(root);
        System.out.println(maxSum);
    }
}
`,
    solutionNote: '后序树形 DP：向上返回单边最大贡献，同时在当前节点处用 val + leftGain + rightGain 更新全局最大路径和。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '-10 9 20 null null 15 7\n', expected: '42\n' },
      { name: '测试点 #2：全负数树', input: '-3 -2 -1\n', expected: '-1\n' },
      { name: '测试点 #3：简单正数树', input: '1 2 3\n', expected: '6\n' },
      { name: '测试点 #4：跨越中间节点最优', input: '5 4 8 11 null 13 4 7 2 null null null 1\n', expected: '48\n', hidden: true },
    ],
  },
];
