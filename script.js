const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const filteredImage = document.getElementById('filteredImage');
const availableFilters = ['protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'];

imageInput.addEventListener('change', function(event) {
    // Get the first file selected by the user
    const file = event.target.files[0];

    if (file) {
        // Generate a temporary URL representing the local file
        const objectURL = URL.createObjectURL(file);

        // Assign the URL to the image source attribute
        preview.src = objectURL;

        // Make the image tag visible
        preview.style.display = 'block';
    }
});

function applyFilter(filter) {
    filteredImage.src = ''; // Clear the previous filtered image
    filteredImage.src = preview.src; // Use the same image source as the preview
    availableFilters.forEach(f => {
        filteredImage.classList.remove(f);
    });
    filteredImage.classList.add(filter);
    filteredImage.style.display = 'block'; // so that the filtered image is visible
    

}