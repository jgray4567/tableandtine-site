// All answers are in the HTML. Filtering stays on the device and works without a network request.
const search = document.querySelector('.search');
const field = search?.querySelector('input');
const clearSearch = search?.querySelector('button');
const answers = Array.from(document.querySelectorAll('main details'));
const sections = Array.from(document.querySelectorAll('main section'));
const aliases = {
  'import-link': 'website web page url safari download',
  'original-pages': 'handwritten recipe cards photo scanner handwriting',
  'meal-plan': 'groceries grocery list',
  'use-it-up': 'pantry leftovers leftover ingredients',
  'restore': 'transfer recipes to new phone iphone backup icloud',
  'adapt': 'dietary preferences substitutions substitute ingredients swaps dairy free',
  'voice': 'voice control commands cooking',
  'scale': 'scale portions adjust units',
  'photo': 'ai photo picture image',
  'share-options': 'privacy private notes'
};
const words = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ')
  .replace(/\bback up\b/g, 'backup').trim();
const index = answers.map(answer => words([
  answer.textContent, answer.closest('section').querySelector('h2').textContent, aliases[answer.id]
].join(' ')));

function filterAnswers() {
  const query = words(field.value).split(' ').filter(Boolean);
  const keywords = query.filter(term => !/^(a|an|the|in|on|do|does|i|my|to|how|can|what|is|of)$/.test(term));
  const terms = keywords.length ? keywords : query;
  let count = 0;
  answers.forEach((answer, i) => {
    answer.hidden = !terms.every(term => index[i].includes(term));
    if (!answer.hidden) count++;
  });
  sections.forEach(section => {
    section.hidden = !section.querySelector('details:not([hidden])');
  });
  clearSearch.disabled = !field.value;
  search.querySelector('[role="status"]').textContent = !terms.length ? '' :
    count ? count + (count === 1 ? ' matching question' : ' matching questions') :
    'No matches. Try a shorter search or email support above.';
}

function resetSearch() {
  field.value = '';
  filterAnswers();
}

function openAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer?.tagName !== 'DETAILS') return;
  if (field && answer.hidden) resetSearch();
  answer.open = true;
  answer.scrollIntoView({block:'start'});
}

if (field) {
  search.hidden = false;
  field.addEventListener('input', filterAnswers);
  clearSearch.addEventListener('click', () => { resetSearch(); field.focus(); });
  filterAnswers();
}
window.addEventListener('hashchange', openAnswer);
openAnswer();
