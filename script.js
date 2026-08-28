document.addEventListener("DOMContentLoaded", function() {

    const colorBox = document.getElementById("color-box");
    const colorButton = document.getElementById("change-color-btn");

    colorButton.addEventListener("click", function() {
        colorBox.style.backgroundColor = getRandomColor();
    });
});



function getRandomColor() { 

    const colors = "0123456789ABCDEF";//we r using hexadecimal color so the x-ters can only be 0-9 and A-f
    let color = "#";

    
    for (let i = 0; i < 6; i++) {

        //gets a random x-ter for the color
        let randomNumber = Math.floor(Math.random() * colors.length);
        color = color + colors[randomNumber];
    }

    return color;
}

