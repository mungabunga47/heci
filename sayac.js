const openModal = [
  { transform: "scaleY(0) scaleX(0)" },
  { transform: "scaleY(1) scaleX(0.01)", offset: 0.3, easing: "ease-in" },
  { transform: "scaleX(0.01)", offset: 0.3, easing: "ease-out" },
  { transform: "scaleX(1)", offset: 1 }
];

const openModalSettings = {
  duration: 1000,
  iterations: 1,
  easing: "ease-out",
  fill: "both"
};

document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('sayac-panel');
  const overlay = document.getElementById('sayac-overlay');
  const link = document.getElementById('counter-link');
  const counterEl = document.getElementById('modal-counter');

  const closePanel = () => {
    if (!panel) return;
    panel.classList.remove('open');
    panel.style.display = 'none';
    if (overlay) overlay.hidden = true;
  };

  if (panel) {
    panel.classList.remove('open');
    panel.hidden = false;
  }
  if (overlay) overlay.hidden = true;

  if (link && panel) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      panel.style.display = 'block';
      if (overlay) overlay.hidden = false;
      
      panel.animate(openModal, openModalSettings).onfinish = () => {
        panel.classList.add('open');
      };
    });
  }

  document.addEventListener('mousedown', (e) => {
    if (!panel || !panel.classList.contains('open')) return;
    if ((overlay && e.target === overlay) || !panel.contains(e.target)) {
      closePanel();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel && panel.classList.contains('open')) {
      closePanel();
    }
  });

  fetch('counter.php', {
    method: 'POST'
  })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(data => {
      const count = data.count ?? 0;
      if (counterEl) counterEl.textContent = count;
    })
    .catch(() => {
      if (counterEl) counterEl.textContent = '0';
    });
});
