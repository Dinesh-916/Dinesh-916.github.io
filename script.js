document.addEventListener("DOMContentLoaded", () => {
  // Interactive Avatar Toggle for Chibi Bio Card
  const avatarToggle = document.getElementById("avatarToggle");
  const chibiCard = document.getElementById("chibiCard");

  if (avatarToggle && chibiCard) {
    avatarToggle.addEventListener("click", () => {
      chibiCard.classList.toggle("collapsed");
    });
  }

  // Animated AI / ML Tool Blaster Loop
  const lane = document.getElementById("projectileLane");
  const aiBot = document.getElementById("aiBot");

  const tools = [
    { label: "🐍 Python", offset: -12 },
    { label: "🔥 PyTorch", offset: 14 },
    { label: "🧡 TensorFlow", offset: -22 },
    { label: "🤗 Hugging Face", offset: 6 },
    { label: "🐳 Docker", offset: -6 },
    { label: "🟥 Keras", offset: 18 },
    { label: "🌶️ Flask", offset: -16 },
    { label: "✨ AI / LLM", offset: 2 }
  ];

  let idx = 0;

  function fireToolOrb() {
    if (!lane) return;
    const item = tools[idx % tools.length];
    idx++;

    const orb = document.createElement("div");
    orb.className = "tool-orb";
    orb.textContent = item.label;
    orb.style.top = `calc(50% + ${item.offset}px)`;

    lane.appendChild(orb);

    setTimeout(() => {
      if (aiBot) {
        aiBot.classList.add("hit");
        setTimeout(() => aiBot.classList.remove("hit"), 220);
      }
    }, 1950);

    setTimeout(() => {
      orb.remove();
    }, 2450);
  }

  // Fire continuously and also on click
  fireToolOrb();
  setInterval(fireToolOrb, 1100);

  const arenaStage = document.getElementById("arenaStage");
  if (arenaStage) {
    arenaStage.addEventListener("click", fireToolOrb);
  }
});
