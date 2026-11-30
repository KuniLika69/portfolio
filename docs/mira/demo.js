const demo = document.querySelector('.demo');
const presets = [...demo.querySelectorAll('[data-preset]')];
const status = demo.querySelector('.demo-status');
const signalButton = demo.querySelector('.signal-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const animationDuration = 2_800;
let animationFrame;

const descriptions = {
  wide: 'Общий план показывает фигуру целиком.',
  close: 'Крупный план приближает лицо и оставляет видимым индикатор сигнала.',
};

for (const button of presets) {
  button.addEventListener('click', () => {
    demo.dataset.shot = button.dataset.preset;
    for (const preset of presets) {
      preset.setAttribute('aria-pressed', String(preset === button));
    }
    status.textContent = descriptions[button.dataset.preset];
  });
}

signalButton.addEventListener('click', () => {
  window.cancelAnimationFrame(animationFrame);
  status.textContent = 'Открытие рта меняется вместе с искусственным сигналом.';
  if (reducedMotion.matches) {
    demo.style.setProperty('--level', '0.72');
    return;
  }

  const start = performance.now();
  function draw(now) {
    const elapsed = now - start;
    if (elapsed >= animationDuration) {
      demo.style.removeProperty('--level');
      return;
    }
    const syllable = Math.sin(elapsed / 113) ** 2;
    const accent = 0.6 + 0.4 * Math.sin(elapsed / 381) ** 2;
    const gain = Math.min(elapsed / 120, 1, (animationDuration - elapsed) / 220);
    demo.style.setProperty('--level', (0.26 + 0.74 * syllable * accent * gain).toFixed(3));
    animationFrame = window.requestAnimationFrame(draw);
  }
  animationFrame = window.requestAnimationFrame(draw);
});
