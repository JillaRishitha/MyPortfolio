// Welcome message
alert("Welcome to Rishitha's Portfolio!");

// Current year
console.log("My Portfolio Website");

// Button click function
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

// Typing animation
let text = "Hello, I am Rishitha";
let index = 0;

function typeText() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeText, 100);
    }
}

typeText();

// Connect to Portfolio Backend
fetch("http://localhost:3000/api/portfolio")
    .then(response => response.json())
    .then(data => {
        document.getElementById("my-name").innerHTML =
            "Name: " + data.name;

        document.getElementById("my-course").innerHTML =
            "Course: " + data.course;

        document.getElementById("my-skills").innerHTML =
            "Skills: " + data.skills;
    })
    .catch(error => {
        console.log("Error connecting to backend:", error);
    });