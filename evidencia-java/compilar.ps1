# Compila el módulo con javac y arma build\menu.war (sin Maven).
param(
    [string]$Jdk = 'D:\Respaldo\_tools\jdk21\jdk-21.0.12.1+1',
    [string]$Tomcat = 'D:\TAREAS\SENA-ADSO\_herramientas-java\apache-tomcat-10.1.62',
    [string]$Librerias = 'D:\TAREAS\SENA-ADSO\_herramientas-java\descargas'
)
$ErrorActionPreference = 'Stop'

$construccion = Join-Path $PSScriptRoot 'build'
$war = Join-Path $construccion 'war'
$repositorio = Split-Path $PSScriptRoot -Parent

foreach ($ruta in "$Jdk\bin\javac.exe", "$Tomcat\lib\servlet-api.jar", $Librerias) {
    if (-not (Test-Path $ruta)) { throw "No existe: $ruta" }
}

# Se empieza de cero para que no queden archivos viejos en el .war
if (Test-Path $war) { Remove-Item $war -Recurse -Force }
New-Item -ItemType Directory -Force "$war\WEB-INF\classes", "$war\WEB-INF\lib", "$war\estatico", "$war\assets" |
    Out-Null

# 1. Clases Java
$fuentes = Get-ChildItem (Join-Path $PSScriptRoot 'src') -Recurse -Filter *.java | ForEach-Object FullName
& "$Jdk\bin\javac.exe" --release 21 -encoding UTF-8 '-Xlint:all,-serial' -classpath "$Tomcat\lib\servlet-api.jar" `
    -d "$war\WEB-INF\classes" $fuentes
if ($LASTEXITCODE -ne 0) { throw 'La compilación falló' }

# 2. Vistas JSP, web.xml y librerías (conector de MySQL y JSTL)
Copy-Item (Join-Path $PSScriptRoot 'web\*') $war -Recurse -Force
$jars = @(Get-ChildItem $Librerias -Filter *.jar)
if ($jars.Count -lt 3) { throw "Faltan librerías en $Librerias" }
$jars | Copy-Item -Destination "$war\WEB-INF\lib"

# 3. Estilos e imágenes del proyecto principal, para conservar la identidad visual
Copy-Item "$repositorio\backend\src\public\patron-retro.svg" "$war\estatico"
$estilos = Get-Content "$repositorio\backend\src\public\gestion.css" -Raw -Encoding UTF8
$estilos = $estilos.Replace('/gestion/estatico/patron-retro.svg', 'patron-retro.svg')
[IO.File]::WriteAllText("$war\estatico\gestion.css", $estilos, (New-Object Text.UTF8Encoding $false))
Copy-Item "$repositorio\assets\ic_comiglori_logo.png" "$war\assets"
Copy-Item "$repositorio\assets\productos" "$war\assets" -Recurse

# 4. Empaquetar
& "$Jdk\bin\jar.exe" --create --file "$construccion\menu.war" -C $war .
if ($LASTEXITCODE -ne 0) { throw 'No se pudo crear el .war' }
Write-Host "Listo: $construccion\menu.war"
