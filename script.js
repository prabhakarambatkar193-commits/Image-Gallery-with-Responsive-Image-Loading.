// Gallery Image Data
const images = [
    {
        title: "Mountain Landscape",
        description: "Beautiful mountain scenery",
        small: "images/small/mountain-400.jpg",
        medium: "images/medium/mountain-800.jpg",
        large: "images/large/mountain-1200.jpg"
    },
    {
        title: "Ocean View",
        description: "Peaceful ocean waves",
        small: "images/small/ocean-400.jpg",
        medium: "images/medium/ocean-800.jpg",
        large: "images/large/ocean-1200.jpg"
    },
    {
        title: "Forest Beauty",
        description: "Green and beautiful forest",
        small: "images/small/forest-400.jpg",
        medium: "images/medium/forest-800.jpg",
        large: "images/large/forest-1200.jpg"
    },
    {
        title: "City Lights",
        description: "Amazing city at night",
        small: "images/small/city-400.jpg",
        medium: "images/medium/city-800.jpg",
        large: "images/large/city-1200.jpg"
    },
    {
        title: "Desert View",
        description: "Golden desert landscape",
        small: "images/small/desert-400.jpg",
        medium: "images/medium/desert-800.jpg",
        large: "images/large/desert-1200.jpg"
    },
    {
        title: "Beautiful Waterfall",
        description: "Fresh flowing waterfall",
        small: "images/small/waterfall-400.jpg",
        medium: "images/medium/waterfall-800.jpg",
        large: "images/large/waterfall-1200.jpg"
    }
];

// Get Gallery Container
const gallery = document.getElementById("gallery");

// Generate Gallery Images
images.forEach((image) => {

    const galleryItem = document.createElement("div");

    galleryItem.classList.add("gallery-item");

    galleryItem.innerHTML = `
        <picture>
            <source
                media="(max-width: 600px)"
                srcset="${image.small}"
            >

            <source
                media="(max-width: 1024px)"
                srcset="${image.medium}"
            >

            <img
                src="${image.large}"
                alt="${image.title}"
                loading="lazy"
                width="1200"
                height="800"
            >
        </picture>

        <div class="image-info">
            <h3>${image.title}</h3>
            <p>${image.description}</p>
        </div>
    `;

    gallery.appendChild(galleryItem);

});

console.log("Responsive Image Gallery Loaded Successfully!");