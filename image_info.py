import os
from PIL import Image

folders = ["small", "medium", "large"]

print("RESPONSIVE IMAGE INFORMATION")
print("============================")

for folder in folders:

    folder_path = os.path.join("images", folder)

    print(f"\n{folder.upper()} IMAGES")
    print("----------------------------")

    if not os.path.exists(folder_path):
        print("Folder not found!")
        continue

    for filename in os.listdir(folder_path):

        image_path = os.path.join(folder_path, filename)

        try:
            with Image.open(image_path) as img:

                width, height = img.size
                file_size = os.path.getsize(image_path) / 1024

                print(f"Name: {filename}")
                print(f"Width: {width}px")
                print(f"Height: {height}px")
                print(f"Size: {file_size:.2f} KB")
                print("----------------------------")

        except Exception:
            print("Invalid image:", filename)

print("\nImage information completed!")