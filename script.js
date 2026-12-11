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

        if (Date.now() >= birthdayDate) {
            document.getElementById("mainContent").style.display = "block";
setupScratchCard();
        } else {
            document.getElementById("countdownScreen").style.display = "block";
        }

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
    const countdownScreen = document.getElementById("countdownScreen");

    countdownScreen.style.display = "none";
    document.getElementById("mainContent").style.display = "block";
setupScratchCard();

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

  /* TYPEWRITER MESSAGE */

const closingMessageText = `Airaaa, sebelum halaman ini berakhir, Aqli cuma mau menyampaikan satu hal.

Terima kasih sudah menjadi seseorang yang begitu berarti dalam cerita Aqli. Kehadiran Aira membawa banyak warna, tawa, dan kenangan yang akan selalu punya tempat tersendiri.

Aqli nggak berharap Aira selalu punya hari yang sempurna. Aqli cuma berharap Aira selalu punya kekuatan untuk melewati hari-hari yang sulit dan selalu menemukan alasan untuk bahagia.

Ke mana pun langkah Aira nanti membawa Aira, semoga selalu ada hal baik yang menanti. Tetaplah menjadi Aira yang punya banyak mimpi dan jangan pernah berhenti memperjuangkan hal-hal yang Aira inginkan.

Happy Birthday sekali lagi, Aira. Semoga tahun ini menjadi salah satu bab paling indah dalam hidup Aira.`;

let closingTypingStarted = false;

