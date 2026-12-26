```javascript
// Responsive Image Gallery - Basic Tests

console.log("Starting Gallery Tests...");

// Test 1: Check gallery element
const gallery = document.getElementById("gallery");

if (gallery) {
    console.log("PASS: Gallery element found.");
} else {
    console.error("FAIL: Gallery element not found.");
}

// Test 2: Check gallery utility function
if (typeof createGalleryImage === "function") {
    console.log("PASS: Gallery utility function found.");
} else {
    console.error("FAIL: Gallery utility function missing.");
}

// Test 3: Check image data
if (typeof images !== "undefined" && images.length > 0) {
    console.log("PASS: Gallery image data found.");
} else {
    console.error("FAIL: Gallery image data missing.");
}

// Test 4: Check gallery cards
if (gallery && gallery.children.length > 0) {
    console.log("PASS: Gallery cards created.");
} else {
    console.error("FAIL: Gallery cards not created.");
}

console.log("Gallery Tests Completed!");
```