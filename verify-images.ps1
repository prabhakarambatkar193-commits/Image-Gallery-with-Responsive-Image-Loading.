# Responsive Image Gallery - Image Verification

$folders = @(
    "images/small",
    "images/medium",
    "images/large"
)

$expectedImages = @(
    "mountain.jpg",
    "ocean.jpg",
    "forest.jpg",
    "city.jpg",
    "desert.jpg",
    "waterfall.jpg"
)

Write-Host "===================================="
Write-Host " RESPONSIVE IMAGE GALLERY CHECK"
Write-Host "===================================="

foreach ($folder in $folders) {

    Write-Host ""
    Write-Host "Checking folder: $folder"

    foreach ($image in $expectedImages) {

        $path = Join-Path $folder $image

        if (Test-Path $path) {
            Write-Host "[OK] $image"
        }
        else {
            Write-Host "[MISSING] $image"
        }
    }
}

Write-Host ""
Write-Host "Verification completed!"