function openClosing() {
    const message = document.getElementById("closingContent");
    const button = document.getElementById("closingButton");
    const textElement = document.getElementById("typewriterText");

    message.style.display = "block";
    button.style.display = "none";

    if (closingTypingStarted) return;

    closingTypingStarted = true;

    let index = 0;

    function typeNextCharacter() {
        if (index < closingMessageText.length) {
            textElement.textContent += closingMessageText.charAt(index);
            index++;

            setTimeout(typeNextCharacter, 35);
        }
    }

    typeNextCharacter();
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
/* =========================
   OWNER PASSWORD
========================= */

let enteredOwnerPin = "";

function updateOwnerDots() {
    for (let i = 1; i <= 6; i++) {
        const dot = document.getElementById("ownerDot" + i);

        if (dot) {
            dot.classList.toggle("filled", i <= enteredOwnerPin.length);
        }
    }
}

function showOwnerPin() {
    document.getElementById("countdownScreen").style.display = "none";
    document.getElementById("ownerPinScreen").style.display = "block";
}

function backToCountdown() {
    document.getElementById("ownerPinScreen").style.display = "none";
    document.getElementById("countdownScreen").style.display = "block";

    enteredOwnerPin = "";
    updateOwnerDots();
    document.getElementById("ownerPasswordMessage").textContent = "";
}

function pressOwnerNumber(number) {
    if (enteredOwnerPin.length >= 6) return;

    enteredOwnerPin += number;
    updateOwnerDots();

    if (enteredOwnerPin.length === 6) {
        checkOwnerPassword();
    }
}

function deleteOwnerNumber() {
    enteredOwnerPin = enteredOwnerPin.slice(0, -1);
    updateOwnerDots();
}

function checkOwnerPassword() {
    const message = document.getElementById("ownerPasswordMessage");

    if (enteredOwnerPin === "081226") {
        document.getElementById("ownerPinScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
setupScratchCard();
    } else {
        message.textContent = "Kode pemilik belum tepat 💗";
        enteredOwnerPin = "";
        updateOwnerDots();
    }
}

/* =========================
   SCRATCH TO REVEAL
========================= */

const scratchCanvas = document.getElementById("scratchCanvas");
const scratchArea = document.querySelector(".scratch-area");
const scratchCtx = scratchCanvas.getContext("2d");

let isScratching = false;
let scratchInitialized = false;

function setupScratchCard() {
    if (!scratchCanvas || !scratchArea) return;
    if (scratchInitialized) return;

    const rect = scratchArea.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return;

    const oldWidth = scratchCanvas.width;
    const oldHeight = scratchCanvas.height;

    scratchCanvas.width = rect.width;
    scratchCanvas.height = rect.height;

    scratchCtx.globalCompositeOperation = "source-over";

    const gradient = scratchCtx.createLinearGradient(
        0, 0, scratchCanvas.width, scratchCanvas.height
    );

    gradient.addColorStop(0, "#f6b8d0");
    gradient.addColorStop(0.5, "#e98eb3");
    gradient.addColorStop(1, "#f8c9da");

    scratchCtx.fillStyle = gradient;
    scratchCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

    scratchCtx.fillStyle = "#ffffff";
    scratchCtx.textAlign = "center";
    scratchCtx.textBaseline = "middle";
    scratchCtx.font = "bold 18px Arial";
    scratchCtx.fillText(
        "Scratch to Reveal ♡",
        scratchCanvas.width / 2,
        scratchCanvas.height / 2 - 12
    );

    scratchCtx.font = "13px Arial";
    scratchCtx.fillText(
        "A little surprise awaits...",
        scratchCanvas.width / 2,
        scratchCanvas.height / 2 + 18
    );

    scratchCtx.globalCompositeOperation = "destination-out";

    scratchInitialized = true;
}


function scratchAt(event) {
    if (!isScratching || !scratchInitialized) return;

    const rect = scratchCanvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 24, 0, Math.PI * 2);
    scratchCtx.fill();

    // Check how much of the card has been scratched
    if (!window.scratchCheckCount) {
        window.scratchCheckCount = 0;
    }

    window.scratchCheckCount++;

    if (window.scratchCheckCount % 8 === 0) {
        const imageData = scratchCtx.getImageData(
            0, 0, scratchCanvas.width, scratchCanvas.height
        );

        const pixels = imageData.data;
        let transparentPixels = 0;
        let totalPixels = 0;

        for (let i = 3; i < pixels.length; i += 64) {
            totalPixels++;

            if (pixels[i] < 128) {
                transparentPixels++;
            }
        }

        const scratchedPercentage =
            (transparentPixels / totalPixels) * 100;

        if (scratchedPercentage >= 70) {
            scratchCtx.clearRect(
                0, 0, scratchCanvas.width, scratchCanvas.height
            );
        }
    }
}

scratchCanvas.addEventListener("pointerdown", function(event) {
    isScratching = true;
    scratchCanvas.setPointerCapture(event.pointerId);
    scratchAt(event);
});

scratchCanvas.addEventListener("pointermove", scratchAt);

scratchCanvas.addEventListener("pointerup", function() {
    isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", function() {
    isScratching = false;
});

window.addEventListener("load", setupScratchCard);

window.addEventListener("resize", setupScratchCard);
setupScratchCard();
function showPinHint() {
    const hint = document.getElementById("pinHint");

    if (hint.style.display === "none") {
        hint.style.display = "block";
    } else {
        hint.style.display = "none";
    }
}
/* OUR LITTLE MEMORIES */

function playMemories() {
    const button = document.getElementById("playMemoriesButton");
    const container = document.getElementById("memoriesVideoContainer");
    const video = document.getElementById("memoriesVideo");

    button.style.display = "none";
    container.style.display = "block";

    video.play().catch(error => {
        console.log("Video gagal diputar:", error);
        button.style.display = "block";
    });
}

function memoriesFinished() {
    const video = document.getElementById("memoriesVideo");
    video.currentTime = 0;
}
/* FINAL VIDEO SECTION */

function openFinalVideo() {
    const button = document.getElementById("continueVideoButton");
    const content = document.getElementById("finalVideoContent");

    button.style.display = "none";
    content.style.display = "block";
}

/* =========================
   A LITTLE PLACE FOR YOUR FEELINGS
========================= */

const feelingMessages = {
    sad: {
        title: "For You, Airaaa 🥺",
        message: `Airaaa, kenapaa sedihh? 🥺

Sini, jangan terlalu keras sama diri sendiri yaa. Ndaa semua hal harus berjalan sesuai keinginan Aira, dan ndaa semua hari juga harus selalu menyenangkan.

Kalau memang hari ini terasa berat, istirahat duluu. Jangan dipaksakan untuk selalu terlihat baik-baik saja.

Aqli berharap besok Aira bisa menemukan sedikit kebahagiaan, walaupun cuma dari hal-hal kecil.

Semangat yaaa, Airaaa. You're precious! ❤️`
    },

    happy: {
        title: "So Happy for You! 🌷",
        message: `EHEMMM, Airaaa lagi senang yaaa?! WKWKWK 😆💗

Aqli ikut senang kalau Aira sedang punya hari yang menyenangkan. Nikmati terus kebahagiaan ituuu.

Jangan lupa bersyukur atas hal-hal kecil yang bikin Aira tersenyum hari ini.

Semoga besok, lusa, dan hari-hari berikutnya selalu ada alasan baru buat Aira bahagia.

Keep that beautiful smile, Airaaa! 🌷`
    },

    motivation: {
        title: "You Can Do It, Aira! ✨",
        message: `Airaaa, semangatt yaaa!! ❤️

Aqli tahu setiap orang punya perjalanan masing-masing. Jadi ndaa perlu membandingkan langkah Aira dengan orang lain.

Kalau hari ini belum berhasil, bukan berarti Aira gagal. Coba lagi pelan-pelan, satu per satu.

Jangan pernah menyerah sama mimpi-mimpi yang ingin Aira capai.

Aqli berharap suatu hari nanti Aira bisa melihat ke belakang dan bangga karena sudah bertahan sejauh ini.

YOU CAN DO IT, AIRA!! ✨`
    },

    tired: {
        title: "Take a Little Rest, Aira 💤",
        message: `Airaaa, capek yaaa hari inii? 🥺

Sini istirahat duluu. Ndaa perlu menyelesaikan semuanya dalam satu hari.

Jangan lupa makan, minum air putih, dan tidur yang cukup yaa.

Aira juga manusia yang boleh merasa lelah. Ndaa harus selalu memaksakan diri untuk kuat setiap saat.

Take your time, Airaaa. Besok masih ada kesempatan untuk mencoba lagi. 💗`
    },

    alone: {
        title: "A Little Reminder for You 🧸",
        message: `Airaaa, lagi merasa sendirian yaa?

Kadang memang ada saatnya kita merasa ndaa ada yang benar-benar mengerti apa yang sedang dirasakan.

Tapi Aira harus tahu, perasaan Aira itu penting. Jangan pernah merasa kalau keberadaan Aira ndaa berarti.

Kalau memungkinkan, coba cerita ke seseorang yang Aira percaya yaa. Ndaa perlu memendam semuanya sendirian.

Please be kind to yourself, Airaaa. 🧸`
    },

    overthinking: {
        title: "One Thing at a Time, Aira 🌙",
        message: `Airaaa, pikirannya lagi ke mana-mana yaaa? WKWK 🥺

Coba tarik napas duluu. Pelan-pelan aja.

Ndaa semua hal harus dipikirkan sekarang, ndaa semua pertanyaan juga harus punya jawaban hari ini.

Jangan terlalu jauh mengkhawatirkan sesuatu yang belum tentu terjadi.

Fokus sama apa yang bisa Aira lakukan hari ini. Sisanya, biarkan waktu membantu menjawab.

One thing at a time, okay? 🌙`
    },

    message: {
        title: "A Message From Aqli 💌",
        message: `Haiii Airaaa! Ada pesan kecil dari Aqli nihh. ❤️

Terima kasih yaa karena pernah menjadi bagian dari cerita dan kenangan yang begitu berarti buat Aqli.

Ada banyak hal sederhana yang mungkin terlihat biasa, tetapi ternyata punya tempat tersendiri di ingatan Aqli.

Aqli cuma berharap Aira selalu dikelilingi hal-hal baik, dipertemukan dengan orang-orang yang tulus, dan diberikan banyak alasan untuk tersenyum.

Jaga diri baik-baik yaaa, Airaaa. Jangan lupa bahagiaa. 💗`
    },

    hope: {
        title: "Keep Your Hope, Aira! 🌈",
        message: `Airaaa, jangan kehilangan harapan yaaa. 🌈

Mungkin sekarang ada beberapa hal yang belum sesuai dengan apa yang Aira inginkan. Tapi ndaa berarti semuanya akan selalu seperti ini.

Masih banyak kesempatan, pengalaman, dan hal-hal indah yang belum Aira temui.

Tetap percaya sama prosesnya. Ndaa apa-apa kalau harus mulai lagi dari awal, yang penting jangan berhenti percaya bahwa masa depan masih menyimpan banyak kemungkinan baik.

Semoga hal-hal baik segera menemukan jalannya menuju Airaaa.

Keep going, okay? ❤️`
    }
};


// Open selected feeling
let feelingTypingTimeout = null;
document.querySelectorAll(".feeling-button").forEach(button => {

    button.addEventListener("click", function () {

        const feeling = this.dataset.feeling;
        const selectedMessage = feelingMessages[feeling];

        if (!selectedMessage) return;

        document.getElementById("feelingMessageTitle").textContent =
            selectedMessage.title;

        const messageElement = document.getElementById("feelingMessageContent");

clearTimeout(feelingTypingTimeout);

messageElement.textContent = "";

let typingIndex = 0;

function typeFeelingMessage() {
    if (typingIndex < selectedMessage.message.length) {
        messageElement.textContent += selectedMessage.message.charAt(typingIndex);
        typingIndex++;

        feelingTypingTimeout = setTimeout(typeFeelingMessage, 35);
    }
}

typeFeelingMessage();
        document.getElementById("feelingsSection").style.display = "none";

        document.getElementById("feelingMessageSection").style.display = "flex";

        document.getElementById("feelingMessageSection").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});


// Back to feelings

document.getElementById("backToFeelings").addEventListener("click", function () {
clearTimeout(feelingTypingTimeout);
    document.getElementById("feelingMessageSection").style.display = "none";

    document.getElementById("feelingsSection").style.display = "block";

    document.getElementById("feelingsSection").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
