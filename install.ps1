# Installs these agents and skills globally (~/.claude) so every project can use them.
# Usage: powershell -ExecutionPolicy Bypass -File .\install.ps1
$src = Join-Path $PSScriptRoot ".claude"
$dst = Join-Path $HOME ".claude"
New-Item -ItemType Directory -Force (Join-Path $dst "agents") | Out-Null
New-Item -ItemType Directory -Force (Join-Path $dst "skills") | Out-Null
Copy-Item -Recurse -Force (Join-Path $src "agents\*") (Join-Path $dst "agents")
Copy-Item -Recurse -Force (Join-Path $src "skills\*") (Join-Path $dst "skills")
Write-Host "Installed agents and skills to $dst"
Get-ChildItem (Join-Path $src "agents") | ForEach-Object { Write-Host "  agent: $($_.BaseName)" }
Get-ChildItem (Join-Path $src "skills") -Directory | ForEach-Object { Write-Host "  skill: $($_.Name)" }
