
// LearnHub Website JavaScript

document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to LearnHub!");

    // Welcome message
    const exploreButton = document.querySelector(".main-btn");

    if (exploreButton) {
        exploreButton.addEventListener("click", function() {
            console.log("Welcome to LearnHub Courses!");
        });
    }

});
