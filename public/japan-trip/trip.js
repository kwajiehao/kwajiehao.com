const lightbox = document.querySelector('dialog');
const large = lightbox.querySelector('img');
const caption = lightbox.querySelector('p');
document.querySelectorAll('.photo').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    large.src = image.currentSrc || image.src;
    large.alt = image.alt;
    caption.textContent = image.alt;
    lightbox.showModal();
  });
});
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  }
});


// Schedule links reveal the transfer steps they point to.
function revealTransfer() {
  const transfer = document.getElementById(location.hash.slice(1));
  if (transfer?.matches('.travel-day')) transfer.open = true;
}
window.addEventListener('hashchange', revealTransfer);
revealTransfer();
