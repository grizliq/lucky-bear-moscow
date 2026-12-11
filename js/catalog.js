const slider = document.querySelector('#legacy-games-slider');
const toggle = document.querySelector('.legacy-games__pause');
if (slider && toggle) {
  const label = toggle.querySelector('.legacy-games__pause-label');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const paused = slider.dataset.paused !== 'true';
    slider.dataset.paused = String(paused);
    label.textContent = paused ? 'Продолжить' : 'Пауза';
  });
}
const address = document.querySelector('#address-check');
const addressLink = document.querySelector('[data-open-address]');
if (address && addressLink) addressLink.addEventListener('click', () => { address.open = true; });
