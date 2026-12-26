import os
from PIL import Image

folders = ["small", "medium", "large"]

images = [
    "mountain.jpg",
    "ocean.jpg",
    "forest.jpg",
    "city.jpg",
    "desert.jpg",
    "waterfall.jpg"
]

print("IMAGE VALIDATION REPORT")
print("=======================")

for folder in folders:

    print(f"\nChecking {folder} folder:")

    for image in images:

        path = os.path.join("images", folder, image)

        if os.path.exists(path):

            try:
                with Image.open(path) as img:
                    img.verify()

                print(f"PASS: {image}")

            except Exception:
                print(f"INVALID: {image}")

        else:
            print(f"MISSING: {image}")

print("\nImage testing completed!")