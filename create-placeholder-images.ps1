# PowerShell Script to Create Placeholder Temple Images
# Run this script to create placeholder images for the website

$imageNames = @(
    "temple-main.jpg",
    "sanctum.jpg",
    "gopuram.jpg",
    "festival.jpg",
    "interior.jpg",
    "deities.jpg",
    "architecture.jpg",
    "temple-pond.jpg"
)

$imageDir = "C:\temple-tourism\public\images"

# Create images directory if it doesn't exist
if (!(Test-Path $imageDir)) {
    New-Item -ItemType Directory -Path $imageDir -Force
}

Write-Host "Creating placeholder temple images..." -ForegroundColor Green
Write-Host "These are temporary images. Please replace with real temple photos." -ForegroundColor Yellow
Write-Host ""

foreach ($imageName in $imageNames) {
    $imagePath = Join-Path $imageDir $imageName

    # Create a simple placeholder image using PowerShell
    # This creates a basic colored rectangle with text
    $imageContent = @"
<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#f59e0b"/>
  <rect x="50" y="50" width="700" height="500" fill="#ffffff" stroke="#d97706" stroke-width="4"/>
  <text x="400" y="280" font-family="Arial, sans-serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#92400e">$($imageName -replace '\.jpg$', '')</text>
  <text x="400" y="320" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="#92400e">Temple Image</text>
  <text x="400" y="350" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="#92400e">Replace with actual photo</text>
</svg>
"@

    # Save as SVG (browsers can display SVG as images)
    $imageContent | Out-File -FilePath ($imagePath -replace '\.jpg$', '.svg') -Encoding UTF8

    Write-Host "Created placeholder: $imageName" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Placeholder images created in: $imageDir" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Replace the .svg files with actual .jpg temple photos"
Write-Host "2. Ensure images are high quality (800x600px minimum)"
Write-Host "3. The website will automatically display the new images"
Write-Host ""
Write-Host "To replace images:" -ForegroundColor Cyan
Write-Host "- temple-main.jpg     → Main temple exterior"
Write-Host "- sanctum.jpg         → Inner sanctum with deities"
Write-Host "- gopuram.jpg         → Temple tower/entrance"
Write-Host "- festival.jpg        → Festival celebration"
Write-Host "- interior.jpg        → Temple interior"
Write-Host "- deities.jpg         → Mallikarjuna & Bhramaramba"
Write-Host "- architecture.jpg    → Architectural details"
Write-Host "- temple-pond.jpg     → Temple pond/water body"