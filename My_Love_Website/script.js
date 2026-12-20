
function showLove() {

    const message = document.getElementById("final-message");

    message.classList.remove("hidden");

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

// Floating Hearts Animation

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const emojis = ["❤️", "💗", "💕", "💖", "🌸"];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);

}

setInterval(createHeart, 600);
