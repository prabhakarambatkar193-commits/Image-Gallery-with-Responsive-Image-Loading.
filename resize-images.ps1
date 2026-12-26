# Responsive Image Gallery - Image Resizer

Add-Type -AssemblyName System.Drawing

$sourceFolder = "images/large"
$smallFolder = "images/small"
$mediumFolder = "images/medium"

# Create folders if they do not exist
New-Item -ItemType Directory -Force -Path $smallFolder | Out-Null
New-Item -ItemType Directory -Force -Path $mediumFolder | Out-Null

function Resize-Image {
    param (
        [string]$Source,
        [string]$Destination,
        [int]$Width
    )

    $original = [System.Drawing.Image]::FromFile($Source)

    try {
        # Maintain original aspect ratio
        $height = [int]($original.Height * ($Width / $original.Width))

        $bitmap = New-Object System.Drawing.Bitmap($Width, $height)

        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)

        $graphics.InterpolationMode = "HighQualityBicubic"
        $graphics.SmoothingMode = "HighQuality"
        $graphics.DrawImage($original, 0, 0, $Width, $height)

        $bitmap.Save($Destination, [System.Drawing.Imaging.ImageFormat]::Jpeg)

        $graphics.Dispose()
        $bitmap.Dispose()
    }
    finally {
        $original.Dispose()
    }
}

# Process all JPG images
$files = Get-ChildItem $sourceFolder -Filter "*.jpg"

foreach ($file in $files) {

    $name = $file.Name

    Resize-Image $file.FullName "$smallFolder/$name" 400

    Resize-Image $file.FullName "$mediumFolder/$name" 800

    Write-Host "Resized: $name"
}

Write-Host ""
Write-Host "Image resizing completed successfully!"