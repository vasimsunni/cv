const root = document.documentElement;
const theme = document.getElementById('theme');
const menu = document.getElementById('menu');
const nav = document.getElementById('links');
const tabs = document.getElementById('tabs');
const cases = Array.from(document.querySelectorAll('.case'));
const jobs = Array.from(document.querySelectorAll('.role-entry'));
root.classList.add('js');
jobs.forEach((entry,i) => entry.open = i === 0);
theme.hidden = menu.hidden = false;
function setTheme(value) {
  root.dataset.theme = value === 'light' ? 'light' : 'dark';
  theme.setAttribute('aria-label', 'Switch to ' + (value === 'light' ? 'dark' : 'light') + ' theme');
}
try { setTheme(localStorage.getItem('cv-theme')); } catch {}
theme.onclick = () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  try {localStorage.setItem('cv-theme', root.dataset.theme);} catch {}
};
function toggleMenu(show) {
  menu.setAttribute('aria-expanded', String(show));
  nav.classList.toggle('show',show);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('show'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('show')) {toggleMenu(false);menu.focus();}
});
const items = Array.from(nav.querySelectorAll('a'));
const updateNav = () => {
  const current = items.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 145).pop();
  for (const a of items) {
    if (a===current) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    a.classList.toggle('active',a===current);
  }
};
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();
function showCase(index) {
  cases.forEach((panel, i) => {
    panel.hidden = i !== index;
    tabs.children[i].setAttribute('aria-pressed', String(i===index));
  });
}
tabs.setAttribute('role','group');
cases.forEach((panel,i) => {
  const button = document.createElement('button');
  button.textContent = panel.dataset.label;
  button.setAttribute('aria-controls',panel.id);
  button.onclick = () => showCase(i);
  tabs.append(button);
});
const followCase = () => {
  const i = cases.findIndex(c => '#'+c.id===location.hash);
  if (i!==-1) {showCase(i);cases[i].scrollIntoView();}
};
showCase(0);
followCase();
window.addEventListener('hashchange',followCase);
let openJobs;
window.addEventListener('beforeprint', () => {
  openJobs = jobs.map(el=>el.open);
  jobs.forEach(el=>el.open=true);
});
window.addEventListener('afterprint', () => {
  if (openJobs) jobs.forEach((el,i)=>el.open=openJobs[i]);
});
