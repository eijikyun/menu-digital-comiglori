# Enciende el servidor de Node del proyecto y el front-end en React. Se detiene con Ctrl+C.
# Requisitos: Node.js 24 o superior, MySQL 8 encendido y el archivo backend\.env con los datos de la base.
$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot '..\backend'

# Si esta carpeta es un worktree de Git, el .env y las librerías del servidor están en el repositorio principal
if (-not (Test-Path (Join-Path $backend '.env'))) {
    $carpetaGit = git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir
    if ($carpetaGit) { $backend = Join-Path (Split-Path $carpetaGit -Parent) 'backend' }
}
if (-not (Test-Path (Join-Path $backend '.env'))) {
    throw 'Falta backend\.env: copia backend\.env.example y escribe los datos de MySQL'
}

# Instala las librerías la primera vez
foreach ($carpeta in $backend, $PSScriptRoot) {
    if (-not (Test-Path (Join-Path $carpeta 'node_modules'))) { npm install --prefix $carpeta }
}

# El servidor de Node atiende la API en el puerto 3000; si ya está encendido no se abre otro
$servidor = $null
if (-not (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue)) {
    $servidor = Start-Process npm -ArgumentList 'start' -WorkingDirectory $backend -PassThru -WindowStyle Minimized
}
try {
    Write-Host 'Front-end en http://localhost:5173. Para detenerlo, oprime Ctrl+C'
    npm run dev --prefix $PSScriptRoot
} finally {
    if ($servidor) { Stop-Process -Id $servidor.Id -ErrorAction SilentlyContinue }
}
