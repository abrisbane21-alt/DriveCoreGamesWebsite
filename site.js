const details = document.querySelector('#game-dialog');
document.querySelector('#show-game').addEventListener('click', () => details.showModal());
document.querySelector('#close-game').addEventListener('click', () => details.close());
details.addEventListener('click', (event) => {
  if (event.target !== details) return;
  const bounds = details.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) details.close();
});
