const audio = document.querySelector('#audio');
const tracks = [...document.querySelectorAll('[data-track]')];
let selection = 0;

for (const button of tracks) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const current = ++selection;
    const time = audio.ended ? 0 : audio.currentTime;
    const playing = !audio.paused;
    for (const item of tracks) item.setAttribute('aria-pressed', String(item === button));
    audio.src = './media/' + button.dataset.track + '.wav';
    audio.addEventListener('loadedmetadata', () => {
      if (current === selection) audio.currentTime = Math.min(time, audio.duration);
    }, {once: true});
    audio.load();
    if (playing) audio.play().catch(() => {});
  });
}

document.querySelector('#play').addEventListener('click', event => {
  if (location.protocol === 'file:') {
    event.preventDefault();
    document.querySelector('#local-help').showModal();
  }
});
