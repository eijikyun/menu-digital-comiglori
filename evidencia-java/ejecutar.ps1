# Compila, despliega el .war y arranca Tomcat en http://127.0.0.1:8085/menu/ . Se detiene con Ctrl+C.
param(
    # Archivo con DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASS. Sus valores nunca se imprimen.
    [string]$RutaEnv,
    [string]$Jdk = 'D:\Respaldo\_tools\jdk21\jdk-21.0.12.1+1',
    [string]$Tomcat = 'D:\TAREAS\SENA-ADSO\_herramientas-java\apache-tomcat-10.1.62',
    [string]$Librerias = 'D:\TAREAS\SENA-ADSO\_herramientas-java\descargas'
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

if (Get-NetTCPConnection -LocalPort 8085 -State Listen -ErrorAction SilentlyContinue) {
    throw 'El puerto 8085 ya está en uso'
}

& (Join-Path $PSScriptRoot 'compilar.ps1') -Jdk $Jdk -Tomcat $Tomcat -Librerias $Librerias

# Carpeta de trabajo propia (CATALINA_BASE), así la instalación de Tomcat no se modifica
$base = Join-Path $PSScriptRoot 'build\tomcat'
if (Test-Path $base) { Remove-Item $base -Recurse -Force }
New-Item -ItemType Directory -Force "$base\conf", "$base\logs", "$base\temp", "$base\webapps", "$base\work" |
    Out-Null
Copy-Item "$Tomcat\conf\web.xml", "$Tomcat\conf\logging.properties" "$base\conf"
Copy-Item (Join-Path $PSScriptRoot 'tomcat\server.xml') "$base\conf"
Copy-Item (Join-Path $PSScriptRoot 'build\menu.war') "$base\webapps"

$cargadas = @()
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

    Write-Host 'Aplicación en http://127.0.0.1:8085/menu/  (Ctrl+C para detener)'
    # Tomcat escribe su log en la salida de errores; no debe cortar el script
    $ErrorActionPreference = 'Continue'
    & "$Jdk\bin\java.exe" "-Dcatalina.home=$Tomcat" "-Dcatalina.base=$base" "-Djava.io.tmpdir=$base\temp" `
        "-Djava.util.logging.config.file=$base\conf\logging.properties" `
        '-Djava.util.logging.manager=org.apache.juli.ClassLoaderLogManager' `
        '-Dfile.encoding=UTF-8' '-Dstdout.encoding=UTF-8' '-Dstderr.encoding=UTF-8' `
        -classpath "$Tomcat\bin\bootstrap.jar;$Tomcat\bin\tomcat-juli.jar" `
        org.apache.catalina.startup.Bootstrap start
} finally {
    # Las credenciales no se quedan en la sesión de PowerShell
    foreach ($nombre in $cargadas) { [Environment]::SetEnvironmentVariable($nombre, $null) }
}
