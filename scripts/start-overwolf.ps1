# Starts TFT Bunny Coach with Overwolf game events (shop, board, bench, gold, level) in Overwolf dev mode.
# Needs: Node.js, and your own Overwolf Developer Console email + API key (asked once, stored encrypted for your Windows user).
param([switch]$Reset)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js nije instaliran. Instaliram ga preko winget-a (posle toga ponovo pokreni ovaj fajl)..." -ForegroundColor Yellow
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  exit 1
}

$credDir = Join-Path $env:APPDATA 'TFT Bunny Coach'
$credFile = Join-Path $credDir 'overwolf.cred'
if ($Reset -or -not (Test-Path $credFile)) {
  Write-Host "Overwolf podaci (console.overwolf.com > Profile > API Keys). Unosi se jednom, cuva se sifrovano za tvog Windows korisnika." -ForegroundColor Cyan
  $email = Read-Host 'Overwolf email'
  $key = Read-Host 'Overwolf API key' -AsSecureString
  New-Item -ItemType Directory -Force $credDir | Out-Null
  @{ email = $email; key = (ConvertFrom-SecureString $key) } | ConvertTo-Json | Set-Content -Encoding UTF8 $credFile
}
$c = Get-Content $credFile -Raw | ConvertFrom-Json
$sec = ConvertTo-SecureString $c.key
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
$env:OW_CLI_EMAIL = $c.email
$env:OW_CLI_API_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

if (-not (Test-Path 'node_modules\@overwolf\ow-electron')) { Write-Host "Prvo pokretanje: instaliram pakete (par minuta)..." -ForegroundColor Cyan; npm install --no-audit --no-fund }
node node_modules\@overwolf\ow-electron\install.js
Write-Host "Pokrecem TFT Bunny Coach (Overwolf)..." -ForegroundColor Green
& node node_modules\@overwolf\ow-electron\cli.js .
