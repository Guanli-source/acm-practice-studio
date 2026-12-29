const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写 LeetCode Hot 100 的 ACM 模式完整代码

    }
}
`;

module.exports = [
  // ==================== Stage 14: 十四、贪心算法 ====================
  {
    id: 'lc-121-best-time-to-buy-and-sell-stock',
    lcNumber: 121,
    order: 77,
    title: '买卖股票的最佳时机',
    stage: 14,
    stageLabel: '十四、贪心算法',
    difficulty: '简单',
    tags: ['LC 121', '贪心', '数组'],
    ioPattern: '第一行 n，第二行 n 个股价整数；输出最大利润',
    timeLimitMs: 1500,
    description:
      '给定一个数组 prices，它的第 i 个元素 prices[i] 表示一支给定股票第 i 天的价格。\n\n你只能选择某一天买入这只股票，并选择在未来的某一个不同的日子卖出该股票。设计一个算法来计算你所能获取的最大利润。如果你不能获取任何利润，返回 0。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的非负整数 prices[i]。',
    outputFormat: '输出一行一个整数，表示可以获得的最大利润。',
    constraints: '1 ≤ n ≤ 100000\n0 ≤ prices[i] ≤ 10^4',
    samples: [
      {
        input: '6\n7 1 5 3 6 4',
        output: '5',
        explanation: '在第 2 天（股价 = 1）买入，在第 5 天（股价 = 6）卖出，最大利润 = 6 - 1 = 5。',
      },
    ],
    pitfalls: [
      '只能先买后卖，因此遍历时动态维护「截至当前的历史最低价」即可，不能直接用全局最大值减最小值。',
      '当价格全程单调不增时，最大利润为 0，而不是负数。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int i = 0; i < n; i++) {
            int p = Integer.parseInt(st.nextToken());
            if (p < minPrice) {
                minPrice = p;
            } else if (p - minPrice > maxProfit) {
                maxProfit = p - minPrice;
            }
        }
        System.out.println(maxProfit);
    }
}
`,
    solutionNote: '一次遍历维护历史最低买入价与最大差值，时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n7 1 5 3 6 4\n', expected: '5\n' },
      { name: '测试点 #2：单调递减无利润', input: '5\n7 6 4 3 1\n', expected: '0\n' },
      { name: '测试点 #3：单天价格', input: '1\n5\n', expected: '0\n' },
      { name: '测试点 #4：多次波动取最优', input: '7\n2 4 1 7 5 11 3\n', expected: '10\n', hidden: true },
    ],
  },
  {
    id: 'lc-55-jump-game',
    lcNumber: 55,
    order: 78,
    title: '跳跃游戏',
    stage: 14,
    stageLabel: '十四、贪心算法',
    difficulty: '中等',
    tags: ['LC 55', '贪心', '数组'],
    ioPattern: '第一行 n，第二行 n 个非负整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个非负整数数组 nums，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。\n\n判断你是否能够到达最后一个下标，如果可以，输出 true；否则，输出 false。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 10000）。\n第二行 n 个用空格分隔的非负整数 nums[i]。',
    outputFormat: '输出一行，true 或 false。',
    constraints: '1 ≤ n ≤ 10000\n0 ≤ nums[i] ≤ 10^5',
    samples: [
      {
        input: '5\n2 3 1 1 4',
        output: 'true',
        explanation: '可以先跳 1 步，从下标 0 到达下标 1，然后再从下标 1 跳 3 步到达最后一个下标。',
      },
    ],
    pitfalls: [
      '遍历到下标 i 时，必须先判断 i > farthest，如果当前位置已经不可达则直接输出 false。',
      'n = 1 且 nums[0] = 0 时已经在终点，答案是 true。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int farthest = 0;
        for (int i = 0; i < n; i++) {
            int step = Integer.parseInt(st.nextToken());
            if (i > farthest) {
                System.out.println("false");
                return;
            }
            farthest = Math.max(farthest, i + step);
        }
        System.out.println("true");
    }
}
`,
    solutionNote: '贪心维护当前能到达的最远下标 farthest，若某个位置超出 farthest 则不可达，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例可达', input: '5\n2 3 1 1 4\n', expected: 'true\n' },
      { name: '测试点 #2：遇到 0 阻断', input: '5\n3 2 1 0 4\n', expected: 'false\n' },
      { name: '测试点 #3：单元素边界', input: '1\n0\n', expected: 'true\n' },
      { name: '测试点 #4：连续 0 不可达', input: '4\n2 0 0 0\n', expected: 'false\n', hidden: true },
    ],
  },
  {
    id: 'lc-45-jump-game-ii',
    lcNumber: 45,
    order: 79,
    title: '跳跃游戏 II',
    stage: 14,
    stageLabel: '十四、贪心算法',
    difficulty: '中等',
    tags: ['LC 45', '贪心', '数组'],
    ioPattern: '第一行 n，第二行 n 个非负整数；输出到达终点的最少跳跃次数',
    timeLimitMs: 1500,
    description:
      '给定一个长度为 n 的 0 索引整数数组 nums。初始位置为 nums[0]。每个元素 nums[i] 表示从索引 i 向前跳转的最大长度。\n\n返回到达 nums[n - 1] 的最小跳跃次数。题目保证总是可以到达 nums[n - 1]。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 10000）。\n第二行 n 个用空格分隔的非负整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示到达最后一个位置的最少跳跃次数。',
    constraints: '1 ≤ n ≤ 10000\n0 ≤ nums[i] ≤ 1000\n保证可以到达 nums[n - 1]',
    samples: [
      {
        input: '5\n2 3 1 1 4',
        output: '2',
        explanation: '跳到最后一个位置的最小跳跃数是 2：从下标 0 跳到下标 1，然后跳 3 步到达最后一个位置。',
      },
    ],
    pitfalls: [
      '循环上界是 i < n - 1 而不是 i < n，否则当 curEnd 恰好落在 n - 1 时会多算一次跳跃。',
      'n = 1 时不需要跳跃，直接输出 0。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int jumps = 0;
        int curEnd = 0;
        int farthest = 0;
        for (int i = 0; i < n - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == curEnd) {
                jumps++;
                curEnd = farthest;
            }
        }
        System.out.println(jumps);
    }
}
`,
    solutionNote: '按层（BFS 思想的贪心）维护当前步数能覆盖的右边界 curEnd 和下一步最远边界 farthest，时间 O(n)，空间 O(1)（不含输入数组）。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n2 3 1 1 4\n', expected: '2\n' },
      { name: '测试点 #2：含 0 的合法路径', input: '5\n2 3 0 1 4\n', expected: '2\n' },
      { name: '测试点 #3：单元素无需跳跃', input: '1\n0\n', expected: '0\n' },
      { name: '测试点 #4：小步多跳', input: '6\n1 2 1 1 1 1\n', expected: '4\n', hidden: true },
    ],
  },
  {
    id: 'lc-763-partition-labels',
    lcNumber: 763,
    order: 80,
    title: '划分字母区间',
    stage: 14,
    stageLabel: '十四、贪心算法',
    difficulty: '中等',
    tags: ['LC 763', '贪心', '双指针', '字符串'],
    ioPattern: '一行小写字母字符串；输出各片段长度（空格分隔）',
    timeLimitMs: 1500,
    description:
      '给你一个字符串 s。我们要把这个字符串划分为尽可能多的片段，同一字母最多出现在一个片段中。\n\n注意，划分结果需要满足：将所有划分结果按顺序连接，得到的字符串仍然是 s。请输出每个字符串片段的长度。',
    inputFormat: '一行一个仅由小写英文字母组成的字符串 s（1 ≤ |s| ≤ 500）。',
    outputFormat: '输出一行若干个整数，表示按顺序划分出的每个片段的长度，用单个空格分隔。',
    constraints: '1 ≤ s.length ≤ 500\ns 仅由小写英文字母组成',
    samples: [
      {
        input: 'ababcbacadefegdehijhklij',
        output: '9 7 8',
        explanation: '划分为 "ababcbaca"、"defegde"、"hijhklij"，长度分别为 9、7、8。',
      },
    ],
    pitfalls: [
      '先预处理每个字母最后一次出现的下标 last[26]，再扫描更新当前片段必须到达的右边界 end。',
      '输出片段长度时注意不要在末尾多打印多余空格。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int n = s.length();
        int[] last = new int[26];
        for (int i = 0; i < n; i++) {
            last[s.charAt(i) - 'a'] = i;
        }
        StringBuilder sb = new StringBuilder();
        int start = 0;
        int end = 0;
        for (int i = 0; i < n; i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(end - start + 1);
                start = end + 1;
            }
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '记录每个字符的最后出现位置，贪心合并区间并在 i == end 时切分，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'ababcbacadefegdehijhklij\n', expected: '9 7 8\n' },
      { name: '测试点 #2：整体不可拆分', input: 'eccbbbbdec\n', expected: '10\n' },
      { name: '测试点 #3：全不重复字符', input: 'abcdef\n', expected: '1 1 1 1 1 1\n' },
      { name: '测试点 #4：首尾字符相同', input: 'aabbccaa\n', expected: '8\n', hidden: true },
    ],
  },

  // ==================== Stage 15: 十五、动态规划 ====================
  {
    id: 'lc-70-climbing-stairs',
    lcNumber: 70,
    order: 81,
    title: '爬楼梯',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '简单',
    tags: ['LC 70', '动态规划', '滚动数组'],
    ioPattern: '输入一行整数 n；输出爬到楼顶的方法数',
    timeLimitMs: 1500,
    description:
      '假设你正在爬楼梯。需要 n 阶你才能到达楼顶。\n\n每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶呢？',
    inputFormat: '一行一个正整数 n（1 ≤ n ≤ 45）。',
    outputFormat: '输出一行一个整数，表示不同的爬楼梯方法总数。',
    constraints: '1 ≤ n ≤ 45',
    samples: [
      {
        input: '3',
        output: '3',
        explanation: '有三种方法：1+1+1、1+2、2+1。',
      },
    ],
    pitfalls: [
      '不要用朴素递归，n = 45 时指数级复杂度必然超时。',
      '使用滚动变量即可 O(1) 空间求解，若 n 更大建议用 long 防止溢出。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        long a = 1;
        long b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
`,
    solutionNote: '状态转移 dp[i] = dp[i - 1] + dp[i - 2]，滚动变量优化后时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：n = 2', input: '2\n', expected: '2\n' },
      { name: '测试点 #2：样例 n = 3', input: '3\n', expected: '3\n' },
      { name: '测试点 #3：边界 n = 1', input: '1\n', expected: '1\n' },
      { name: '测试点 #4：最大数据 n = 45', input: '45\n', expected: '1836311903\n', hidden: true },
    ],
  },
  {
    id: 'lc-118-pascals-triangle',
    lcNumber: 118,
    order: 82,
    title: '杨辉三角',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '简单',
    tags: ['LC 118', '动态规划', '数组'],
    ioPattern: '输入一行整数 numRows；输出 numRows 行，每行元素空格分隔',
    timeLimitMs: 1500,
    description:
      '给定一个非负整数 numRows，生成「杨辉三角」的前 numRows 行。\n\n在「杨辉三角」中，每个数是它左上方和右上方的数的和。',
    inputFormat: '一行一个正整数 numRows（1 ≤ numRows ≤ 30）。',
    outputFormat: '输出 numRows 行，第 i 行（从 1 开始）包含 i 个整数，用单个空格分隔。',
    constraints: '1 ≤ numRows ≤ 30',
    samples: [
      {
        input: '5',
        output: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1',
        explanation: '输出杨辉三角的前 5 行。',
      },
    ],
    pitfalls: [
      '每行末尾不要有多余空格，使用 StringBuilder 统一拼接输出。',
      'numRows ≤ 30 时最大元素约为 C(29, 14) = 77558760，int 足够存放。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int numRows = Integer.parseInt(br.readLine().trim());
        int[][] tri = new int[numRows][];
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < numRows; i++) {
            tri[i] = new int[i + 1];
            tri[i][0] = 1;
            tri[i][i] = 1;
            for (int j = 1; j < i; j++) {
                tri[i][j] = tri[i - 1][j - 1] + tri[i - 1][j];
            }
            for (int j = 0; j <= i; j++) {
                if (j > 0) sb.append(' ');
                sb.append(tri[i][j]);
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '逐行递推 tri[i][j] = tri[i - 1][j - 1] + tri[i - 1][j]，时间复杂度 O(numRows^2)。',
    getTestCases: () => [
      { name: '测试点 #1：样例 numRows = 5', input: '5\n', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n' },
      { name: '测试点 #2：边界 numRows = 1', input: '1\n', expected: '1\n' },
      { name: '测试点 #3：numRows = 3', input: '3\n', expected: '1\n1 1\n1 2 1\n' },
      { name: '测试点 #4：numRows = 6', input: '6\n', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1\n', hidden: true },
    ],
  },
  {
    id: 'lc-198-house-robber',
    lcNumber: 198,
    order: 83,
    title: '打家劫舍',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 198', '动态规划', '线性 DP'],
    ioPattern: '第一行 n，第二行 n 个非负整数；输出最高偷窃金额',
    timeLimitMs: 1500,
    description:
      '你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。\n\n给定一个代表每个房屋存放金额的非负整数数组，计算你不触动警报装置的情况下，一夜之内能够偷窃到的最高金额。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100）。\n第二行 n 个用空格分隔的非负整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示能够偷窃到的最高金额。',
    constraints: '1 ≤ n ≤ 100\n0 ≤ nums[i] ≤ 400',
    samples: [
      {
        input: '4\n1 2 3 1',
        output: '4',
        explanation: '偷窃 1 号房屋（金额 = 1），然后偷窃 3 号房屋（金额 = 3），总金额 = 1 + 3 = 4。',
      },
    ],
    pitfalls: [
      '不要简单比较奇数下标和与偶数下标和（例如 [2, 1, 1, 2] 应选首尾 2 + 2 = 4）。',
      '用两个滚动变量 prev2、prev1 即可完成转移，避免处理 n = 1 的数组越界。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int prev2 = 0;
        int prev1 = 0;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            int cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        System.out.println(prev1);
    }
}
`,
    solutionNote: '状态转移 dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])，滚动变量优化至时间 O(n)、空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4\n1 2 3 1\n', expected: '4\n' },
      { name: '测试点 #2：经典用例', input: '5\n2 7 9 3 1\n', expected: '12\n' },
      { name: '测试点 #3：单间房屋', input: '1\n10\n', expected: '10\n' },
      { name: '测试点 #4：间隔两间取首尾', input: '4\n2 1 1 2\n', expected: '4\n', hidden: true },
    ],
  },
  {
    id: 'lc-279-perfect-squares',
    lcNumber: 279,
    order: 84,
    title: '完全平方数',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 279', '动态规划', '完全背包'],
    ioPattern: '输入一行整数 n；输出和为 n 的完全平方数的最少数量',
    timeLimitMs: 1500,
    description:
      '给你一个整数 n，返回和为 n 的完全平方数的最少数量。\n\n完全平方数是一个整数，其值等于另一个整数的平方；换句话说，其值等于一个整数自乘的积。例如，1、4、9 和 16 都是完全平方数，而 3 和 11 不是。',
    inputFormat: '一行一个正整数 n（1 ≤ n ≤ 10000）。',
    outputFormat: '输出一行一个整数，表示最少数量。',
    constraints: '1 ≤ n ≤ 10000',
    samples: [
      {
        input: '12',
        output: '3',
        explanation: '12 = 4 + 4 + 4，共 3 个完全平方数。',
      },
    ],
    pitfalls: [
      '不能贪心每次减最大平方数（例如 12 若先减 9，会得到 9+1+1+1 共 4 个，不如 4+4+4）。',
      'dp[i] 初始化为 i（全部用 1 组成），dp[0] = 0。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int minVal = i;
            for (int j = 1; j * j <= i; j++) {
                minVal = Math.min(minVal, dp[i - j * j] + 1);
            }
            dp[i] = minVal;
        }
        System.out.println(dp[n]);
    }
}
`,
    solutionNote: '完全背包思想：dp[i] = min(dp[i - j^2] + 1)，时间复杂度 O(n * sqrt(n))，空间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例 n = 12', input: '12\n', expected: '3\n' },
      { name: '测试点 #2：两数之和 n = 13', input: '13\n', expected: '2\n' },
      { name: '测试点 #3：边界 n = 1', input: '1\n', expected: '1\n' },
      { name: '测试点 #4：较大数 n = 9999', input: '9999\n', expected: '4\n', hidden: true },
    ],
  },
  {
    id: 'lc-322-coin-change',
    lcNumber: 322,
    order: 85,
    title: '零钱兑换',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 322', '动态规划', '完全背包'],
    ioPattern: '第一行 n 和 amount，第二行 n 个硬币面额；输出最少硬币数或 -1',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 coins，表示不同面额的硬币；以及一个整数 amount，表示总金额。\n\n计算并返回可以凑成总金额所需的最少的硬币个数。如果没有任何一种硬币组合能组成总金额，输出 -1。你可以认为每种硬币的数量是无限的。',
    inputFormat: '第一行两个整数 n 和 amount（1 ≤ n ≤ 12，0 ≤ amount ≤ 10000）。\n第二行 n 个用空格分隔的正整数 coins[i]。',
    outputFormat: '输出一行一个整数，表示最少硬币个数；若无法凑出则输出 -1。',
    constraints: '1 ≤ n ≤ 12\n0 ≤ amount ≤ 10000\n1 ≤ coins[i] ≤ 2^31 - 1',
    samples: [
      {
        input: '3 11\n1 2 5',
        output: '3',
        explanation: '11 = 5 + 5 + 1，最少需要 3 枚硬币。',
      },
    ],
    pitfalls: [
      '不要用 Integer.MAX_VALUE 初始化 dp 数组后直接 + 1，否则会整型溢出变成负数；用 amount + 1 作为无穷大哨兵即可。',
      '注意 coins[i] 可能大于 amount（甚至接近 2^31 - 1），内层循环条件 j <= amount 配合 coin <= amount 判定可避免越界。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int amount = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) {
            coins[i] = Integer.parseInt(st.nextToken());
        }
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int c : coins) {
            if (c > amount) continue;
            for (int j = c; j <= amount; j++) {
                if (dp[j - c] + 1 < dp[j]) {
                    dp[j] = dp[j - c] + 1;
                }
            }
        }
        System.out.println(dp[amount] > amount ? -1 : dp[amount]);
    }
}
`,
    solutionNote: '经典完全背包求最小值，正序遍历容量，时间 O(n * amount)，空间 O(amount)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 11\n1 2 5\n', expected: '3\n' },
      { name: '测试点 #2：无解情况', input: '1 3\n2\n', expected: '-1\n' },
      { name: '测试点 #3：总金额为 0', input: '1 0\n1\n', expected: '0\n' },
      { name: '测试点 #4：反贪心经典用例', input: '4 6249\n186 419 83 408\n', expected: '20\n', hidden: true },
    ],
  },
  {
    id: 'lc-139-word-break',
    lcNumber: 139,
    order: 86,
    title: '单词拆分',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 139', '动态规划', '哈希表', '字符串'],
    ioPattern: '第一行字符串 s，第二行 m，第三行 m 个字典单词；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个字符串 s 和一个字符串列表 wordDict 作为字典。如果可以利用字典中出现的一个或多个单词拼接出 s，则输出 true，否则输出 false。\n\n注意：不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。',
    inputFormat: '第一行一个非空小写字符串 s（1 ≤ |s| ≤ 300）。\n第二行一个整数 m（1 ≤ m ≤ 1000），表示字典单词数量。\n第三行 m 个用空格分隔的单词。',
    outputFormat: '输出一行，true 或 false。',
    constraints: '1 ≤ s.length ≤ 300\n1 ≤ m ≤ 1000\n1 ≤ wordDict[i].length ≤ 20',
    samples: [
      {
        input: 'leetcode\n2\nleet code',
        output: 'true',
        explanation: 'leetcode 可以由 "leet" 和 "code" 拼接而成。',
      },
    ],
    pitfalls: [
      '将字典存入 HashSet，同时记录最大单词长度 maxLen，内层枚举后缀长度只需到 min(i, maxLen) 即可大幅剪枝。',
      'dp[i] 表示前 i 个字符 s[0..i-1] 能否被拆分，初始 dp[0] = true。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int m = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Set<String> dict = new HashSet<>();
        int maxLen = 0;
        for (int i = 0; i < m; i++) {
            String w = st.nextToken();
            dict.add(w);
            maxLen = Math.max(maxLen, w.length());
        }
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            int start = Math.max(0, i - maxLen);
            for (int j = i - 1; j >= start; j--) {
                if (dp[j] && dict.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        System.out.println(dp[n] ? "true" : "false");
    }
}
`,
    solutionNote: '序列型 DP 配合最大词长剪枝，时间复杂度 O(n * maxLen^2)，空间 O(n + 字典总长)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'leetcode\n2\nleet code\n', expected: 'true\n' },
      { name: '测试点 #2：单词可重复使用', input: 'applepenapple\n2\napple pen\n', expected: 'true\n' },
      { name: '测试点 #3：无法完全拆分', input: 'catsandog\n5\ncats dog sand and cat\n', expected: 'false\n' },
      { name: '测试点 #4：多种切分回溯易错', input: 'aaaaaaa\n2\naaaa aaa\n', expected: 'true\n', hidden: true },
    ],
  },
  {
    id: 'lc-300-longest-increasing-subsequence',
    lcNumber: 300,
    order: 87,
    title: '最长递增子序列',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 300', '动态规划', '二分查找', 'LIS'],
    ioPattern: '第一行 n，第二行 n 个整数；输出严格递增子序列的最大长度',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 nums，找到其中最长严格递增子序列的长度。\n\n子序列是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 2500）。\n第二行 n 个用空格分隔的整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示最长严格递增子序列的长度。',
    constraints: '1 ≤ n ≤ 2500\n-10^4 ≤ nums[i] ≤ 10^4',
    samples: [
      {
        input: '8\n10 9 2 5 3 7 101 18',
        output: '4',
        explanation: '最长严格递增子序列是 [2, 3, 7, 101]，长度为 4。',
      },
    ],
    pitfalls: [
      '要求「严格递增」，相等元素不能接在后面，因此在 tails 数组中二分查找时应找第一个 >= x 的位置（lower_bound）。',
      '贪心 + 二分的 O(n log n) 写法即使 n 扩大到 10^5 也能轻松通过。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] tails = new int[n];
        int len = 0;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            int l = 0, r = len;
            while (l < r) {
                int mid = (l + r) >>> 1;
                if (tails[mid] < x) {
                    l = mid + 1;
                } else {
                    r = mid;
                }
            }
            tails[l] = x;
            if (l == len) len++;
        }
        System.out.println(len);
    }
}
`,
    solutionNote: '维护 tails[k] 表示长度为 k+1 的递增子序列最小末尾值，二分查找替换，时间 O(n log n)，空间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '8\n10 9 2 5 3 7 101 18\n', expected: '4\n' },
      { name: '测试点 #2：多处回落', input: '6\n0 1 0 3 2 3\n', expected: '4\n' },
      { name: '测试点 #3：全相同元素', input: '7\n7 7 7 7 7 7 7\n', expected: '1\n' },
      { name: '测试点 #4：含负数序列', input: '6\n-5 -2 -3 0 4 2\n', expected: '4\n', hidden: true },
    ],
  },
  {
    id: 'lc-152-maximum-product-subarray',
    lcNumber: 152,
    order: 88,
    title: '乘积最大子数组',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 152', '动态规划', '子数组'],
    ioPattern: '第一行 n，第二行 n 个整数；输出连续非空子数组的最大乘积',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 nums，请你找出数组中乘积最大的非空连续子数组（该子数组中至少包含一个数字），并返回该子数组所对应的乘积。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 20000）。\n第二行 n 个用空格分隔的整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示最大连续子数组乘积。',
    constraints: '1 ≤ n ≤ 20000\n-10 ≤ nums[i] ≤ 10\n保证答案在 32 位有符号整数范围内',
    samples: [
      {
        input: '4\n2 3 -2 4',
        output: '6',
        explanation: '子数组 [2, 3] 有最大乘积 6。',
      },
    ],
    pitfalls: [
      '因为负负得正，必须同时维护以当前位置结尾的最大乘积 curMax 和最小乘积 curMin。',
      '更新 curMax 和 curMin 时要暂存旧的 curMax，防止覆盖后影响 curMin 的计算。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long first = Long.parseLong(st.nextToken());
        long curMax = first;
        long curMin = first;
        long ans = first;
        for (int i = 1; i < n; i++) {
            long x = Long.parseLong(st.nextToken());
            long prevMax = curMax;
            long prevMin = curMin;
            curMax = Math.max(x, Math.max(prevMax * x, prevMin * x));
            curMin = Math.min(x, Math.min(prevMax * x, prevMin * x));
            ans = Math.max(ans, curMax);
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '同时维护 curMax 与 curMin 处理负数翻转，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4\n2 3 -2 4\n', expected: '6\n' },
      { name: '测试点 #2：含 0 与负数', input: '3\n-2 0 -1\n', expected: '0\n' },
      { name: '测试点 #3：两负相乘变最大', input: '3\n-2 3 -4\n', expected: '24\n' },
      { name: '测试点 #4：多个负数连乘', input: '5\n-1 -2 -9 -6 0\n', expected: '108\n', hidden: true },
    ],
  },
  {
    id: 'lc-416-partition-equal-subset-sum',
    lcNumber: 416,
    order: 89,
    title: '分割等和子集',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '中等',
    tags: ['LC 416', '动态规划', '0-1 背包'],
    ioPattern: '第一行 n，第二行 n 个正整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个只包含正整数的非空数组 nums。请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 200）。\n第二行 n 个用空格分隔的正整数 nums[i]。',
    outputFormat: '输出一行，true 或 false。',
    constraints: '1 ≤ n ≤ 200\n1 ≤ nums[i] ≤ 100',
    samples: [
      {
        input: '4\n1 5 11 5',
        output: 'true',
        explanation: '数组可以分割成 [1, 5, 5] 和 [11]，两者的和均为 11。',
      },
    ],
    pitfalls: [
      '0-1 背包滚动数组压缩时，内层容量 j 必须从 target 倒序遍历到 x，否则同一个数字会被重复使用多次！',
      '若总和为奇数或最大元素大于 sum / 2，可直接输出 false。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        int sum = 0;
        int maxVal = 0;
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
            sum += nums[i];
            if (nums[i] > maxVal) maxVal = nums[i];
        }
        if (sum % 2 != 0 || maxVal > sum / 2) {
            System.out.println("false");
            return;
        }
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int x : nums) {
            for (int j = target; j >= x; j--) {
                if (dp[j - x]) {
                    dp[j] = true;
                }
            }
            if (dp[target]) break;
        }
        System.out.println(dp[target] ? "true" : "false");
    }
}
`,
    solutionNote: '转化为容量为 sum / 2 的 0-1 背包可行性问题，时间 O(n * target)，空间 O(target)。',
    getTestCases: () => [
      { name: '测试点 #1：样例可分割', input: '4\n1 5 11 5\n', expected: 'true\n' },
      { name: '测试点 #2：总和为奇数', input: '4\n1 2 3 5\n', expected: 'false\n' },
      { name: '测试点 #3：单元素无法分割', input: '1\n2\n', expected: 'false\n' },
      { name: '测试点 #4：多元素组合凑半和', input: '6\n2 2 3 5 4 4\n', expected: 'true\n', hidden: true },
    ],
  },
  {
    id: 'lc-32-longest-valid-parentheses',
    lcNumber: 32,
    order: 90,
    title: '最长有效括号',
    stage: 15,
    stageLabel: '十五、动态规划',
    difficulty: '困难',
    tags: ['LC 32', '动态规划', '栈', '字符串'],
    ioPattern: '输入一行括号字符串（可能为空行）；输出最长有效括号子串长度',
    timeLimitMs: 1500,
    description:
      '给你一个只包含 \'(\' 和 \')\' 的字符串，找出最长有效（格式正确且连续）括号子串的长度。',
    inputFormat: '一行字符串 s（0 ≤ |s| ≤ 30000），可能为空行，仅包含 \'(\' 和 \')\'。',
    outputFormat: '输出一行一个整数，表示最长有效括号子串的长度。',
    constraints: '0 ≤ s.length ≤ 30000\ns[i] 为 \'(\' 或 \')\'',
    samples: [
      {
        input: ')()())',
        output: '4',
        explanation: '最长有效括号子串是 "()()"，长度为 4。',
      },
    ],
    pitfalls: [
      'ACM 模式下输入可能是空行（br.readLine() 返回 "" 或 null），必须做好判空处理。',
      '用栈求解时先压入哨兵 -1 表示「上一个未匹配的右括号位置」，弹出后若栈空则压入当前右括号下标作为新哨兵。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        if (s == null || s.isEmpty()) {
            System.out.println(0);
            return;
        }
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(-1);
        int ans = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                stack.push(i);
            } else {
                stack.pop();
                if (stack.isEmpty()) {
                    stack.push(i);
                } else {
                    ans = Math.max(ans, i - stack.peek());
                }
            }
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '下标栈维护最近未匹配位置作为基准，每次匹配更新 i - stack.peek()，时间 O(n)，空间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：基础样例', input: '(()\n', expected: '2\n' },
      { name: '测试点 #2：多段混合', input: ')()())\n', expected: '4\n' },
      { name: '测试点 #3：空字符串', input: '\n', expected: '0\n' },
      { name: '测试点 #4：嵌套与并列组合', input: '()(())(()\n', expected: '6\n', hidden: true },
    ],
  },

  // ==================== Stage 16: 十六、多维动态规划 ====================
  {
    id: 'lc-62-unique-paths',
    lcNumber: 62,
    order: 91,
    title: '不同路径',
    stage: 16,
    stageLabel: '十六、多维动态规划',
    difficulty: '中等',
    tags: ['LC 62', '多维 DP', '网格 DP'],
    ioPattern: '输入一行两个整数 m 和 n；输出不同路径总数（long）',
    timeLimitMs: 1500,
    description:
      '一个机器人位于一个 m × n 网格的左上角。机器人每次只能向下或者向右移动一步，试图达到网格的右下角。\n\n问总共有多少条不同的路径？',
    inputFormat: '一行两个正整数 m 和 n（1 ≤ m, n ≤ 100，保证结果在 64 位有符号整数范围内）。',
    outputFormat: '输出一行一个整数，表示从左上角到右下角的不同路径总数。',
    constraints: '1 ≤ m, n ≤ 100\n结果可用 long 表示',
    samples: [
      {
        input: '3 7',
        output: '28',
        explanation: '3 × 7 网格共有 28 条不同路径。',
      },
    ],
    pitfalls: [
      '路径数增长很快，务必使用 long 存储 DP 状态，防止 int 溢出。',
      '第一行与第一列全为 1，用一维滚动数组初始化为全 1 后逐行累加即可。',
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
        long[] dp = new long[n];
        Arrays.fill(dp, 1L);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] += dp[j - 1];
            }
        }
        System.out.println(dp[n - 1]);
    }
}
`,
    solutionNote: '二维网格 DP 滚动压缩为一维：dp[j] += dp[j - 1]，时间 O(m * n)，空间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例 3×7', input: '3 7\n', expected: '28\n' },
      { name: '测试点 #2：3×2 网格', input: '3 2\n', expected: '3\n' },
      { name: '测试点 #3：1×1 边界', input: '1 1\n', expected: '1\n' },
      { name: '测试点 #4：15×15 大路径数', input: '15 15\n', expected: '40116600\n', hidden: true },
    ],
  },
  {
    id: 'lc-64-minimum-path-sum',
    lcNumber: 64,
    order: 92,
    title: '最小路径和',
    stage: 16,
    stageLabel: '十六、多维动态规划',
    difficulty: '中等',
    tags: ['LC 64', '多维 DP', '网格 DP'],
    ioPattern: '第一行 m n，接下来 m 行每行 n 个非负整数；输出最小路径和',
    timeLimitMs: 1500,
    description:
      '给定一个包含非负整数的 m × n 网格 grid，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。\n\n说明：每次只能向下或者向右移动一步。',
    inputFormat: '第一行两个正整数 m 和 n（1 ≤ m, n ≤ 200）。\n接下来 m 行，每行 n 个用空格分隔的非负整数 grid[i][j]。',
    outputFormat: '输出一行一个整数，表示最小路径和。',
    constraints: '1 ≤ m, n ≤ 200\n0 ≤ grid[i][j] ≤ 200',
    samples: [
      {
        input: '3 3\n1 3 1\n1 5 1\n4 2 1',
        output: '7',
        explanation: '路径 1 → 3 → 1 → 1 → 1 的总和最小，为 7。',
      },
    ],
    pitfalls: [
      '第一行只能从左边来，第一列只能从上边来，处理边界时不要误取 min(0, ...)。',
      '用一维滚动数组边读边算，甚至不需要保存整个二维矩阵。',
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
        int[] dp = new int[n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                int val = Integer.parseInt(st.nextToken());
                if (i == 0 && j == 0) {
                    dp[j] = val;
                } else if (i == 0) {
                    dp[j] = dp[j - 1] + val;
                } else if (j == 0) {
                    dp[j] = dp[j] + val;
                } else {
                    dp[j] = Math.min(dp[j], dp[j - 1]) + val;
                }
            }
        }
        System.out.println(dp[n - 1]);
    }
}
`,
    solutionNote: '边读入边用一维数组滚动更新 dp[j] = min(dp[j], dp[j - 1]) + val，时间 O(m * n)，空间 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n1 3 1\n1 5 1\n4 2 1\n', expected: '7\n' },
      { name: '测试点 #2：2×3 矩阵', input: '2 3\n1 2 3\n4 5 6\n', expected: '12\n' },
      { name: '测试点 #3：1×1 边界', input: '1 1\n5\n', expected: '5\n' },
      { name: '测试点 #4：3×4 多路径选择', input: '3 4\n1 2 5 6\n3 2 1 1\n4 1 1 2\n', expected: '9\n', hidden: true },
    ],
  },
  {
    id: 'lc-5-longest-palindromic-substring',
    lcNumber: 5,
    order: 93,
    title: '最长回文子串',
    stage: 16,
    stageLabel: '十六、多维动态规划',
    difficulty: '中等',
    tags: ['LC 5', '动态规划', '中心扩展', '字符串'],
    ioPattern: '输入一行字符串 s；输出最长回文子串（多个最长时输出最早开始的那个）',
    timeLimitMs: 1500,
    description:
      '给你一个字符串 s，找到 s 中最长的回文子串。\n\n为了保证 ACM 评测输出唯一性：如果存在多个长度相同的最长回文子串，请输出起始下标最小的那个。',
    inputFormat: '一行一个非空字符串 s（1 ≤ |s| ≤ 1000），仅由数字和英文字母组成。',
    outputFormat: '输出一行字符串，表示最长的回文子串（若有多个最长，输出最先出现的）。',
    constraints: '1 ≤ s.length ≤ 1000\ns 仅由数字和英文字母组成',
    samples: [
      {
        input: 'babad',
        output: 'bab',
        explanation: '"bab" 和 "aba" 长度均为 3，"bab" 起始位置更早，因此输出 "bab"。',
      },
    ],
    pitfalls: [
      '更新最优解时使用严格大于（len > bestLen），按中心 i 从小到大枚举，即可保证相同时保留最早出现的子串。',
      '别忘了回文串有奇数长度（中心为 i, i）和偶数长度（中心为 i, i + 1）两种情况。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    private static int bestStart = 0;
    private static int bestLen = 1;

    private static void expand(String s, int l, int r) {
        int n = s.length();
        while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
            l--;
            r++;
        }
        int len = r - l - 1;
        if (len > bestLen) {
            bestLen = len;
            bestStart = l + 1;
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int n = s.length();
        for (int i = 0; i < n; i++) {
            expand(s, i, i);
            expand(s, i, i + 1);
        }
        System.out.println(s.substring(bestStart, bestStart + bestLen));
    }
}
`,
    solutionNote: '中心扩展法枚举所有奇数与偶数中心，严格 > 更新保证最早起始下标，时间 O(n^2)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例多解取最早', input: 'babad\n', expected: 'bab\n' },
      { name: '测试点 #2：偶数长度回文', input: 'cbbd\n', expected: 'bb\n' },
      { name: '测试点 #3：单字符', input: 'a\n', expected: 'a\n' },
      { name: '测试点 #4：较长偶数回文', input: 'forgeeksskeegfor\n', expected: 'geeksskeeg\n', hidden: true },
    ],
  },
  {
    id: 'lc-1143-longest-common-subsequence',
    lcNumber: 1143,
    order: 94,
    title: '最长公共子序列',
    stage: 16,
    stageLabel: '十六、多维动态规划',
    difficulty: '中等',
    tags: ['LC 1143', '多维 DP', 'LCS', '字符串'],
    ioPattern: '第一行 text1，第二行 text2；输出最长公共子序列长度',
    timeLimitMs: 1500,
    description:
      '给定两个字符串 text1 和 text2，返回这两个字符串的最长公共子序列的长度。如果不存在公共子序列，返回 0。\n\n一个字符串的子序列是指这样一个新的字符串：它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。',
    inputFormat: '第一行一个非空小写字符串 text1（1 ≤ |text1| ≤ 1000）。\n第二行一个非空小写字符串 text2（1 ≤ |text2| ≤ 1000）。',
    outputFormat: '输出一行一个整数，表示最长公共子序列的长度。',
    constraints: '1 ≤ text1.length, text2.length ≤ 1000\n仅由小写英文字母组成',
    samples: [
      {
        input: 'abcde\nace',
        output: '3',
        explanation: '最长公共子序列是 "ace"，长度为 3。',
      },
    ],
    pitfalls: [
      '子序列不要求连续，与「最长公共子串」不同：字符不等时取 max(dp[i-1][j], dp[i][j-1]) 而不是清零。',
      '数组下标偏移 1 位（开 (m+1) × (n+1)）可以省去所有首行首列的边界判断。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String t1 = br.readLine().trim();
        String t2 = br.readLine().trim();
        int m = t1.length();
        int n = t2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            char c1 = t1.charAt(i - 1);
            for (int j = 1; j <= n; j++) {
                if (c1 == t2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        System.out.println(dp[m][n]);
    }
}
`,
    solutionNote: '经典二维序列 DP，时间复杂度 O(m * n)，空间复杂度 O(m * n)（亦可滚动优化至 O(min(m, n))）。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'abcde\nace\n', expected: '3\n' },
      { name: '测试点 #2：完全相同', input: 'abc\nabc\n', expected: '3\n' },
      { name: '测试点 #3：无公共字符', input: 'abc\ndef\n', expected: '0\n' },
      { name: '测试点 #4：交叉匹配', input: 'ezupkr\nubmrapg\n', expected: '2\n', hidden: true },
    ],
  },
  {
    id: 'lc-72-edit-distance',
    lcNumber: 72,
    order: 95,
    title: '编辑距离',
    stage: 16,
    stageLabel: '十六、多维动态规划',
    difficulty: '中等',
    tags: ['LC 72', '多维 DP', '字符串'],
    ioPattern: '第一行 word1，第二行 word2（任意一行可为空）；输出最少操作数',
    timeLimitMs: 1500,
    description:
      '给你两个单词 word1 和 word2，请返回将 word1 转换成 word2 所使用的最少操作数。\n\n你可以对一个单词进行如下三种操作：\n- 插入一个字符\n- 删除一个字符\n- 替换一个字符',
    inputFormat: '第一行字符串 word1（0 ≤ |word1| ≤ 500，可能为空行）。\n第二行字符串 word2（0 ≤ |word2| ≤ 500，可能为空行）。',
    outputFormat: '输出一行一个整数，表示最少编辑操作数。',
    constraints: '0 ≤ word1.length, word2.length ≤ 500\n由小写英文字母组成',
    samples: [
      {
        input: 'horse\nros',
        output: '3',
        explanation: 'horse → rorse（替换）→ rose（删除）→ ros（删除），共 3 步。',
      },
    ],
    pitfalls: [
      'ACM 模式下第二行可能为空行甚至 EOF，readLine() 返回 null 时要转为 ""，且不能用 Scanner.next()（会跳过空行）。',
      '别忘了初始化边界：dp[i][0] = i（删除 i 次），dp[0][j] = j（插入 j 次）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String w1 = br.readLine();
        if (w1 == null) w1 = "";
        String w2 = br.readLine();
        if (w2 == null) w2 = "";
        int m = w1.length();
        int n = w2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            char c1 = w1.charAt(i - 1);
            for (int j = 1; j <= n; j++) {
                if (c1 == w2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        System.out.println(dp[m][n]);
    }
}
`,
    solutionNote: '经典 Levenshtein 距离 DP，分别对应替换、删除、插入三种转移，时间 O(m * n)，空间 O(m * n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'horse\nros\n', expected: '3\n' },
      { name: '测试点 #2：经典用例', input: 'intention\nexecution\n', expected: '5\n' },
      { name: '测试点 #3：word1 为空串', input: '\nabc\n', expected: '3\n' },
      { name: '测试点 #4：word2 为空串', input: 'abc\n\n', expected: '3\n', hidden: true },
    ],
  },

  // ==================== Stage 17: 十七、技巧 ====================
  {
    id: 'lc-136-single-number',
    lcNumber: 136,
    order: 96,
    title: '只出现一次的数字',
    stage: 17,
    stageLabel: '十七、技巧',
    difficulty: '简单',
    tags: ['LC 136', '位运算', '异或'],
    ioPattern: '第一行 n，第二行 n 个整数；输出只出现一次的整数',
    timeLimitMs: 1500,
    description:
      '给你一个非空整数数组 nums，除了某个元素只出现一次以外，其余每个元素均出现两次。找出那个只出现了一次的元素。\n\n你必须设计并实现线性时间复杂度的算法来解决此问题，且该算法只使用常量额外空间。',
    inputFormat: '第一行一个奇数 n（1 ≤ n ≤ 30001）。\n第二行 n 个用空格分隔的整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示只出现一次的元素。',
    constraints: '1 ≤ n ≤ 30001\n-3 × 10^4 ≤ nums[i] ≤ 3 × 10^4',
    samples: [
      {
        input: '5\n4 1 2 1 2',
        output: '4',
        explanation: '1 和 2 各出现两次，只有 4 出现一次。',
      },
    ],
    pitfalls: [
      '利用异或性质 a ^ a = 0、a ^ 0 = a 且满足交换律与结合律，边读边异或即可，无需开数组或哈希表。',
      '异或对负数同样成立（按补码逐位异或）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int ans = 0;
        for (int i = 0; i < n; i++) {
            ans ^= Integer.parseInt(st.nextToken());
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '全体元素按位异或，成对元素两两抵消，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：基础测试', input: '3\n2 2 1\n', expected: '1\n' },
      { name: '测试点 #2：样例测试', input: '5\n4 1 2 1 2\n', expected: '4\n' },
      { name: '测试点 #3：单元素', input: '1\n1\n', expected: '1\n' },
      { name: '测试点 #4：含负数', input: '7\n-3 5 -3 9 5 9 -7\n', expected: '-7\n', hidden: true },
    ],
  },
  {
    id: 'lc-169-majority-element',
    lcNumber: 169,
    order: 97,
    title: '多数元素',
    stage: 17,
    stageLabel: '十七、技巧',
    difficulty: '简单',
    tags: ['LC 169', '摩尔投票', '数组'],
    ioPattern: '第一行 n，第二行 n 个整数；输出出现次数超过 n/2 的多数元素',
    timeLimitMs: 1500,
    description:
      '给定一个大小为 n 的数组 nums，返回其中的多数元素。多数元素是指在数组中出现次数大于 ⌊n / 2⌋ 的元素。\n\n你可以假设数组是非空的，并且给定的数组总是存在多数元素。尝试设计时间复杂度为 O(n)、空间复杂度为 O(1) 的算法解决此问题。',
    inputFormat: '第一行一个正整数 n（1 ≤ n ≤ 50000）。\n第二行 n 个用空格分隔的整数 nums[i]。',
    outputFormat: '输出一行一个整数，表示多数元素。',
    constraints: '1 ≤ n ≤ 50000\n-10^9 ≤ nums[i] ≤ 10^9',
    samples: [
      {
        input: '7\n2 2 1 1 1 2 2',
        output: '2',
        explanation: '2 出现了 4 次，超过 7 / 2 = 3 次。',
      },
    ],
    pitfalls: [
      'Boyer-Moore 摩尔投票法在 count == 0 时切换候选人，同票 +1、异票 -1，最终剩下的候选人一定是多数元素。',
      '注意此结论前提是题目保证多数元素一定存在；若不保证存在则需二次遍历验证。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int candidate = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            if (count == 0) {
                candidate = x;
            }
            count += (x == candidate) ? 1 : -1;
        }
        System.out.println(candidate);
    }
}
`,
    solutionNote: 'Boyer-Moore 摩尔投票法边读边抵消，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：基础测试', input: '3\n3 2 3\n', expected: '3\n' },
      { name: '测试点 #2：样例测试', input: '7\n2 2 1 1 1 2 2\n', expected: '2\n' },
      { name: '测试点 #3：单元素负数', input: '1\n-1\n', expected: '-1\n' },
      { name: '测试点 #4：刚好过半', input: '9\n6 5 5 6 5 5 6 5 6\n', expected: '5\n', hidden: true },
    ],
  },
  {
    id: 'lc-75-sort-colors',
    lcNumber: 75,
    order: 98,
    title: '颜色分类',
    stage: 17,
    stageLabel: '十七、技巧',
    difficulty: '中等',
    tags: ['LC 75', '荷兰国旗', '双指针', '三路划分'],
    ioPattern: '第一行 n，第二行 n 个 0/1/2 整数；输出排序后的 n 个整数（空格分隔）',
    timeLimitMs: 1500,
    description:
      '给定一个包含红色、白色和蓝色、共 n 个元素的数组 nums，原地对它们进行排序，使得相同颜色的元素相邻，并按照红色、白色、蓝色顺序排列。\n\n我们使用整数 0、1 和 2 分别表示红色、白色和蓝色。必须在不使用库内置的 sort 函数的情况下解决这个问题。',
    inputFormat: '第一行一个正整数 n（1 ≤ n ≤ 300）。\n第二行 n 个用空格分隔的整数，取值为 0、1 或 2。',
    outputFormat: '输出一行 n 个排序后的整数，用单个空格分隔。',
    constraints: '1 ≤ n ≤ 300\nnums[i] 为 0、1 或 2',
    samples: [
      {
        input: '6\n2 0 2 1 1 0',
        output: '0 0 1 1 2 2',
        explanation: '按 0、1、2 升序排列。',
      },
    ],
    pitfalls: [
      '三路划分（荷兰国旗问题）中，当 nums[i] == 2 与 nums[p2] 交换后，p2-- 但 i 不能自增！因为换过来的元素尚未检查。',
      '当 nums[i] == 0 与 nums[p0] 交换后，p0++ 且 i++（因为 p0 处只可能是已检查过的 1 或 i 本身）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int p0 = 0, i = 0, p2 = n - 1;
        while (i <= p2) {
            if (nums[i] == 0) {
                int tmp = nums[p0];
                nums[p0] = nums[i];
                nums[i] = tmp;
                p0++;
                i++;
            } else if (nums[i] == 2) {
                int tmp = nums[p2];
                nums[p2] = nums[i];
                nums[i] = tmp;
                p2--;
            } else {
                i++;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) sb.append(' ');
            sb.append(nums[k]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '荷兰国旗三指针一次扫描原地划分，时间 O(n)，额外空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n2 0 2 1 1 0\n', expected: '0 0 1 1 2 2\n' },
      { name: '测试点 #2：三色各一', input: '3\n2 0 1\n', expected: '0 1 2\n' },
      { name: '测试点 #3：单元素', input: '1\n0\n', expected: '0\n' },
      { name: '测试点 #4：逆序排列', input: '5\n2 2 1 0 0\n', expected: '0 0 1 2 2\n', hidden: true },
    ],
  },
  {
    id: 'lc-31-next-permutation',
    lcNumber: 31,
    order: 99,
    title: '下一个排列',
    stage: 17,
    stageLabel: '十七、技巧',
    difficulty: '中等',
    tags: ['LC 31', '双指针', '数组', '字典序'],
    ioPattern: '第一行 n，第二行 n 个整数；输出下一个字典序排列（空格分隔）',
    timeLimitMs: 1500,
    description:
      '整数数组的下一个排列是指其整数的下一个字典序更大的排列。更正式地，如果数组的所有排列根据其字典顺序从小到大排列在一个容器中，那么数组的下一个排列就是在这个有序容器中排在它后面的那个排列。\n\n如果不存在下一个更大的排列，那么这个数组必须重排为字典序最小的排列（即其元素按升序排列）。必须原地修改，只允许使用额外常数空间。',
    inputFormat: '第一行一个正整数 n（1 ≤ n ≤ 100）。\n第二行 n 个用空格分隔的整数 nums[i]。',
    outputFormat: '输出一行 n 个整数，表示下一个排列，用单个空格分隔。',
    constraints: '1 ≤ n ≤ 100\n0 ≤ nums[i] ≤ 100',
    samples: [
      {
        input: '3\n1 2 3',
        output: '1 3 2',
        explanation: '[1, 2, 3] 的下一个字典序排列是 [1, 3, 2]。',
      },
    ],
    pitfalls: [
      '从右向左找第一个满足 nums[i] < nums[i + 1] 的位置 i（注意是严格小于，相等不算！）。',
      '若 i >= 0，再从右向左找第一个严格大于 nums[i] 的 nums[j] 并交换，最后反转 [i + 1, n - 1]；若 i == -1，直接反转整个数组。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    private static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }

    private static void reverse(int[] a, int l, int r) {
        while (l < r) {
            swap(a, l++, r--);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            swap(nums, i, j);
        }
        reverse(nums, i + 1, n - 1);
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) sb.append(' ');
            sb.append(nums[k]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '标准三步法：找右起第一个升序对、与右侧最小较大值交换、反转后缀，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3\n1 2 3\n', expected: '1 3 2\n' },
      { name: '测试点 #2：最大排列回到最小', input: '3\n3 2 1\n', expected: '1 2 3\n' },
      { name: '测试点 #3：含重复元素', input: '3\n1 1 5\n', expected: '1 5 1\n' },
      { name: '测试点 #4：中间拐点翻转后缀', input: '6\n1 5 8 4 7 6\n', expected: '1 5 8 6 4 7\n', hidden: true },
    ],
  },
  {
    id: 'lc-287-find-the-duplicate-number',
    lcNumber: 287,
    order: 100,
    title: '寻找重复数',
    stage: 17,
    stageLabel: '十七、技巧',
    difficulty: '中等',
    tags: ['LC 287', '快慢指针', 'Floyd 判圈', '技巧'],
    ioPattern: '第一行数组长度 m，第二行 m 个 [1, m-1] 范围内的整数；输出重复的数',
    timeLimitMs: 1500,
    description:
      '给定一个包含 m 个整数的数组 nums，其数字都在 [1, m - 1] 范围内（包括 1 和 m - 1），可知至少存在一个重复的整数。\n\n假设 nums 只有一个重复的整数，请你找出这个重复的数。你设计的解决方案必须不修改数组 nums 且只用常量级 O(1) 的额外空间。',
    inputFormat: '第一行一个整数 m（2 ≤ m ≤ 100001），表示数组长度。\n第二行 m 个用空格分隔的整数，每个数都在 [1, m - 1] 范围内。',
    outputFormat: '输出一行一个整数，表示数组中唯一重复的那个数字。',
    constraints: '2 ≤ m ≤ 100001\n1 ≤ nums[i] ≤ m - 1\nnums 中只有一个整数出现两次或多次，其余整数均只出现一次',
    samples: [
      {
        input: '5\n1 3 4 2 2',
        output: '2',
        explanation: '数组长度为 5，数字范围 1..4，重复数字为 2。',
      },
    ],
    pitfalls: [
      '不要假设重复数字只出现 2 次（例如 [3, 3, 3, 3, 3] 中 3 出现 5 次），因此不能用求和作差法或直接异或法。',
      '将数组视为 i → nums[i] 的静态链表，0 节点入度为 0，重复数即为环的入口，用 Floyd 快慢指针两阶段即可 O(n) 时间、O(1) 空间定位。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[m];
        for (int i = 0; i < m; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }
        int slow = nums[0];
        int fast = nums[nums[0]];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[nums[fast]];
        }
        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        System.out.println(slow);
    }
}
`,
    solutionNote: '把数组下标到值的映射看作有环链表，Floyd 判圈算法找环入口，时间 O(m)，额外空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n1 3 4 2 2\n', expected: '2\n' },
      { name: '测试点 #2：重复数在开头', input: '5\n3 1 3 4 2\n', expected: '3\n' },
      { name: '测试点 #3：重复超过两次', input: '5\n3 3 3 3 3\n', expected: '3\n' },
      { name: '测试点 #4：重复数在末尾', input: '6\n2 5 1 4 3 5\n', expected: '5\n', hidden: true },
    ],
  },
];
