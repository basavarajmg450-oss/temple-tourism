# PowerShell Script to Help Rename Temple Photos
# Use this if your photos have different names

param(
    [string]$SourceFolder = "C:\Users\$env:USERNAME\Desktop\temple-photos"
)

Write-Host "Temple Photo Renaming Helper" -ForegroundColor Green
Write-Host "============================" -ForegroundColor Green
Write-Host ""

# Check if source folder exists
if (!(Test-Path $SourceFolder)) {
    Write-Host "Source folder not found: $SourceFolder" -ForegroundColor Red
    Write-Host "Please place your temple photos in a folder and update the path above." -ForegroundColor Yellow
    exit
}

$destinationFolder = "C:\temple-tourism\public\images"

# Required photo mappings
$photoMappings = @{
    "temple-main.jpg" = "Main temple exterior photo"
    "sanctum.jpg" = "Inner sanctum with deities"
    "gopuram.jpg" = "Temple tower/entrance"
    "festival.jpg" = "Festival celebration scene"
    "interior.jpg" = "Temple interior architecture"
    "deities.jpg" = "Close-up of Mallikarjuna & Bhramaramba"
    "architecture.jpg" = "Architectural details/sculptures"
    "temple-pond.jpg" = "Temple pond or water body"
}

Write-Host "Looking for photos in: $SourceFolder" -ForegroundColor Cyan
Write-Host "Will copy to: $destinationFolder" -ForegroundColor Cyan
Write-Host ""

# Get all image files from source
$imageFiles = Get-ChildItem -Path $SourceFolder -Include *.jpg,*.jpeg,*.png -File

if ($imageFiles.Count -eq 0) {
    Write-Host "No image files found in source folder!" -ForegroundColor Red
    Write-Host "Please place your temple photos (.jpg, .png) in: $SourceFolder" -ForegroundColor Yellow
    exit
}

Write-Host "Found $($imageFiles.Count) image files:" -ForegroundColor Green
foreach ($file in $imageFiles) {
    Write-Host "  - $($file.Name)" -ForegroundColor White
}
Write-Host ""

Write-Host "Required photo names:" -ForegroundColor Yellow
foreach ($required in $photoMappings.Keys) {
    Write-Host "  - $required ($($photoMappings[$required]))" -ForegroundColor White
}
Write-Host ""

$choice = Read-Host "Do you want to manually select which file goes to which name? (y/n)"
if ($choice -eq 'y' -or $choice -eq 'Y') {
    Write-Host ""
    Write-Host "Manual selection mode:" -ForegroundColor Green

    foreach ($required in $photoMappings.Keys) {
        Write-Host ""
        Write-Host "For '$required' ($($photoMappings[$required])):" -ForegroundColor Yellow
        Write-Host "Available files:" -ForegroundColor Cyan
        for ($i = 0; $i -lt $imageFiles.Count; $i++) {
            Write-Host "  $($i + 1). $($imageFiles[$i].Name)" -ForegroundColor White
        }

        $selection = Read-Host "Enter number (1-$($imageFiles.Count)) or 'skip'"
        if ($selection -ne 'skip' -and $selection -match '^\d+$') {
            $index = [int]$selection - 1
            if ($index -ge 0 -and $index -lt $imageFiles.Count) {
                $sourceFile = $imageFiles[$index].FullName
                $destFile = Join-Path $destinationFolder $required

                # Remove .svg placeholder if it exists
                $svgFile = $destFile -replace '\.jpg$', '.svg'
                if (Test-Path $svgFile) {
                    Remove-Item $svgFile -Force
                }

                Copy-Item $sourceFile $destFile -Force
                Write-Host "✓ Copied $($imageFiles[$index].Name) → $required" -ForegroundColor Green
            }
        }
    }
} else {
    Write-Host ""
    Write-Host "Auto-copy mode: Copying files in order..." -ForegroundColor Green
    Write-Host "Note: Make sure your files are in the correct order!" -ForegroundColor Yellow

    $requiredNames = @("temple-main.jpg", "sanctum.jpg", "gopuram.jpg", "festival.jpg",
                      "interior.jpg", "deities.jpg", "architecture.jpg", "temple-pond.jpg")

    for ($i = 0; $i -lt [Math]::Min($imageFiles.Count, $requiredNames.Count); $i++) {
        $sourceFile = $imageFiles[$i].FullName
        $destFile = Join-Path $destinationFolder $requiredNames[$i]

        # Remove .svg placeholder if it exists
        $svgFile = $destFile -replace '\.jpg$', '.svg'
        if (Test-Path $svgFile) {
            Remove-Item $svgFile -Force
        }

        Copy-Item $sourceFile $destFile -Force
        Write-Host "✓ Copied $($imageFiles[$i].Name) → $($requiredNames[$i])" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "Photo copying complete!" -ForegroundColor Green
Write-Host "Check your website at: http://localhost:3004/temple" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Refresh the website to see your photos"
Write-Host "2. If photos don't appear, check the file names match exactly"
Write-Host "3. Ensure photos are high quality and appropriate"