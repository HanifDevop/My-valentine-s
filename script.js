const yesLabels = [
  "Yes 💖",
  "Yes but shy 🥹",
  "Obviously yes 😌",
  "Okay fine YES 😭",
  "Yes please 💕",
  "Absolutely! 💘",
  "You win, yes 😅",
  "YES x100 💗",
];

const buttonArea = document.getElementById("buttonArea");
const noButton = document.getElementById("noButton");
const floatingHearts = document.getElementById("floatingHearts");

const pickLabel = () => yesLabels[Math.floor(Math.random() * yesLabels.length)];

const spawnYesButton = () => {
  const newButton = document.createElement("button");
  newButton.className = "btn yes spawned";
  newButton.textContent = pickLabel();
  newButton.addEventListener("click", celebrate);

  const areaRect = buttonArea.getBoundingClientRect();
  const maxX = areaRect.width - 160;
  const maxY = areaRect.height - 52;

  const x = Math.max(0, Math.random() * maxX);
  const y = Math.max(0, Math.random() * maxY);

  newButton.style.left = `${x}px`;
  newButton.style.top = `${y}px`;

  buttonArea.appendChild(newButton);
};

const celebrate = () => {
  document.body.innerHTML = `
    <main class="page">
      <section class="card success">
        <h2>YAY!! I knew it 🥰</h2>
        <p>Happy Valentine’s Day 💘</p>
      </section>
      <div class="floating-hearts" id="floatingHearts"></div>
    </main>
  `;

  const heartsLayer = document.getElementById("floatingHearts");
  for (let i = 0; i < 18; i += 1) {
    setTimeout(() => spawnFloatingHeart(heartsLayer), i * 120);
  }
};

const spawnFloatingHeart = (layer = floatingHearts) => {
  const heart = document.createElement("div");
  heart.className = "float-heart";
  heart.textContent = ["💖", "💘", "💗", "💞", "💕"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = `${Math.random() * 100}%`;
  heart.style.bottom = `${Math.random() * 10}%`;
  heart.style.fontSize = `${16 + Math.random() * 18}px`;

  layer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
};

noButton.addEventListener("click", () => {
  spawnYesButton();
});

buttonArea.querySelector("[data-yes]").addEventListener("click", celebrate);
