
// ==================================
// LOADING SCREEN
// ==================================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loading = document.getElementById("loading");

        loading.style.opacity = "0";

        setTimeout(() => {
            loading.style.display = "none";
        }, 1000);

    }, 1800);

});


// ==================================
// OPEN THE BIRTHDAY LETTER
// ==================================

const openGift = document.getElementById("openGift");

openGift.addEventListener("click", () => {

    document.getElementById("home").classList.add("hidden");

    document.getElementById("gift").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==================================
// CREATE THE STARRY SKY
// ==================================

const stars = document.getElementById("stars");

function createStars() {

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.classList.add("star");

        star.innerHTML = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "vw";

        star.style.top = Math.random() * 100 + "vh";

        star.style.fontSize = (8 + Math.random() * 15) + "px";

        star.style.animationDelay = Math.random() * 4 + "s";

        star.style.animationDuration = (2 + Math.random() * 4) + "s";

        stars.appendChild(star);

    }

}

createStars();


// ==================================
// FLOATING MOONLIGHT SYMBOLS
// ==================================

const floatingStars = document.getElementById("floating-stars");

const starSymbols = ["✦", "✧", "⋆", "☾", "♡"];

function createFloatingStar() {

    const star = document.createElement("span");

    star.classList.add("star");

    star.innerHTML = starSymbols[
        Math.floor(Math.random() * starSymbols.length)
    ];

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = "100vh";

    star.style.fontSize = (15 + Math.random() * 20) + "px";

    star.style.transition = "transform 8s linear, opacity 8s linear";

    floatingStars.appendChild(star);

    requestAnimationFrame(() => {

        star.style.transform = "translateY(-115vh) rotate(180deg)";

        star.style.opacity = "0";

    });

    setTimeout(() => {
        star.remove();
    }, 8500);

}

setInterval(createFloatingStar, 650);


// ==================================
// BIRTHDAY WISH SURPRISE
// ==================================

const cake = document.getElementById("cake");

const confetti = document.getElementById("confetti");

let celebrationStarted = false;

cake.addEventListener("click", () => {

    if (celebrationStarted) return;

    celebrationStarted = true;

    cake.innerHTML = "Your wish deserves to come true 🤍";

    cake.style.background = "#e3edf8";

    const celebration = [
        "✦", "✨", "🤍", "🌙",
        "🎂", "❄️", "♡", "🩶",
        "🎉", "💙"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.innerHTML = celebration[
            Math.floor(Math.random() * celebration.length)
        ];

        piece.style.animationDelay = Math.random() * 2 + "s";

        piece.style.fontSize = (15 + Math.random() * 22) + "px";

        confetti.appendChild(piece);

    }

});


// ==================================
// END OF THE LITTLE UNIVERSE
// ==================================
