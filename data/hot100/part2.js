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
    id: 'lc-160-intersection-of-two-linked-lists',
    lcNumber: 160,
    order: 22,
    title: '相交链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '简单',
    tags: ['LC 160', '链表', '双指针'],
    ioPattern: '第一行 lenA lenB skipA skipB，随后两行分别为链表 A 和 B 的值；输出相交节点值或 null',
    timeLimitMs: 1500,
    description:
      '给你两个单链表的头节点 headA 和 headB，请你找出并返回两个单链表相交的起始节点。如果两个链表不存在相交节点，输出 null。\n\nACM 模式下，输入会给出两条链表的长度及相交起始下标（skipA 和 skipB），你需要先按引用共享的方式构造出真正相交的链表结构，再用双指针算法找出相交节点并输出其值。',
    inputFormat:
      '第一行四个整数 lenA lenB skipA skipB（若不相交，则 skipA = lenA 且 skipB = lenB）。\n第二行 lenA 个整数（若 lenA > 0），表示链表 A 的节点值。\n第三行 lenB 个整数（若 lenB > 0），表示链表 B 的节点值（当相交时，B[skipB..] 与 A[skipA..] 共享同一段节点）。',
    outputFormat: '输出一行：若存在相交节点，输出该节点的值；否则输出 null。',
    constraints: '0 ≤ lenA, lenB ≤ 30000\n1 ≤ Node.val ≤ 10^5\n保证题目数据中整个链式结构不存在环',
    samples: [
      {
        input: '5 6 2 3\n4 1 8 4 5\n5 6 1 8 4 5',
        output: '8',
        explanation: 'A 从下标 2 开始、B 从下标 3 开始共享节点 [8, 4, 5]，首个相交节点的值为 8。',
      },
    ],
    pitfalls: [
      '判断相交必须是节点引用相等（pA == pB），不能只比较节点值 val！',
      '构造测试链表时要真正把 B[skipB - 1].next 指向 A[skipA]（若 skipB == 0 则 headB = A[skipA]）。',
      '双指针各自走完自己链表后切换到对方表头，最多走 lenA + lenB 步，不相交时会同时变为 null 退出循环。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int lenA = fs.nextInt();
        int lenB = fs.nextInt();
        int skipA = fs.nextInt();
        int skipB = fs.nextInt();

        ListNode[] nodesA = new ListNode[lenA];
        for (int i = 0; i < lenA; i++) {
            nodesA[i] = new ListNode(fs.nextInt());
            if (i > 0) nodesA[i - 1].next = nodesA[i];
        }
        int[] valsB = new int[lenB];
        for (int i = 0; i < lenB; i++) {
            valsB[i] = fs.nextInt();
        }

        ListNode headA = lenA > 0 ? nodesA[0] : null;
        ListNode headB = null;
        boolean intersects = skipA < lenA && skipB < lenB;
        if (intersects) {
            if (skipB == 0) {
                headB = nodesA[skipA];
            } else {
                ListNode[] nodesB = new ListNode[skipB];
                for (int i = 0; i < skipB; i++) {
                    nodesB[i] = new ListNode(valsB[i]);
                    if (i > 0) nodesB[i - 1].next = nodesB[i];
                }
                nodesB[skipB - 1].next = nodesA[skipA];
                headB = nodesB[0];
            }
        } else if (lenB > 0) {
            ListNode[] nodesB = new ListNode[lenB];
            for (int i = 0; i < lenB; i++) {
                nodesB[i] = new ListNode(valsB[i]);
                if (i > 0) nodesB[i - 1].next = nodesB[i];
            }
            headB = nodesB[0];
        }

        ListNode pA = headA, pB = headB;
        while (pA != pB) {
            pA = (pA == null) ? headB : pA.next;
            pB = (pB == null) ? headA : pB.next;
        }
        System.out.println(pA == null ? "null" : pA.val);
    }
}
`,
    solutionNote: '双指针消除长度差：pA 走完 A 后走 B，pB 走完 B 后走 A，两者走过的总步数相同，必定在第一个相交节点或 null 处相遇。时间 O(lenA + lenB)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例相交', input: '5 6 2 3\n4 1 8 4 5\n5 6 1 8 4 5\n', expected: '8\n' },
      { name: '测试点 #2：不相交链表', input: '3 2 3 2\n2 6 4\n1 5\n', expected: 'null\n' },
      { name: '测试点 #3：头节点即相交', input: '3 3 0 0\n7 8 9\n7 8 9\n', expected: '7\n' },
      { name: '测试点 #4：尾部单节点相交', input: '4 2 3 1\n1 2 3 9\n5 9\n', expected: '9\n', hidden: true },
    ],
  },
  {
    id: 'lc-206-reverse-linked-list',
    lcNumber: 206,
    order: 23,
    title: '反转链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '简单',
    tags: ['LC 206', '链表', '双指针'],
    ioPattern: '第一行 n，第二行 n 个整数；输出反转后的序列或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你单链表的头节点 head，请你反转链表，并返回反转后的链表。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 5000）。\n若 n > 0，第二行包含 n 个用空格分隔的整数，表示链表节点值。',
    outputFormat: '输出一行：反转后的链表节点值，用单个空格分隔；若链表为空（n = 0），输出 EMPTY。',
    constraints: '0 ≤ n ≤ 5000\n-5000 ≤ Node.val ≤ 5000',
    samples: [
      {
        input: '5\n1 2 3 4 5',
        output: '5 4 3 2 1',
        explanation: '将 1->2->3->4->5 反转为 5->4->3->2->1。',
      },
    ],
    pitfalls: [
      'n = 0 时第二行可能为空，使用 FastScanner 读取并特判输出 EMPTY。',
      '迭代反转时必须先用 next = curr.next 保存后继，再修改 curr.next = prev，防止断链。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }

        ListNode prev = null, curr = dummy.next;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }

        StringBuilder sb = new StringBuilder();
        for (ListNode p = prev; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '经典三指针（prev / curr / next）原地迭代反转，时间复杂度 O(n)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5\n1 2 3 4 5\n', expected: '5 4 3 2 1\n' },
      { name: '测试点 #2：空链表', input: '0\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：单节点', input: '1\n42\n', expected: '42\n' },
      { name: '测试点 #4：含负数与重复值', input: '4\n-1 0 2 -1\n', expected: '-1 2 0 -1\n', hidden: true },
    ],
  },
  {
    id: 'lc-234-palindrome-linked-list',
    lcNumber: 234,
    order: 24,
    title: '回文链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '简单',
    tags: ['LC 234', '链表', '快慢指针'],
    ioPattern: '第一行 n，第二行 n 个整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个单链表的头节点 head，请你判断该链表是否为回文链表。如果是，输出 true；否则，输出 false。\n\n进阶：你能否用 O(n) 时间复杂度和 O(1) 空间复杂度解决此题？',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 100000）。\n若 n > 0，第二行包含 n 个用空格分隔的整数。',
    outputFormat: '输出一行：true 或 false。',
    constraints: '0 ≤ n ≤ 100000\n0 ≤ Node.val ≤ 9',
    samples: [
      {
        input: '4\n1 2 2 1',
        output: 'true',
        explanation: '正序与倒序均为 [1, 2, 2, 1]，是回文链表。',
      },
    ],
    pitfalls: [
      '空链表（n = 0）和单节点链表（n = 1）都是回文链表，应输出 true。',
      '使用快慢指针找中点时，注意奇数长度和偶数长度下后半段的起点位置：fast 每次走两步，slow 停在上半段末尾，反转 slow.next 即可同时兼容奇偶长度。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    private static ListNode reverse(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        if (n <= 1) {
            if (n == 1) fs.nextInt();
            System.out.println("true");
            return;
        }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }

        ListNode head = dummy.next;
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        ListNode p1 = head;
        ListNode p2 = reverse(slow.next);
        boolean ok = true;
        while (p2 != null) {
            if (p1.val != p2.val) {
                ok = false;
                break;
            }
            p1 = p1.next;
            p2 = p2.next;
        }
        System.out.println(ok ? "true" : "false");
    }
}
`,
    solutionNote: '快慢指针定位前半段尾节点，原地反转后半段后双指针逐一比对，时间复杂度 O(n)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：偶数长度回文', input: '4\n1 2 2 1\n', expected: 'true\n' },
      { name: '测试点 #2：非回文链表', input: '2\n1 2\n', expected: 'false\n' },
      { name: '测试点 #3：奇数长度回文', input: '5\n1 2 3 2 1\n', expected: 'true\n' },
      { name: '测试点 #4：单节点边界', input: '1\n7\n', expected: 'true\n', hidden: true },
    ],
  },
  {
    id: 'lc-141-linked-list-cycle',
    lcNumber: 141,
    order: 25,
    title: '环形链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '简单',
    tags: ['LC 141', '链表', '快慢指针'],
    ioPattern: '第一行 n pos（pos=-1 表示无环），第二行 n 个整数；输出 true 或 false',
    timeLimitMs: 1500,
    description:
      '给你一个链表的头节点 head，判断链表中是否有环。\n\nACM 模式下，输入会给出节点个数 n 和尾节点连接的下标 pos（0-indexed，若 pos = -1 表示尾节点指向 null 无环），请你先构造出真实的带环链表，再用快慢指针（Floyd 判圈算法）判断是否存在环。',
    inputFormat: '第一行两个整数 n 和 pos（0 ≤ n ≤ 10000，-1 ≤ pos < n）。\n若 n > 0，第二行包含 n 个用空格分隔的整数。',
    outputFormat: '输出一行：若链表中存在环输出 true，否则输出 false。',
    constraints: '0 ≤ n ≤ 10000\n-10^5 ≤ Node.val ≤ 10^5\npos 为 -1 或者链表中的一个有效索引',
    samples: [
      {
        input: '4 1\n3 2 0 -4',
        output: 'true',
        explanation: '尾节点 -4 指向下标为 1 的节点（值为 2），链表中存在环。',
      },
    ],
    pitfalls: [
      '不要偷懒直接判断 pos != -1，练习的目的是亲手建环并用快慢指针判圈。',
      '循环条件必须是 while (fast != null && fast.next != null)，避免空指针异常。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        int pos = fs.nextInt();
        if (n == 0) {
            System.out.println("false");
            return;
        }

        ListNode[] nodes = new ListNode[n];
        for (int i = 0; i < n; i++) {
            nodes[i] = new ListNode(fs.nextInt());
            if (i > 0) nodes[i - 1].next = nodes[i];
        }
        if (pos >= 0 && pos < n) {
            nodes[n - 1].next = nodes[pos];
        }

        ListNode slow = nodes[0], fast = nodes[0];
        boolean hasCycle = false;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                hasCycle = true;
                break;
            }
        }
        System.out.println(hasCycle ? "true" : "false");
    }
}
`,
    solutionNote: 'Floyd 龟兔赛跑算法：慢指针每次走 1 步，快指针每次走 2 步，若有环则必在环内相遇。时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例有环', input: '4 1\n3 2 0 -4\n', expected: 'true\n' },
      { name: '测试点 #2：单节点无环', input: '1 -1\n1\n', expected: 'false\n' },
      { name: '测试点 #3：单节点自环', input: '1 0\n5\n', expected: 'true\n' },
      { name: '测试点 #4：空链表无环', input: '0 -1\n', expected: 'false\n', hidden: true },
    ],
  },
  {
    id: 'lc-142-linked-list-cycle-ii',
    lcNumber: 142,
    order: 26,
    title: '环形链表 II',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 142', '链表', '快慢指针'],
    ioPattern: '第一行 n pos（pos=-1 表示无环），第二行 n 个整数；输出入环节点的值或 null',
    timeLimitMs: 1500,
    description:
      '给定一个链表的头节点 head，返回链表开始入环的第一个节点的值。如果链表无环，则返回 null。\n\nACM 模式下，先根据输入 n、pos 和节点值构造真实链表（若 pos >= 0 则尾节点指向下标为 pos 的节点），再用 Floyd 快慢指针两阶段算法定位入环节点并输出其值。',
    inputFormat: '第一行两个整数 n 和 pos（0 ≤ n ≤ 10000，-1 ≤ pos < n）。\n若 n > 0，第二行包含 n 个用空格分隔的整数。',
    outputFormat: '输出一行：若存在环，输出入环第一个节点的值；否则输出 null。',
    constraints: '0 ≤ n ≤ 10000\n-10^5 ≤ Node.val ≤ 10^5\npos 为 -1 或者链表中的一个有效索引',
    samples: [
      {
        input: '4 1\n3 2 0 -4',
        output: '2',
        explanation: '尾节点连接到下标为 1 的节点，其值为 2。',
      },
    ],
    pitfalls: [
      '两阶段相遇逻辑：第一阶段 slow 和 fast 相遇后，将其中一个指针放回 head，两指针同时每次走 1 步，再次相遇处必为入环点。',
      '注意空链表 n = 0 以及单节点自环（pos = 0）的边界情况。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        int pos = fs.nextInt();
        if (n == 0) {
            System.out.println("null");
            return;
        }

        ListNode[] nodes = new ListNode[n];
        for (int i = 0; i < n; i++) {
            nodes[i] = new ListNode(fs.nextInt());
            if (i > 0) nodes[i - 1].next = nodes[i];
        }
        if (pos >= 0 && pos < n) {
            nodes[n - 1].next = nodes[pos];
        }

        ListNode head = nodes[0];
        ListNode slow = head, fast = head;
        ListNode meet = null;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                meet = slow;
                break;
            }
        }
        if (meet == null) {
            System.out.println("null");
            return;
        }
        ListNode p1 = head, p2 = meet;
        while (p1 != p2) {
            p1 = p1.next;
            p2 = p2.next;
        }
        System.out.println(p1.val);
    }
}
`,
    solutionNote: '设表头到环入口距离为 a，环入口到相遇点为 b，相遇点再绕回入口为 c，由 2(a + b) = a + b + k(b + c) 得 a = (k - 1)(b + c) + c，故从 head 和相遇点同步前进必在入口相遇。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4 1\n3 2 0 -4\n', expected: '2\n' },
      { name: '测试点 #2：头节点即入口', input: '2 0\n1 2\n', expected: '1\n' },
      { name: '测试点 #3：无环链表', input: '3 -1\n10 20 30\n', expected: 'null\n' },
      { name: '测试点 #4：尾节点自环', input: '5 4\n10 20 30 40 50\n', expected: '50\n', hidden: true },
    ],
  },
  {
    id: 'lc-21-merge-two-sorted-lists',
    lcNumber: 21,
    order: 27,
    title: '合并两个有序链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '简单',
    tags: ['LC 21', '链表', '双指针', '归并'],
    ioPattern: '第一行 n m，随后两行分别输入两个升序链表；输出合并后的升序序列或 EMPTY',
    timeLimitMs: 1500,
    description:
      '将两个升序链表合并为一个新的升序链表并返回。新链表是通过拼接给定的两个链表的所有节点组成的。',
    inputFormat:
      '第一行两个整数 n 和 m（0 ≤ n, m ≤ 5000）。\n接下来 n 个整数（若 n > 0）表示第一个升序链表。\n接下来 m 个整数（若 m > 0）表示第二个升序链表。',
    outputFormat: '输出一行：合并后的升序链表节点值，用单个空格分隔；若两个链表均为空，输出 EMPTY。',
    constraints: '0 ≤ n, m ≤ 5000\n-100 ≤ Node.val ≤ 100\n两链表均按非递减顺序排列',
    samples: [
      {
        input: '3 3\n1 2 4\n1 3 4',
        output: '1 1 2 3 4 4',
        explanation: '合并 [1,2,4] 和 [1,3,4] 得到 [1,1,2,3,4,4]。',
      },
    ],
    pitfalls: [
      'n = 0 或 m = 0 时对应行可能为空，使用 FastScanner 读取整数最稳妥，无需操心空行。',
      '使用虚拟头节点 dummy 可以免去处理新链表首节点的特判，循环结束后直接把未遍历完的链表接到 tail.next。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    private static ListNode buildList(FastScanner fs, int count) throws IOException {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < count; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        int m = fs.nextInt();
        ListNode l1 = buildList(fs, n);
        ListNode l2 = buildList(fs, m);

        ListNode dummy = new ListNode(0), tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                tail.next = l1;
                l1 = l1.next;
            } else {
                tail.next = l2;
                l2 = l2.next;
            }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;

        if (dummy.next == null) {
            System.out.println("EMPTY");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '虚拟头节点 + 双指针归并，时间复杂度 O(n + m)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n1 2 4\n1 3 4\n', expected: '1 1 2 3 4 4\n' },
      { name: '测试点 #2：均为空链表', input: '0 0\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：一空一非空', input: '0 2\n0 5\n', expected: '0 5\n' },
      { name: '测试点 #4：含负数且区间不重叠', input: '3 3\n-5 -2 0\n1 3 8\n', expected: '-5 -2 0 1 3 8\n', hidden: true },
    ],
  },
  {
    id: 'lc-2-add-two-numbers',
    lcNumber: 2,
    order: 28,
    title: '两数相加',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 2', '链表', '模拟', '高精度'],
    ioPattern: '第一行 n m，随后两行分别为逆序存储的数字链表；输出相加后的逆序链表',
    timeLimitMs: 1500,
    description:
      '给你两个非空的链表，表示两个非负的整数。它们每位数字都是按照逆序的方式存储的，并且每个节点只能存储一位数字。\n\n请你将两个数相加，并以相同形式（逆序链表）输出表示和的链表。你可以假设除了数字 0 之外，这两个数都不会以 0 开头。',
    inputFormat: '第一行两个整数 n 和 m（1 ≤ n, m ≤ 100）。\n第二行 n 个整数（0~9），逆序表示第一个非负整数。\n第三行 m 个整数（0~9），逆序表示第二个非负整数。',
    outputFormat: '输出一行，用单个空格分隔，逆序表示两数之和的每一位数字。',
    constraints: '1 ≤ n, m ≤ 100\n0 ≤ Node.val ≤ 9\n链表长度可达 100，不能转成 long 计算',
    samples: [
      {
        input: '3 3\n2 4 3\n5 6 4',
        output: '7 0 8',
        explanation: '342 + 465 = 807，逆序表示为 7 0 8。',
      },
    ],
    pitfalls: [
      '链表长度可达 100，远超 long 的表示范围，必须按位模拟加法并维护进位 carry。',
      '循环条件要写 while (l1 != null || l2 != null || carry != 0)，避免漏掉最高位的进位（如 99 + 1 = 100）。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    private static ListNode buildList(FastScanner fs, int count) throws IOException {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < count; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        int m = fs.nextInt();
        ListNode l1 = buildList(fs, n);
        ListNode l2 = buildList(fs, m);

        ListNode dummy = new ListNode(0), tail = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) {
                sum += l1.val;
                l1 = l1.next;
            }
            if (l2 != null) {
                sum += l2.val;
                l2 = l2.next;
            }
            tail.next = new ListNode(sum % 10);
            tail = tail.next;
            carry = sum / 10;
        }

        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '按位同步遍历两链表并维护进位 carry，直到两链表都为空且进位为 0。时间复杂度 O(max(n, m))。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '3 3\n2 4 3\n5 6 4\n', expected: '7 0 8\n' },
      { name: '测试点 #2：零加零', input: '1 1\n0\n0\n', expected: '0\n' },
      { name: '测试点 #3：连续进位且不等长', input: '7 4\n9 9 9 9 9 9 9\n9 9 9 9\n', expected: '8 9 9 9 0 0 0 1\n' },
      { name: '测试点 #4：最高位进位', input: '2 1\n9 9\n1\n', expected: '0 0 1\n', hidden: true },
    ],
  },
  {
    id: 'lc-19-remove-nth-node-from-end',
    lcNumber: 19,
    order: 29,
    title: '删除链表的倒数第 N 个结点',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 19', '链表', '双指针'],
    ioPattern: '第一行 len n，第二行 len 个整数；输出删除后的链表或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个链表，删除链表的倒数第 n 个结点，并且返回链表的头结点。\n\n进阶：你能尝试使用一趟扫描实现吗？',
    inputFormat: '第一行两个整数 len 和 n（1 ≤ n ≤ len ≤ 10000）。\n第二行 len 个用空格分隔的整数，表示链表节点值。',
    outputFormat: '输出一行：删除目标节点后的链表节点值，用单个空格分隔；若删除后链表为空，输出 EMPTY。',
    constraints: '1 ≤ len ≤ 10000\n1 ≤ n ≤ len\n0 ≤ Node.val ≤ 100',
    samples: [
      {
        input: '5 2\n1 2 3 4 5',
        output: '1 2 3 5',
        explanation: '删除倒数第 2 个节点（值为 4），剩余 1 2 3 5。',
      },
    ],
    pitfalls: [
      '当 n == len 时需要删除头节点，引入虚拟头节点 dummy 指向 head 可以统一所有删除逻辑。',
      '快指针从 dummy 先走 n 步后，快慢指针同步前进直到 fast.next == null，此时 slow 正好停在待删节点的前驱位置。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int len = fs.nextInt();
        int n = fs.nextInt();
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < len; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }

        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;

        if (dummy.next == null) {
            System.out.println("EMPTY");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '虚拟头节点 + 间隔 n 步的快慢双指针，一趟扫描找到待删节点前驱，时间 O(len)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '5 2\n1 2 3 4 5\n', expected: '1 2 3 5\n' },
      { name: '测试点 #2：删完变空', input: '1 1\n1\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：删除头节点', input: '2 2\n1 2\n', expected: '2\n' },
      { name: '测试点 #4：删除尾节点', input: '4 1\n10 20 30 40\n', expected: '10 20 30\n', hidden: true },
    ],
  },
  {
    id: 'lc-24-swap-nodes-in-pairs',
    lcNumber: 24,
    order: 30,
    title: '两两交换链表中的节点',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 24', '链表', '模拟'],
    ioPattern: '第一行 n，第二行 n 个整数；输出两两交换后的链表或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个链表，两两交换其中相邻的节点，并返回交换后链表的头节点。你必须在不修改节点内部的值的情况下完成本题（即，只能进行节点交换）。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 10000）。\n若 n > 0，第二行包含 n 个用空格分隔的整数。',
    outputFormat: '输出一行：两两交换后的链表节点值，用单个空格分隔；若链表为空，输出 EMPTY。',
    constraints: '0 ≤ n ≤ 10000\n0 ≤ Node.val ≤ 100',
    samples: [
      {
        input: '4\n1 2 3 4',
        output: '2 1 4 3',
        explanation: '(1, 2) 交换为 (2, 1)，(3, 4) 交换为 (4, 3)。',
      },
    ],
    pitfalls: [
      '奇数个节点时，最后一个节点保持原位不交换，循环条件为 while (prev.next != null && prev.next.next != null)。',
      '交换 first 和 second 时的三步改指针顺序不要写错：prev.next = second; first.next = second.next; second.next = first; 然后 prev = first。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }

        ListNode prev = dummy;
        while (prev.next != null && prev.next.next != null) {
            ListNode first = prev.next;
            ListNode second = first.next;
            prev.next = second;
            first.next = second.next;
            second.next = first;
            prev = first;
        }

        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '虚拟头节点 + 迭代三指针局部重连，时间复杂度 O(n)，额外空间复杂度 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：偶数个节点', input: '4\n1 2 3 4\n', expected: '2 1 4 3\n' },
      { name: '测试点 #2：空链表', input: '0\n', expected: 'EMPTY\n' },
      { name: '测试点 #3：单节点', input: '1\n1\n', expected: '1\n' },
      { name: '测试点 #4：奇数个节点', input: '5\n1 2 3 4 5\n', expected: '2 1 4 3 5\n', hidden: true },
    ],
  },
  {
    id: 'lc-25-reverse-nodes-in-k-group',
    lcNumber: 25,
    order: 31,
    title: 'K 个一组翻转链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '困难',
    tags: ['LC 25', '链表', '分组反转'],
    ioPattern: '第一行 n k，第二行 n 个整数；输出每 k 个一组翻转后的链表',
    timeLimitMs: 1500,
    description:
      '给你链表的头节点 head，每 k 个节点一组进行翻转，请你返回修改后的链表。\n\nk 是一个正整数，它的值小于或等于链表的长度。如果节点总数不是 k 的整数倍，那么请将最后剩余的节点保持原有顺序。\n\n你不能只是单纯的改变节点内部的值，而是需要实际进行节点交换。',
    inputFormat: '第一行两个整数 n 和 k（1 ≤ k ≤ n ≤ 5000）。\n第二行 n 个用空格分隔的整数。',
    outputFormat: '输出一行：按 k 个一组翻转后的链表节点值，用单个空格分隔。',
    constraints: '1 ≤ k ≤ n ≤ 5000\n0 ≤ Node.val ≤ 1000',
    samples: [
      {
        input: '5 2\n1 2 3 4 5',
        output: '2 1 4 3 5',
        explanation: '[1,2] 翻转为 [2,1]，[3,4] 翻转为 [4,3]，剩余 [5] 不足 2 个保持原序。',
      },
    ],
    pitfalls: [
      '每次翻转前先向前探测 k 步找到当前组尾节点 tail，若中途遇到 null 说明剩余不足 k 个，直接 break。',
      '记住翻转前当前组头节点 groupHead 会变成翻转后的组尾，需要把它连接到 nextGroup，并把 groupPrev 更新为 groupHead。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        int k = fs.nextInt();
        ListNode dummy = new ListNode(0), tailBuilder = dummy;
        for (int i = 0; i < n; i++) {
            tailBuilder.next = new ListNode(fs.nextInt());
            tailBuilder = tailBuilder.next;
        }

        ListNode groupPrev = dummy;
        while (true) {
            ListNode kth = groupPrev;
            for (int i = 0; i < k && kth != null; i++) {
                kth = kth.next;
            }
            if (kth == null) break;

            ListNode nextGroup = kth.next;
            ListNode groupHead = groupPrev.next;

            ListNode prev = nextGroup, curr = groupHead;
            while (curr != nextGroup) {
                ListNode next = curr.next;
                curr.next = prev;
                prev = curr;
                curr = next;
            }

            groupPrev.next = kth;
            groupPrev = groupHead;
        }

        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '每次定位第 k 个节点 kth，将区间 [groupHead, kth] 原地翻转并直接令反转起点前驱为 nextGroup，一步完成尾接，时间 O(n)，空间 O(1)。',
    getTestCases: () => [
      { name: '测试点 #1：样例 k=2', input: '5 2\n1 2 3 4 5\n', expected: '2 1 4 3 5\n' },
      { name: '测试点 #2：k=3 有余数', input: '5 3\n1 2 3 4 5\n', expected: '3 2 1 4 5\n' },
      { name: '测试点 #3：k=1 原样输出', input: '4 1\n1 2 3 4\n', expected: '1 2 3 4\n' },
      { name: '测试点 #4：整除且 k=n', input: '6 6\n1 2 3 4 5 6\n', expected: '6 5 4 3 2 1\n', hidden: true },
    ],
  },
  {
    id: 'lc-138-copy-list-with-random-pointer',
    lcNumber: 138,
    order: 32,
    title: '随机链表的复制',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 138', '链表', '哈希表', '深拷贝'],
    ioPattern: '第一行 n，随后 n 行每行 val randomIdx（-1 表示 null）；输出深拷贝后的 n 行 val randomIdx 或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个长度为 n 的链表，每个节点包含一个额外增加的随机指针 random，该指针可以指向链表中的任何节点或空节点。\n\n构造这个链表的深拷贝。深拷贝应该正好由 n 个全新节点组成，其中每个新节点的值都设为其对应的原节点的值。新节点的 next 指针和 random 指针也都应指向复制链表中的新节点，并且复制链表中的指针都不能指向原链表中的节点。\n\nACM 模式下，先根据输入构造带 random 指针的原链表，完成深拷贝并校验每个复制节点均不是原节点引用，最后按复制链表顺序输出每个节点的 val 与 random 指向的节点下标（-1 表示 null）。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 1000）。\n接下来 n 行，每行两个整数 val 和 randomIdx（-1 ≤ randomIdx < n，-1 表示 random 为 null）。',
    outputFormat: '若 n = 0，输出 EMPTY。\n否则输出 n 行，每行两个整数 val 和 randomIdx，表示深拷贝链表中第 i 个节点的值及其 random 指针在深拷贝链表中的下标（-1 表示 null）。',
    constraints: '0 ≤ n ≤ 1000\n-10^4 ≤ Node.val ≤ 10^4\nrandomIdx 为 -1 或 [0, n - 1] 内的整数',
    samples: [
      {
        input: '5\n7 -1\n13 0\n11 4\n10 2\n1 0',
        output: '7 -1\n13 0\n11 4\n10 2\n1 0',
        explanation: '深拷贝后每个新节点的值和 random 指向关系与原链表完全一致，且所有节点均为独立新对象。',
      },
    ],
    pitfalls: [
      '本题有两种经典做法：HashMap<Node, Node> 映射原节点到新节点（空间 O(n)），或者“原地交错插入 + 拆分”（空间 O(1)）。',
      '校验深拷贝时，确保新链表中每个节点的 random 都在新节点索引表中（而不是指向原链表节点）。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node random;
        Node(int val) { this.val = val; }
    }

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    private static Node copyRandomList(Node head) {
        if (head == null) return null;
        for (Node cur = head; cur != null; cur = cur.next.next) {
            Node copy = new Node(cur.val);
            copy.next = cur.next;
            cur.next = copy;
        }
        for (Node cur = head; cur != null; cur = cur.next.next) {
            if (cur.random != null) {
                cur.next.random = cur.random.next;
            }
        }
        Node dummy = new Node(0), tail = dummy;
        for (Node cur = head; cur != null; cur = cur.next) {
            Node copy = cur.next;
            cur.next = copy.next;
            tail.next = copy;
            tail = copy;
        }
        return dummy.next;
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }

        Node[] orig = new Node[n];
        int[] randIdx = new int[n];
        for (int i = 0; i < n; i++) {
            orig[i] = new Node(fs.nextInt());
            randIdx[i] = fs.nextInt();
            if (i > 0) orig[i - 1].next = orig[i];
        }
        for (int i = 0; i < n; i++) {
            if (randIdx[i] != -1) orig[i].random = orig[randIdx[i]];
        }

        Node copiedHead = copyRandomList(orig[0]);

        Map<Node, Integer> copyIndex = new IdentityHashMap<>();
        int idx = 0;
        for (Node p = copiedHead; p != null; p = p.next) {
            if (p == orig[idx]) {
                throw new IllegalStateException("Not a deep copy");
            }
            copyIndex.put(p, idx++);
        }

        StringBuilder sb = new StringBuilder();
        for (Node p = copiedHead; p != null; p = p.next) {
            int rIdx = (p.random == null) ? -1 : copyIndex.get(p.random);
            sb.append(p.val).append(' ').append(rIdx).append('\\n');
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: '采用原地交错复制三步法：1) 每个节点后插入克隆节点；2) 借助 cur.random.next 设置克隆节点的 random；3) 拆分原链表与克隆链表。时间 O(n)，额外空间 O(1)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '5\n7 -1\n13 0\n11 4\n10 2\n1 0\n',
        expected: '7 -1\n13 0\n11 4\n10 2\n1 0\n',
      },
      {
        name: '测试点 #2：自环 random',
        input: '2\n1 1\n2 1\n',
        expected: '1 1\n2 1\n',
      },
      {
        name: '测试点 #3：全为 null 的 random',
        input: '3\n3 -1\n3 0\n3 -1\n',
        expected: '3 -1\n3 0\n3 -1\n',
      },
      {
        name: '测试点 #4：空链表',
        input: '0\n',
        expected: 'EMPTY\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-148-sort-list',
    lcNumber: 148,
    order: 33,
    title: '排序链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 148', '链表', '归并排序'],
    ioPattern: '第一行 n，第二行 n 个整数；输出升序排序后的链表或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你链表的头结点 head，请将其按升序排列并返回排序后的链表。\n\n要求：在 O(n log n) 时间复杂度下完成排序（推荐使用链表归并排序）。',
    inputFormat: '第一行一个整数 n（0 ≤ n ≤ 50000）。\n若 n > 0，第二行包含 n 个用空格分隔的整数。',
    outputFormat: '输出一行：升序排序后的链表节点值，用单个空格分隔；若链表为空，输出 EMPTY。',
    constraints: '0 ≤ n ≤ 50000\n-10^5 ≤ Node.val ≤ 10^5',
    samples: [
      {
        input: '4\n4 2 1 3',
        output: '1 2 3 4',
        explanation: '将链表 [4, 2, 1, 3] 归并排序得到 [1, 2, 3, 4]。',
      },
    ],
    pitfalls: [
      '自顶向下归并排序找中点时，fast 应从 head.next 出发（或判断 fast.next != null && fast.next.next != null），否则只有 2 个节点时会死循环。',
      '断链操作 ListNode right = slow.next; slow.next = null; 不可省略，否则左右两半无法独立递归。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    private static ListNode sortList(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode mid = slow.next;
        slow.next = null;
        ListNode left = sortList(head);
        ListNode right = sortList(mid);
        return merge(left, right);
    }

    private static ListNode merge(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int n = fs.nextInt();
        if (n == 0) {
            System.out.println("EMPTY");
            return;
        }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new ListNode(fs.nextInt());
            tail = tail.next;
        }

        ListNode sorted = sortList(dummy.next);
        StringBuilder sb = new StringBuilder();
        for (ListNode p = sorted; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '链表归并排序：快慢指针二分断链 + 递归排序 + 合并两个有序链表，时间复杂度 O(n log n)，递归栈空间 O(log n)。',
    getTestCases: () => [
      { name: '测试点 #1：样例测试', input: '4\n4 2 1 3\n', expected: '1 2 3 4\n' },
      { name: '测试点 #2：含负数', input: '5\n-1 5 3 4 0\n', expected: '-1 0 3 4 5\n' },
      { name: '测试点 #3：空链表', input: '0\n', expected: 'EMPTY\n' },
      { name: '测试点 #4：逆序含重复元素', input: '6\n5 5 3 2 2 1\n', expected: '1 2 2 3 5 5\n', hidden: true },
    ],
  },
  {
    id: 'lc-23-merge-k-sorted-lists',
    lcNumber: 23,
    order: 34,
    title: '合并 K 个升序链表',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '困难',
    tags: ['LC 23', '链表', '优先队列', '堆'],
    ioPattern: '第一行 k，随后 k 行每行先给 len 再给 len 个升序整数；输出合并后的升序链表或 EMPTY',
    timeLimitMs: 1500,
    description:
      '给你一个链表数组，每个链表都已经按升序排列。\n\n请你将所有链表合并到一个升序链表中，输出合并后的链表。',
    inputFormat: '第一行一个整数 k（0 ≤ k ≤ 10000）。\n接下来 k 行，每行第一个整数 len 表示该链表的长度，随后 len 个升序排列的整数（若 len = 0 则该行只有 0）。',
    outputFormat: '输出一行：合并后的升序链表节点值，用单个空格分隔；若结果为空，输出 EMPTY。',
    constraints: '0 ≤ k ≤ 10000\n所有链表的节点总数 N ≤ 100000\n-10^4 ≤ Node.val ≤ 10^4',
    samples: [
      {
        input: '3\n3 1 4 5\n3 1 3 4\n2 2 6',
        output: '1 1 2 3 4 4 5 6',
        explanation: '将 [1,4,5]、[1,3,4]、[2,6] 合并为一个升序链表。',
      },
    ],
    pitfalls: [
      'PriorityQueue 中严禁放入 null 节点！入堆前必须检查头节点不为 null，弹出节点后只有 cur.next != null 才把 cur.next 入堆。',
      '注意 k = 0 或所有链表长度 len 都为 0 的情况，应输出 EMPTY。',
      '比较器写法推荐使用 Integer.compare(a.val, b.val)，避免大数减法溢出。',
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

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int k = fs.nextInt();
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));

        for (int i = 0; i < k; i++) {
            int len = fs.nextInt();
            ListNode dummy = new ListNode(0), tail = dummy;
            for (int j = 0; j < len; j++) {
                tail.next = new ListNode(fs.nextInt());
                tail = tail.next;
            }
            if (dummy.next != null) {
                pq.offer(dummy.next);
            }
        }

        ListNode dummy = new ListNode(0), tail = dummy;
        while (!pq.isEmpty()) {
            ListNode cur = pq.poll();
            tail.next = cur;
            tail = cur;
            if (cur.next != null) {
                pq.offer(cur.next);
            }
        }

        if (dummy.next == null) {
            System.out.println("EMPTY");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (ListNode p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.val);
        }
        System.out.println(sb.toString());
    }
}
`,
    solutionNote: '最小堆维护 K 条链表当前的头节点，每次弹出最小值并将其后继入堆，时间复杂度 O(N log k)，空间复杂度 O(k)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '3\n3 1 4 5\n3 1 3 4\n2 2 6\n',
        expected: '1 1 2 3 4 4 5 6\n',
      },
      {
        name: '测试点 #2：k=0 空输入',
        input: '0\n',
        expected: 'EMPTY\n',
      },
      {
        name: '测试点 #3：全为空链表',
        input: '2\n0\n0\n',
        expected: 'EMPTY\n',
      },
      {
        name: '测试点 #4：含空链表与负数',
        input: '4\n2 -5 0\n0\n3 -10 2 7\n1 2\n',
        expected: '-10 -5 0 2 2 7\n',
        hidden: true,
      },
    ],
  },
  {
    id: 'lc-146-lru-cache',
    lcNumber: 146,
    order: 35,
    title: 'LRU 缓存',
    stage: 7,
    stageLabel: '七、链表',
    difficulty: '中等',
    tags: ['LC 146', '双向链表', '哈希表', '数据结构设计'],
    ioPattern: '第一行 capacity q，随后 q 行操作（put k v 或 get k）；每次 get 输出一行结果',
    timeLimitMs: 1500,
    description:
      '请你设计并实现一个满足 LRU（最近最少使用）缓存约束的数据结构。\n\n支持以下两种操作：\n- get k：如果关键字 k 存在于缓存中，则返回关键字的值并标记为最近使用；否则返回 -1。\n- put k v：如果关键字 k 已经存在，则变更其数据值 v 并标记为最近使用；如果不存在，则向缓存中插入该组 (k, v)。如果插入操作导致关键字数量超过 capacity，则逐出最久未使用的关键字。\n\n函数 get 和 put 必须以 O(1) 的平均时间复杂度运行。',
    inputFormat: '第一行两个整数 capacity 和 q（1 ≤ capacity ≤ 3000，1 ≤ q ≤ 100000）。\n接下来 q 行，每行为 "put k v" 或 "get k"。',
    outputFormat: '对每个 get 操作输出一行整数，表示查询结果（不存在则输出 -1）。',
    constraints: '1 ≤ capacity ≤ 3000\n1 ≤ q ≤ 100000\n0 ≤ k ≤ 10^4，0 ≤ v ≤ 10^5',
    samples: [
      {
        input: '2 9\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4',
        output: '1\n-1\n-1\n3\n4',
        explanation: '容量为 2：put(3,3) 时淘汰最久未使用的 2；put(4,4) 时淘汰最久未使用的 1。',
      },
    ],
    pitfalls: [
      '手写双向链表时，节点中必须同时存储 key 和 val，因为在淘汰尾节点时需要通过 tailNode.key 从 HashMap 中删除对应条目。',
      '使用虚拟头节点 head 和虚拟尾节点 tail，可以把插入头部、删除节点统一成无分支的 4 行指针操作，极不容易出错。',
      'q 可达 100000，务必用 StringBuilder 收集所有 get 的输出后一次性打印，避免频繁 System.out.println 超时。',
    ],
    starterCode: DEFAULT_STARTER,
    solutionCode: `import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int key, val;
        Node prev, next;
        Node(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    static class LRUCache {
        private final int capacity;
        private final Map<Integer, Node> map = new HashMap<>();
        private final Node head = new Node(0, 0);
        private final Node tail = new Node(0, 0);

        LRUCache(int capacity) {
            this.capacity = capacity;
            head.next = tail;
            tail.prev = head;
        }

        int get(int key) {
            Node node = map.get(key);
            if (node == null) return -1;
            moveToHead(node);
            return node.val;
        }

        void put(int key, int val) {
            Node node = map.get(key);
            if (node != null) {
                node.val = val;
                moveToHead(node);
            } else {
                Node fresh = new Node(key, val);
                map.put(key, fresh);
                addToHead(fresh);
                if (map.size() > capacity) {
                    Node lru = tail.prev;
                    removeNode(lru);
                    map.remove(lru.key);
                }
            }
        }

        private void addToHead(Node node) {
            node.prev = head;
            node.next = head.next;
            head.next.prev = node;
            head.next = node;
        }

        private void removeNode(Node node) {
            node.prev.next = node.next;
            node.next.prev = node.prev;
        }

        private void moveToHead(Node node) {
            removeNode(node);
            addToHead(node);
        }
    }

    static class FastScanner {
        private final InputStream in = System.in;
        private final byte[] buf = new byte[1 << 16];
        private int ptr = 0, len = 0;

        private int readByte() throws IOException {
            if (ptr >= len) {
                len = in.read(buf);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buf[ptr++];
        }

        String next() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            if (c == -1) return null;
            StringBuilder sb = new StringBuilder();
            while (c > 32) {
                sb.append((char) c);
                c = readByte();
            }
            return sb.toString();
        }

        int nextInt() throws IOException {
            int c = readByte();
            while (c <= 32 && c != -1) c = readByte();
            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = readByte();
            }
            int res = 0;
            while (c > 32) {
                res = res * 10 + (c - '0');
                c = readByte();
            }
            return res * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        int capacity = fs.nextInt();
        int q = fs.nextInt();
        LRUCache cache = new LRUCache(capacity);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = fs.next();
            if ("put".equals(op)) {
                int k = fs.nextInt();
                int v = fs.nextInt();
                cache.put(k, v);
            } else {
                int k = fs.nextInt();
                sb.append(cache.get(k)).append('\\n');
            }
        }
        System.out.print(sb.toString());
    }
}
`,
    solutionNote: 'HashMap 实现 O(1) 定位节点，带虚拟首尾哨兵的双向链表维护访问时序（表头最新、表尾最旧），get 和 put 均为严格 O(1)。',
    getTestCases: () => [
      {
        name: '测试点 #1：样例测试',
        input: '2 9\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4\n',
        expected: '1\n-1\n-1\n3\n4\n',
      },
      {
        name: '测试点 #2：容量为 1 的淘汰',
        input: '1 5\nput 2 1\nget 2\nput 3 2\nget 2\nget 3\n',
        expected: '1\n-1\n2\n',
      },
      {
        name: '测试点 #3：覆盖写入更新活跃度',
        input: '2 7\nput 1 10\nput 2 20\nput 1 100\nput 3 30\nget 2\nget 1\nget 3\n',
        expected: '-1\n100\n30\n',
      },
      {
        name: '测试点 #4：查询不存在的键',
        input: '3 4\nget 99\nput 5 50\nget 5\nget 6\n',
        expected: '-1\n50\n-1\n',
        hidden: true,
      },
    ],
  },
];
