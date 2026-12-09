# Arranca la API PHP en http://127.0.0.1:8088/api/v1 con el servidor que trae PHP. Se detiene con Ctrl+C.
param(
    # Archivo con DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS y JWT_SECRET. Sus valores nunca se imprimen.
    [string]$RutaEnv,
    [string]$Php = 'D:\Respaldo\_tools\php\php.exe',
    [int]$Puerto = 8088
)
$ErrorActionPreference = 'Stop'

# Sin parámetro se busca ..\backend\.env y, si esta carpeta es un worktree, el del repositorio principal
if (-not $RutaEnv) {
    $RutaEnv = Join-Path $PSScriptRoot '..\backend\.env'
    if (-not (Test-Path $RutaEnv)) {
        $carpetaGit = git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir
        if ($carpetaGit) { $RutaEnv = Join-Path (Split-Path $carpetaGit -Parent) 'backend\.env' }
    }
}
if (-not (Test-Path $RutaEnv)) { throw "No existe el archivo de variables: $RutaEnv" }
if (-not (Test-Path $Php)) { throw "No se encontró PHP en $Php" }
if (Get-NetTCPConnection -LocalPort $Puerto -State Listen -ErrorAction SilentlyContinue) {
    throw "El puerto $Puerto ya está en uso"
}

$env:RUTA_ENV = (Resolve-Path $RutaEnv).Path
Write-Host "API PHP en http://127.0.0.1:$Puerto/api/v1"
& $Php -S "127.0.0.1:$Puerto" -t (Join-Path $PSScriptRoot 'public') (Join-Path $PSScriptRoot 'public\index.php')
