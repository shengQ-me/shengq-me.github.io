const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit'
});
function updateTime() {
  clock.textContent = format.format(new Date());
}
updateTime();
setInterval(updateTime, 10000);

const control = document.querySelector('.motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function setMotion(paused) {
  document.body.classList.toggle('paused', paused);
  document.body.classList.toggle('playing', !paused);
  control.title = (paused ? 'Play' : 'Pause') + ' sky animation';
  control.setAttribute('aria-label', control.title);
  control.querySelector('path').setAttribute('d', paused ? 'M4 2L14 8L4 14Z' : 'M4 2h3v12H4zm5 0h3v12H9z');
}
control.hidden = false;
setMotion(reduced.matches);
reduced.addEventListener('change', () => setMotion(reduced.matches));
control.onclick = () => setMotion(document.body.classList.contains('playing'));

const cloudImage = new Image();
cloudImage.src = matchMedia('(max-width: 740px)').matches ? 'cumulus1080.webp' : 'cumulus1920.webp';
Promise.allSettled([document.querySelector('.watcher').decode(), cloudImage.decode()])
  .then(() => document.documentElement.classList.remove('loading-sky'));
