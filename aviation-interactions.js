//Aviation Quiz Function

function checkAnswer(answer) {
    const result = document.getElementById("quiz-result");

    if (answer === "Boeing") {
        result.textContent = "Correct! Boeing manufactures the 787 Dreamliner.";
        result.style.color = "#22c55e";
    } else {
        result.textContent = "Incorrect. Try again!";
        result.style.color = "#ef4444";
    }
}


//Contact Form Function

const contactForm = document.getElementById("contact-form");
const characterCount = document.getElementById("character-count");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("visitor-name").value;
    const result = document.getElementById("form-result");

    result.textContent = "Thank you, " + name + "! Your message has been received.";
    result.style.color = "#22c55e";

    contactForm.reset();

    characterCount.textContent = "0 characters";
});


//Message Character Counter

const message = document.getElementById("visitor-message");

message.addEventListener("input", function() {
    characterCount.textContent = message.value.length + " characters";
});