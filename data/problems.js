// Curated Java ACM-Mode Practice Problem Bank for Autumn Recruitment (秋招笔试)

function generateFastIOCase(n, seed) {
  let s = seed >>> 0;
  const arr = new Array(n);
  let total = 0n;
  for (let i = 0; i < n; i++) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    const val = (s % 2000001) - 1000000;
    arr[i] = val;
    total += BigInt(val);
  }
  return {
    input: `${n}\n${arr.join(' ')}\n`,
    expected: `${total.toString()}\n`,
  };
}

let cachedFastIO = null;
function getFastIOStressCase() {
  if (!cachedFastIO) {
    cachedFastIO = generateFastIOCase(150000, 20260901);
  }
  return cachedFastIO;
}

let cachedFastIOMedium = null;
function getFastIOMediumCase() {
  if (!cachedFastIOMedium) {
    cachedFastIOMedium = generateFastIOCase(50000, 20260902);
  }
  return cachedFastIOMedium;
}

let cachedGraphStress = null;
function getGraphStressCase() {
  if (!cachedGraphStress) {
    // 20000 nodes: chain 1..15000 (size 15000), cycle 15001..18000 (size 3000), 2000 isolated nodes
    const n = 20000;
    const edges = [];
    for (let i = 1; i < 15000; i++) edges.push(`${i} ${i + 1}`);
    for (let i = 15001; i < 18000; i++) edges.push(`${i} ${i + 1}`);
    edges.push('18000 15001');
    cachedGraphStress = {
      input: `${n} ${edges.length}\n${edges.join('\n')}\n`,
      expected: `2002 15000\n`,
    };
  }
  return cachedGraphStress;
}

const DEFAULT_STARTER = `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // 在这里编写你的 ACM 输入输出与解题代码

    }
}
`;

