const paths = Array.from(document.querySelectorAll('.routes a'));
const notes = document.querySelectorAll('[data-path]');
const diagram = document.querySelector('.system-map img');
const fullSize = document.querySelectorAll('figure a');
const source = diagram.getAttribute('src');
const overview = diagram.alt;
const descriptions = {
  read: 'The BFF requests summaries from Account and holdings from Portfolio. Each service controls its own Redis cache and database.',
  access: 'Web and mobile clients use the BFF. Partner requests pass directly from the gateway to authorised service endpoints.',
  write: 'Transactions commits ledger entries and an outbox event together, then publishes TransactionPosted to RabbitMQ.',
  deliver: 'RabbitMQ sends independent copies of TransactionPosted to Account, Portfolio, Notification and Monitoring.',
  recover: 'The notification queue retries failed email, SMS or push deliveries while the other services continue processing.'
};

function selectPath() {
  const current = paths.find(link => link.hash === location.hash) || paths[0];
  const step = current.hash.slice(1);
  for (const link of paths) {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const note of notes) note.hidden = note.dataset.path !== step;
  const url = step === 'all' ? source : source + current.hash;
  diagram.alt = descriptions[step] || overview;
  diagram.src = url;
  for (const link of fullSize) link.href = url;
}
selectPath();
document.getElementById('main').classList.add('enhanced');
window.addEventListener('hashchange', selectPath);
window.addEventListener('beforeprint', () => { diagram.src = source; });
window.addEventListener('afterprint', selectPath);
