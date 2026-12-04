const works = [...document.querySelectorAll('.work')];
const viewer = document.querySelector('dialog');
const viewerImage = viewer.querySelector('img');
let activeWork = 0;
let opener;

function showWork(index) {
  activeWork = (index + works.length) % works.length;
  const sourceImage = works[activeWork].querySelector('img');
  viewerImage.src = sourceImage.dataset.fullSrc || sourceImage.src;
  viewerImage.alt = sourceImage.alt;
}

works.forEach((work, index) => {
  work.addEventListener('click', () => {
    opener = work;
    showWork(index);
    viewer.showModal();
  });
});

document.querySelector('#previous').addEventListener('click', () => showWork(activeWork - 1));
document.querySelector('#next').addEventListener('click', () => showWork(activeWork + 1));
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showWork(activeWork - 1);
  if (event.key === 'ArrowRight') showWork(activeWork + 1);
});
viewer.addEventListener('click', (event) => {
  const bounds = viewer.getBoundingClientRect();
  if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
});

const more = document.querySelector('#archive-more');
if (more) {
  const pageSize = 16;
  const status = document.querySelector('#archive-status');
  let visible = Math.min(pageSize, works.length);

  function updateArchive() {
    works.forEach((work, index) => { work.hidden = index >= visible; });
    more.hidden = visible >= works.length;
    status.textContent = `${visible} из ${works.length}`;
  }

  more.addEventListener('click', () => {
    const firstNewWork = works[visible];
    visible = Math.min(visible + pageSize, works.length);
    updateArchive();
    firstNewWork.focus();
  });
  updateArchive();
}
