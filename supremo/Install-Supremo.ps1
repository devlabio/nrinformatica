# NR Informatica Loures - instala sempre a versao mais recente do Supremo
$ErrorActionPreference = 'Stop'
if (Get-Command winget -ErrorAction SilentlyContinue) {
  winget install -e --id Nanosystems.Supremo --accept-source-agreements --accept-package-agreements
} else {
  Start-Process 'https://www.supremocontrol.com/download-supremo/'
}
