document.addEventListener('DOMContentLoaded', () => {
  // Clickable Avatar Toggle
  const avatarToggle = document.getElementById('avatarToggle');
  const chibiSpeechCard = document.getElementById('chibiSpeechCard');

  if (avatarToggle && chibiSpeechCard) {
    avatarToggle.addEventListener('click', () => {
      const isCollapsed = chibiSpeechCard.classList.toggle('collapsed');
      avatarToggle.setAttribute('aria-expanded', String(!isCollapsed));
    });
  }

  // AI / ML Tool Blaster Animation synced to the Chibi Blaster Gun & Robot coordinates
  const arena = document.getElementById('blasterArena');
  const projectileLayer = document.getElementById('projectileLayer');

  const tools = [
    { label: '🐍 Py', color: '#2563eb' },
    { label: '🔥 PT', color: '#ea580c' },
    { label: '🧡 TF', color: '#d97706' },
    { label: '🤗 HF', color: '#ca8a04' },
    { label: '🐳 DK', color: '#0284c7' },
    { label: '🟥 KR', color: '#dc2626' },
    { label: '🌶️ FL', color: '#0f172a' },
    { label: '✨ AI', color: '#7c3aed' }
  ];

  let toolIndex = 0;

  function fireToolOrb(customYOffset = 0) {
    if (!arena || !projectileLayer) return;

    const rect = arena.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const tool = tools[toolIndex % tools.length];
    toolIndex++;

    // Gun barrel tip is at ~33.5% X, ~59% Y of the illustration
    const startX = rect.width * 0.335;
    const startY = rect.height * 0.59;

    // Robot chest/visor target is at ~76% X, ~46% Y of the illustration
    const endX = rect.width * 0.76;
    const endY = rect.height * 0.46 + customYOffset;

    const orb = document.createElement('div');
    orb.className = 'tool-orb';
    orb.textContent = tool.label;
    orb.style.color = tool.color;
    orb.style.left = `${startX}px`;
    orb.style.top = `${startY}px`;
    projectileLayer.appendChild(orb);

    const duration = 1250;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Slight arc trajectory from blaster to floating AI bot
      const currentX = startX + (endX - startX) * progress;
      const arcOffset = Math.sin(progress * Math.PI) * -14;
      const currentY = startY + (endY - startY) * progress + arcOffset;

      orb.style.left = `${currentX}px`;
      orb.style.top = `${currentY}px`;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        orb.remove();
        spawnHitRipple(endX, endY);
      }
    }

    requestAnimationFrame(animate);
  }

  function spawnHitRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'hit-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    projectileLayer.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  // Automatic firing stream
  setInterval(() => {
    const jitter = (Math.random() - 0.5) * 26;
    fireToolOrb(jitter);
  }, 950);

  // Fire burst when user clicks the arena
  if (arena) {
    arena.addEventListener('click', () => {
      fireToolOrb(-16);
      setTimeout(() => fireToolOrb(0), 140);
      setTimeout(() => fireToolOrb(16), 280);
    });
  }
});
