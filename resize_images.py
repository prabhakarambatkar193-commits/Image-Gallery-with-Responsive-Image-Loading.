import os
from PIL import Image

# Original Images Folder
SOURCE_FOLDER = "original_images"

# Output Folders
SIZES = {
    "small": (400, 267),
    "medium": (800, 533),
    "large": (1200, 800)
}

# Image Names
IMAGE_NAMES = [
    "mountain",
    "ocean",
    "forest",
    "city",
    "desert",
    "waterfall"
]

def resize_images():

    for size_name, dimensions in SIZES.items():

        output_folder = os.path.join("images", size_name)

        os.makedirs(output_folder, exist_ok=True)

        for image_name in IMAGE_NAMES:

            source_path = os.path.join(
                SOURCE_FOLDER,
                image_name + ".jpg"
            )

            output_path = os.path.join(
                output_folder,
                image_name + ".jpg"
            )

            if not os.path.exists(source_path):
                print("Missing:", source_path)
                continue

            try:
                with Image.open(source_path) as img:

                    img = img.convert("RGB")

                    img.thumbnail(dimensions)

                    img.save(
                        output_path,
                        "JPEG",
                        quality=85
                    )

                print("Created:", output_path)

            except Exception as error:
                print("Error:", error)

    print("\nImage resizing completed!")


if __name__ == "__main__":
    resize_images()