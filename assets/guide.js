// Every screenshot is also a plain link for readers without dialog support.
const viewer = document.querySelector('#screenshot');
if (viewer && typeof viewer.showModal === 'function') {
  const full = viewer.querySelector('#full');
  const photo = viewer.querySelector('img');
  for (const link of document.querySelectorAll('.shot, .inline-zoom')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photo.alt = (link.querySelector('img') || document.querySelector('.shot img')).alt;
      full.href = photo.src = link.href;
      viewer.showModal();
    });
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => photo.removeAttribute('src'));
}

if ('IntersectionObserver' in window) {
  const links = Array.from(document.querySelectorAll('.contents a'));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }
  }, {rootMargin:'-12% 0px -62% 0px'});
  for (const section of document.querySelectorAll('.tutorial')) observer.observe(section);
}
