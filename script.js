
// Select the button and status text

const button = document.getElementById("glitchButton");
const statusText = document.getElementById("status");

// Keep track of whether glitch mode is active

let glitchActive = false;

// Run this function whenever the button is clicked

button.addEventListener("click", function () {

    glitchActive = !glitchActive;

    if (glitchActive) {

        // Activate the stronger glitch effect

        document.body.classList.add("active");

        button.textContent = "RESET SYSTEM";

        statusText.textContent = "STATUS: SYSTEM CORRUPTED";

    } else {

        // Return the website to its original state

        document.body.classList.remove("active");

        button.textContent = "TRIGGER GLITCH";

        statusText.textContent = "STATUS: SYSTEM STABLE";

    }

});
