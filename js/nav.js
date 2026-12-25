const links = document.querySelectorAll('.links a');
const pill = document.querySelector('.pill');

function activate(link) {
  links.forEach(a => a.classList.toggle('on', a === link));
  pill.style.width = link.offsetWidth + 'px';
  pill.style.transform = `translateX(${link.offsetLeft}px)`;
}
function movePill(link) {
  pill.style.width = link.offsetWidth + 'px';
  pill.style.transform = `translateX(${link.offsetLeft}px)`;
}

links.forEach(link => {
  link.addEventListener('pointerenter', () => movePill(link));
  link.addEventListener('pointerleave', () => {
    const current = document.querySelector('.links a.on');
    movePill(current);
  });
});

links.forEach(a => a.addEventListener('click', () => activate(a)));
activate(links[0]);   // Home is active on load

function refresh() {
  const current = document.querySelector('.links a.on');
  if (current) activate(current);
}
window.addEventListener('resize', refresh);
document.fonts.ready.then(refresh);