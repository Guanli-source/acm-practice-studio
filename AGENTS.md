---
description: 项目自动化规范：每次项目代码、题库或文档更新后自动提交并推送至远程 Git 仓库
---

# 项目工作流规范 (ACM Practice Studio)

## 自动提交与推送规则
- 在本项目中，**每次完成代码、题库或文档的修改并验证无误后，必须自动执行 Git 提交并推送到远程仓库**，无需等待用户额外提醒。
- 标准流程：
  1. 检查变更状态：`git status`（确认无临时垃圾文件或编译产物 `*.class`）。
  2. 暂存并提交：`git add -A` 后使用清晰的 Conventional Commits 提交信息（如 `feat: ...`、`fix: ...`、`docs: ...`）执行 `git commit`。
  3. 推送到远程：`git push origin main`，并确认推送成功且工作区干净。
