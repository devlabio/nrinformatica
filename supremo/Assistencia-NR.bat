@echo off
title NR Informatica - Assistencia Remota
echo A preparar o Supremo, aguarde...
powershell -NoProfile -ExecutionPolicy Bypass -Command "if (Get-Command winget -ErrorAction SilentlyContinue) { winget install -e --id Nanosystems.Supremo --accept-source-agreements --accept-package-agreements } else { Start-Process 'https://www.supremocontrol.com/download-supremo/' }"
echo.
echo Se o Supremo perguntar, escolha EXECUTAR, nao Instalar.
pause
