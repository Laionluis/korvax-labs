const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.case')];
filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const category = button.dataset.filter;
  for (const option of filters.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const card of cards) card.hidden = Boolean(category && card.dataset.category !== category);
  const count = cards.filter((card) => !card.hidden).length;
  document.querySelector('#case-count').textContent = `${count} projetos exibidos.`;
});
const form = document.querySelector('#brief');
form.hidden = false;
document.querySelector('#contact-fallback').hidden = true;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const project = form.elements.project.value.trim();
  if (!name || !project) {
    (name ? form.elements.project : form.elements.name).focus();
    return;
  }
  const message = `Olá, Korvax Labs! Quero conversar sobre um projeto.\n\nNome ou empresa: ${name}\nO que preciso: ${project}`;
  const url = new URL(form.action);
  url.searchParams.set('text', message);
  window.location.assign(url);
});

const corePanel = document.querySelector('.core-panel');
const motionToggle = corePanel.querySelector('.motion-toggle');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncMotionControl() {
  motionToggle.hidden = motionPreference.matches;
  corePanel.classList.toggle('motion-ready', !motionPreference.matches);
}
motionToggle.addEventListener('click', () => {
  const paused = corePanel.classList.toggle('is-paused');
  motionToggle.textContent = paused ? 'Retomar animação' : 'Pausar animação';
});
syncMotionControl();
motionPreference.addEventListener('change', syncMotionControl);
