const welcome = document.getElementById("welcome");
const invitation = document.getElementById("invitation");
const tourButton = document.getElementById("tourButton");
const audio = document.getElementById("birthdayAudio");
const musicToggle = document.getElementById("musicToggle");
const confettiButton = document.getElementById("confettiButton");
const confettiLayer = document.getElementById("confettiLayer");

function updateMusicButton() {
  musicToggle.classList.toggle("playing", !audio.paused);
  musicToggle.textContent = audio.paused ? "♫" : "♪";
}

tourButton.addEventListener("click", async () => {
  // Starting audio from this click satisfies most browsers' user-gesture requirement.
  try { await audio.play(); } catch (error) {
    console.info("Music could not start. Check that mlp-theme-song.mp3 is in the project folder.", error);
  }
  welcome.classList.remove("active");
  invitation.classList.add("active");
  invitation.setAttribute("aria-hidden", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  updateMusicButton();
  showerConfetti(45);
});

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); } catch (error) { console.info("Audio file unavailable.", error); }
  } else {
    audio.pause();
  }
  updateMusicButton();
});

audio.addEventListener("play", updateMusicButton);
audio.addEventListener("pause", updateMusicButton);

function showerConfetti(amount = 65) {
  const colors = ["#f6acd2", "#c7b5f1", "#aee4f5", "#ffe58f", "#bcebd6", "#ffffff"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--fall", (2.2 + Math.random() * 2.8) + "s");
    piece.style.animationDelay = (Math.random() * 0.7) + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
confettiButton.addEventListener("click", () => showerConfetti(100));

// Duplicate the six images so the carousel loops smoothly.
const track = document.querySelector(".photo-track");
if (track) {
  [...track.children].forEach((img) => {
    const clone = img.cloneNode(true);
    clone.alt = img.alt + " (carousel repeat)";
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });
}
