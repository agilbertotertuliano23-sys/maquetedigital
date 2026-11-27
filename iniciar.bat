@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ====================================================================
echo                      OFICINA DE MAQUETES
echo ====================================================================
echo.
echo  - Oficina:  http://localhost:18932/saida/dist/obra-live.html
echo.
start "" http://localhost:18932/saida/dist/obra-live.html
python -m http.server 18932
