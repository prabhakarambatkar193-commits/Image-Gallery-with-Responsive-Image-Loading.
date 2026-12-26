# Responsive Image Gallery - Testing

## 1. Desktop Testing

- Open the project in Google Chrome.
- Set the browser width to 1200px or above.
- Check that the gallery displays three columns.
- Check that all images load correctly.
- Verify that the image cards display their titles and descriptions.

## 2. Tablet Testing

- Set the browser width between 601px and 900px.
- Check that the gallery displays two columns.
- Verify that images resize properly.
- Check that the content does not overflow.

## 3. Mobile Testing

- Set the browser width to 600px or below.
- Check that the gallery displays one column.
- Verify that images fit the screen.
- Check that headings and descriptions are readable.
- Verify that horizontal scrolling does not appear.

## 4. Responsive Image Testing

- Open Chrome Developer Tools.
- Select the Network tab.
- Reload the page.
- Check the image requests.
- Resize the browser and verify that suitable image resolutions are selected.

## 5. Lazy Loading Testing

- Open the gallery page.
- Inspect an image using Developer Tools.
- Check that the image has the loading="lazy" attribute.
- Scroll down and observe images loading as they approach the visible area.

## 6. Final Result

The gallery should work properly on desktop, tablet, and mobile screens.

Images should load using responsive image sources and lazy loading.