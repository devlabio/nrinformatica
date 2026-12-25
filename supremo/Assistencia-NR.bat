@echo off
title NR Informatica - Assistencia Remota
echo A descarregar o Supremo para as Transferencias, aguarde...
powershell -NoProfile -Command "$d=Join-Path $env:USERPROFILE 'Downloads\Supremo.exe'; Invoke-WebRequest -Uri 'https://assets.nanosystems.com/public/download/Supremo.exe' -OutFile $d; Start-Process $d"
echo.
echo Se o Supremo perguntar, escolha EXECUTAR, nao Instalar.
echo Depois diga-me o ID e a senha que aparecem.
pause
