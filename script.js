// Wait for the DOM content to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", function () {
    
    // Select the required elements using document.getElementById()
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    /**
     * Generates a random hexadecimal color code
     * @returns {string} A random hex color (e.g., #3A8F23)
     */
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Add an event listener to the button
    changeColorBtn.addEventListener("click", function () {
        // Generate a random color using the function
        const newColor = getRandomColor();
        
        // Change the background color of the colorBox
        colorBox.style.backgroundColor = newColor;
    });
});