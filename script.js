// STEP 1 - BIRTHDAY COUNTDOWN

const birthdayDate = new Date("2027-02-10T00:00:00+05:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthdayDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = String(days).padStart(2, "0");

    document.getElementById("hours").textContent = String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);
// STEP 2 - OPEN YOUR GIFT

const openGiftButton = document.getElementById("openGiftButton");

const giftSurprises = document.getElementById("giftSurprises");

const giftBox = document.getElementById("giftBox");

openGiftButton.addEventListener("click", function () {

    // Open the gift box lid
    const giftLid = giftBox.querySelector(".gift-lid");

    giftLid.style.transform = "translateY(-75px) rotate(-15deg)";

    // Show surprise messages
    giftSurprises.hidden = false;

    // Change button text
    openGiftButton.textContent = "Your Gift Is Opened ❤️";

    // Prevent clicking again
    openGiftButton.disabled = true;

    // Show surprise on screen
    giftSurprises.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
// STEP 3 - BIRTHDAY MUSIC

const musicButton = document.getElementById("musicButton");

const birthdayMusic = document.getElementById("birthdayMusic");

musicButton.addEventListener("click", function () {

    if (birthdayMusic.paused) {

        birthdayMusic.play();

        musicButton.textContent = "⏸ Pause Birthday Music";

    } else {

        birthdayMusic.pause();

        musicButton.textContent = "▶ Play Birthday Music";

    }

});
// STEP 4 - BIRTHDAY CANDLE INTERACTION

const candleFlame = document.querySelector(".candle-flame");

if (candleFlame) {

    candleFlame.style.cursor = "pointer";

    candleFlame.addEventListener("click", function () {

        if (candleFlame.style.opacity === "0") {

            candleFlame.style.opacity = "1";
            candleFlame.style.transform = "scale(1)";

        } else {

            candleFlame.style.opacity = "0";
            candleFlame.style.transform = "scale(0)";

            alert("Make a beautiful wish for Api! ❤️");

        }

    });

}
// STEP 5 - SMOOTH SCROLLING

const navigationLinks = document.querySelectorAll('.nav-links a');

navigationLinks.forEach(function(link) {

    link.addEventListener('click', function(event) {

        const targetId = link.getAttribute('href');

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});
// STEP 6 - BACK TO TOP

const backToTopButton = document.createElement("button");

backToTopButton.textContent = "↑";

backToTopButton.className = "back-to-top";

document.body.appendChild(backToTopButton);

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// STEP 7 - SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".about-card, .quality-card, .memory-card, .wish-card, .dua-card, .big-cake-card"
);

revealElements.forEach(function(element) {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "all 0.8s ease";
});

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});
// STEP 8 - WISH CARD INTERACTION

const wishCards = document.querySelectorAll(".wish-card");

wishCards.forEach(function(card) {

    card.style.cursor = "pointer";

    card.addEventListener("click", function() {

        card.style.transform = "scale(1.04)";
        card.style.transition = "transform 0.3s ease";

        setTimeout(function() {
            card.style.transform = "scale(1)";
        }, 300);

    });

});
// STEP 9 - FLOATING HEARTS

function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.textContent = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "22px";
    heart.style.color = "#ff5c9a";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";
    heart.style.transition = "transform 5s linear, opacity 5s linear";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.style.transform = "translateY(-110vh)";
        heart.style.opacity = "0";
    }, 100);

    setTimeout(function() {
        heart.remove();
    }, 5200);

}

setInterval(createFloatingHeart, 1800);
// STEP 10 - CAKE CELEBRATION

const cakeCards = document.querySelectorAll(".big-cake-card");

cakeCards.forEach(function(cake) {

    cake.style.cursor = "pointer";

    cake.addEventListener("click", function() {

        const message = document.createElement("div");

        message.textContent = "🎉 Happy Birthday Api! 🎂❤️";

        message.style.position = "fixed";
        message.style.top = "40%";
        message.style.left = "50%";
        message.style.transform = "translate(-50%, -50%)";
        message.style.background = "#fff";
        message.style.color = "#e75480";
        message.style.padding = "20px";
        message.style.borderRadius = "15px";
        message.style.fontSize = "22px";
        message.style.textAlign = "center";
        message.style.zIndex = "9999";
        message.style.boxShadow = "0 5px 20px #0002";

        document.body.appendChild(message);

        setTimeout(function() {
            message.remove();
        }, 2500);

    });

});
// STEP 11 - CONFETTI EFFECT

function createConfetti() {

    const colors = ["#ff69b4", "#ffd700", "#9370db", "#ff6347", "#40e0d0"];

    for (let i = 0; i < 50; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.width = "8px";
        confetti.style.height = "12px";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(110vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: "ease-out"
        });

        setTimeout(function() {
            confetti.remove();
        }, duration);

    }
}

cakeCards.forEach(function(cake) {
    cake.addEventListener("click", createConfetti);
});
