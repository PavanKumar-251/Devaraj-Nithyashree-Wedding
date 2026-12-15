
/* ELEMENTS */

const openButton = document.getElementById("openInvitation");
const openingScreen = document.getElementById("openingScreen");
const invitation = document.getElementById("invitation");

const pages = document.querySelectorAll(".page");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const dots = document.querySelectorAll(".dot");
const pageCounter = document.getElementById("pageCounter");

let currentPage = 0;
let touchStartX = 0;


/* OPEN INVITATION AND MUSIC */

const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

function updateMusicButton() {
    musicToggle.textContent = musicPlaying
        ? "♫ MUSIC ON"
        : "♫ MUSIC OFF";
}

openButton.addEventListener("click", async function () {

    openingScreen.classList.add("hide");
    invitation.classList.add("show");

    try {
        await weddingMusic.play();
        musicPlaying = true;
    } catch (error) {
        musicPlaying = false;
        console.log("Music could not start:", error);
    }

    updateMusicButton();

});

musicToggle.addEventListener("click", async function () {

    if (musicPlaying) {
        weddingMusic.pause();
        musicPlaying = false;
    } else {
        try {
            await weddingMusic.play();
            musicPlaying = true;
        } catch (error) {
            musicPlaying = false;
            alert("Please check your wedding music file.");
        }
    }

    updateMusicButton();

});


/* PAGE NAVIGATION */

function showPage(index) {

    if (index < 0 || index >= pages.length) {
        return;
    }

    pages.forEach((page, i) => {

        page.classList.remove("active", "exit-left");

        if (i === currentPage && index > currentPage) {
            page.classList.add("exit-left");
        }

    });

    currentPage = index;

    pages[currentPage].classList.add("active");

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentPage);
    });

    pageCounter.textContent =
        String(currentPage + 1).padStart(2, "0") +
        " / " +
        String(pages.length).padStart(2, "0");

    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

}

/* NEXT AND PREVIOUS */

function nextPage() {
    showPage(currentPage + 1);
}

function previousPage() {
    showPage(currentPage - 1);
}

nextButton.addEventListener("click", nextPage);
prevButton.addEventListener("click", previousPage);

/* PAGE BUTTONS */

document.querySelectorAll(".next-btn").forEach(button => {
    button.addEventListener("click", nextPage);
});

/* DOT NAVIGATION */

dots.forEach((dot, index) => {
    dot.style.cursor = "pointer";

    dot.addEventListener("click", () => {
        showPage(index);
    });
});

/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", event => {

    if (!invitation.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        previousPage();
    }

});

/* MOBILE SWIPE */

invitation.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

invitation.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 60) return;

    if (difference < 0) {
        nextPage();
    } else {
        previousPage();
    }

}, { passive: true });


/* COUNTDOWN - WEDDING: 20 DECEMBER 2026, 12:20 PM */

const weddingDate = new Date(
    "2026-12-20T12:20:00+05:30"
).getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = weddingDate - now;

    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "<p>Wishing Devaraj and Nithyashree a beautiful married life!</p>";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* SHARE INVITATION */

document.getElementById("shareButton").addEventListener("click", () => {

    const message =
        "You are invited to celebrate the wedding of Devaraj & Nithyashree!\n" +
        "Engagement: 19 December 2026 at 6:00 PM.\n" +
        "Wedding: 20 December 2026 at 12:20 PM.\n" +
        "Venue: Icchangi, Savanur Taluk, Haveri District, Karnataka.";

    const url =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

});


/* GOOGLE MAPS - WEDDING VENUE */

document.getElementById("mapButton").addEventListener("click", () => {

    const location = encodeURIComponent(
        "Icchangi, Savanur Taluk, Haveri District, Karnataka, India"
    );

    window.open(
        "https://www.google.com/maps/search/?api=1&query=" + location,
        "_blank"

    );

});


/* RSVP */

document.getElementById("rsvpButton").addEventListener("click", () => {

    alert(
        "Thank you for your response! Actual RSVP functionality will be added later."
    );

});


/* INITIAL PAGE */

showPage(0);

// FLOWERS WHEN EXPLORE INVITATION IS CLICKED

openButton.addEventListener("click", function () {
    const flowers = ["🌸", "🌺", "🌼", "🌷", "💮"];

    for (let i = 0; i < 35; i++) {
        const flower = document.createElement("span");

        flower.classList.add("flower-particle");
        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        flower.style.animationDelay =
            (Math.random() * 1.5) + "s";

        flower.style.fontSize =
            (18 + Math.random() * 18) + "px";

        document.body.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 7000);
    }
});