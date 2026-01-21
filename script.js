// Optional: Add JavaScript for interactivity if needed, e.g., for buttons
document.querySelectorAll('.card button').forEach(button => {
    button.addEventListener('click', () => {
        alert('Added to cart!');
    });
});

function handleButtonClick() {
    const myButton = document.getElementById("myButton");
    const div2img = document.getElementById("div2img");
    myButton.style.display = "none";
    div2img.style.display = "block";
}