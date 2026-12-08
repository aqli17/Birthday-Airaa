/* =========================
   PIN KEYPAD
========================= */

let enteredPin = "";

function updateDots() {
    for (let i = 1; i <= 6; i++) {
        const dot = document.getElementById("dot" + i);

        if (dot) {
            dot.classList.toggle("filled", i <= enteredPin.length);
        }
    }
}

function pressNumber(number) {
    if (enteredPin.length >= 6) return;

    enteredPin += number;
    updateDots();

    if (enteredPin.length === 6) {
        checkPassword();
    }
}

function deleteNumber() {
    enteredPin = enteredPin.slice(0, -1);
    updateDots();

    document.getElementById("passwordMessage").textContent = "";
}

function checkPassword() {
    const message = document.getElementById("passwordMessage");

    if (enteredPin === "230325") {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        message.textContent = "Oops! PIN-nya belum tepat 💗";
        enteredPin = "";
        updateDots();
    }
}


/* =========================
   BIRTHDAY COUNTDOWN
========================= */

const birthdayDate = new Date(
    "2026-12-18T00:00:00+07:00"
).getTime();

function updateCountdown() {
    const countdown = document.getElementById("countdown");
    const message = document.getElementById("countdownMessage");

    if (!countdown || !message) return;

    const distance = birthdayDate - Date.now();

    if (distance <= 0) {
        countdown.style.display = "none";
        message.textContent = "HAPPY BIRTHDAY, AIRA! ❤️🎂";
        return;
    }

    document.getElementById("days").textContent =
        String(Math.floor(distance / 86400000)).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(Math.floor(distance / 3600000) % 24).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(Math.floor(distance / 60000) % 60).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(Math.floor(distance / 1000) % 60).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
/* =========================
   OPEN SPECIAL LETTER
========================= */

function openLetter() {
    const letter = document.getElementById("letterContent");
    const button = document.getElementById("openLetterButton");

    letter.style.display = "block";
    button.style.display = "none";
}
/* =========================
   MUSIC PLAYER FUNCTION
========================= */

function toggleMusic() {
    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicButton");
    const disc = document.getElementById("musicDisc");

    if (music.paused) {
        music.play().then(() => {
            button.textContent = "❚❚ Pause Music";
            disc.classList.add("playing");
        }).catch(() => {
            button.textContent = "▶ Play Music";
        });
    } else {
        music.pause();
        button.textContent = "▶ Play Music";
        disc.classList.remove("playing");
    }
}
/* =========================
   SPECIAL GIFT FUNCTION
========================= */

function openGift() {
    const gift = document.getElementById("giftContent");
    const button = document.getElementById("openGiftButton");

    gift.style.display = "block";
    button.style.display = "none";
}
function openClosing() {
  const message = document.getElementById("closingContent");
  const button = document.getElementById("closingButton");

  message.style.display = "block";
  button.style.display = "none";
}
const revealSections = document.querySelectorAll(
  ".gallery-section, .letter-section, .music-section, .gift-section, .closing-section"
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
    }
  });
}, {
  threshold: 0.15
});

revealSections.forEach((section) => {
  section.classList.add("scroll-reveal");
  revealObserver.observe(section);
});
// BACK TO TOP
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}