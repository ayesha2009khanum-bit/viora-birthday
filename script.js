
const creatorScreen = document.getElementById("creatorScreen");
const puzzleScreen = document.getElementById("puzzleScreen");
const unlockedScreen = document.getElementById("unlockedScreen");

const photoUpload = document.getElementById("photoUpload");
const photoPreview = document.getElementById("photoPreview");

let photos = [];
let musicURL = null;
let isUnlocked = false;
let countdownTimer = null;


// PHOTO UPLOAD
photoUpload.addEventListener("change", async function () {

    const files = Array.from(this.files);

    for (const file of files) {

        if (!file.type.startsWith("image/")) continue;

        if (photos.length >= 8) {
            alert("You can add up to 8 photos.");
            break;
        }

        try {
            const imageData = await resizeImage(file);

            photos.push({
                image: imageData,
                caption: ""
            });

        } catch (error) {
            alert("Unable to load " + file.name);
        }
    }

    this.value = "";
    displayPhotoPreviews();
});


// RESIZE PHOTOS
function resizeImage(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = function (event) {

            const image = new Image();

            image.onload = function () {

                const canvas = document.createElement("canvas");

                const maxWidth = 1000;
                const scale = Math.min(1, maxWidth / image.width);

                canvas.width = image.width * scale;
                canvas.height = image.height * scale;

                const context = canvas.getContext("2d");

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                resolve(canvas.toDataURL("image/jpeg", 0.75));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}


// PHOTO PREVIEWS
function displayPhotoPreviews() {

    photoPreview.innerHTML = "";

    photos.forEach((photo, index) => {

        const card = document.createElement("div");
        card.className = "photo-item";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = "Birthday memory";

        const caption = document.createElement("input");
        caption.type = "text";
        caption.placeholder = "Describe this memory...";
        caption.value = photo.caption;

        caption.addEventListener("input", function () {
            photos[index].caption = this.value;
        });

        const removeButton = document.createElement("button");
        removeButton.className = "remove-photo";
        removeButton.textContent = "Remove photo";

        removeButton.addEventListener("click", function () {
            photos.splice(index, 1);
            displayPhotoPreviews();
        });

        card.appendChild(image);
        card.appendChild(caption);
        card.appendChild(removeButton);

        photoPreview.appendChild(card);
    });
}


// MUSIC UPLOAD
document.getElementById("musicUpload").addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (musicURL) {
        URL.revokeObjectURL(musicURL);
    }

    musicURL = URL.createObjectURL(file);

    document.getElementById("musicStatus").textContent =
        "Selected: " + file.name;
});


// FIND THE NEXT UPCOMING BIRTHDAY
function getNextBirthday(date) {

    const parts = date.split("-");

    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);

    const now = new Date();

    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    let year = now.getFullYear();

    let nextBirthday = new Date(year, month, day);

    if (nextBirthday < today) {
        year++;
        nextBirthday = new Date(year, month, day);
    }

    return nextBirthday;
}


