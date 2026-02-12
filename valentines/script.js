// NO BUTTON RUNS
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
}

// MUSIC PLAYER
const song = document.getElementById("song");
const progress = document.getElementById("progress");
const playBtn = document.getElementById("playBtn");

if (song && progress) {

  // Set max value when metadata loads
  song.addEventListener("loadedmetadata", () => {
    progress.max = song.duration;
  });

  // Update progress bar as song plays
  song.addEventListener("timeupdate", () => {
    progress.value = song.currentTime;
  });

  // Allow user to drag/seek
  progress.addEventListener("input", () => {
    song.currentTime = progress.value;
  });
}

function playPause() {
  if (!song) return;

  if (song.paused) {
    song.play();
    if (playBtn) playBtn.textContent = "⏸️";
  } else {
    song.pause();
    if (playBtn) playBtn.textContent = "▶️";
  }
}

function restartSong() {
  if (!song) return;

  song.currentTime = 0;
  song.play();
  if (playBtn) playBtn.textContent = "⏸️";
}

// PHOTO FRAME
const images = [
  "images/pic1.png",
  "images/pic2.png",
  "images/pic3.png"
];

let current = 0;

function nextImage() {
  const frame = document.getElementById("frameImg");
  if (!frame) return;

  current = (current + 1) % images.length;
  frame.src = images[current];
}

// PAGE TRANSITION
function goYes() {
  const emojis = ["💖", "💗", "💓", "💞", "💕", "💘"];

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  // Create explosion hearts
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.className = "explosion-heart";
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = centerX + "px";
    heart.style.top = centerY + "px";

    // Random explosion direction
    const angle = Math.random() * 2 * Math.PI;
    const distance = 150 + Math.random() * 200;

    const x = Math.cos(angle) * distance + "px";
    const y = Math.sin(angle) * distance + "px";

    heart.style.setProperty("--x", x);
    heart.style.setProperty("--y", y);

    heart.style.fontSize = 20 + Math.random() * 30 + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
  }

  // Add flash effect
  document.body.classList.add("flash");

  // Delay transition for dramatic effect
  setTimeout(() => {
    window.location.href = "yes.html";
  }, 1000);
}

// ADVANCED HEART BACKGROUND
const heartBg = document.getElementById("heart-bg");

const heartEmojis = ["💖", "💗", "💓", "💞", "💕", "💘"];

setInterval(() => {
  if (!heartBg) return;

  const heart = document.createElement("div");
  heart.className = "heart";

  // Random heart emoji
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

  // Random horizontal position
  heart.style.left = Math.random() * 100 + "vw";

  // Depth effect
  const depth = Math.random();

  if (depth < 0.3) {
    // Far away hearts
    heart.style.fontSize = 12 + Math.random() * 8 + "px";
    heart.style.opacity = 0.3;
    heart.style.animationDuration = 8 + Math.random() * 2 + "s";
  } 
  else if (depth < 0.7) {
    // Mid depth
    heart.style.fontSize = 18 + Math.random() * 12 + "px";
    heart.style.opacity = 0.6;
    heart.style.animationDuration = 6 + Math.random() * 2 + "s";
  } 
  else {
    // Close hearts
    heart.style.fontSize = 28 + Math.random() * 20 + "px";
    heart.style.opacity = 0.9;
    heart.style.animationDuration = 4 + Math.random() * 2 + "s";
  }

  heartBg.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}, 350);

// SCATTERED CLICKABLE FLOWERS (SAFE POSITIONS)
function createFlowers() {
  const totalFlowers = 10;
  const placedPositions = []; // to store positions and prevent overlap

  for (let i = 0; i < totalFlowers; i++) {
    const flower = document.createElement("div");
    flower.className = "flower";

    const img = document.createElement("img");
    img.src = "images/pic4.png"; // your transparent rose
    img.style.width = 70 + Math.random() * 60 + "px";
    img.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;

    flower.appendChild(img);

    let x, y;
    let safe = false;
    let attempts = 0;

    while (!safe && attempts < 100) {
      // pick random position near edges
      const side = Math.floor(Math.random() * 4);
      if (side === 0) { x = 5; y = Math.random() * 90; }
      else if (side === 1) { x = 95; y = Math.random() * 90; }
      else if (side === 2) { x = Math.random() * 90; y = 5; }
      else { x = Math.random() * 90; y = 95; }

      safe = true;
      // check distance from all previous flowers
      for (const pos of placedPositions) {
        const dx = x - pos.x;
        const dy = y - pos.y;
        const distance = Math.sqrt(dx*dx + dy*dy);
        if (distance < 15) { // change 15 for more/less spacing
          safe = false;
          break;
        }
      }

      attempts++;
    }

    placedPositions.push({x, y});

    flower.style.left = x + "vw";
    flower.style.top = y + "vh";

    // First flower says Click me
    if (i === 0) {
      const label = document.createElement("div");
      label.className = "flower-label";
      label.textContent = "Click me 🌸";
      flower.appendChild(label);
    }

    // Click event with floating "I love you"
    flower.addEventListener("click", () => {
      const love = document.createElement("div");
      love.className = "love-text";
      love.textContent = "I love you 💖";

      // Random position around the flower
      const randomX = Math.random() * 100;  // percentage inside flower
      const randomY = Math.random() * 60 - 30; // allow above & slightly below

      love.style.left = randomX + "%";
      love.style.top = randomY + "px";

      flower.appendChild(love);

      setTimeout(() => love.remove(), 1500);
    });

    document.body.appendChild(flower);
  }
}

// Run it
createFlowers();