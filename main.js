const menu = document.getElementById('menu');
const links = document.getElementById('links');
const cases = Array.from(document.querySelectorAll('.case'));
const choices = Array.from(document.querySelectorAll('#tabs a'));
const sections = Array.from(links.querySelectorAll('a'));
document.documentElement.classList.add('js');
menu.hidden = false;

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('show', open);
}
menu.onclick = () => toggleMenu(!links.classList.contains('show'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('show')) {
    toggleMenu(false);
    menu.focus();
  }
});

function showCase(index) {
  cases.forEach((panel, i) => {
    panel.hidden = i !== index;
    if (i === index) choices[i].setAttribute('aria-current', 'true');
    else choices[i].removeAttribute('aria-current');
  });
}
function syncCase() {
  const selected = choices.findIndex(a => a.hash === location.hash);
  if (selected < 0) return;
  showCase(selected);
  document.getElementById('architecture').scrollIntoView();
}
showCase(0);
syncCase();
window.addEventListener('hashchange', syncCase);
choices.forEach((link, i) => {
  link.setAttribute('aria-controls', cases[i].id);
  link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    showCase(i);
    history.replaceState(null, '', link.hash);
  });
});
function updateNav() {
  const current = sections.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 150).pop();
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  for (const link of sections) {
    if (atEnd ? link.hash === '#contact' : link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('resize',updateNav);
updateNav();

const jobs = Array.from(document.querySelectorAll('.role-entry'));
let openJobs;
window.addEventListener('beforeprint', () => {
  openJobs = jobs.map(el => el.open);
  jobs.forEach(el => el.open = true);
});
window.addEventListener('afterprint', () => {
  if (openJobs) jobs.forEach((el,i) => el.open = openJobs[i]);
});
