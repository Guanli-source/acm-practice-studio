@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 ACM 秋招笔试训练场 (Java 本地判题)...
start "" http://127.0.0.1:3456
node server.js
pause
