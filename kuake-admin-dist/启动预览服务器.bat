@echo off
echo ==========================================
echo 夸克识字馆 - 机构管理后台
echo ==========================================
echo.
echo 正在启动本地服务器...
echo.
echo 请访问: http://localhost:8080
echo 按 Ctrl+C 停止服务器
echo.
cd /d "%~dp0dist"
npx -y http-server -p 8080
pause
