// Gallery Utility Functions

// Generate Responsive Image URL
function generateImageURL(photo, width) {
    return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`;
}

// Check Image Loading
function checkImage(image) {

    image.addEventListener("load", function () {
        console.log("Image loaded:", image.alt);
    });

    image.addEventListener("error", function () {
        console.error("Image failed to load:", image.src);

        image.alt = "Image unavailable";
        image.style.backgroundColor = "#ddd";
    });
}

// Create Image Element
function createGalleryImage(photo, title) {

    const picture = document.createElement("picture");

    const mobileSource = document.createElement("source");
    mobileSource.media = "(max-width: 600px)";
    mobileSource.srcset = generateImageURL(photo, 400);

    const tabletSource = document.createElement("source");
    tabletSource.media = "(max-width: 1024px)";
    tabletSource.srcset = generateImageURL(photo, 800);

    const img = document.createElement("img");

    img.src = generateImageURL(photo, 1200);
    img.alt = title;
    img.loading = "lazy";
    img.width = 1200;
    img.height = 800;

    checkImage(img);

    picture.appendChild(mobileSource);
    picture.appendChild(tabletSource);
    picture.appendChild(img);

    return picture;
}

console.log("Gallery utilities loaded successfully!");