
// ==================================
// VIORA BIRTHDAY - ENCHANTED GARDEN
// ==================================

// Friend's details
const FRIEND_NAME = "My Special Friend";

const BIRTHDAY_MESSAGE = `
Happy Birthday! 💗

You are a wonderful person, and I hope your
special day brings you endless happiness.

May every dream you have bloom beautifully,
just like the flowers in this enchanted garden.

Keep smiling, keep shining and never stop
being amazing!

Wishing you the most beautiful birthday ever! 🌸
`;

// ==================================
// PHOTO FILES
// ==================================

const PHOTO_FILES = [
    "assets/photos/photo1.jpg",
    "assets/photos/photo2.jpg",
    "assets/photos/photo3.jpg",
    "assets/photos/photo4.jpg"
];

// ==================================
// BACKGROUND MUSIC
// ==================================

const MUSIC_FILE = "assets/birthday-music.mp3";


// ==================================
// SCREEN NAVIGATION
// ==================================

function goTo(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const nextScreen = document.getElementById(screenId);

    if (nextScreen) {
        nextScreen.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}


// ==================================
// RIDDLE
// ==================================

function checkRiddle() {
    const answer = document
        .getElementById("riddleAnswer")
        .value.trim().toLowerCase();

    const feedback = document.getElementById("riddleFeedback");

    if (answer === "star" || answer === "stars") {
        feedback.textContent = "Correct! The garden is opening... ✨";

        setTimeout(() => {
            goTo("passwordScreen");
        }, 900);
    } else {
        feedback.textContent =
            "Not quite! Think of something that shines at night. 🌙";
    }
}


// ==================================
// PASSWORD
// ==================================

function checkPassword() {
    const password = document
        .getElementById("passwordInput")
        .value.trim();

    const feedback = document.getElementById("passwordFeedback");

    if (password === "Forever") {
        feedback.textContent = "The secret gate is unlocked! 🌸";

        setTimeout(() => {
            goTo("welcomeScreen");
        }, 900);
    } else {
        feedback.textContent =
            "Oops! That's not the secret key. Try again! 💗";
    }
}


// ==================================
// ACCEPT SURPRISE
// ==================================

function acceptGift() {
    startMusic();
    goTo("giftScreen");
}

function sayNo() {
    document.getElementById("noFeedback").textContent =
        "Are you sure? The garden has something beautiful for you! 🙈🌷";
}


// ==================================
// GIFT SELECTION
// ==================================

function openGift(type) {

    if (type === "photos") {
        showPhotos();
        goTo("photoScreen");
    }

    else if (type === "letter") {
        document.getElementById("birthdayMessage").textContent =
            BIRTHDAY_MESSAGE;

        goTo("letterScreen");
    }

    else if (type === "final") {
        goTo("finalScreen");
        createConfetti();
    }
}


// ==================================
// PHOTO GALLERY
// ==================================

function showPhotos() {
    const photoGrid = document.getElementById("photoGrid");

    photoGrid.innerHTML = "";

    if (PHOTO_FILES.length === 0) {
        photoGrid.innerHTML = `
            <div class="photo-placeholder">
                🌸
                <p>Your photos will appear here.</p>
            </div>
        `;
        return;
    }

    PHOTO_FILES.forEach((photo, index) => {
        const card = document.createElement("div");
        card.className = "photo-card";

        const image = document.createElement("img");

        image.src = photo;
        image.alt = `Birthday memory ${index + 1}`;

        image.style.width = "100%";
        image.style.height = "230px";
        image.style.objectFit = "cover";
        image.style.borderRadius = "20px";
        image.style.border = "1px solid rgba(255,255,255,0.3)";

        image.onerror = () => {
            card.innerHTML = `
                <div class="photo-placeholder">
                    🌸
                    <p>Photo ${index + 1} could not be loaded.</p>
                </div>
            `;
        };

        card.appendChild(image);
        photoGrid.appendChild(card);
    });
}


// ==================================
// BACKGROUND MUSIC
// ==================================

function startMusic() {
    const music = document.getElementById("birthdayMusic");

    if (!MUSIC_FILE) {
        return;
    }

    if (!music.src) {
        music.src = MUSIC_FILE;
    }

    music.play().catch(() => {
        console.log("Music playback needs another user interaction.");
    });
}


// ==================================
// CONFETTI CELEBRATION
// ==================================

function createConfetti() {
    const symbols = ["🌸", "✨", "💗", "🌷", "🦋"];

    for (let i = 0; i < 35; i++) {
        const item = document.createElement("div");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = "22px";
        item.style.zIndex = "10";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 3000 + Math.random() * 2500;

        const animation = item.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                {
                    transform:
                        `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        animation.onfinish = () => item.remove();
    }
}


// ==================================
// PERSONAL DETAILS
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    document.title = `Viora Birthday | ${FRIEND_NAME}`;

    const music = document.getElementById("birthdayMusic");

    if (MUSIC_FILE) {
        music.src = MUSIC_FILE;
    }

});
