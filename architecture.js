const paths = Array.from(document.querySelectorAll('.routes a'));
const notes = document.querySelectorAll('[data-path]');
const diagram = document.querySelector('.system-map img');
const source = diagram.getAttribute('src');

function selectPath() {
  const current = paths.find(link => link.hash === location.hash) || paths[0];
  const step = current.hash.slice(1);
  for (const link of paths) {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const note of notes) note.hidden = note.dataset.path !== step;
  diagram.src = step === 'all' ? source : source + current.hash;
}
selectPath();
window.addEventListener('hashchange', selectPath);
window.addEventListener('beforeprint', () => { diagram.src = source; });
window.addEventListener('afterprint', selectPath);
