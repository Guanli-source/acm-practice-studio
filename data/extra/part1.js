// LeetCode CN Problem List mRa1uWYb (不在hot100中的常考题) — Part 1 (Orders 1–10, Java ACM Mode)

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
    id: 'extra-lc-424-character-replacement',
    lcNumber: 424,
    order: 1,
    title: '替换后的最长重复字符',
    stage: 1,
    stageLabel: '一、字符串与双指针',
    difficulty: '中等',
    tags: ['LC 424', '滑动窗口', '字符串'],
    ioPattern: '一行输入大写字母字符串 s 和整数 k；输出最长重复字符子串长度',
    timeLimitMs: 1500,
    description:
      '给你一个仅由大写英文字母组成的字符串 s 和一个整数 k。你可以选择字符串中的任一字符，并将其更改为任何其他大写英文字符，该操作最多可执行 k 次。\n\n在执行上述操作后，输出包含相同字母的最长子串的长度。',
    inputFormat: '一行包含一个大写英文字母字符串 s 和一个整数 k（0 ≤ k ≤ s.length() ≤ 100000），用空格分隔。',
    outputFormat: '输出一行一个整数，表示替换后包含相同字母的最长子串长度。',
    constraints: '1 ≤ s.length() ≤ 100000\n0 ≤ k ≤ s.length()\ns 仅由大写英文字母 A–Z 组成',
    samples: [
      {
        input: 'AABABBA 1',
        output: '4',
        explanation: '将下标 3 的 A 替换为 B 得到 "AABBBBA"，最长相同字符子串长度为 4。',
      },
    ],
    pitfalls: [
      '滑动窗口右扩时维护历史最大频次 maxCnt，当窗口长度 right - left + 1 > maxCnt + k 时左指针右移一格即可，无需重新扫描 26 个字母。',
      '注意 k == 0 的边界情况，此时等价于求最长连续相同字符子串。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();
        int k = Integer.parseInt(st.nextToken());

        int[] cnt = new int[26];
        int left = 0, maxCnt = 0;
        for (int right = 0; right < s.length(); right++) {
            int idx = s.charAt(right) - 'A';
            cnt[idx]++;
            if (cnt[idx] > maxCnt) maxCnt = cnt[idx];
            if (right - left + 1 > maxCnt + k) {
                cnt[s.charAt(left) - 'A']--;
                left++;
            }
        }
        System.out.println(s.length() - left);
    }
}
`,
    solutionNote: '窗口只会保持或增大，不会缩小，因此循环结束时 s.length() - left 就是历史最大合法窗口长度，时间复杂度 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: 'AABABBA 1\n', expected: '4\n' },
      { name: '测试点 #2：k=2 经典样例', input: 'ABAB 2\n', expected: '4\n' },
      { name: '测试点 #3：k=0 不可替换', input: 'AAABBBCC 0\n', expected: '3\n' },
      { name: '测试点 #4：隐藏长串边界', input: 'ABCDEABCDEAAAAA 2\n', expected: '7\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-165-compare-version',
    lcNumber: 165,
    order: 2,
    title: '比较版本号',
    stage: 1,
    stageLabel: '一、字符串与双指针',
    difficulty: '中等',
    tags: ['LC 165', '双指针', '字符串解析'],
    ioPattern: '一行输入两个版本号字符串 version1 和 version2；输出 -1、0 或 1',
    timeLimitMs: 1500,
    description:
      '给你两个版本号字符串 version1 和 version2，请你比较它们。版本号由一个或多个修订号组成，各修订号由一个 \'.\' 连接。每个修订号由多位数字组成，可能包含前导零。\n\n从左到右依次比较对应修订号的整数值（忽略前导零，缺失的修订号视为 0）。\n- 如果 version1 > version2，输出 1；\n- 如果 version1 < version2，输出 -1；\n- 除此之外输出 0。',
    inputFormat: '一行包含两个用空格分隔的版本号字符串 version1 和 version2。',
    outputFormat: '输出一行一个整数：-1、0 或 1。',
    constraints: '1 ≤ version1.length(), version2.length() ≤ 500\n每个修订号均在 32 位 int 范围内',
    samples: [
      {
        input: '1.01 1.001',
        output: '0',
        explanation: '忽略前导零后，01 和 001 都等于 1。',
      },
    ],
    pitfalls: [
      'Java 中 String.split() 接收的是正则表达式！必须写 split("\\\\.")，直接写 split(".") 会匹配任意字符并返回空数组！',
      '推荐用双指针按段累加数值，O(1) 额外空间，完全避开正则转义陷阱。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String v1 = st.nextToken();
        String v2 = st.nextToken();

        int i = 0, j = 0, n = v1.length(), m = v2.length();
        while (i < n || j < m) {
            long x = 0;
            while (i < n && v1.charAt(i) != '.') {
                x = x * 10 + (v1.charAt(i) - '0');
                i++;
            }
            i++;
            long y = 0;
            while (j < m && v2.charAt(j) != '.') {
                y = y * 10 + (v2.charAt(j) - '0');
                j++;
            }
            j++;
            if (x != y) {
                System.out.println(x < y ? -1 : 1);
                return;
            }
        }
        System.out.println(0);
    }
}
`,
    solutionNote: '双指针逐段解析版本号，用 long 累加避免个别修订号过大溢出。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试（前导零相等）', input: '1.01 1.001\n', expected: '0\n' },
      { name: '测试点 #2：末尾补零相等', input: '1.0 1.0.0\n', expected: '0\n' },
      { name: '测试点 #3：小于情况', input: '0.1 1.1\n', expected: '-1\n' },
      { name: '测试点 #4：隐藏多段大于比较', input: '1.2.10 1.2.2.99\n', expected: '1\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-415-add-strings',
    lcNumber: 415,
    order: 3,
    title: '字符串相加',
    stage: 1,
    stageLabel: '一、字符串与双指针',
    difficulty: '简单',
    tags: ['LC 415', '高精度', '模拟'],
    ioPattern: '一行输入两个超大非负整数字符串 num1 和 num2；输出相加结果字符串',
    timeLimitMs: 1500,
    description:
      '给定两个字符串形式的非负整数 num1 和 num2，计算它们的和并同样以字符串形式输出。\n\n要求：请手写竖式逐位相加进位逻辑，不要直接依赖 BigInteger 或将整个字符串转为整数（面试高频手撕题）。',
    inputFormat: '一行包含两个用空格分隔的非负整数字符串 num1 和 num2。',
    outputFormat: '输出一行字符串，表示 num1 + num2 的结果。',
    constraints: '1 ≤ num1.length(), num2.length() ≤ 10000\n除了数字 0 本身之外，不包含任何前导零',
    samples: [
      {
        input: '456 77',
        output: '533',
      },
    ],
    pitfalls: [
      '从末尾开始遍历，循环条件写 while (i >= 0 || j >= 0 || carry != 0)，这样最高位的进位不会被漏掉！',
      'StringBuilder 追加的是低位到高位，最后别忘了调用 reverse()。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String a = st.nextToken();
        String b = st.nextToken();

        StringBuilder sb = new StringBuilder();
        int i = a.length() - 1, j = b.length() - 1, carry = 0;
        while (i >= 0 || j >= 0 || carry != 0) {
            int x = i >= 0 ? a.charAt(i--) - '0' : 0;
            int y = j >= 0 ? b.charAt(j--) - '0' : 0;
            int sum = x + y + carry;
            sb.append((char) ('0' + (sum % 10)));
            carry = sum / 10;
        }
        System.out.println(sb.reverse());
    }
}
`,
    solutionNote: '竖式加法模板几乎是所有互联网公司一面/笔试必考基础题，建议闭眼写出。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '456 77\n', expected: '533\n' },
      { name: '测试点 #2：零加零', input: '0 0\n', expected: '0\n' },
      { name: '测试点 #3：连续进位溢出 long', input: '999999999999999999999999999999 1\n', expected: '1000000000000000000000000000000\n' },
      { name: '测试点 #4：隐藏超长不等长加法', input: '123456789012345678901234567890 98765432109876543210\n', expected: '123456789111111111011111111100\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-88-merge-sorted-array',
    lcNumber: 88,
    order: 4,
    title: '合并两个有序数组',
    stage: 1,
    stageLabel: '一、字符串与双指针',
    difficulty: '简单',
    tags: ['LC 88', '双指针', '逆向归并'],
    ioPattern: '第一行 m n；接着 m 个升序整数和 n 个升序整数（为空则省略）；输出合并后数组',
    timeLimitMs: 1500,
    description:
      '给你两个按非递减顺序排列的整数数组 nums1（有效长度 m）和 nums2（有效长度 n）。请你构建长度为 m + n 的 nums1（前 m 项为有效元素，后 n 项预留给 nums2），采用从后往前的双指针原地归并，最后输出合并后的有序数组。',
    inputFormat:
      '第一行两个整数 m 和 n（0 ≤ m, n ≤ 50000，m + n ≥ 1）。\n若 m > 0，接着给出 m 个非递减整数；若 n > 0，再接着给出 n 个非递减整数。',
    outputFormat: '输出一行 m + n 个用单个空格分隔的整数。',
    constraints: '0 ≤ m, n ≤ 50000，m + n ≥ 1\n-10^9 ≤ nums1[i], nums2[j] ≤ 10^9',
    samples: [
      {
        input: '3 3\n1 2 3\n2 5 6',
        output: '1 2 2 3 5 6',
      },
    ],
    pitfalls: [
      '当 m == 0 或 n == 0 时输入可能没有空行，使用 FastScanner 按 token 读取是最稳妥的。',
      '逆向双指针只需在 p2 >= 0 时继续归并，nums1 剩余的前缀本来就在正确位置上。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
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
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int m = fs.nextInt();
        int n = fs.nextInt();
        int[] nums1 = new int[m + n];
        for (int i = 0; i < m; i++) nums1[i] = fs.nextInt();
        int[] nums2 = new int[n];
        for (int i = 0; i < n; i++) nums2[i] = fs.nextInt();

        int i = m - 1, j = n - 1, k = m + n - 1;
        while (j >= 0) {
            if (i >= 0 && nums1[i] > nums2[j]) {
                nums1[k--] = nums1[i--];
            } else {
                nums1[k--] = nums2[j--];
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int idx = 0; idx < m + n; idx++) {
            if (idx > 0) sb.append(' ');
            sb.append(nums1[idx]);
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '从后往前填入最大值，不会覆盖 nums1 中尚未比较的有效元素。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n1 2 3\n2 5 6\n', expected: '1 2 2 3 5 6\n' },
      { name: '测试点 #2：m=0 空 nums1', input: '0 3\n-5 0 7\n', expected: '-5 0 7\n' },
      { name: '测试点 #3：n=0 空 nums2', input: '3 0\n1 4 9\n', expected: '1 4 9\n' },
      { name: '测试点 #4：隐藏全负数交叉归并', input: '4 4\n-10 -5 0 8\n-10 -6 2 9\n', expected: '-10 -10 -6 -5 0 2 8 9\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-31-next-permutation',
    lcNumber: 31,
    order: 5,
    title: '下一个排列',
    stage: 2,
    stageLabel: '二、数组与手撕排序',
    difficulty: '中等',
    tags: ['LC 31', '双指针', '字典序'],
    ioPattern: '第一行 n，第二行 n 个整数；输出下一个字典序排列',
    timeLimitMs: 1500,
    description:
      '整数数组的下一个排列是指其整数的下一个字典序更大的排列。如果不存在下一个更大的排列，则重排为字典序最小的排列（升序排列）。\n\n请你原地修改数组并输出最终结果。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个用空格分隔的整数。',
    outputFormat: '输出一行 n 个用单个空格分隔的整数。',
    constraints: '1 ≤ n ≤ 100000，0 ≤ nums[i] ≤ 10^9',
    samples: [
      {
        input: '3\n1 2 3',
        output: '1 3 2',
      },
    ],
    pitfalls: [
      '从右向左找第一个 nums[i] < nums[i + 1]，注意不要漏掉重复元素时的严格不等号：寻找交换点时同样用 nums[j] <= nums[i] 继续向左。',
      '交换后只需反转 [i + 1, n - 1] 即可（它本来就是降序的），无需调用 Arrays.sort。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static void swap(int[] a, int i, int j) {
        int t = a[i];
        a[i] = a[j];
        a[j] = t;
    }

    static void reverse(int[] a, int l, int r) {
        while (l < r) swap(a, l++, r--);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());

        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i >= 0) {
            int j = n - 1;
            while (a[j] <= a[i]) j--;
            swap(a, i, j);
        }
        reverse(a, i + 1, n - 1);

        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) sb.append(' ');
            sb.append(a[k]);
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '三步走：找拐点 i → 找右侧首个大于 a[i] 的 j 并交换 → 反转 i 右侧后缀。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3\n1 2 3\n', expected: '1 3 2\n' },
      { name: '测试点 #2：完全降序回到升序', input: '3\n3 2 1\n', expected: '1 2 3\n' },
      { name: '测试点 #3：含重复元素', input: '3\n1 1 5\n', expected: '1 5 1\n' },
      { name: '测试点 #4：隐藏复杂后缀进位', input: '6\n1 5 8 4 7 6\n', expected: '1 5 8 6 4 7\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-912-sort-an-array',
    lcNumber: 912,
    order: 6,
    title: '排序数组（手撕快排/归并）',
    stage: 2,
    stageLabel: '二、数组与手撕排序',
    difficulty: '中等',
    tags: ['LC 912', '手撕排序', '三路快排/归并'],
    ioPattern: '第一行 n，第二行 n 个整数；输出升序排序后的 n 个整数',
    timeLimitMs: 1500,
    description:
      '给你一个整数数组 nums，请你将该数组升序排列并输出。\n\n面试高频考点：请不要直接调用 Arrays.sort()，尝试手写随机基准三路快排或归并排序，确保在已排序、全相同元素等极端数据下依然稳定保持 O(n log n)！',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 50000）。\n第二行 n 个用空格分隔的整数。',
    outputFormat: '输出一行 n 个用单个空格分隔的升序整数。',
    constraints: '1 ≤ n ≤ 50000\n-50000 ≤ nums[i] ≤ 50000',
    samples: [
      {
        input: '6\n5 1 1 2 0 0',
        output: '0 0 1 1 2 5',
      },
    ],
    pitfalls: [
      '普通双路快排在「全部元素相等」或「已经有序」时会退化到 O(n^2) 直接 TLE 或爆栈！',
      '使用归并排序（或随机 pivot + 三路划分快排）可以彻底免疫极端输入。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static int[] temp;

    static void mergeSort(int[] a, int l, int r) {
        if (l >= r) return;
        int mid = l + ((r - l) >>> 1);
        mergeSort(a, l, mid);
        mergeSort(a, mid + 1, r);
        if (a[mid] <= a[mid + 1]) return;
        int i = l, j = mid + 1, k = l;
        while (i <= mid && j <= r) {
            if (a[i] <= a[j]) temp[k++] = a[i++];
            else temp[k++] = a[j++];
        }
        while (i <= mid) temp[k++] = a[i++];
        while (j <= r) temp[k++] = a[j++];
        System.arraycopy(temp, l, a, l, r - l + 1);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        temp = new int[n];
        mergeSort(a, 0, n - 1);

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(a[i]);
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '带剪枝（if (a[mid] <= a[mid + 1]) return;）的归并排序，最坏也是严格 O(n log n)，有序数组更是 O(n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\n5 1 1 2 0 0\n', expected: '0 0 1 1 2 5\n' },
      { name: '测试点 #2：全相等元素压测', input: `200\n${Array(200).fill(7).join(' ')}\n`, expected: `${Array(200).fill(7).join(' ')}\n` },
      { name: '测试点 #3：含负数逆序', input: '5\n10 -3 0 -50 2\n', expected: '-50 -3 0 2 10\n' },
      {
        name: '测试点 #4：隐藏已排序+逆序混合 (n=200)',
        input: `200\n${Array.from({ length: 200 }, (_, i) => 200 - i).join(' ')}\n`,
        expected: `${Array.from({ length: 200 }, (_, i) => i + 1).join(' ')}\n`,
        hidden: true,
      },
    ],
  },
  {
    id: 'extra-lc-232-queue-using-stacks',
    lcNumber: 232,
    order: 7,
    title: '用栈实现队列',
    stage: 3,
    stageLabel: '三、栈与队列设计',
    difficulty: '简单',
    tags: ['LC 232', '双栈设计', '指令模拟'],
    ioPattern: '第一行 q，接下来 q 行操作指令（push x / pop / peek / empty）；按行输出查询结果',
    timeLimitMs: 1500,
    description:
      '请你仅使用两个栈实现先入先出队列（FIFO），支持四种操作：push x、pop、peek、empty。\n\nACM 指令模拟：第一行给出操作次数 q，接下来 q 行每行一条指令；对 pop 和 peek 输出对应的整数，对 empty 输出 true 或 false（均占一行）。',
    inputFormat: '第一行一个整数 q（1 ≤ q ≤ 10000）。\n接下来 q 行，每行是 push x、pop、peek 或 empty 之一（保证 pop/peek 时队列非空）。',
    outputFormat: '对每次 pop、peek 或 empty 操作输出一行结果。',
    constraints: '1 ≤ q ≤ 10000，-10^9 ≤ x ≤ 10^9',
    samples: [
      {
        input: '6\npush 1\npush 2\npeek\npop\nempty\npop',
        output: '1\n1\nfalse\n2',
      },
    ],
    pitfalls: [
      '只有当 outStack 为空时，才把 inStack 的所有元素一次性倒进 outStack！这样每个元素最多入栈/出栈两次，均摊 O(1)。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class MyQueue {
        ArrayDeque<Integer> in = new ArrayDeque<>();
        ArrayDeque<Integer> out = new ArrayDeque<>();

        void push(int x) { in.push(x); }

        void move() {
            if (out.isEmpty()) {
                while (!in.isEmpty()) out.push(in.pop());
            }
        }

        int pop() { move(); return out.pop(); }
        int peek() { move(); return out.peek(); }
        boolean empty() { return in.isEmpty() && out.isEmpty(); }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        MyQueue mq = new MyQueue();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if ("push".equals(op)) {
                mq.push(Integer.parseInt(st.nextToken()));
            } else if ("pop".equals(op)) {
                sb.append(mq.pop()).append('\\n');
            } else if ("peek".equals(op)) {
                sb.append(mq.peek()).append('\\n');
            } else {
                sb.append(mq.empty()).append('\\n');
            }
        }
        System.out.print(sb);
    }
}
`,
    solutionNote: '设计类题目在 ACM 模式下通常采用「指令流」格式，用 StringTokenizer 逐行解析指令最清晰。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\npush 1\npush 2\npeek\npop\nempty\npop\n', expected: '1\n1\nfalse\n2\n' },
      { name: '测试点 #2：初始判空与清空再入', input: '6\nempty\npush 10\npop\nempty\npush 20\npeek\n', expected: 'true\n10\ntrue\n20\n' },
      { name: '测试点 #3：交替 push 和 pop', input: '7\npush 1\npush 2\npop\npush 3\npop\npop\nempty\n', expected: '1\n2\n3\ntrue\n' },
      { name: '测试点 #4：隐藏负数与连续操作', input: '8\npush -5\npush 0\npush 9\npeek\npop\npush -100\npop\npop\n', expected: '-5\n-5\n0\n9\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-225-stack-using-queues',
    lcNumber: 225,
    order: 8,
    title: '用队列实现栈',
    stage: 3,
    stageLabel: '三、栈与队列设计',
    difficulty: '简单',
    tags: ['LC 225', '队列设计', '指令模拟'],
    ioPattern: '第一行 q，接下来 q 行操作指令（push x / pop / top / empty）；按行输出查询结果',
    timeLimitMs: 1500,
    description:
      '请你仅使用队列实现一个后入先出（LIFO）的栈，支持 push x、pop、top、empty 四种操作。\n\nACM 指令模拟：对 pop 和 top 输出对应整数，对 empty 输出 true 或 false。',
    inputFormat: '第一行一个整数 q（1 ≤ q ≤ 10000）。\n接下来 q 行，每行是 push x、pop、top 或 empty 之一（保证 pop/top 时栈非空）。',
    outputFormat: '对每次 pop、top 或 empty 操作输出一行结果。',
    constraints: '1 ≤ q ≤ 10000，-10^9 ≤ x ≤ 10^9',
    samples: [
      {
        input: '6\npush 1\npush 2\ntop\npop\nempty\npop',
        output: '2\n2\nfalse\n1',
      },
    ],
    pitfalls: [
      '单队列写法最优雅：新元素 offer 进队尾后，把前面的 size - 1 个元素依次 poll 再 offer 回队尾，这样队头永远是栈顶！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class MyStack {
        Queue<Integer> q = new ArrayDeque<>();

        void push(int x) {
            int sz = q.size();
            q.offer(x);
            for (int i = 0; i < sz; i++) {
                q.offer(q.poll());
            }
        }

        int pop() { return q.poll(); }
        int top() { return q.peek(); }
        boolean empty() { return q.isEmpty(); }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        MyStack ms = new MyStack();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if ("push".equals(op)) {
                ms.push(Integer.parseInt(st.nextToken()));
            } else if ("pop".equals(op)) {
                sb.append(ms.pop()).append('\\n');
            } else if ("top".equals(op)) {
                sb.append(ms.top()).append('\\n');
            } else {
                sb.append(ms.empty()).append('\\n');
            }
        }
        System.out.print(sb);
    }
}
`,
    solutionNote: '只用单队列就完成了栈的语义，push O(n)，pop/top/empty 均为 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '6\npush 1\npush 2\ntop\npop\nempty\npop\n', expected: '2\n2\nfalse\n1\n' },
      { name: '测试点 #2：初始判空与清空', input: '6\nempty\npush 42\npop\nempty\npush -7\ntop\n', expected: 'true\n42\ntrue\n-7\n' },
      { name: '测试点 #3：交替入栈出栈', input: '7\npush 1\npush 2\npop\npush 3\ntop\npop\npop\n', expected: '2\n3\n3\n1\n' },
      { name: '测试点 #4：隐藏连续反转验证', input: '9\npush 10\npush 20\npush 30\npop\npop\npush 40\npop\npop\nempty\n', expected: '30\n20\n40\n10\ntrue\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-83-delete-duplicates',
    lcNumber: 83,
    order: 9,
    title: '删除排序链表中的重复元素',
    stage: 4,
    stageLabel: '四、链表去重',
    difficulty: '简单',
    tags: ['LC 83', 'ListNode', '链表去重'],
    ioPattern: '第一行 n（可能为 0），接着 n 个升序节点值；输出去重后链表或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给定一个已排序链表的长度 n 及各节点值，请你手动构建单链表并删除所有重复的元素，使每个元素只出现一次。输出去重后的链表；若为空链表，输出 EMPTY。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 10000）。\n若 n > 0，第二行包含 n 个升序整数。',
    outputFormat: '输出一行去重后的节点值（空格分隔）；若为空输出 EMPTY。',
    constraints: '0 ≤ n ≤ 10000',
    samples: [
      {
        input: '5\n1 1 2 3 3',
        output: '1 2 3',
      },
    ],
    pitfalls: [
      '删掉重复节点 cur.next = cur.next.next 后，cur 不要立即后移！因为可能存在连续三个或以上相同元素。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        StringTokenizer st = new StringTokenizer(br.readLine());
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(Integer.parseInt(st.nextToken()));
            tail = tail.next;
        }
        ListNode cur = dummy.next;
        while (cur != null && cur.next != null) {
            if (cur.val == cur.next.val) {
                cur.next = cur.next.next;
            } else {
                cur = cur.next;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (p != dummy.next) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '因为头节点一定会保留，所以可以直接原地删除后继重复节点。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n1 1 2 3 3\n', expected: '1 2 3\n' },
      { name: '测试点 #2：空链表', input: '0\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：全部相同元素', input: '4\n7 7 7 7\n', expected: '7\n' },
      { name: '测试点 #4：隐藏含负数多段重复', input: '7\n-5 -5 -1 0 0 0 3\n', expected: '-5 -1 0 3\n', hidden: true },
    ],
  },
  {
    id: 'extra-lc-82-delete-duplicates-ii',
    lcNumber: 82,
    order: 10,
    title: '删除排序链表中的重复元素 II',
    stage: 4,
    stageLabel: '四、链表去重',
    difficulty: '中等',
    tags: ['LC 82', 'ListNode', '虚拟头节点'],
    ioPattern: '第一行 n（可能为 0），接着 n 个升序节点值；只保留唯一出现的元素，空则输出 EMPTY',
    timeLimitMs: 1500,
    description:
      '给定一个已排序链表的长度 n 及各节点值，请你手动构建单链表，删除原始链表中所有重复数字的节点，只留下不同的数字（重复数字一个都不保留！）。若删除后链表为空，输出 EMPTY。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 10000）。\n若 n > 0，第二行包含 n 个升序整数。',
    outputFormat: '输出一行剩余节点值（空格分隔）；若为空输出 EMPTY。',
    constraints: '0 ≤ n ≤ 10000',
    samples: [
      {
        input: '7\n1 2 3 3 4 4 5',
        output: '1 2 5',
      },
    ],
    pitfalls: [
      '头节点也可能因为重复被删掉，必须使用虚拟头节点 dummy！',
      '当检测到 cur.next.val == cur.next.next.val 时，记录重复值 x 并用 inner while 循环把所有值等于 x 的节点全部跳过。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        StringTokenizer st = new StringTokenizer(br.readLine());
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(Integer.parseInt(st.nextToken()));
            tail = tail.next;
        }
        ListNode cur = dummy;
        while (cur.next != null && cur.next.next != null) {
            if (cur.next.val == cur.next.next.val) {
                int x = cur.next.val;
                while (cur.next != null && cur.next.val == x) {
                    cur.next = cur.next.next;
                }
            } else {
                cur = cur.next;
            }
        }
        if (dummy.next == null) {
            System.out.println("EMPTY");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (p != dummy.next) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb);
    }
}
`,
    solutionNote: '对比 LC 83，LC 82 要求把所有出现次数 > 1 的值连根拔起，是面试中高频的链表指针控制题。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '7\n1 2 3 3 4 4 5\n', expected: '1 2 5\n' },
      { name: '测试点 #2：全部重复删成空链', input: '4\n1 1 2 2\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：开头重复', input: '5\n1 1 1 2 3\n', expected: '2 3\n' },
      { name: '测试点 #4：隐藏空输入', input: '0\n', expected: 'EMPTY\n', hidden: true },
    ],
  },
];
