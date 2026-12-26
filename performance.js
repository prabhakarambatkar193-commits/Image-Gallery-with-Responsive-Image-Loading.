// Image Loading Performance Monitor

document.addEventListener("DOMContentLoaded", function () {

    const startTime = performance.now();

    // Monitor Image Loading
    const images = document.querySelectorAll(".gallery-item img");

    let loadedImages = 0;
    let failedImages = 0;

    images.forEach((img) => {

        if (img.complete) {
            if (img.naturalWidth > 0) {
                loadedImages++;
            } else {
                failedImages++;
            }
        } else {

            img.addEventListener("load", function () {
                loadedImages++;
                updateStatus();
            });

            img.addEventListener("error", function () {
                failedImages++;
                updateStatus();
            });
        }

    });

    function updateStatus() {

        console.log("Loaded Images:", loadedImages);
        console.log("Failed Images:", failedImages);

    }

    // Display Performance Information
    window.addEventListener("load", function () {

        const endTime = performance.now();

        const loadingTime = (endTime - startTime).toFixed(2);

        console.log("Gallery Loading Time:", loadingTime, "ms");

        console.log("Total Images:", images.length);

        console.log("Loaded Images:", loadedImages);

        console.log("Failed Images:", failedImages);

    });

});