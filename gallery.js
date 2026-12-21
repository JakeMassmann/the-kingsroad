const strip = document.querySelector('.strip');
const shots = [...strip.querySelectorAll('img')];
const [back, next] = document.querySelectorAll('.gallery button');
const dialog = document.querySelector('dialog');
const enlarged = dialog.querySelector('img');
const [closeButton, previousImage, nextImage] = dialog.querySelectorAll('button');
let current = 0;

function updateControls() {
  back.disabled = strip.scrollLeft < 2;
  next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
}

function scrollGallery(direction) {
  const stride = shots[1].offsetLeft - shots[0].offsetLeft;
  strip.scrollBy({left: direction * stride});
}
back.onclick = () => scrollGallery(-1);
next.onclick = () => scrollGallery(1);
strip.addEventListener('scroll', updateControls);
new ResizeObserver(updateControls).observe(strip);
updateControls();

function show(index) {
  current = (index + shots.length) % shots.length;
  enlarged.src = shots[current].src;
  enlarged.alt = shots[current].alt;
  dialog.querySelector('output').value = (current + 1) + ' / ' + shots.length;
}
shots.forEach((image, index) => {
  image.parentElement.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  };
});
closeButton.onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
previousImage.onclick = () => show(current - 1);
nextImage.onclick = () => show(current + 1);
dialog.onkeydown = event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
};
let startX;
enlarged.ontouchstart = event => { startX = event.touches[0].clientX; };
enlarged.ontouchend = event => {
  const distance = startX - event.changedTouches[0].clientX;
  if (Math.abs(distance) > 50) show(current + Math.sign(distance));
};
