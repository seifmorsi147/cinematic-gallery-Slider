// ====== DOM Elements ======
const showGalary = document.getElementById("showGalary");
const mainSection = document.querySelector("section");
const iconShowImg = document.querySelectorAll(".icon-container");
const myModal = document.getElementById("myModal");
const nextBtn = document.getElementById("Next");
const prevBtn = document.getElementById("prev");
const closeBtn = document.getElementById("close");

// ====== Global Variables ======
// Convert NodeList to Array to allow the use of array methods like .indexOf()
const iconsArray = [...iconShowImg];
// Global variable to keep track of the currently displayed image index
let currentIndex = 0; 

// ====== Events ======

// 1. Show main gallery section when "Get Started" button is clicked
showGalary.addEventListener("click", function () {
  mainSection.classList.add("show");
});

// 2. Loop through all view icons to handle opening the modal and fetching the clicked image
for (let i = 0; i < iconShowImg.length; i++) {
  iconShowImg[i].addEventListener("click", function (e) {
    // Open modal by changing class from 'd-none' to 'd-flex'
    myModal.classList.replace("d-none", "d-flex");

    // Traverse the DOM to get the 'src' attribute of the corresponding card image
    let currentSrc = e.currentTarget.parentElement.previousElementSibling.getAttribute("src");

    // Apply the image as a background to the modal's inner box with proper scaling
    myModal.firstElementChild.style.cssText = `
        background-image: url(${currentSrc});
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    `;

    // Update the global tracker with the index of the clicked card icon
    currentIndex = iconsArray.indexOf(e.currentTarget);
    console.log("Index of clicked card:", currentIndex);
  });
}

/**
 * 3. Core Slider Functionality
 * Handles changing the active image based on the direction step (+1 or -1)
 * @param {number} step - The direction of navigation (1 for Next, -1 for Previous)
 */
function slider(step) {
    // Calculate the new index
    currentIndex = currentIndex + step;
    
    // Infinite loop protection: Reset to first image if passing the last one
    if (currentIndex === iconShowImg.length) {
        currentIndex = 0;
    // Reset to last image if passing the first one backwards
    } else if (currentIndex < 0) {
        currentIndex = iconsArray.length - 1;
    }
    
    // Fetch the new image source based on the updated index
    let imgSrc = iconsArray[currentIndex].parentElement.previousElementSibling.getAttribute("src");
    
    // Update the modal background with the new image
    myModal.firstElementChild.style.cssText = `
        background-image: url(${imgSrc});
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    `;
}

// 4. Click events for slider navigation controls
nextBtn.addEventListener("click", function () {
    slider(1); // Next image
});

prevBtn.addEventListener("click", function () {
    slider(-1); // Previous image
});

// 5. Close modal on close button (X) click
closeBtn.addEventListener("click", function () {
    myModal.classList.replace("d-flex", "d-none");
});

myModal.addEventListener("click",function(e){
    if(e.target===e.currentTarget){
    myModal.classList.replace("d-flex", "d-none");  
    }
});

// 6. Keyboard accessibility controls
document.addEventListener("keydown", function (e) {
    // Keyboard shortcuts only trigger when the modal is active/visible
    if (myModal.classList.contains("d-flex")) {
        if (e.key === "ArrowRight") {
            slider(1); // Right arrow navigates next
        } else if (e.key === "ArrowLeft") {
            slider(-1); // Left arrow navigates previous
        } else if (e.key === "Escape") {
            myModal.classList.replace("d-flex", "d-none"); // Escape key closes the modal
        }
    }
});