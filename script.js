const counters = document.querySelectorAll('.metric-number');
const priceRows = [...document.querySelectorAll('.board-row[data-metal]')];
const metalSelect = document.querySelector('#metal-select');
const weightInput = document.querySelector('#weight-input');
const estimateResult = document.querySelector('#estimate-result');
const quoteForm = document.querySelector('#quote-form');

const formatCurrency = (value) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);

const animateCounter = (element) => {
  const target = Number(element.dataset.target || 0);
  const duration = 1200;
  const start = performance.now();
const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} €/kg`;

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    element.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  };
const metals = priceRows.map((row) => ({
  id: row.dataset.metal,
  label: row.querySelector('span')?.textContent.trim() || row.dataset.metal,
  price: Number(row.dataset.price || 0),
}));

  requestAnimationFrame(step);
const fillMetalOptions = () => {
  if (!metalSelect) return;

  metalSelect.innerHTML = metals
    .map((metal) => `<option value="${metal.id}">${metal.label} — ${formatPrice(metal.price)}</option>`)
    .join('');
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
const updateEstimate = () => {
  if (!metalSelect || !weightInput || !estimateResult) return;

counters.forEach((counter) => observer.observe(counter));
  const selectedMetal = metals.find((metal) => metal.id === metalSelect.value) || metals[0];
  const weight = Number(weightInput.value || 0);
  const total = Math.max(weight, 0) * (selectedMetal?.price || 0);

const quoteForm = document.querySelector('#quote-form');
  estimateResult.textContent = formatCurrency(total);
};

fillMetalOptions();
updateEstimate();

metalSelect?.addEventListener('change', updateEstimate);
weightInput?.addEventListener('input', updateEstimate);

if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const recipient = quoteForm.dataset.recipient || '';
    const subject = 'Nouvelle demande de devis - RecyclagePro';
    const subject = 'Nouvelle demande - RecyclagePro';
    const body = [
      `Structure: ${formData.get('structure') || ''}`,
      `Nom / société: ${formData.get('structure') || ''}`,
      `Ville: ${formData.get('ville') || ''}`,
      `Email: ${formData.get('email') || ''}`,
      `Activité: ${formData.get('activite') || ''}`,
      `Demande: ${formData.get('activite') || ''}`,
      '',
      'Message:',
      `${formData.get('message') || ''}`,
    ].join('\n');

    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