// CREATE BIRTHDAY EXPERIENCE
function launchExperience() {

    const name = document.getElementById("personName").value.trim();
    const date = document.getElementById("birthdayDate").value;
    const sender = document.getElementById("senderName").value.trim();
    const message = document.getElementById("birthdayMessage").value.trim();

    const feedback = document.getElementById("creatorFeedback");

    if (!name || !date || !sender || !message) {

        feedback.textContent =
            "Please complete the name, date, sender and message fields.";

        feedback.className = "feedback error";
        return;
    }

    const birthdayData = {
        name: name,
        date: date,
        sender: sender,
        message: message,
        photos: photos
    };

    try {

        localStorage.setItem(
            "vioraBirthdayData",
            JSON.stringify(birthdayData)
        );

    } catch (error) {

        feedback.textContent =
            "Storage is full. Try using fewer or smaller photos.";

        feedback.className = "feedback error";
        return;
    }

    document.getElementById("displayName").textContent = name;

    document.getElementById("displayMessage").textContent = message;

    document.getElementById("displaySender").textContent =
        "With love, " + sender;

    document.getElementById("puzzleGreeting").textContent =
        name + ", someone has prepared a surprise just for you.";

    displayScrapbook();

    startCountdown(date);

    const musicCard = document.getElementById("musicCard");
    const birthdayMusic = document.getElementById("birthdayMusic");

    if (musicURL) {
        birthdayMusic.src = musicURL;
        musicCard.hidden = false;
    } else {
        musicCard.hidden = true;
    }

    creatorScreen.hidden = true;
    puzzleScreen.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// SCRAPBOOK
function displayScrapbook() {

    const scrapbook = document.getElementById("scrapbook");

    scrapbook.innerHTML = "";

    if (photos.length === 0) {

        scrapbook.innerHTML =
            "<p class='small-description'>Your memories will appear here after you upload photos in the Birthday Studio.</p>";

        return;
    }

    photos.forEach(photo => {

        const card = document.createElement("div");
        card.className = "memory-card";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = "A birthday memory";

        const caption = document.createElement("p");

        caption.textContent =
            photo.caption || "A beautiful memory 💜";

        card.appendChild(image);
        card.appendChild(caption);

        scrapbook.appendChild(card);
    });
}


// COUNTDOWN
function startCountdown(date) {

    if (countdownTimer) {
        clearInterval(countdownTimer);
    }

    const target = getNextBirthday(date).getTime();

    function updateCountdown() {

        const now = Date.now();
        const difference = target - now;

        if (difference <= 0) {

            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";

            document.getElementById("countdownMessage").textContent =
                "Today is the special day! Happy Birthday! 🎉";

            clearInterval(countdownTimer);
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

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");

        document.getElementById("countdownMessage").textContent =
            "Counting down to a beautiful celebration ✨";
    }

    updateCountdown();

    countdownTimer = setInterval(updateCountdown, 1000);
}


// PUZZLE ANSWER
function checkAnswer(answer) {

    if (isUnlocked) return;

    const feedback = document.getElementById("feedback");

    if (answer === "cake") {

        isUnlocked = true;

        feedback.textContent =
            "Correct! Your surprise is unlocking... 💜";

        feedback.className = "feedback success";

        document.querySelectorAll(".answer-btn").forEach(button => {
            button.disabled = true;
        });

        createConfetti();

        setTimeout(() => {

            puzzleScreen.hidden = true;
            unlockedScreen.hidden = false;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1200);

    } else {

        feedback.textContent =
            "Not quite! Try another answer. ✨";

        feedback.className = "feedback error";
    }
}


// OPEN GIFT
function openGift() {

    const gift = document.getElementById("giftBox");
    const reveal = document.getElementById("birthdayReveal");

    if (gift.classList.contains("open")) return;

    gift.classList.add("open");

    document.getElementById("giftInstruction").textContent =
        "Your surprise is opening... 💗";

    setTimeout(() => {

        reveal.classList.add("show");

        document.getElementById("giftInstruction").textContent =
            "Surprise! Happy Birthday! 🎉";

        createConfetti();

        reveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1000);
}


// CONFETTI
function createConfetti() {

    const celebration = document.getElementById("celebration");

    const colors = [
        "#ff72c6",
        "#bd83ff",
        "#ffffff",
        "#f9c4ed",
        "#a855f7"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        celebration.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}


// RETURN TO CREATOR
function backToCreator() {

    if (countdownTimer) {
        clearInterval(countdownTimer);
    }

    document.getElementById("birthdayMusic").pause();

    creatorScreen.hidden = false;
    puzzleScreen.hidden = true;
    unlockedScreen.hidden = true;

    isUnlocked = false;

    document.querySelectorAll(".answer-btn").forEach(button => {
        button.disabled = false;
    });

    document.getElementById("feedback").textContent =
        "Choose your answer to unlock the surprise.";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
