param([switch]$Bundle)
$ErrorActionPreference='Stop'
$taskRoot=Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $taskRoot
& node 'tools/prepare-english.mjs'
if ($LASTEXITCODE -ne 0) { throw 'Nie udało się przygotować angielskiego słownika.' }
& node 'tools/localization.mjs' build
if ($LASTEXITCODE -ne 0) { throw 'Nie udało się zbudować angielskiej wersji.' }
if (-not $env:JAVA_HOME -or -not (Test-Path -LiteralPath "$env:JAVA_HOME/bin/javac.exe")) {
    $taskJdk=Get-ChildItem -LiteralPath 'C:/Program Files/Eclipse Adoptium' -Directory | Where-Object Name -Like 'jdk-17*' | Select-Object -First 1
    if (-not $taskJdk) { throw 'Ustaw JAVA_HOME na JDK 17.' }
    $env:JAVA_HOME=$taskJdk.FullName
}
$env:GRADLE_USER_HOME=Join-Path $taskRoot '.tools/gradle-home'
$env:ANDROID_USER_HOME=Join-Path $taskRoot '.tools/android-user'
$taskGradle=Join-Path $taskRoot '.tools/gradle-8.13/bin/gradle.bat'
if (-not (Test-Path -LiteralPath $taskGradle)) { $taskGradle=Join-Path $taskRoot 'gradlew.bat' }
$taskArgs=@('--no-daemon','--console=plain',':app:assembleDebug')
if (-not (Test-Path -LiteralPath 'gradlew.bat')) { $taskArgs=@('--no-daemon','--console=plain','wrapper','--gradle-version','8.13','--distribution-type','bin',':app:assembleDebug') }
if ($Bundle) { $taskArgs+=':app:bundleRelease' }
& $taskGradle @taskArgs
if ($LASTEXITCODE -ne 0) { throw 'Budowanie aplikacji nie powiodlo sie.' }
New-Item -ItemType Directory -Force -Path 'dist' | Out-Null
$taskMetadata=Get-Content 'app/build/outputs/apk/debug/output-metadata.json' -Raw | ConvertFrom-Json
$taskVersion=$taskMetadata.elements[0].versionName
Copy-Item -LiteralPath 'app/build/outputs/apk/debug/app-debug.apk' -Destination "dist/Ultimate-Universe-Guidebook-$taskVersion-debug.apk" -Force
Copy-Item -LiteralPath 'app/build/outputs/apk/debug/app-debug.apk' -Destination 'dist/Ultimate-Universe-Guidebook-latest.apk' -Force
New-Item -ItemType Directory -Force -Path 'apk' | Out-Null
Copy-Item -LiteralPath 'app/build/outputs/apk/debug/app-debug.apk' -Destination 'apk/Ultimate-Universe-Guidebook.apk' -Force
if ($Bundle) { Copy-Item -LiteralPath 'app/build/outputs/bundle/release/app-release.aab' -Destination "dist/Ultimate-Universe-Guidebook-$taskVersion-unsigned.aab" -Force }
Write-Output 'APK: dist/Ultimate-Universe-Guidebook-latest.apk'
