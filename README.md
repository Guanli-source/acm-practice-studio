# ACM 笔试训练场 · Java 专精 (`acm-practice-studio`)

专为习惯 LeetCode 核心代码模式、备战互联网大厂秋招笔试（ACM 模式）的 Java 开发者打造的本地离线刷题与判题练习网页。

## 核心特性

- **真实本地 JDK 编译与判题**：零第三方 npm 依赖，Node.js 内置服务直接调用本机 `javac` / `java` 编译运行 `Main.java`，支持 `AC / WA / TLE / RE / CE` 判定与耗时统计。
- **12 道大厂秋招高频 ACM 递进题单（共 62 个测试点）**：
  - 阶段一：基础多组输入（已知组数 `T`、不定组数 `EOF`、终止标记 `0 0`）
  - 阶段二：数组、字符串与空格陷阱（`nextInt()` 吞换行、逗号分隔排序、二维矩阵格式化输出）
  - 阶段三：链表、树与图手动建构（`ListNode` 建链、`TreeNode` 层序建树、`1-indexed` 邻接表防爆栈 BFS）
  - 阶段四：快读快写与秋招综合实战（`N = 150,000` FastIO 压测、精度控制与 `10^9+7` 取模、多测混合输入）
- **开发体验**：内置 One Dark Pro 风格 Java 语法高亮、行号同步、自动保存进度、自测输入/输出控制台、Java I/O 速查表与一键模板插入。

## 环境要求

- [Node.js](https://nodejs.org/)（建议 18+）
- JDK（确保命令行可执行 `java` 和 `javac`）

## 快速启动

```bash
node server.js
```

Windows 用户也可以直接双击 `启动训练场.bat`，随后在浏览器打开：

```text
http://127.0.0.1:3456
```

## 项目结构

```text
├── server.js          # Node.js HTTP 服务与本地 Java 判题引擎
├── data/problems.js   # 12 道 ACM 题库、参考题解与 62 个测试点
├── public/            # 前端界面（HTML / CSS / JS + Java 语法高亮）
├── package.json
└── 启动训练场.bat
```
