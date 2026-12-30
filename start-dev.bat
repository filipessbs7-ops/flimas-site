@echo off
REM ============================================================
REM  FLIMAS — servidor de desenvolvimento (hot reload)
REM  Duplo clique aqui para abrir o site em http://localhost:5173
REM ============================================================
title FLIMAS dev server
cd /d "%~dp0"

if not exist "node_modules\" (
    echo Instalando dependencias pela primeira vez...
    call npm install
)

echo.
echo ============================================================
echo   Iniciando servidor em http://localhost:5173
echo   Pressione CTRL+C para parar
echo ============================================================
echo.

start "" "http://localhost:5173"
call npm run dev
