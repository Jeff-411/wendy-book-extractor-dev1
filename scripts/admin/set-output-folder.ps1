# Purpose: Create/overwrite .env with CRITICAL key OUTPUT_FOLDER.
# Default: Documents/BOOKS. Optional: -CustomPath "C:\Some\Folder"
# SECURITY-SENSITIVE: Overwrites .env without backup (intended)
# Usage:
#   - PowerShell: powershell -ExecutionPolicy Bypass -File ./scripts/admin/set-output-folder.ps1
#   - Git Bash:   powershell -ExecutionPolicy Bypass -File ./scripts/admin/set-output-folder.ps1
#   - Custom:     powershell -ExecutionPolicy Bypass -File ./scripts/admin/set-output-folder.ps1 -CustomPath "C:\Work\Books"

[CmdletBinding()]
param(
  [string]$CustomPath
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Resolve repo root (this script is under scripts/admin/)
$RepoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$EnvPath  = Join-Path $RepoRoot '.env'

# Determine target path
if ([string]::IsNullOrWhiteSpace($CustomPath)) {
  $Documents = [Environment]::GetFolderPath('MyDocuments')
  if (-not $Documents) { throw "Could not resolve user's Documents path." }
  $TargetPath = Join-Path $Documents 'BOOKS'
} else {
  $TargetPath = $CustomPath
}

# Ensure target folder exists
New-Item -ItemType Directory -Path $TargetPath -Force | Out-Null

# Resolve to absolute path, normalize to forward slashes for .env
$Absolute = (Resolve-Path -LiteralPath $TargetPath).Path
$ForEnv   = ($Absolute -replace '\\','/')

# Write .env with a trailing newline
$Content = "OUTPUT_FOLDER=$ForEnv`r`n"
Set-Content -LiteralPath $EnvPath -Value $Content -Encoding UTF8

Write-Host "Updated .env at: $EnvPath"
Write-Host "OUTPUT_FOLDER set to (CRITICAL): $ForEnv"