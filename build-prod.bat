@echo off
REM ============================================================
REM  FLIMAS — gera versao de producao na pasta dist/
REM  Use estes arquivos para publicar no Netlify, Vercel, GitHub Pages, etc.
REM ============================================================
title FLIMAS build
cd /d "%~dp0"

if not exist "node_modules\" (
    echo Instalando dependencias...
    call npm install
)

echo.
echo ============================================================
echo   Gerando build de producao...
echo ============================================================
echo.

call npm run build

echo.
echo ============================================================
echo   Pronto! Arquivos gerados em: dist\
echo   Faca upload da pasta dist/ no seu servico de hospedagem.
echo ============================================================
echo.
pause
