// 1. Your custom list of reasons!
const reasons = [
  "your smile your laugh literally makes my whole day a lot better",
  "you always kind to me",
  "you always give the best when you're doing something for me",
  "you're the reason I can keep smiling every day",
  "sebabbbbbb awaaakkk caaaaaaantiikkk,coooooomeeelllll sangat sangat sangat hehehehe"
];

let currentIndex = 0;

// 2. Grab elements from index.html
const envelopeScreen = document.getElementById("envelope-screen");
const envelope = document.getElementById("envelope");
const closeButton = document.getElementById("close-btn");
const scrapbook = document.getElementById("scrapbook");
const loveButton = document.getElementById("love-btn");
const reasonText = document.getElementById("reason-text");

// 3. Open the envelope when clicked
envelope.addEventListener("click", function () {
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");
  spawnHearts(6);

  // Wait for flap animation, then reveal the scrapbook
  setTimeout(function () {
    envelopeScreen.classList.add("fade-out");
    setTimeout(function () {
      envelopeScreen.classList.add("hidden");
      scrapbook.classList.remove("hidden");
    }, 450);
  }, 650);
});

// 4. Close the envelope again if she wants to replay it
closeButton.addEventListener("click", function () {
  scrapbook.classList.add("hidden");
  envelopeScreen.classList.remove("hidden", "fade-out");
  envelope.classList.remove("open");
});

// 5. Show the next reason + bounce animation + hearts when clicked
loveButton.addEventListener("click", function () {
  reasonText.textContent = reasons[currentIndex];

  // Replay the pop-in text animation on every click
  reasonText.classList.remove("pop-text");
  void reasonText.offsetWidth;
  reasonText.classList.add("pop-text");

  // Extra big heart celebration on the 5th click!
  if (currentIndex === reasons.length - 1) {
    spawnHearts(20);
  } else {
    spawnHearts(4);
  }

  currentIndex = (currentIndex + 1) % reasons.length;
});

// 6. Helper function to float hearts up on the screen
function spawnHearts(count) {
  const emojis = ["❤️", "💖", "🫶🏼", "✨"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 80 + 10 + "vw";
    document.body.appendChild(heart);

    setTimeout(function () {
      heart.remove();
    }, 1600);
  }
}

// 7. Gentle background hearts drifting up continuously
function spawnBackgroundHeart() {
  const emojis = ["🩷", "🤍", "✨", "🫶🏼"];
  const heart = document.createElement("span");
  heart.className = "bg-heart";
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = Math.random() * 94 + 3 + "vw";
  document.body.appendChild(heart);

  setTimeout(function () {
    heart.remove();
  }, 7000);
}

setInterval(spawnBackgroundHeart, 900);
