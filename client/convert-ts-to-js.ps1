# ----------------------------------------------------------
# convert-ts-to-js.ps1
# Converts all .ts and .tsx files in your project to .js/.jsx
# using SWC (removes TypeScript syntax + TSX → JSX)
# ----------------------------------------------------------

Write-Host "Installing SWC globally (if not installed)..." -ForegroundColor Yellow
npm install -g @swc/cli @swc/core

Write-Host "`nConverting .tsx → .jsx..." -ForegroundColor Cyan
Get-ChildItem -Recurse -Filter *.tsx | ForEach-Object {
    $out = $_.FullName -replace '\.tsx$', '.jsx'
    Write-Host "→ $($_.Name)  →  $(Split-Path $out -Leaf)"
    npx swc $_.FullName `
        -o $out `
        --config-file none `
        --jsc.parser.syntax typescript `
        --jsc.parser.tsx true `
        --jsc.transform.react.runtime automatic
}

Write-Host "`nConverting .ts → .js..." -ForegroundColor Cyan
Get-ChildItem -Recurse -Filter *.ts | ForEach-Object {
    # Skip .d.ts files
    if ($_.Name -match '\.d\.ts$') { return }

    $out = $_.FullName -replace '\.ts$', '.js'
    Write-Host "→ $($_.Name)  →  $(Split-Path $out -Leaf)"
    npx swc $_.FullName `
        -o $out `
        --config-file none `
        --jsc.parser.syntax typescript
}

Write-Host "`nCleaning up old TypeScript files..." -ForegroundColor Yellow
Get-ChildItem -Recurse -Include *.ts, *.tsx | Remove-Item

Write-Host "`n🎉 Conversion complete! All files are now JS/JSX." -ForegroundColor Green
