# Compila y arranca la aplicación en http://127.0.0.1:8086/menu/ . Se detiene con Ctrl+C.
param(
    # Archivo con DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASS. Sus valores nunca se imprimen.
    [string]$RutaEnv,
    [string]$Jdk = 'D:\Respaldo\_tools\jdk21\jdk-21.0.12.1+1',
    [string]$Maven = 'D:\TAREAS\SENA-ADSO\_herramientas-java\apache-maven-3.9.16',
    # Carpeta donde Maven guarda las librerías que descarga
    [string]$Repositorio = 'D:\TAREAS\SENA-ADSO\_herramientas-java\m2'
)
$ErrorActionPreference = 'Stop'

# Sin parámetro se busca ..\backend\.env y, si esta carpeta es un worktree, el del repositorio principal
if (-not $RutaEnv) {
    $RutaEnv = Join-Path $PSScriptRoot '..\backend\.env'
    if (-not (Test-Path $RutaEnv)) {
        $carpetaGit = git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir
        if ($carpetaGit) { $RutaEnv = Join-Path (Split-Path $carpetaGit -Parent) 'backend\.env' }
    }
} elseif (-not (Test-Path $RutaEnv)) {
    throw "No existe el archivo de variables: $RutaEnv"
}

foreach ($ruta in "$Jdk\bin\javac.exe", "$Maven\bin\mvn.cmd") {
    if (-not (Test-Path $ruta)) { throw "No existe: $ruta" }
}

if (Get-NetTCPConnection -LocalPort 8086 -State Listen -ErrorAction SilentlyContinue) {
    throw 'El puerto 8086 ya está en uso'
}

$cargadas = @()
$javaAnterior = $env:JAVA_HOME
try {
    # Las variables que ya estén definidas en la sesión tienen prioridad sobre el archivo
    if (Test-Path $RutaEnv) {
        foreach ($linea in Get-Content $RutaEnv -Encoding UTF8) {
            if ($linea -match '^\s*(DB_HOST|DB_PORT|DB_NAME|DB_USER|DB_PASS)\s*=(.*)$') {
                $nombre = $Matches[1]
                $valor = $Matches[2].Trim()
                if ($valor -match '^"(.*)"$' -or $valor -match "^'(.*)'$") { $valor = $Matches[1] }
                if (-not [Environment]::GetEnvironmentVariable($nombre)) {
                    [Environment]::SetEnvironmentVariable($nombre, $valor)
                    $cargadas += $nombre
                }
            }
        }
    }
    if (-not $env:DB_USER) { throw 'Falta DB_USER: defínela o indica el archivo con -RutaEnv' }

    $env:JAVA_HOME = $Jdk
    Write-Host 'Aplicación en http://127.0.0.1:8086/menu/  (Ctrl+C para detener)'
    & "$Maven\bin\mvn.cmd" "-Dmaven.repo.local=$Repositorio" -f "$PSScriptRoot\pom.xml" spring-boot:run
} finally {
    # Las credenciales no se quedan en la sesión de PowerShell
    foreach ($nombre in $cargadas) { [Environment]::SetEnvironmentVariable($nombre, $null) }
    $env:JAVA_HOME = $javaAnterior
}
