# Mevcut yükleme anahtarını kullanır; anahtar/parola üretmez veya dosyaya yazmaz.
$ErrorActionPreference = 'Stop'
$sourceRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$names = @('KONUPIK_KEYSTORE','KONUPIK_STORE_PASSWORD','KONUPIK_KEY_ALIAS','KONUPIK_KEY_PASSWORD')
$previous = @{}
foreach ($name in $names) { $previous[$name] = [Environment]::GetEnvironmentVariable($name,'Process') }
function Read-ProcessSecret([string]$prompt, [string]$name) {
    $secure = Read-Host -Prompt $prompt -AsSecureString
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { [Environment]::SetEnvironmentVariable($name,[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr),'Process') }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr); $secure.Dispose() }
}
try {
    $keyInput = Read-Host 'Kaynak klasörü DIŞINDAKİ mevcut upload keystore tam yolu'
    $keyPath = (Resolve-Path -LiteralPath $keyInput).Path
    if (!(Test-Path -LiteralPath $keyPath -PathType Leaf) -or $keyPath.StartsWith($sourceRoot + [IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) { throw 'Keystore kaynak klasörünün dışında olmalı.' }
    $parent = (Get-Item -LiteralPath $keyPath).Directory
    while ($null -ne $parent) {
        if (Test-Path -LiteralPath (Join-Path $parent.FullName '.git')) { throw 'Keystore herhangi bir Git deposunun içinde tutulmamalı.' }
        $parent = $parent.Parent
    }
    [Environment]::SetEnvironmentVariable('KONUPIK_KEYSTORE',$keyPath,'Process')
    [Environment]::SetEnvironmentVariable('KONUPIK_KEY_ALIAS',(Read-Host 'Mevcut upload key alias'),'Process')
    Read-ProcessSecret 'Keystore parolası (gizli)' 'KONUPIK_STORE_PASSWORD'
    Read-ProcessSecret 'Anahtar parolası (gizli)' 'KONUPIK_KEY_PASSWORD'
    & node (Join-Path $PSScriptRoot 'build-android.cjs') release
    if ($LASTEXITCODE -ne 0) { throw 'Release derlemesi başarısız.' }
    $bundle = Join-Path $sourceRoot 'android/app/build/outputs/bundle/release/app-release.aab'
    $jarsigner = if ($env:JAVA_HOME) { Join-Path $env:JAVA_HOME 'bin/jarsigner.exe' } else { 'jarsigner' }
    & $jarsigner -verify $bundle
    if ($LASTEXITCODE -ne 0) { throw 'İmza doğrulanamadı; yüklemeyin.' }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [IO.Compression.ZipFile]::OpenRead($bundle)
    try {
        $blocks = @($archive.Entries | Where-Object { $_.FullName -match '^META-INF/[^/]+\.(RSA|DSA|EC)$' })
        $signatureFiles = @($archive.Entries | Where-Object { $_.FullName -match '^META-INF/[^/]+\.SF$' })
        if (!$blocks.Count -or !$signatureFiles.Count) { throw 'AAB imzasız; jarsigner çıkış kodu tek başına yeterli değildir.' }
    }
    finally { $archive.Dispose() }
    Write-Host 'Sertifika parmak izini Play Console upload sertifikasıyla ayrıca karşılaştırın.'
}
finally { foreach ($name in $names) { [Environment]::SetEnvironmentVariable($name,$previous[$name],'Process') } }
