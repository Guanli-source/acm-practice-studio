const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写 LeetCode Hot 100 的 ACM 模式完整代码

    }
}
`;

module.exports = [
  // ===================== 一、哈希 (1-3) =====================
  {
    id: 'lc-1-two-sum',
    lcNumber: 1,
    order: 1,
    title: '两数之和',
    stage: 1,
    stageLabel: '一、哈希',
    difficulty: '简单',
    tags: ['LC 1', '哈希表', '数组'],
    ioPattern: '首行 n 与 target + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给定一个长度为 n 的整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标（0-based）。\n\n你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。输出时请按较小的下标在前、较大的下标在后的顺序输出。',
    inputFormat: '第一行包含两个整数 n 和 target。\n第二行包含 n 个以空格分隔的整数 nums[0], nums[1], ..., nums[n-1]。',
    outputFormat: '输出一行两个以空格分隔的整数 i 和 j（满足 0 <= i < j < n 且 nums[i] + nums[j] == target）。',
    constraints: '2 <= n <= 10^5\n-10^9 <= nums[i], target <= 10^9\n保证有且仅有一个有效答案。',
    samples: [
      {
        input: '4 9\n2 7 11 15',
        output: '0 1',
        explanation: '因为 nums[0] + nums[1] == 2 + 7 == 9，所以输出 0 1。',
      },
    ],
    pitfalls: [
      '不能使用同一个元素两次：应先在哈希表中查询 target - nums[i]，再将当前元素放入哈希表。',
      '数组元素可能为负数，也可能存在重复元素（例如 [3, 3], target = 6），先查后插可以自然处理重复值。',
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

        st = new StringTokenizer(br.readLine());
        Map<Integer, Integer> map = new HashMap<>(n * 2);
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            int need = target - x;
            if (map.containsKey(need)) {
                System.out.println(map.get(need) + " " + i);
                return;
            }
            map.put(x, i);
        }
    }
}
`,
    solutionNote: '使用 HashMap 记录已遍历元素的值到下标的映射。遍历到 nums[i] 时查询 target - nums[i] 是否已存在，时间复杂度 O(n)，空间复杂度 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4 9\n2 7 11 15\n', expected: '0 1\n' },
      { name: '测试点 #2：非首元素组合', input: '3 6\n3 2 4\n', expected: '1 2\n' },
      { name: '测试点 #3：重复元素相加', input: '2 6\n3 3\n', expected: '0 1\n' },
      { name: '测试点 #4：含负数与大数', input: '5 -8\n-1 -2 -3 -4 -5\n', expected: '2 4\n', hidden: true },
    ],
  },

  {
    id: 'lc-49-group-anagrams',
    lcNumber: 49,
    order: 2,
    title: '字母异位词分组',
    stage: 1,
    stageLabel: '一、哈希',
    difficulty: '中等',
    tags: ['LC 49', '哈希表', '字符串', '排序'],
    ioPattern: '首行 n + 次行 n 个小写单词',
    timeLimitMs: 1500,
    description:
      '给你一个由 n 个仅包含小写字母的非空字符串组成的数组，请你将字母异位词组合在一起。\n\n字母异位词是由重新排列源单词的所有字母得到的一个新单词。为保证 ACM 模式输出唯一：每个分组内部的单词按字典序升序排列，所有分组按每组第一个单词的字典序升序排列，每行输出一个分组（单词间用单个空格分隔）。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个由空格分隔的非空小写英文单词。',
    outputFormat: '输出若干行，每行表示一个字母异位词分组，组内单词按字典序升序并以空格分隔；各行之间按每行首个单词的字典序升序排列。',
    constraints: '1 <= n <= 10^4\n1 <= 每个单词长度 <= 100\n单词仅包含小写英文字母。',
    samples: [
      {
        input: '6\neat tea tan ate nat bat',
        output: 'ate eat tea\nbat\nnat tan',
        explanation: '分组后组内排序为 [ate, eat, tea]、[bat]、[nat, tan]，再按首单词字典序排列输出。',
      },
    ],
    pitfalls: [
      'ACM 模式要求输出顺序严格确定：必须先对每组内排序，再对所有组按每组首个单词排序。',
      '输入中可能包含完全相同的重复单词，分组时不能去重，应保留所有出现次数。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());

        Map<String, List<String>> map = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String word = st.nextToken();
            char[] arr = word.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
        }

        List<List<String>> groups = new ArrayList<>(map.values());
        for (List<String> g : groups) {
            Collections.sort(g);
        }
        groups.sort(Comparator.comparing(g -> g.get(0)));

        StringBuilder sb = new StringBuilder();
        for (List<String> g : groups) {
            for (int i = 0; i < g.size(); i++) {
                if (i > 0) sb.append(' ');
                sb.append(g.get(i));
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '将每个单词的字符数组排序后作为 HashMap 的键进行分组，最后分别对组内与组间排序输出。时间复杂度 O(n * k log k + n log n)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6\neat tea tan ate nat bat\n',
        expected: 'ate eat tea\nbat\nnat tan\n',
      },
      {
        name: '测试点 #2：单个单词',
        input: '1\na\n',
        expected: 'a\n',
      },
      {
        name: '测试点 #3：含重复单词与多组',
        input: '5\nab ba ab c d\n',
        expected: 'ab ab ba\nc\nd\n',
      },
      {
        name: '测试点 #4：全部互不为异位词',
        input: '4\nxyz abc def ghi\n',
        expected: 'abc\ndef\nghi\nxyz\n',
        hidden: true,
      },
    ],
  },

  {
    id: 'lc-128-longest-consecutive',
    lcNumber: 128,
    order: 3,
    title: '最长连续序列',
    stage: 1,
    stageLabel: '一、哈希',
    difficulty: '中等',
    tags: ['LC 128', '哈希表', '并查集'],
    ioPattern: '首行 n + 次行 n 个整数（n=0 时无次行）',
    timeLimitMs: 1500,
    description:
      '给定一个未排序的整数数组 nums，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。\n\n请你设计并实现时间复杂度为 O(n) 的算法解决此问题。',
    inputFormat: '第一行包含一个整数 n。\n当 n > 0 时，第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一个整数，表示最长连续序列的长度。',
    constraints: '0 <= n <= 10^5\n-10^9 <= nums[i] <= 10^9',
    samples: [
      {
        input: '6\n100 4 200 1 3 2',
        output: '4',
        explanation: '最长数字连续序列是 [1, 2, 3, 4]，其长度为 4。',
      },
    ],
    pitfalls: [
      '必须遍历去重后的 HashSet 而不是原数组，否则存在大量重复元素时会退化到 O(n^2)。',
      '注意 n == 0 的空数组边界情况，直接输出 0。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        if (n == 0) {
            System.out.println(0);
            return;
        }
        StringTokenizer st = new StringTokenizer(br.readLine());
        Set<Integer> set = new HashSet<>(n * 2);
        for (int i = 0; i < n; i++) {
            set.add(Integer.parseInt(st.nextToken()));
        }

        int best = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int cur = x;
                int len = 1;
                while (set.contains(cur + 1)) {
                    cur++;
                    len++;
                }
                if (len > best) best = len;
            }
        }
        System.out.println(best);
    }
}
`,
    solutionNote: '将所有元素放入 HashSet。仅当 x - 1 不在集合中时，才以 x 作为连续序列起点向右扩展计数。每个元素最多被访问两次，时间复杂度 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n100 4 200 1 3 2\n', expected: '4\n' },
      { name: '测试点 #2：含重复元素与 0', input: '10\n0 3 7 2 5 8 4 6 0 1\n', expected: '9\n' },
      { name: '测试点 #3：空数组', input: '0\n', expected: '0\n' },
      { name: '测试点 #4：含负数连续段', input: '7\n-2 -1 0 1 10 11 -3\n', expected: '5\n', hidden: true },
    ],
  },

  // ===================== 二、双指针 (4-7) =====================
  {
    id: 'lc-283-move-zeroes',
    lcNumber: 283,
    order: 4,
    title: '移动零',
    stage: 2,
    stageLabel: '二、双指针',
    difficulty: '简单',
    tags: ['LC 283', '双指针', '数组'],
    ioPattern: '首行 n + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给定一个长度为 n 的整数数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。\n\n请注意，必须在不复制数组的情况下原地对数组进行操作。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行 n 个以空格分隔的整数，表示移动零后的数组。',
    constraints: '1 <= n <= 10^5\n-2^31 <= nums[i] <= 2^31 - 1',
    samples: [
      {
        input: '5\n0 1 0 3 12',
        output: '1 3 12 0 0',
        explanation: '非零元素 1, 3, 12 保持原相对顺序移到前面，两个 0 移到末尾。',
      },
    ],
    pitfalls: [
      '不能用简单的首尾双指针交换，那样会破坏非零元素的相对顺序。',
      '全为 0 或完全不含 0 的数组也要正常输出且无多余末尾空格。',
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

        int slow = 0;
        for (int fast = 0; fast < n; fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    int tmp = nums[slow];
                    nums[slow] = nums[fast];
                    nums[fast] = tmp;
                }
                slow++;
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(nums[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '使用快慢双指针：slow 指向下一个非零元素应放置的位置，fast 扫描整个数组，遇到非零元素就与 slow 交换并推进 slow。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n0 1 0 3 12\n', expected: '1 3 12 0 0\n' },
      { name: '测试点 #2：单个 0', input: '1\n0\n', expected: '0\n' },
      { name: '测试点 #3：无零数组', input: '4\n4 2 -1 5\n', expected: '4 2 -1 5\n' },
      { name: '测试点 #4：全零与负数组合', input: '6\n0 0 -3 0 7 0\n', expected: '-3 7 0 0 0 0\n', hidden: true },
    ],
  },

  {
    id: 'lc-11-container-with-most-water',
    lcNumber: 11,
    order: 5,
    title: '盛最多水的容器',
    stage: 2,
    stageLabel: '二、双指针',
    difficulty: '中等',
    tags: ['LC 11', '双指针', '贪心'],
    ioPattern: '首行 n + 次行 n 个非负整数',
    timeLimitMs: 1500,
    description:
      '给定一个长度为 n 的整数数组 height。有 n 条垂线，第 i 条线的两个端点是 (i, 0) 和 (i, height[i])。\n\n找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。返回容器可以储存的最大水量（不能倾斜容器）。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的非负整数 height[0..n-1]。',
    outputFormat: '输出一个整数，表示最大储水量。',
    constraints: '2 <= n <= 10^5\n0 <= height[i] <= 10^4',
    samples: [
      {
        input: '9\n1 8 6 2 5 4 8 3 7',
        output: '49',
        explanation: '选择下标 1（高 8）和下标 8（高 7），容量为 min(8, 7) * (8 - 1) = 49。',
      },
    ],
    pitfalls: [
      '每次必须移动较短的那一侧指针，因为移动较长一侧只会让宽度变小且高度不会超过原来的短板。',
      '当 n 较大且高度较大时，面积建议使用 long 计算防止溢出。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            h[i] = Integer.parseInt(st.nextToken());
        }

        int l = 0, r = n - 1;
        long ans = 0;
        while (l < r) {
            long area = (long) Math.min(h[l], h[r]) * (r - l);
            if (area > ans) ans = area;
            if (h[l] <= h[r]) {
                l++;
            } else {
                r--;
            }
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '相向双指针从两端向中间收缩，每次淘汰较短的一侧以寻找更高的短板。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '9\n1 8 6 2 5 4 8 3 7\n', expected: '49\n' },
      { name: '测试点 #2：两条等高垂线', input: '2\n1 1\n', expected: '1\n' },
      { name: '测试点 #3：含高度为 0', input: '5\n0 2 0 4 0\n', expected: '4\n' },
      { name: '测试点 #4：两端高中间低', input: '6\n10 1 1 1 1 10\n', expected: '50\n', hidden: true },
    ],
  },

  {
    id: 'lc-15-three-sum',
    lcNumber: 15,
    order: 6,
    title: '三数之和',
    stage: 2,
    stageLabel: '二、双指针',
    difficulty: '中等',
    tags: ['LC 15', '双指针', '排序'],
    ioPattern: '首行 n + 次行 n 个整数；无解输出 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的整数数组 nums，判断是否存在三元组 [nums[i], nums[j], nums[k]] 满足 i != j、i != k 且 j != k，同时还满足 nums[i] + nums[j] + nums[k] == 0。\n\n请你找出所有和为 0 且不重复的三元组。为保证输出唯一：每个三元组内部按升序排列，所有三元组按字典序升序逐行输出；若不存在满足条件的三元组，则输出 EMPTY。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '若存在解，每行输出三个以空格分隔的升序整数，所有行按字典序升序排列；若无解，输出一行 EMPTY。',
    constraints: '3 <= n <= 3000\n-10^5 <= nums[i] <= 10^5',
    samples: [
      {
        input: '6\n-1 0 1 2 -1 -4',
        output: '-1 -1 2\n-1 0 1',
        explanation: '不重复且和为 0 的三元组为 [-1, -1, 2] 和 [-1, 0, 1]。',
      },
    ],
    pitfalls: [
      '去重必须在三个位置都做：外层 i 跳过与 nums[i - 1] 相等的值，内层找到解后 l 和 r 都要跳过重复值。',
      '若 nums[i] > 0 可直接提前 break，因为排序后三数之和不可能为 0。',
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

        Arrays.sort(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum == 0) {
                    sb.append(nums[i]).append(' ').append(nums[l]).append(' ').append(nums[r]).append('\\n');
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++;
                    r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    r--;
                }
            }
        }
        if (sb.length() == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.print(sb.toString());
        }
    }
}
`,
    solutionNote: '先将数组排序，枚举第一个数 nums[i] 并用双指针在 [i+1, n-1] 中寻找两数之和为 -nums[i]，同时跳过重复元素即可天然保证字典序且无重复。时间复杂度 O(n^2)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n-1 0 1 2 -1 -4\n', expected: '-1 -1 2\n-1 0 1\n' },
      { name: '测试点 #2：无解输出 EMPTY', input: '3\n0 1 1\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：全零去重', input: '5\n0 0 0 0 0\n', expected: '0 0 0\n' },
      { name: '测试点 #4：多组解字典序', input: '7\n-2 0 1 1 2 -1 3\n', expected: '-2 -1 3\n-2 0 2\n-2 1 1\n-1 0 1\n', hidden: true },
    ],
  },

  {
    id: 'lc-42-trapping-rain-water',
    lcNumber: 42,
    order: 7,
    title: '接雨水',
    stage: 2,
    stageLabel: '二、双指针',
    difficulty: '困难',
    tags: ['LC 42', '双指针', '单调栈', '动态规划'],
    ioPattern: '首行 n + 次行 n 个非负整数',
    timeLimitMs: 1500,
    description:
      '给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的非负整数 height[0..n-1]。',
    outputFormat: '输出一个整数，表示能够接住的雨水总量。',
    constraints: '1 <= n <= 10^5\n0 <= height[i] <= 10^5',
    samples: [
      {
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
        output: '6',
        explanation: '上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水。',
      },
    ],
    pitfalls: [
      '当 n 和 height[i] 均达到 10^5 时，雨水总量可达 10^10，结果变量应使用 long。',
      '双指针法中，若 leftMax <= rightMax，则左指针处的接水量只受 leftMax 限制，可直接结算并右移 l。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            h[i] = Integer.parseInt(st.nextToken());
        }

        int l = 0, r = n - 1;
        int leftMax = 0, rightMax = 0;
        long ans = 0;
        while (l < r) {
            leftMax = Math.max(leftMax, h[l]);
            rightMax = Math.max(rightMax, h[r]);
            if (leftMax <= rightMax) {
                ans += leftMax - h[l];
                l++;
            } else {
                ans += rightMax - h[r];
                r--;
            }
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '相向双指针维护左侧最大值 leftMax 和右侧最大值 rightMax，每次结算较矮一侧的当前柱子可接水量。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n', expected: '6\n' },
      { name: '测试点 #2：经典凹槽', input: '6\n4 2 0 3 2 5\n', expected: '9\n' },
      { name: '测试点 #3：单调递增无法接水', input: '4\n1 2 3 4\n', expected: '0\n' },
      { name: '测试点 #4：高墙大槽', input: '5\n5 0 0 0 5\n', expected: '15\n', hidden: true },
    ],
  },

  // ===================== 三、滑动窗口 (8-9) =====================
  {
    id: 'lc-3-longest-substring',
    lcNumber: 3,
    order: 8,
    title: '无重复字符的最长子串',
    stage: 3,
    stageLabel: '三、滑动窗口',
    difficulty: '中等',
    tags: ['LC 3', '滑动窗口', '哈希表', '字符串'],
    ioPattern: '单行字符串（可能包含空格或为空行）',
    timeLimitMs: 1500,
    description:
      '给定一个字符串 s，请你找出其中不含有重复字符的最长子串的长度。\n\n注意：输入字符串可能包含空格、英文字母、数字和符号，也可能为空行，请使用整行读取（如 BufferedReader.readLine()）而不是按空白分词读取。',
    inputFormat: '输入仅一行，为字符串 s（可能包含空格，也可能为空行）。',
    outputFormat: '输出一个整数，表示不含重复字符的最长子串长度。',
    constraints: '0 <= s.length() <= 5 * 10^4\ns 由 ASCII 可打印字符组成。',
    samples: [
      {
        input: 'abcabcbb',
        output: '3',
        explanation: '因为无重复字符的最长子串是 "abc"，所以其长度为 3。',
      },
    ],
    pitfalls: [
      '不要用 Scanner.next() 或 StringTokenizer 读入，因为字符串 s 可能包含空格（例如 "a b c"）。',
      '更新窗口左边界 l 时必须取 Math.max(l, last[c] + 1)，避免 l 向左回退。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        if (s == null) s = "";

        int[] last = new int[128];
        Arrays.fill(last, -1);
        int l = 0, ans = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last[c] >= l) {
                l = last[c] + 1;
            }
            last[c] = r;
            int len = r - l + 1;
            if (len > ans) ans = len;
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '维护滑动窗口 [l, r] 和每个 ASCII 字符最近一次出现的下标 last[c]。遇到窗口内重复字符时直接将 l 跳到 last[c] + 1。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'abcabcbb\n', expected: '3\n' },
      { name: '测试点 #2：全相同字符', input: 'bbbbb\n', expected: '1\n' },
      { name: '测试点 #3：含空格字符串', input: 'a b c a\n', expected: '3\n' },
      { name: '测试点 #4：回退陷阱 abba', input: 'abba\n', expected: '2\n', hidden: true },
    ],
  },

  {
    id: 'lc-438-find-anagrams',
    lcNumber: 438,
    order: 9,
    title: '找到字符串中所有字母异位词',
    stage: 3,
    stageLabel: '三、滑动窗口',
    difficulty: '中等',
    tags: ['LC 438', '滑动窗口', '哈希表', '字符串'],
    ioPattern: '两行字符串 s 与 p；无解输出 EMPTY',
    timeLimitMs: 1500,
    description:
      '给定两个仅由小写英文字母组成的字符串 s 和 p，找到 s 中所有 p 的字母异位词的子串，返回这些子串的起始索引（0-based）。\n\n按起始索引升序以空格分隔输出；如果不存在任何字母异位词子串，则输出 EMPTY。',
    inputFormat: '第一行包含一个字符串 s。\n第二行包含一个字符串 p。',
    outputFormat: '输出一行，按升序以空格分隔所有起始索引；若无解则输出 EMPTY。',
    constraints: '1 <= s.length(), p.length() <= 3 * 10^4\ns 和 p 仅包含小写英文字母。',
    samples: [
      {
        input: 'cbaebabacd\nabc',
        output: '0 6',
        explanation: '起始索引 0 对应子串 "cba"，起始索引 6 对应子串 "bac"，均为 "abc" 的异位词。',
      },
    ],
    pitfalls: [
      '当 s.length() < p.length() 时不可能存在异位词，直接输出 EMPTY。',
      '固定长度窗口每步只需更新进窗口和出窗口的各 1 个字符，不要每次重新统计整个窗口。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        String p = br.readLine().trim();

        int n = s.length(), m = p.length();
        if (n < m) {
            System.out.println("EMPTY");
            return;
        }

        int[] need = new int[26];
        int[] win = new int[26];
        for (int i = 0; i < m; i++) {
            need[p.charAt(i) - 'a']++;
            win[s.charAt(i) - 'a']++;
        }

        StringBuilder sb = new StringBuilder();
        if (Arrays.equals(need, win)) {
            sb.append(0);
        }
        for (int i = m; i < n; i++) {
            win[s.charAt(i) - 'a']++;
            win[s.charAt(i - m) - 'a']--;
            if (Arrays.equals(need, win)) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(i - m + 1);
            }
        }

        if (sb.length() == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.println(sb.toString());
        }
    }
}
`,
    solutionNote: '维护长度为 p.length() 的定长滑动窗口和两个长度为 26 的频次数组，每滑动一步 O(1) 更新并 O(26) 比较。总时间复杂度 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'cbaebabacd\nabc\n', expected: '0 6\n' },
      { name: '测试点 #2：连续重叠匹配', input: 'abab\nab\n', expected: '0 1 2\n' },
      { name: '测试点 #3：无匹配输出 EMPTY', input: 'abcdef\nxyz\n', expected: 'EMPTY\n' },
      { name: '测试点 #4：s 比 p 短', input: 'ab\nabc\n', expected: 'EMPTY\n', hidden: true },
    ],
  },

  // ===================== 四、子串 (10-12) =====================
  {
    id: 'lc-560-subarray-sum-k',
    lcNumber: 560,
    order: 10,
    title: '和为 K 的子数组',
    stage: 4,
    stageLabel: '四、子串',
    difficulty: '中等',
    tags: ['LC 560', '前缀和', '哈希表'],
    ioPattern: '首行 n 与 k + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的整数数组 nums 和一个整数 k，请你统计并返回该数组中和为 k 的连续子数组的个数。\n\n子数组是数组中元素的连续非空序列。',
    inputFormat: '第一行包含两个整数 n 和 k。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一个整数，表示和为 k 的连续子数组个数。',
    constraints: '1 <= n <= 2 * 10^4\n-1000 <= nums[i] <= 1000\n-10^7 <= k <= 10^7',
    samples: [
      {
        input: '3 2\n1 1 1',
        output: '2',
        explanation: '和为 2 的子数组有 [1, 1]（下标 0..1）和 [1, 1]（下标 1..2），共 2 个。',
      },
    ],
    pitfalls: [
      '数组中可能包含负数和 0，因此不能使用普通滑动窗口，必须使用“前缀和 + 哈希表”。',
      '哈希表必须初始化 put(0, 1)，用于统计从下标 0 开始前缀和恰好等于 k 的子数组。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());

        st = new StringTokenizer(br.readLine());
        Map<Long, Long> prefixCount = new HashMap<>(n * 2);
        prefixCount.put(0L, 1L);
        long pre = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            pre += Long.parseLong(st.nextToken());
            ans += prefixCount.getOrDefault(pre - k, 0L);
            prefixCount.put(pre, prefixCount.getOrDefault(pre, 0L) + 1L);
        }
        System.out.println(ans);
    }
}
`,
    solutionNote: '令 pre[i] 为前 i 项之和，子数组 [j..i] 和为 k 等价于 pre[i] - pre[j-1] == k。用哈希表记录各前缀和出现次数即可 O(n) 统计。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 2\n1 1 1\n', expected: '2\n' },
      { name: '测试点 #2：多段和为 k', input: '3 3\n1 2 3\n', expected: '2\n' },
      { name: '测试点 #3：全零且 k=0', input: '4 0\n0 0 0 0\n', expected: '10\n' },
      { name: '测试点 #4：含负数抵消', input: '5 0\n1 -1 1 -1 0\n', expected: '7\n', hidden: true },
    ],
  },

  {
    id: 'lc-239-sliding-window-maximum',
    lcNumber: 239,
    order: 11,
    title: '滑动窗口最大值',
    stage: 4,
    stageLabel: '四、子串',
    difficulty: '困难',
    tags: ['LC 239', '单调队列', '滑动窗口'],
    ioPattern: '首行 n 与 k + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的整数数组 nums，有一个大小为 k 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 k 个数字。滑动窗口每次只向右移动一位。\n\n返回滑动窗口中的最大值序列。',
    inputFormat: '第一行包含两个整数 n 和 k。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行 n - k + 1 个以空格分隔的整数，依次表示每个窗口的最大值。',
    constraints: '1 <= k <= n <= 10^5\n-10^4 <= nums[i] <= 10^4',
    samples: [
      {
        input: '8 3\n1 3 -1 -3 5 3 6 7',
        output: '3 3 5 5 6 7',
        explanation: '6 个窗口的最大值依次为 3, 3, 5, 5, 6, 7。',
      },
    ],
    pitfalls: [
      '队列中应存储下标而不是数值，这样才能 O(1) 判断队头元素是否已滑出窗口（dq.peekFirst() <= i - k）。',
      '维护单调递减队列时，新元素 nums[i] >= nums[dq.peekLast()] 即可弹出队尾，保证每个元素最多入队出队各一次。',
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
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }

        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) {
                dq.pollFirst();
            }
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) {
                dq.pollLast();
            }
            dq.offerLast(i);
            if (i >= k - 1) {
                if (i > k - 1) sb.append(' ');
                sb.append(nums[dq.peekFirst()]);
            }
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '使用单调递减双端队列存储下标，队头始终为当前窗口最大值下标。时间复杂度 O(n)，空间复杂度 O(k)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '8 3\n1 3 -1 -3 5 3 6 7\n', expected: '3 3 5 5 6 7\n' },
      { name: '测试点 #2：单元素窗口', input: '1 1\n1\n', expected: '1\n' },
      { name: '测试点 #3：窗口等于数组长度', input: '4 4\n4 -2 7 1\n', expected: '7\n' },
      { name: '测试点 #4：严格递减序列', input: '5 2\n9 7 5 3 1\n', expected: '9 7 5 3\n', hidden: true },
    ],
  },

  {
    id: 'lc-76-minimum-window-substring',
    lcNumber: 76,
    order: 12,
    title: '最小覆盖子串',
    stage: 4,
    stageLabel: '四、子串',
    difficulty: '困难',
    tags: ['LC 76', '滑动窗口', '哈希表', '字符串'],
    ioPattern: '两行字符串 s 与 t；无解输出 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个字符串 s、一个字符串 t。返回 s 中涵盖 t 所有字符的最小子串。如果 s 中不存在涵盖 t 所有字符的子串，则返回 EMPTY。\n\n注意：对于 t 中重复字符，我们寻找的子字符串中该字符数量必须不少于 t 中该字符数量。如果 s 中存在这样的子串，题目保证它是唯一的答案。',
    inputFormat: '第一行包含一个字符串 s。\n第二行包含一个字符串 t。',
    outputFormat: '输出一行，表示最小覆盖子串；若不存在，输出 EMPTY。',
    constraints: '1 <= s.length(), t.length() <= 10^5\ns 和 t 由英文字母（区分大小写）组成。',
    samples: [
      {
        input: 'ADOBECODEBANC\nABC',
        output: 'BANC',
        explanation: '最小覆盖子串 "BANC" 包含来自字符串 t 的 A、B 和 C。',
      },
    ],
    pitfalls: [
      's 和 t 包含大小写字母，频次数组开 128 大小直接按 ASCII 索引即可。',
      'valid 计数应统计“已达标的不同字符种类数”，而不是总字符个数，避免多余重复字符误增 valid。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        String t = br.readLine().trim();

        int[] need = new int[128];
        int required = 0;
        for (int i = 0; i < t.length(); i++) {
            char c = t.charAt(i);
            if (need[c] == 0) required++;
            need[c]++;
        }

        int[] win = new int[128];
        int valid = 0, l = 0;
        int bestStart = 0, bestLen = Integer.MAX_VALUE;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (need[c] > 0) {
                win[c]++;
                if (win[c] == need[c]) valid++;
            }
            while (valid == required) {
                if (r - l + 1 < bestLen) {
                    bestLen = r - l + 1;
                    bestStart = l;
                }
                char d = s.charAt(l++);
                if (need[d] > 0) {
                    if (win[d] == need[d]) valid--;
                    win[d]--;
                }
            }
        }

        if (bestLen == Integer.MAX_VALUE) {
            System.out.println("EMPTY");
        } else {
            System.out.println(s.substring(bestStart, bestStart + bestLen));
        }
    }
}
`,
    solutionNote: '经典不定长滑动窗口：右指针扩张直到所有所需字符种类都达标，随后不断收缩左指针更新最短答案。时间复杂度 O(|s| + |t|)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'ADOBECODEBANC\nABC\n', expected: 'BANC\n' },
      { name: '测试点 #2：完全相等', input: 'a\na\n', expected: 'a\n' },
      { name: '测试点 #3：频次不足输出 EMPTY', input: 'a\naa\n', expected: 'EMPTY\n' },
      { name: '测试点 #4：区分大小写与重复字符', input: 'abAbBbaA\naAB\n', expected: 'BbaA\n', hidden: true },
    ],
  },

  // ===================== 五、普通数组 (13-17) =====================
  {
    id: 'lc-53-maximum-subarray',
    lcNumber: 53,
    order: 13,
    title: '最大子数组和',
    stage: 5,
    stageLabel: '五、普通数组',
    difficulty: '中等',
    tags: ['LC 53', '动态规划', 'Kadane', '数组'],
    ioPattern: '首行 n + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的整数数组 nums，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一个整数，表示最大连续子数组和。',
    constraints: '1 <= n <= 10^5\n-10^4 <= nums[i] <= 10^4',
    samples: [
      {
        input: '9\n-2 1 -3 4 -1 2 1 -5 4',
        output: '6',
        explanation: '连续子数组 [4, -1, 2, 1] 的和最大，为 6。',
      },
    ],
    pitfalls: [
      '当数组全为负数时，答案也是负数（至少选一个元素），因此 ans 不能初始化为 0，应初始化为 nums[0]。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());

        long cur = Long.parseLong(st.nextToken());
        long best = cur;
        for (int i = 1; i < n; i++) {
            long x = Long.parseLong(st.nextToken());
            cur = Math.max(x, cur + x);
            if (cur > best) best = cur;
        }
        System.out.println(best);
    }
}
`,
    solutionNote: 'Kadane 算法（动态规划）：设 cur 为以当前元素结尾的最大子数组和，转移方程 cur = max(x, cur + x)。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', expected: '6\n' },
      { name: '测试点 #2：单元素数组', input: '1\n1\n', expected: '1\n' },
      { name: '测试点 #3：全负数数组', input: '4\n-5 -2 -8 -3\n', expected: '-2\n' },
      { name: '测试点 #4：全正数之和', input: '5\n5 4 -1 7 8\n', expected: '23\n', hidden: true },
    ],
  },

  {
    id: 'lc-56-merge-intervals',
    lcNumber: 56,
    order: 14,
    title: '合并区间',
    stage: 5,
    stageLabel: '五、普通数组',
    difficulty: '中等',
    tags: ['LC 56', '排序', '区间合并'],
    ioPattern: '首行 n + 随后 n 行每行两个整数 l r',
    timeLimitMs: 1500,
    description:
      '以数组 intervals 表示若干个区间的集合，其中单个区间为 [start_i, end_i]。请你合并所有重叠的区间（端点相接也算重叠），并按区间左端点升序逐行输出合并后的不重叠区间。',
    inputFormat: '第一行包含一个整数 n。\n接下来 n 行，每行包含两个以空格分隔的整数 start_i 和 end_i。',
    outputFormat: '按左端点升序输出若干行，每行两个以空格分隔的整数表示合并后的区间。',
    constraints: '1 <= n <= 10^4\n0 <= start_i <= end_i <= 10^4',
    samples: [
      {
        input: '4\n1 3\n2 6\n8 10\n15 18',
        output: '1 6\n8 10\n15 18',
        explanation: '区间 [1, 3] 和 [2, 6] 重叠，合并为 [1, 6]。',
      },
    ],
    pitfalls: [
      '合并重叠区间时右端点必须取 Math.max(curEnd, nextEnd)，不能直接覆盖为 nextEnd（防止大区间完全包含小区间时右端点缩水）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            intervals[i][0] = Integer.parseInt(st.nextToken());
            intervals[i][1] = Integer.parseInt(st.nextToken());
        }

        Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        StringBuilder sb = new StringBuilder();
        int curL = intervals[0][0], curR = intervals[0][1];
        for (int i = 1; i < n; i++) {
            if (intervals[i][0] <= curR) {
                curR = Math.max(curR, intervals[i][1]);
            } else {
                sb.append(curL).append(' ').append(curR).append('\\n');
                curL = intervals[i][0];
                curR = intervals[i][1];
            }
        }
        sb.append(curL).append(' ').append(curR).append('\\n');
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '按左端点升序排序后线性扫描，若当前区间左端点 <= 已合并区间右端点则扩展右端点，否则输出旧区间并开启新区间。时间复杂度 O(n log n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4\n1 3\n2 6\n8 10\n15 18\n', expected: '1 6\n8 10\n15 18\n' },
      { name: '测试点 #2：端点相接', input: '2\n1 4\n4 5\n', expected: '1 5\n' },
      { name: '测试点 #3：区间包含与乱序', input: '3\n1 10\n2 3\n4 8\n', expected: '1 10\n' },
      { name: '测试点 #4：单个区间', input: '1\n0 0\n', expected: '0 0\n', hidden: true },
    ],
  },

  {
    id: 'lc-189-rotate-array',
    lcNumber: 189,
    order: 15,
    title: '轮转数组',
    stage: 5,
    stageLabel: '五、普通数组',
    difficulty: '中等',
    tags: ['LC 189', '数组', '双指针', '三次翻转'],
    ioPattern: '首行 n 与 k + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给定一个长度为 n 的整数数组 nums，将数组中的元素向右轮转 k 个位置，其中 k 是非负数。',
    inputFormat: '第一行包含两个整数 n 和 k。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行 n 个以空格分隔的整数，表示轮转后的数组。',
    constraints: '1 <= n <= 10^5\n0 <= k <= 10^9\n-2^31 <= nums[i] <= 2^31 - 1',
    samples: [
      {
        input: '7 3\n1 2 3 4 5 6 7',
        output: '5 6 7 1 2 3 4',
        explanation: '向右轮转 3 步后，末尾 3 个元素 [5, 6, 7] 移到数组最前面。',
      },
    ],
    pitfalls: [
      'k 可能远大于 n（甚至达到 10^9），必须先执行 k %= n！',
      '当 k % n == 0 时数组保持不变。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    private static void reverse(int[] a, int l, int r) {
        while (l < r) {
            int tmp = a[l];
            a[l] = a[r];
            a[r] = tmp;
            l++;
            r--;
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken()) % n;

        st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(st.nextToken());
        }

        if (k > 0) {
            reverse(nums, 0, n - 1);
            reverse(nums, 0, k - 1);
            reverse(nums, k, n - 1);
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(nums[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '三次原地翻转法：先整体翻转 [0, n-1]，再分别翻转 [0, k-1] 和 [k, n-1]。时间复杂度 O(n)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '7 3\n1 2 3 4 5 6 7\n', expected: '5 6 7 1 2 3 4\n' },
      { name: '测试点 #2：含负数', input: '4 2\n-1 -100 3 99\n', expected: '3 99 -1 -100\n' },
      { name: '测试点 #3：k 大于 n', input: '3 10\n10 20 30\n', expected: '30 10 20\n' },
      { name: '测试点 #4：k 为 n 的倍数', input: '4 8\n1 2 3 4\n', expected: '1 2 3 4\n', hidden: true },
    ],
  },

  {
    id: 'lc-238-product-except-self',
    lcNumber: 238,
    order: 16,
    title: '除自身以外数组的乘积',
    stage: 5,
    stageLabel: '五、普通数组',
    difficulty: '中等',
    tags: ['LC 238', '前缀积', '数组'],
    ioPattern: '首行 n + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的整数数组 nums，返回数组 answer，其中 answer[i] 等于 nums 中除 nums[i] 之外其余各元素的乘积。\n\n题目数据保证数组 nums 之中任意元素的全部前缀元素和后缀元素的乘积都在 32 位整数范围内。请不要使用除法，且在 O(n) 时间复杂度内完成此题。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行 n 个以空格分隔的整数 answer[0..n-1]。',
    constraints: '2 <= n <= 10^5\n-30 <= nums[i] <= 30\n保证所有前缀积与后缀积都在 32 位有符号整数范围内。',
    samples: [
      {
        input: '4\n1 2 3 4',
        output: '24 12 8 6',
        explanation: '除自身外的乘积依次为 2*3*4=24、1*3*4=12、1*2*4=8、1*2*3=6。',
      },
    ],
    pitfalls: [
      '数组中可能包含一个或多个 0，严禁使用“总乘积除以 nums[i]”，否则会触发除零异常。',
      '利用输出数组先存前缀积，再从右向左维护单个 suffix 变量即可做到 O(1) 额外空间。',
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

        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) {
            ans[i] = ans[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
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
    solutionNote: '两遍线性扫描：第一遍把每个位置左侧所有元素之积写入 ans[i]，第二遍从右往左累乘右侧后缀积。时间复杂度 O(n)，除输出数组外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4\n1 2 3 4\n', expected: '24 12 8 6\n' },
      { name: '测试点 #2：含单个 0', input: '5\n-1 1 0 -3 3\n', expected: '0 0 9 0 0\n' },
      { name: '测试点 #3：含多个 0', input: '4\n0 2 0 4\n', expected: '0 0 0 0\n' },
      { name: '测试点 #4：两元素含负数', input: '2\n-5 7\n', expected: '7 -5\n', hidden: true },
    ],
  },

  {
    id: 'lc-41-first-missing-positive',
    lcNumber: 41,
    order: 17,
    title: '缺失的第一个正数',
    stage: 5,
    stageLabel: '五、普通数组',
    difficulty: '困难',
    tags: ['LC 41', '原地哈希', '数组'],
    ioPattern: '首行 n + 次行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的未排序整数数组 nums，请你找出其中没有出现的最小的正整数。\n\n请你实现时间复杂度为 O(n) 并且只使用常数级别额外空间的解决方案。',
    inputFormat: '第一行包含一个整数 n。\n第二行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一个正整数，表示数组中没有出现的最小正整数。',
    constraints: '1 <= n <= 10^5\n-2^31 <= nums[i] <= 2^31 - 1',
    samples: [
      {
        input: '3\n1 2 0',
        output: '3',
        explanation: '范围 [1, 2] 中的数字都在数组中，缺失的最小正整数是 3。',
      },
    ],
    pitfalls: [
      '交换条件必须是 nums[nums[i] - 1] != nums[i] 而不是 nums[i] != i + 1，否则遇到重复正整数会死循环！',
      '答案一定落在 [1, n + 1] 之间，超出 [1, n] 的数（负数、0、大于 n 的数）直接忽略。',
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

        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int targetIdx = nums[i] - 1;
                int tmp = nums[targetIdx];
                nums[targetIdx] = nums[i];
                nums[i] = tmp;
            }
        }

        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                System.out.println(i + 1);
                return;
            }
        }
        System.out.println(n + 1);
    }
}
`,
    solutionNote: '原地置换（桶排序思想）：把每个处于 [1, n] 内的值 x 放到下标 x - 1 处。之后从左向右找第一个不满足 nums[i] == i + 1 的位置即为答案。时间复杂度 O(n)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3\n1 2 0\n', expected: '3\n' },
      { name: '测试点 #2：缺失中间正数', input: '4\n3 4 -1 1\n', expected: '2\n' },
      { name: '测试点 #3：全大于 1', input: '5\n7 8 9 11 12\n', expected: '1\n' },
      { name: '测试点 #4：含重复正数防死循环', input: '4\n1 1 2 2\n', expected: '3\n', hidden: true },
    ],
  },

  // ===================== 六、矩阵 (18-21) =====================
  {
    id: 'lc-73-set-matrix-zeroes',
    lcNumber: 73,
    order: 18,
    title: '矩阵置零',
    stage: 6,
    stageLabel: '六、矩阵',
    difficulty: '中等',
    tags: ['LC 73', '矩阵', '原地标记'],
    ioPattern: '首行 m n + 随后 m 行每行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给定一个 m x n 的矩阵，如果一个元素为 0，则将其所在行和列的所有元素都设为 0。请使用原地算法完成。',
    inputFormat: '第一行包含两个整数 m 和 n。\n接下来 m 行，每行包含 n 个以空格分隔的整数。',
    outputFormat: '输出 m 行，每行包含 n 个以空格分隔的整数，表示置零后的矩阵。',
    constraints: '1 <= m, n <= 200\n-2^31 <= matrix[i][j] <= 2^31 - 1',
    samples: [
      {
        input: '3 3\n1 1 1\n1 0 1\n1 1 1',
        output: '1 0 1\n0 0 0\n1 0 1',
        explanation: '元素 (1, 1) 为 0，将其所在的第 1 行和第 1 列全部置为 0。',
      },
    ],
    pitfalls: [
      '用第 0 行和第 0 列作为标记位时，必须先用两个布尔变量记录原第 0 行、第 0 列本身是否含 0，最后再处理它们，否则会互相污染。',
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
        int[][] mat = new int[m][n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                mat[i][j] = Integer.parseInt(st.nextToken());
            }
        }

        boolean firstRowZero = false, firstColZero = false;
        for (int j = 0; j < n; j++) {
            if (mat[0][j] == 0) {
                firstRowZero = true;
                break;
            }
        }
        for (int i = 0; i < m; i++) {
            if (mat[i][0] == 0) {
                firstColZero = true;
                break;
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (mat[i][j] == 0) {
                    mat[i][0] = 0;
                    mat[0][j] = 0;
                }
            }
        }
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (mat[i][0] == 0 || mat[0][j] == 0) {
                    mat[i][j] = 0;
                }
            }
        }
        if (firstRowZero) {
            Arrays.fill(mat[0], 0);
        }
        if (firstColZero) {
            for (int i = 0; i < m; i++) mat[i][0] = 0;
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) sb.append(' ');
                sb.append(mat[i][j]);
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '借用矩阵首行和首列记录其余各行各列是否需要置零，再用两个布尔标记单独记录首行首列自身状态。时间复杂度 O(mn)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n1 1 1\n1 0 1\n1 1 1\n', expected: '1 0 1\n0 0 0\n1 0 1\n' },
      { name: '测试点 #2：首行含两个 0', input: '3 4\n0 1 2 0\n3 4 5 2\n1 3 1 5\n', expected: '0 0 0 0\n0 4 5 0\n0 3 1 0\n' },
      { name: '测试点 #3：无零矩阵', input: '2 2\n5 6\n7 8\n', expected: '5 6\n7 8\n' },
      { name: '测试点 #4：单列含零', input: '3 1\n1\n0\n2\n', expected: '0\n0\n0\n', hidden: true },
    ],
  },

  {
    id: 'lc-54-spiral-matrix',
    lcNumber: 54,
    order: 19,
    title: '螺旋矩阵',
    stage: 6,
    stageLabel: '六、矩阵',
    difficulty: '中等',
    tags: ['LC 54', '矩阵', '模拟'],
    ioPattern: '首行 m n + 随后 m 行每行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个 m 行 n 列的矩阵 matrix，请按照顺时针螺旋顺序，返回矩阵中的所有元素。',
    inputFormat: '第一行包含两个整数 m 和 n。\n接下来 m 行，每行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行 m * n 个以空格分隔的整数，表示顺时针螺旋遍历结果。',
    constraints: '1 <= m, n <= 100\n-100 <= matrix[i][j] <= 100',
    samples: [
      {
        input: '3 3\n1 2 3\n4 5 6\n7 8 9',
        output: '1 2 3 6 9 8 7 4 5',
        explanation: '顺时针螺旋顺序依次为 1 -> 2 -> 3 -> 6 -> 9 -> 8 -> 7 -> 4 -> 5。',
      },
    ],
    pitfalls: [
      '遍历完上边和右边后，在遍历下边（right -> left）和左边（bottom -> top）之前必须分别检查 top <= bottom 和 left <= right，否则单行或单列矩阵会重复输出元素！',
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
        int[][] mat = new int[m][n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                mat[i][j] = Integer.parseInt(st.nextToken());
            }
        }

        int top = 0, bottom = m - 1, left = 0, right = n - 1;
        StringBuilder sb = new StringBuilder();
        boolean first = true;
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) {
                if (!first) sb.append(' ');
                sb.append(mat[top][j]);
                first = false;
            }
            top++;
            for (int i = top; i <= bottom; i++) {
                sb.append(' ').append(mat[i][right]);
            }
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) {
                    sb.append(' ').append(mat[bottom][j]);
                }
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) {
                    sb.append(' ').append(mat[i][left]);
                }
                left++;
            }
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '维护上下左右四个边界 top、bottom、left、right，每走完一条边收缩对应边界并在反向遍历前做边界合法性校验。时间复杂度 O(mn)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n1 2 3\n4 5 6\n7 8 9\n', expected: '1 2 3 6 9 8 7 4 5\n' },
      { name: '测试点 #2：长方形矩阵', input: '3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n', expected: '1 2 3 4 8 12 11 10 9 5 6 7\n' },
      { name: '测试点 #3：单行矩阵', input: '1 4\n10 20 30 40\n', expected: '10 20 30 40\n' },
      { name: '测试点 #4：单列矩阵', input: '4 1\n1\n2\n3\n4\n', expected: '1 2 3 4\n', hidden: true },
    ],
  },

  {
    id: 'lc-48-rotate-image',
    lcNumber: 48,
    order: 20,
    title: '旋转图像',
    stage: 6,
    stageLabel: '六、矩阵',
    difficulty: '中等',
    tags: ['LC 48', '矩阵', '原地操作'],
    ioPattern: '首行 n + 随后 n 行每行 n 个整数',
    timeLimitMs: 1500,
    description:
      '给定一个 n x n 的二维矩阵 matrix 表示一个图像。请你将图像顺时针旋转 90 度。\n\n你必须在原地旋转图像，这意味着你需要直接修改输入的二维矩阵。',
    inputFormat: '第一行包含一个整数 n。\n接下来 n 行，每行包含 n 个以空格分隔的整数。',
    outputFormat: '输出 n 行，每行 n 个以空格分隔的整数，表示顺时针旋转 90 度后的矩阵。',
    constraints: '1 <= n <= 200\n-1000 <= matrix[i][j] <= 1000',
    samples: [
      {
        input: '3\n1 2 3\n4 5 6\n7 8 9',
        output: '7 4 1\n8 5 2\n9 6 3',
        explanation: '顺时针旋转 90 度后，原第 0 列 [7, 4, 1] 变为新第 0 行。',
      },
    ],
    pitfalls: [
      '矩阵转置时内层循环必须从 j = i + 1 开始，如果从 j = 0 开始会把每个元素交换两次导致回到原样！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                mat[i][j] = Integer.parseInt(st.nextToken());
            }
        }

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            int l = 0, r = n - 1;
            while (l < r) {
                int tmp = mat[i][l];
                mat[i][l] = mat[i][r];
                mat[i][r] = tmp;
                l++;
                r--;
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) sb.append(' ');
                sb.append(mat[i][j]);
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '顺时针旋转 90 度等价于“沿主对角线转置 + 每一行左右翻转”。时间复杂度 O(n^2)，空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3\n1 2 3\n4 5 6\n7 8 9\n', expected: '7 4 1\n8 5 2\n9 6 3\n' },
      {
        name: '测试点 #2：4x4 矩阵',
        input: '4\n5 1 9 11\n2 4 8 10\n13 3 6 7\n15 14 12 16\n',
        expected: '15 13 2 5\n14 3 4 1\n12 6 8 9\n16 7 10 11\n',
      },
      { name: '测试点 #3：1x1 矩阵', input: '1\n42\n', expected: '42\n' },
      { name: '测试点 #4：2x2 含负数', input: '2\n-1 2\n3 -4\n', expected: '3 -1\n-4 2\n', hidden: true },
    ],
  },

  {
    id: 'lc-240-search-a-2d-matrix-ii',
    lcNumber: 240,
    order: 21,
    title: '搜索二维矩阵 II',
    stage: 6,
    stageLabel: '六、矩阵',
    difficulty: '中等',
    tags: ['LC 240', '矩阵', '二分查找', 'Z字形查找'],
    ioPattern: '首行 m n target + 随后 m 行每行 n 个整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '编写一个高效的算法来搜索 m x n 矩阵 matrix 中的一个目标值 target。该矩阵具有以下特性：\n- 每行的元素从左到右升序排列。\n- 每列的元素从上到下升序排列。\n\n如果矩阵中存在 target，输出 true，否则输出 false。',
    inputFormat: '第一行包含三个整数 m、n 和 target。\n接下来 m 行，每行包含 n 个以空格分隔的整数。',
    outputFormat: '输出一行，为 true 或 false。',
    constraints: '1 <= m, n <= 300\n-10^9 <= matrix[i][j], target <= 10^9',
    samples: [
      {
        input: '5 5 5\n1 4 7 11 15\n2 5 8 12 19\n3 6 9 16 22\n10 13 14 17 24\n18 21 23 26 30',
        output: 'true',
        explanation: '元素 5 位于第 1 行第 1 列，因此输出 true。',
      },
    ],
    pitfalls: [
      '必须从右上角 (0, n - 1) 或左下角 (m - 1, 0) 出发，因为这两个角落一个方向严格变大、另一个方向严格变小，具有单调排他性。',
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

        int[][] mat = new int[m][n];
        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < n; j++) {
                mat[i][j] = Integer.parseInt(st.nextToken());
            }
        }

        int r = 0, c = n - 1;
        while (r < m && c >= 0) {
            if (mat[r][c] == target) {
                System.out.println("true");
                return;
            } else if (mat[r][c] > target) {
                c--;
            } else {
                r++;
            }
        }
        System.out.println("false");
    }
}
`,
    solutionNote: 'Z 字形查找：从右上角出发，若当前值大于 target 则剔除当前列（c--），小于 target 则剔除当前行（r++）。时间复杂度 O(m + n)，空间复杂度 O(1)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试（存在）',
        input: '5 5 5\n1 4 7 11 15\n2 5 8 12 19\n3 6 9 16 22\n10 13 14 17 24\n18 21 23 26 30\n',
        expected: 'true\n',
      },
      {
        name: '测试点 #2：样例矩阵（不存在）',
        input: '5 5 20\n1 4 7 11 15\n2 5 8 12 19\n3 6 9 16 22\n10 13 14 17 24\n18 21 23 26 30\n',
        expected: 'false\n',
      },
      { name: '测试点 #3：单元素命中', input: '1 1 -5\n-5\n', expected: 'true\n' },
      { name: '测试点 #4：左下角命中', input: '3 3 7\n1 2 3\n4 5 6\n7 8 9\n', expected: 'true\n', hidden: true },
    ],
  },
];
