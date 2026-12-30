const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");
const typingText = document.getElementById("typingText");
const envelope = document.getElementById("envelope");
const heartsContainer = document.getElementById("hearts");

// Your secret message
const secretMessage = "You are someone special to me. I don't know how to explain everything, but your presence makes my world more beautiful. Never stop smiling. ❤️🌹";

// Open surprise button
openBtn.addEventListener("click", () => {

    openBtn.style.display = "none";

    envelope.style.transform = "scale(1.3)";

    setTimeout(() => {

        envelope.style.display = "none";
        message.classList.remove("hidden");

        typeMessage();

    }, 500);

});

// Typing animation
function typeMessage() {

    let index = 0;

    function type() {

        if (index < secretMessage.length) {

            typingText.textContent += secretMessage.charAt(index);

            index++;

            setTimeout(type, 65);

        }

    }

    type();

}

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

// Create hearts continuously
setInterval(createHeart, 400);