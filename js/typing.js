const textArray = [
    "Web Developer",
    "Problem Solver",
    "Future AI/ML Engineer"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
    const typingElement = document.querySelector(".typing");

    if (!typingElement) return;

    if (index < textArray.length) {
        if (!isDeleting && charIndex <= textArray[index].length) {
            currentText = textArray[index].substring(0, charIndex);
            typingElement.textContent = currentText;
            charIndex++;
            setTimeout(typeEffect, 100);
        } 
        else if (isDeleting && charIndex >= 0) {
            currentText = textArray[index].substring(0, charIndex);
            typingElement.textContent = currentText;
            charIndex--;
            setTimeout(typeEffect, 50);
        } 
        else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                index++;
            }
            if (index === textArray.length) {
                index = 0;
            }
            setTimeout(typeEffect, 1000);
        }
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);