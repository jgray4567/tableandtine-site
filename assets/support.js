// Open linked FAQ answers, including after Back or Forward navigation.
function openAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer && answer.tagName === 'DETAILS') {
    answer.open = true;
    answer.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', openAnswer);
openAnswer();