const problems = [
  {
    id: 'ab-fixed-t',
    order: 1,
    title: 'A + B（已知测试组数 T）',
    stage: 1,
    stageLabel: '阶段一：基础多组输入',
    difficulty: '入门',
    tags: ['Scanner', '多组输入', '基础IO'],
    ioPattern: '第一行给出 T，接下来 T 行每行两个整数',
    timeLimitMs: 1500,
    description:
      '这是大厂笔试中最常见的多测格式：第一行先给出测试用例的数量 T，接下来有 T 组测试数据。每组数据包含两个整数 a 和 b，请你计算并输出每组数据中 a + b 的值。',
    inputFormat:
      '第一行输入一个整数 T（1 ≤ T ≤ 1000），表示测试数据的组数。\n接下来 T 行，每行包含两个用空格分隔的整数 a 和 b。',
    outputFormat: '共输出 T 行，每行一个整数，表示对应组数据的 a + b 结果。',
    constraints: '1 ≤ T ≤ 1000\n-10^9 ≤ a, b ≤ 10^9（注意结果可能超出 int 范围）',
    samples: [
      {
        input: '3\n1 5\n10 20\n2000000000 2000000000',
        output: '6\n30\n4000000000',
        explanation: '注意第 3 组：2×10^9 + 2×10^9 = 4×10^9，超出了 Java 32 位 int 的最大值（约 2.14×10^9），必须用 long。',
      },
    ],
    pitfalls: [
      'ACM 模式下类名必须是 public class Main（牛客/赛码/力扣周赛外几乎所有平台统一要求）。',
      '不要写 package xxx; 否则线上编译直接报错。',
      '注意数据范围：两个 10^9 相加会溢出 int，请使用 long 接收或计算。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int t = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            long a = sc.nextLong();
            long b = sc.nextLong();
            sb.append(a + b).append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote:
      '用 StringBuilder 拼接输出后一次性打印，比在循环中反复调用 System.out.println 更快，养成这个习惯在大数据量题里能救命。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n1 5\n10 20\n2000000000 2000000000\n',
        expected: '6\n30\n4000000000\n',
      },
      {
        name: '测试点 #2：负数与零边界',
        input: '4\n0 0\n-1000000000 -1000000000\n-5 5\n123456789 987654321\n',
        expected: '0\n-2000000000\n0\n1111111110\n',
      },
      {
        name: '测试点 #3：单组极端溢出 (int 极值)',
        input: '1\n2147483647 2147483647\n',
        expected: '4294967294\n',
      },
      {
        name: '测试点 #4：正负抵消与混合符号',
        input: '5\n-1000000000 1000000000\n999999999 -1\n-999999999 1\n0 -1000000000\n1000000000 0\n',
        expected: '0\n999999998\n-999999998\n-1000000000\n1000000000\n',
        hidden: true,
      },
      {
        name: '测试点 #5：隐藏大组数测试 (T=500)',
        input: `500\n${Array.from({ length: 500 }, (_, i) => `${i * 1000000} ${-i * 500000 + 7}`).join('\n')}\n`,
        expected: `${Array.from({ length: 500 }, (_, i) => `${i * 500000 + 7}`).join('\n')}\n`,
        hidden: true,
      },
    ],
  },
  {
    id: 'ab-eof',
    order: 2,
    title: 'A + B（不定组数至 EOF）',
    stage: 1,
    stageLabel: '阶段一：基础多组输入',
    difficulty: '入门',
    tags: ['EOF', 'hasNext', '循环读取'],
    ioPattern: '不给出组数，一直读取直到输入流结束（EOF）',
    timeLimitMs: 1500,
    description:
      '有些笔试题不会事先告诉你一共有多少组测试数据，而是让你一直读取，直到标准输入结束（EOF, End Of File）。每行给出两个整数 a 和 b，输出它们的和。',
    inputFormat: '输入包含若干行（不超过 1000 行），每行包含两个用空格分隔的整数 a 和 b，直到文件结束（EOF）。',
    outputFormat: '对于每组输入，输出一行一个整数表示 a + b。',
    constraints: '-10^9 ≤ a, b ≤ 10^9',
    samples: [
      {
        input: '1 5\n10 20\n-3 7',
        output: '6\n30\n4',
      },
    ],
    pitfalls: [
      '用 Scanner 时，循环条件写 while (sc.hasNextLong()) 或 while (sc.hasNextInt())。',
      '用 BufferedReader 时，循环条件写 String line; while ((line = br.readLine()) != null)，并且要跳过可能的空行：if (line.trim().isEmpty()) continue;',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            line = line.trim();
            if (line.isEmpty()) continue;
            StringTokenizer st = new StringTokenizer(line);
            long a = Long.parseLong(st.nextToken());
            long b = Long.parseLong(st.nextToken());
            sb.append(a + b).append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote:
      'BufferedReader 配合 readLine() != null 是处理 EOF 输入的工业级写法，比 Scanner 更稳、更快。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '1 5\n10 20\n-3 7\n',
        expected: '6\n30\n4\n',
      },
      {
        name: '测试点 #2：含空行与首尾多余空格',
        input: '  100   200  \n\n-50 50\n1000000000 1000000000\n',
        expected: '300\n0\n2000000000\n',
      },
      {
        name: '测试点 #3：仅有一行且无末尾换行符',
        input: '999999999 1',
        expected: '1000000000\n',
      },
      {
        name: '测试点 #4：连续负大数防溢出',
        input: '-1000000000 -1000000000\n-2000000000 -1000000000\n0 0\n',
        expected: '-2000000000\n-3000000000\n0\n',
        hidden: true,
      },
      {
        name: '测试点 #5：隐藏多组 EOF 压力测试 (300 行)',
        input: `${Array.from({ length: 300 }, (_, i) => `${i - 150} ${i * 3}`).join('\n')}\n`,
        expected: `${Array.from({ length: 300 }, (_, i) => `${i * 4 - 150}`).join('\n')}\n`,
        hidden: true,
      },
    ],
  },
  {
    id: 'ab-sentinel',
    order: 3,
    title: 'A + B（特定终止标记 0 0）',
    stage: 1,
    stageLabel: '阶段一：基础多组输入',
    difficulty: '入门',
    tags: ['终止标记', '哨兵值', '基础IO'],
    ioPattern: '多组输入，遇到特定值（如 0 0）时立刻停止',
    timeLimitMs: 1500,
    description:
      '输入包含多组测试数据，每组包含两个整数 a 和 b。当某一行输入为 "0 0" 时，表示输入结束，该行不需要处理也不需要输出。',
    inputFormat: '若干行，每行两个整数 a 和 b，最后一行保证是 0 0。',
    outputFormat: '除最后的 0 0 外，每组数据输出一行 a + b。',
    constraints: '-10^9 ≤ a, b ≤ 10^9',
    samples: [
      {
        input: '1 5\n10 20\n0 0',
        output: '6\n30',
        explanation: '读到 0 0 后直接 break，不要输出 0。',
      },
    ],
    pitfalls: [
      '注意判断条件是 a == 0 && b == 0，不要错写成 a == 0 || b == 0（因为 0 5 是合法数据）。',
      '遇到 0 0 后直接 break，不要输出任何内容。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        StringBuilder sb = new StringBuilder();
        while (sc.hasNextLong()) {
            long a = sc.nextLong();
            long b = sc.nextLong();
            if (a == 0 && b == 0) break;
            sb.append(a + b).append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote: '哨兵终止型题目在经典 ACM 题库里很常见，务必在读取后、输出前立刻判断终止条件。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '1 5\n10 20\n0 0\n',
        expected: '6\n30\n',
      },
      {
        name: '测试点 #2：包含单个 0 的合法数据',
        input: '0 7\n-9 0\n0 0\n99 99\n',
        expected: '7\n-9\n',
      },
      {
        name: '测试点 #3：第一行就是 0 0（无输出）',
        input: '0 0\n',
        expected: '',
      },
      {
        name: '测试点 #4：0 0 之后有脏数据（必须提前停止）',
        input: '1000000000 1000000000\n-5 5\n0 0\n1 2\n3 4\n',
        expected: '2000000000\n0\n',
        hidden: true,
      },
      {
        name: '测试点 #5：大数负值与零交替',
        input: '0 -1000000000\n1000000000 0\n-1000000000 -1000000000\n0 0\n',
        expected: '-1000000000\n1000000000\n-2000000000\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'variable-line-sum',
    order: 4,
    title: '每行不定长数组求和（吞换行符陷阱）',
    stage: 2,
    stageLabel: '阶段二：数组、字符串与空格陷阱',
    difficulty: '简单',
    tags: ['nextLine陷阱', '不定长数组', '按行解析'],
    ioPattern: '先读一个整数 T，再读 T 行不定长度的整数序列',
    timeLimitMs: 1500,
    description:
      '第一行给出一个整数 T，表示接下来有 T 行数据。每一行包含若干个用空格分隔的整数（不提前告诉每行有几个数！），请你分别计算并输出每一行所有整数之和。',
    inputFormat:
      '第一行一个整数 T（1 ≤ T ≤ 500）。\n接下来 T 行，每行包含 1 到 1000 个用空格分隔的整数。',
    outputFormat: '输出 T 行，每行一个整数，表示对应行所有数字的和。',
    constraints: '1 ≤ T ≤ 500，每个整数的绝对值不超过 10^9。',
    samples: [
      {
        input: '3\n1 2 3\n4 5\n10 20 30 40 50',
        output: '6\n9\n150',
      },
    ],
    pitfalls: [
      'Java 最经典大坑：如果你用 sc.nextInt() 读了 T，后面紧接着调用 sc.nextLine()，第一次 nextLine() 读到的是 T 后面残留的空行 "\\n"！',
      '解决办法 1：用 sc.nextInt() 后多写一句 sc.nextLine() 吃掉换行符。',
      '解决办法 2（更推荐）：全程统一用 BufferedReader.readLine()，第一行 Integer.parseInt(br.readLine().trim())，彻底杜绝混用坑！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String first = br.readLine();
        if (first == null) return;
        int t = Integer.parseInt(first.trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String line = br.readLine();
            StringTokenizer st = new StringTokenizer(line);
            long sum = 0;
            while (st.hasMoreTokens()) {
                sum += Long.parseLong(st.nextToken());
            }
            sb.append(sum).append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote:
      'StringTokenizer 默认按任意数量的空白字符分割，比 line.split(" ") 更安全（不会因为行首尾空格或连续多个空格产生空字符串 "" 导致 NumberFormatException）。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n1 2 3\n4 5\n10 20 30 40 50\n',
        expected: '6\n9\n150\n',
      },
      {
        name: '测试点 #2：首尾空格与连续多空格',
        input: '3\n  100   200  \n-1000000000 -1000000000 -1000000000\n42\n',
        expected: '300\n-3000000000\n42\n',
      },
      {
        name: '测试点 #3：单行单元素',
        input: '1\n-999999999\n',
        expected: '-999999999\n',
      },
      {
        name: '测试点 #4：正负相消全为 0',
        input: '2\n1 -1 2 -2 3 -3 1000000000 -1000000000\n0 0 0 0\n',
        expected: '0\n0\n',
        hidden: true,
      },
      {
        name: '测试点 #5：隐藏长行测试（每行 500 个数）',
        input: `2\n${Array.from({ length: 500 }, (_, i) => i + 1).join(' ')}\n${Array.from({ length: 500 }, () => 10000000).join(' ')}\n`,
        expected: '125250\n5000000000\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'csv-string-sort',
    order: 5,
    title: '逗号分隔字符串排序',
    stage: 2,
    stageLabel: '阶段二：数组、字符串与空格陷阱',
    difficulty: '简单',
    tags: ['split', '字符串排序', '自定义分隔符'],
    ioPattern: '多行输入，每行用逗号 "," 分隔，排序后仍用逗号拼接输出',
    timeLimitMs: 1500,
    description:
      '输入包含多行测试数据（直到 EOF）。每行包含若干个用英文逗号 "," 分隔的单词（不含空格）。请将每一行的单词按字典序升序排列，然后仍以逗号 "," 拼接输出。',
    inputFormat: '若干行，每行是由英文逗号 "," 分隔的若干个非空字符串。',
    outputFormat: '对每一行，输出按字典序升序排列后的结果，单词之间用一个英文逗号 "," 分隔，行末不得有多余逗号。',
    constraints: '每行最多 1000 个单词，每个单词长度不超过 50。',
    samples: [
      {
        input: 'a,c,bb\nf,dddd\nnowcoder',
        output: 'a,bb,c\ndddd,f\nnowcoder',
      },
    ],
    pitfalls: [
      '不要在最后一个元素后面多输出一个逗号！用 String.join(",", arr) 是 Java 8+ 最优雅的写法。',
      '注意 line.trim() 去掉 Windows 换行符可能带来的 \\r 或首尾空白。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            line = line.trim();
            if (line.isEmpty()) continue;
            String[] parts = line.split(",");
            Arrays.sort(parts);
            sb.append(String.join(",", parts)).append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote:
      'String.join(delimiter, array) 可以完美避免手写循环处理"最后一个元素不加分隔符"的繁琐逻辑。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: 'a,c,bb\nf,dddd\nnowcoder\n',
        expected: 'a,bb,c\ndddd,f\nnowcoder\n',
      },
      {
        name: '测试点 #2：重复单词与大小写字典序',
        input: 'banana,Apple,apple,banana\nz,y,x,w\n',
        expected: 'Apple,apple,banana,banana\nw,x,y,z\n',
      },
      {
        name: '测试点 #3：前缀包含关系排序',
        input: 'aa,a,aaa,ab,aba\n10,2,1,20\n',
        expected: 'a,aa,aaa,ab,aba\n1,10,2,20\n',
      },
      {
        name: '测试点 #4：单个单词与末尾空行',
        input: 'java\n\nacm\n',
        expected: 'java\nacm\n',
        hidden: true,
      },
      {
        name: '测试点 #5：隐藏多词逆序测试',
        input: 'bytedance,tencent,alibaba,meituan,pdd,baidu,jd,netease\n',
        expected: 'alibaba,baidu,bytedance,jd,meituan,netease,pdd,tencent\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'matrix-transpose',
    order: 6,
    title: '二维矩阵读入与顺时针 90° 旋转',
    stage: 2,
    stageLabel: '阶段二：数组、字符串与空格陷阱',
    difficulty: '简单',
    tags: ['二维矩阵', '格式化输出', '行末无空格'],
    ioPattern: '输入 N M 及 N×M 矩阵，输出 M×N 矩阵（严格空格分隔）',
    timeLimitMs: 1500,
    description:
      '给你一个 N 行 M 列的整数矩阵，请将它顺时针旋转 90 度后输出（结果为一个 M 行 N 列的矩阵）。注意输出格式：每行元素之间用单个空格隔开，行末不要有多余空格。',
    inputFormat: '第一行两个整数 N 和 M（1 ≤ N, M ≤ 200）。\n接下来 N 行，每行 M 个用空格分隔的整数。',
    outputFormat: '输出 M 行，每行 N 个整数，相邻两个整数之间用单个空格分隔。',
    constraints: '1 ≤ N, M ≤ 200，矩阵元素在 int 范围内。',
    samples: [
      {
        input: '2 3\n1 2 3\n4 5 6',
        output: '4 1\n5 2\n6 3',
      },
    ],
    pitfalls: [
      '顺时针 90 度旋转：原矩阵 (r, c) 映射到新矩阵的 (c, N - 1 - r)，新矩阵大小为 M × N。',
      '输出矩阵时，注意控制空格：if (j > 0) sb.append(\' \'); 可以确保行末没有多余空格。',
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
        int[][] grid = new int[n][m];
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < m; j++) {
                grid[i][j] = Integer.parseInt(st.nextToken());
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int c = 0; c < m; c++) {
            for (int r = n - 1; r >= 0; r--) {
                if (r < n - 1) sb.append(' ');
                sb.append(grid[r][c]);
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}
`,
    solutionNote:
      '二维矩阵读入是最基础的笔试操作，注意行列维度 N 和 M 旋转后会互换。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试 (2×3)',
        input: '2 3\n1 2 3\n4 5 6\n',
        expected: '4 1\n5 2\n6 3\n',
      },
      {
        name: '测试点 #2：1×1 矩阵',
        input: '1 1\n99\n',
        expected: '99\n',
      },
      {
        name: '测试点 #3：3×3 方阵',
        input: '3 3\n1 2 3\n4 5 6\n7 8 9\n',
        expected: '7 4 1\n8 5 2\n9 6 3\n',
      },
      {
        name: '测试点 #4：单行矩阵 (1×4 → 4×1)',
        input: '1 4\n-10 0 20 30\n',
        expected: '-10\n0\n20\n30\n',
      },
      {
        name: '测试点 #5：单列矩阵 (4×1 → 1×4)',
        input: '4 1\n5\n6\n7\n8\n',
        expected: '8 7 6 5\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'linked-list-build-reverse',
    order: 7,
    title: 'ACM 链表建构与 K 个一组反转',
    stage: 3,
    stageLabel: '阶段三：链表、树与图手动建构',
    difficulty: '中等',
    tags: ['ListNode建构', '链表反转', 'LeetCode转ACM'],
    ioPattern: '输入节点数 N、分组大小 K 和 N 个节点值，自己定义 ListNode 建链并输出',
    timeLimitMs: 1500,
    description:
      '在 LeetCode 里，ListNode 是系统帮你建好传进来的；但在 ACM 模式下，你需要自己定义 static class ListNode，根据输入数组把链表串起来，完成算法后再遍历链表打印出来。\n\n给定一个长度为 N 的单链表节点值数组和一个正整数 K，请每 K 个节点一组进行翻转，如果最后剩余节点数不足 K 个，则保持原有顺序。最后按顺序输出翻转后的链表节点值。',
    inputFormat:
      '第一行两个整数 N 和 K（1 ≤ K ≤ N ≤ 10000）。\n第二行 N 个用空格分隔的整数，表示链表各节点的值。',
    outputFormat: '输出一行 N 个用空格分隔的整数，表示翻转后的链表。',
    constraints: '1 ≤ K ≤ N ≤ 10000',
    samples: [
      {
        input: '5 2\n1 2 3 4 5',
        output: '2 1 4 3 5',
      },
      {
        input: '5 3\n1 2 3 4 5',
        output: '3 2 1 4 5',
      },
    ],
    pitfalls: [
      '在 Main 类里定义节点类时，务必加 static 修饰：static class ListNode { int val; ListNode next; ... }，否则无法在 main 静态方法中直接 new ListNode()。',
      '用虚拟头节点 dummy 建链可以极大简化代码。',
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
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());

        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(Integer.parseInt(st.nextToken()));
            tail = tail.next;
        }

        ListNode newHead = reverseKGroup(dummy.next, k);
        StringBuilder sb = new StringBuilder();
        ListNode cur = newHead;
        while (cur != null) {
            if (cur != newHead) sb.append(' ');
            sb.append(cur.val);
            cur = cur.next;
        }
        System.out.println(sb);
    }

    static ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode pre = dummy;
        while (true) {
            ListNode end = pre;
            for (int i = 0; i < k && end != null; i++) {
                end = end.next;
            }
            if (end == null) break;
            ListNode start = pre.next;
            ListNode nextGroup = end.next;
            end.next = null;
            pre.next = reverse(start);
            start.next = nextGroup;
            pre = start;
        }
        return dummy.next;
    }

    static ListNode reverse(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        return prev;
    }
}
`,
    solutionNote:
      '把 LeetCode 核心方法（reverseKGroup）原封不动搬进 Main 里，外面包一层「读入建链 + 遍历打印」，这就是 LeetCode 选手转 ACM 模式的黄金法则。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例 1 (N=5, K=2)',
        input: '5 2\n1 2 3 4 5\n',
        expected: '2 1 4 3 5\n',
      },
      {
        name: '测试点 #2：样例 2 (N=5, K=3)',
        input: '5 3\n1 2 3 4 5\n',
        expected: '3 2 1 4 5\n',
      },
      {
        name: '测试点 #3：整除全翻转 (N=4, K=4)',
        input: '4 4\n10 20 30 40\n',
        expected: '40 30 20 10\n',
      },
      {
        name: '测试点 #4：K=1 保持不变',
        input: '5 1\n9 -3 0 8 7\n',
        expected: '9 -3 0 8 7\n',
      },
      {
        name: '测试点 #5：多组整除翻转 (N=6, K=2)',
        input: '6 2\n1 2 3 4 5 6\n',
        expected: '2 1 4 3 6 5\n',
        hidden: true,
      },
      {
        name: '测试点 #6：单节点链表 (N=1, K=1)',
        input: '1 1\n42\n',
        expected: '42\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'binary-tree-level-build',
    order: 8,
    title: '二叉树层序数组建树与中序遍历',
    stage: 3,
    stageLabel: '阶段三：链表、树与图手动建构',
    difficulty: '中等',
    tags: ['TreeNode建构', 'BFS建树', 'null处理'],
    ioPattern: '输入层序遍历序列（含 null），重建二叉树并输出中序遍历',
    timeLimitMs: 1500,
    description:
      '大厂笔试考二叉树时，经常给一行类似 LeetCode 风格的层序遍历数组（用 null 表示空节点），例如 "1 2 3 null 4 null 5"。请你根据该层序序列重建二叉树，并输出它的中序遍历结果。',
    inputFormat:
      '一行若干个用空格分隔的标记，每个标记要么是整数，要么是字符串 null（保证第一个标记不为 null，且按标准队列层序格式给出）。',
    outputFormat: '输出一行，表示重建后二叉树的中序遍历节点值，用单个空格分隔。',
    constraints: '节点总数 1 ≤ N ≤ 10000',
    samples: [
      {
        input: '1 2 3 null 4 null 5',
        output: '2 4 1 3 5',
        explanation:
          '树结构为：根 1，左子 2，右子 3；2 的右子为 4；3 的右子为 5。中序遍历为 2 -> 4 -> 1 -> 3 -> 5。',
      },
    ],
    pitfalls: [
      '不要用数组下标 2*i+1 的完全二叉树公式！因为输入中某个节点为 null 后，它的子节点不会继续占位，必须用 Queue 队列按层序依次挂接左右孩子。',
      '比较字符串 "null" 时请用 "null".equals(token)，不要用 ==。',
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

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null || line.trim().isEmpty()) return;
        String[] tokens = line.trim().split("\\\\s+");

        TreeNode root = buildTree(tokens);
        List<Integer> res = new ArrayList<>();
        inorder(root, res);

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }

    static TreeNode buildTree(String[] tokens) {
        if (tokens.length == 0 || "null".equals(tokens[0])) return null;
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
}
`,
    solutionNote:
      '队列层序建树（buildTree）建议直接背成肌肉记忆，笔试遇到二叉树题 30 秒就能写完输入解析。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '1 2 3 null 4 null 5\n',
        expected: '2 4 1 3 5\n',
      },
      {
        name: '测试点 #2：单节点树',
        input: '42\n',
        expected: '42\n',
      },
      {
        name: '测试点 #3：纯右斜树',
        input: '1 null 2 null 3 null 4\n',
        expected: '1 2 3 4\n',
      },
      {
        name: '测试点 #4：纯左斜树',
        input: '1 2 null 3 null 4 null\n',
        expected: '4 3 2 1\n',
      },
      {
        name: '测试点 #5：满二叉树 (7 节点)',
        input: '4 2 6 1 3 5 7\n',
        expected: '1 2 3 4 5 6 7\n',
        hidden: true,
      },
      {
        name: '测试点 #6：深层不规则含负值树',
        input: '10 -5 15 null -2 12 null null 0\n',
        expected: '-5 -2 0 10 12 15\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'graph-adj-list',
    order: 9,
    title: '无向图建邻接表与连通分量计数',
    stage: 3,
    stageLabel: '阶段三：链表、树与图手动建构',
    difficulty: '中等',
    tags: ['邻接表', '1-indexed', 'BFS/DFS'],
    ioPattern: '输入 N 个点（1~N）、M 条无向边 (u, v)，建邻接表求解',
    timeLimitMs: 1500,
    description:
      '给定一个包含 N 个顶点（编号从 1 到 N）和 M 条无向边的图。请你构建邻接表，计算该图中一共有多少个连通分量，并输出最大连通分量的顶点个数。',
    inputFormat:
      '第一行两个整数 N 和 M（1 ≤ N ≤ 100000，0 ≤ M ≤ 200000）。\n接下来 M 行，每行两个整数 u 和 v（1 ≤ u, v ≤ N），表示 u 和 v 之间有一条无向边。',
    outputFormat: '输出一行两个整数，用空格分隔：第一个数是连通分量总数，第二个数是最大连通分量的大小。',
    constraints: '1 ≤ N ≤ 100000，0 ≤ M ≤ 200000，可能存在重边、自环或孤立点。',
    samples: [
      {
        input: '6 4\n1 2\n2 3\n4 5\n1 3',
        output: '3 3',
        explanation: '三个连通分量分别为 {1,2,3}（大小3）、{4,5}（大小2）、{6}（大小1），共 3 个，最大为 3。',
      },
    ],
    pitfalls: [
      '顶点编号从 1 开始（1-indexed），建邻接表数组大小要开 n + 1，否则 ArrayIndexOutOfBoundsException。',
      'N 高达 10^5 时，用递归 DFS 可能会栈溢出（StackOverflowError），建议用 BFS 队列或并查集！',
      '无向边记得双向添加：g[u].add(v); g[v].add(u);',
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

        List<Integer>[] g = new ArrayList[n + 1];
        for (int i = 1; i <= n; i++) g[i] = new ArrayList<>();

        for (int i = 0; i < m; i++) {
            st = new StringTokenizer(br.readLine());
            int u = Integer.parseInt(st.nextToken());
            int v = Integer.parseInt(st.nextToken());
            g[u].add(v);
            g[v].add(u);
        }

        boolean[] vis = new boolean[n + 1];
        int components = 0;
        int maxSize = 0;
        ArrayDeque<Integer> q = new ArrayDeque<>();

        for (int i = 1; i <= n; i++) {
            if (!vis[i]) {
                components++;
                int size = 0;
                vis[i] = true;
                q.offer(i);
                while (!q.isEmpty()) {
                    int u = q.poll();
                    size++;
                    for (int v : g[u]) {
                        if (!vis[v]) {
                            vis[v] = true;
                            q.offer(v);
                        }
                    }
                }
                maxSize = Math.max(maxSize, size);
            }
        }
        System.out.println(components + " " + maxSize);
    }
}
`,
    solutionNote:
      'BFS（ArrayDeque）不仅不会爆栈，而且在 Java 里比递归 DFS 更快，是大厂笔试 N=10^5 图论题的稳妥选择。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '6 4\n1 2\n2 3\n4 5\n1 3\n',
        expected: '3 3\n',
      },
      {
        name: '测试点 #2：无边图（全孤立点）',
        input: '5 0\n',
        expected: '5 1\n',
      },
      {
        name: '测试点 #3：自环与重边',
        input: '4 5\n1 1\n1 2\n2 1\n2 3\n3 4\n',
        expected: '1 4\n',
      },
      {
        name: '测试点 #4：单点图 (N=1, M=0)',
        input: '1 0\n',
        expected: '1 1\n',
      },
      {
        name: '测试点 #5：隐藏防爆栈压测 (N=20000 长链)',
        input: getGraphStressCase().input,
        expected: getGraphStressCase().expected,
        hidden: true,
      },
    ],
  },
  {
    id: 'fast-io-large-sum',
    order: 10,
    title: '大数据量极速求和（FastIO 专项压测）',
    stage: 4,
    stageLabel: '阶段四：快读快写与秋招综合实战',
    difficulty: '中等',
    tags: ['FastIO', '防TLE', 'BufferedReader'],
    ioPattern: 'N = 150,000 个整数单行输入，严苛时限下淘汰 Scanner',
    timeLimitMs: 1200,
    description:
      '在秋招笔试中，Java 选手最容易遇到的惨剧就是：算法复杂度完全正确，但因为用了 Scanner 读 2×10^5 个数，直接超时（TLE）！\n\n本题将真实测试你的快读能力：第一行给出整数 N，第二行给出 N 个整数，请输出它们的总和。隐藏测试点包含 N = 150,000 的大数据，且时间限制较严（1200ms），请使用 BufferedReader + StringTokenizer 或 StreamTokenizer 完成。',
    inputFormat: '第一行一个整数 N（1 ≤ N ≤ 150000）。\n第二行 N 个用空格分隔的整数。',
    outputFormat: '输出一行一个整数，表示这 N 个数的总和。',
    constraints: '1 ≤ N ≤ 150000，每个数在 [-10^6, 10^6] 之间，总和可能超过 int 范围。',
    samples: [
      {
        input: '5\n10 -3 7 100 -14',
        output: '100',
      },
    ],
    pitfalls: [
      '用 Scanner.nextInt() 读 15 万个数在 Java 中通常需要 1000ms~2000ms 以上，极易 TLE！',
      '用 BufferedReader + StringTokenizer 通常只需 150ms 左右；自定义 InputStream 字节快读更快。',
      '同样要注意总和用 long 存储！',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += Long.parseLong(st.nextToken());
        }
        System.out.println(sum);
    }
}
`,
    solutionNote:
      '你可以先故意用 Scanner 提交一次感受 TLE，再换成 BufferedReader + StringTokenizer 提交，亲眼看看耗时从超 1200ms 降到 ~200ms！',
    getTestCases: () => {
      const stress = getFastIOStressCase();
      const medium = getFastIOMediumCase();
      return [
        {
          name: '测试点 #1：样例测试',
          input: '5\n10 -3 7 100 -14\n',
          expected: '100\n',
        },
        {
          name: '测试点 #2：单元素与极端负值',
          input: '1\n-1000000\n',
          expected: '-1000000\n',
        },
        {
          name: '测试点 #3：int 溢出检测 (5000 个 10^6)',
          input: `5000\n${Array.from({ length: 5000 }, () => 1000000).join(' ')}\n`,
          expected: '5000000000\n',
          hidden: true,
        },
        {
          name: '测试点 #4：50,000 数据量中等压测',
          input: medium.input,
          expected: medium.expected,
          hidden: true,
        },
        {
          name: '测试点 #5：150,000 数据量 FastIO 极限压测',
          input: stress.input,
          expected: stress.expected,
          hidden: true,
        },
      ];
    },
  },
  {
    id: 'format-precision',
    order: 11,
    title: '格式化输出：精度控制与大数取模',
    stage: 4,
    stageLabel: '阶段四：快读快写与秋招综合实战',
    difficulty: '简单',
    tags: ['printf', '保留小数', '取模1e9+7'],
    ioPattern: '第一行 N，第二行 N 个整数；输出平均值（保留2位小数）和乘积取模',
    timeLimitMs: 1500,
    description:
      '给定 N 个正整数，请你计算两个结果并分两行输出：\n1. 这 N 个数的算术平均值，严格保留 2 位小数（四舍五入）。\n2. 这 N 个数的连乘积对 1000000007（10^9 + 7）取模的结果。',
    inputFormat: '第一行一个整数 N（1 ≤ N ≤ 100000）。\n第二行 N 个正整数 a_i（1 ≤ a_i ≤ 10^9）。',
    outputFormat: '第一行输出平均值（严格保留 2 位小数）。\n第二行输出乘积对 10^9 + 7 取模的整数结果。',
    constraints: '1 ≤ N ≤ 100000，1 ≤ a_i ≤ 10^9',
    samples: [
      {
        input: '3\n1 2 4',
        output: '2.33\n8',
      },
    ],
    pitfalls: [
      '计算平均值时，不要用 int / int（会整除截断），应写 (double) sum / n，并用 System.out.printf("%.2f%n", avg) 或 String.format(Locale.US, "%.2f", avg)。',
      '连乘积取模：每乘一个数都要对 MOD = 1_000_000_007L 取模，并且 prod 必须是 long 类型（因为 10^9 × 10^9 = 10^18，int 会立刻溢出）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long sum = 0;
        long prod = 1;
        for (int i = 0; i < n; i++) {
            long x = Long.parseLong(st.nextToken());
            sum += x;
            prod = (prod * (x % MOD)) % MOD;
        }
        double avg = (double) sum / n;
        System.out.printf(Locale.US, "%.2f%n%d%n", avg, prod);
    }
}
`,
    solutionNote:
      '遇到取模题，先把输入 x 也 % MOD 再相乘，并用 long 承接，永不溢出。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n1 2 4\n',
        expected: '2.33\n8\n',
      },
      {
        name: '测试点 #2：大数连乘防溢出 (3 个 10^9)',
        input: '3\n1000000000 1000000000 1000000000\n',
        expected: '1000000000.00\n999999664\n',
      },
      {
        name: '测试点 #3：四舍五入进位',
        input: '3\n2 2 1\n',
        expected: '1.67\n4\n',
      },
      {
        name: '测试点 #4：单元素整数补齐两位小数',
        input: '1\n7\n',
        expected: '7.00\n7\n',
      },
      {
        name: '测试点 #5：含 1000000007 倍数（取模为 0）',
        input: '2\n1000000007 5\n',
        expected: '500000006.00\n0\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'oa-comprehensive-sim',
    order: 12,
    title: '秋招实战模拟：多测混合输入与前缀和查询',
    stage: 4,
    stageLabel: '阶段四：快读快写与秋招综合实战',
    difficulty: '中等',
    tags: ['美团/字节风格', '多测混合IO', 'PrintWriter'],
    ioPattern: 'T 组测试，每组含 n、q、数组、字符串及 q 次区间查询',
    timeLimitMs: 1500,
    description:
      '这是一道高度还原字节跳动/美团/拼多多秋招笔试格式的综合题：\n\n共有 T 组测试数据。每组测试数据给定一个长度为 n 的整数数组 a[1..n]、一个长度为 n 的只含 \'0\' 和 \'1\' 的状态字符串 s（第 i 个字符为 \'1\' 表示第 i 个元素处于激活状态），以及 q 次查询。\n每次查询给出两个整数 l 和 r（1 ≤ l ≤ r ≤ n），请你输出区间 [l, r] 内所有「激活状态」元素的总和。',
    inputFormat:
      '第一行一个整数 T（1 ≤ T ≤ 10）。\n每组测试数据包含：\n- 第一行两个整数 n 和 q（1 ≤ n, q ≤ 50000）。\n- 第二行 n 个整数 a_1, a_2, ..., a_n（-10^9 ≤ a_i ≤ 10^9）。\n- 第三行一个长度为 n 的 01 字符串 s。\n- 接下来 q 行，每行两个整数 l 和 r（1 ≤ l ≤ r ≤ n）。',
    outputFormat: '对每次查询输出一行一个整数，表示对应区间内激活元素的总和。',
    constraints: '所有测试组中 ∑n ≤ 100000，∑q ≤ 100000。',
    samples: [
      {
        input: '2\n5 2\n10 20 30 40 50\n10110\n1 3\n2 5\n3 1\n-5 8 3\n111\n1 3',
        output: '40\n70\n6',
        explanation:
          '第 1 组中激活的元素为下标 1(10)、3(30)、4(40)。查询 [1,3] 得 10+30=40；查询 [2,5] 得 30+40=70。第 2 组全激活，-5+8+3=6。',
      },
    ],
    pitfalls: [
      '混合读取整数和字符串时，最容易因为换行符错位导致读取到空字符串！推荐封装一个 FastScanner（BufferedReader + StringTokenizer 组合）统一按 token 读取。',
      '每组测试数据之间，前缀和数组 pre[] 必须重新初始化，千万不要残留上一组数据！',
      '最多有 10^5 次查询输出，务必使用 StringBuilder 或 PrintWriter 批量输出，不要直接 System.out.println 10 万次！',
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
        long nextLong() throws IOException { return Long.parseLong(next()); }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        String first = fs.next();
        if (first == null) return;
        int t = Integer.parseInt(first);
        StringBuilder out = new StringBuilder();

        while (t-- > 0) {
            int n = fs.nextInt();
            int q = fs.nextInt();
            long[] a = new long[n + 1];
            for (int i = 1; i <= n; i++) {
                a[i] = fs.nextLong();
            }
            String s = fs.next();
            long[] pre = new long[n + 1];
            for (int i = 1; i <= n; i++) {
                pre[i] = pre[i - 1] + (s.charAt(i - 1) == '1' ? a[i] : 0L);
            }
            for (int i = 0; i < q; i++) {
                int l = fs.nextInt();
                int r = fs.nextInt();
                out.append(pre[r] - pre[l - 1]).append('\\n');
            }
        }
        System.out.print(out);
    }
}
`,
    solutionNote:
      '这份代码里的 FastScanner 类就是 Java 秋招笔试的"万能瑞士军刀"：无论整数、长整数还是不含空格的字符串混合出现，它都能自动跳过任意空行和换行符，速度极快，强烈建议背熟！',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '2\n5 2\n10 20 30 40 50\n10110\n1 3\n2 5\n3 1\n-5 8 3\n111\n1 3\n',
        expected: '40\n70\n6\n',
      },
      {
        name: '测试点 #2：全 0 状态与大数负数',
        input: '1\n4 3\n1000000000 -1000000000 1000000000 1000000000\n0101\n1 4\n1 2\n3 4\n',
        expected: '0\n-1000000000\n1000000000\n',
      },
      {
        name: '测试点 #3：单元素区间查询 (l == r)',
        input: '1\n3 3\n100 -200 300\n101\n1 1\n2 2\n3 3\n',
        expected: '100\n0\n300\n',
      },
      {
        name: '测试点 #4：全未激活状态 (全 0 串)',
        input: '1\n5 2\n10 20 30 40 50\n00000\n1 5\n2 4\n',
        expected: '0\n0\n',
        hidden: true,
      },
      {
        name: '测试点 #5：多测状态隔离与大数前缀和',
        input:
          '3\n2 2\n1000000000 1000000000\n11\n1 2\n2 2\n1 1\n-1000000000\n1\n1 1\n4 2\n1 2 3 4\n0110\n1 4\n2 3\n',
        expected: '2000000000\n1000000000\n-1000000000\n5\n5\n',
        hidden: true,
      },
    ],
  },
];

module.exports = problems;
