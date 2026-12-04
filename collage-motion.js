(() => {
  const figure = document.querySelector('[data-collage]');
  if (!figure || !window.matchMedia) return;

  const image = figure.querySelector('.hero-image > img');
  const replay = figure.querySelector('.collage-replay');
  const stage = figure.querySelector('.collage-slices');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const parts = [{"file": "stage.png", "kind": "base", "left": 16.3988, "top": 75.9692, "width": 69.5798, "height": 18.9853, "delay": 0, "drift": 0, "turn": 0, "fall": 0}, {"file": "catcher-1.png", "kind": "figure", "left": 31.7873, "top": 19.0736, "width": 12.9142, "height": 71.21, "delay": 116, "drift": -15, "turn": -7, "fall": 0}, {"file": "catcher-2.png", "kind": "figure", "left": 44.792, "top": 18.7421, "width": 11.1943, "height": 71.6319, "delay": 192, "drift": 1, "turn": 6, "fall": 0}, {"file": "catcher-3.png", "kind": "figure", "left": 56.8614, "top": 17.7476, "width": 13.1254, "height": 73.0181, "delay": 272, "drift": 14, "turn": 8, "fall": 0}, {"file": "kernel-24.png", "kind": "kernel", "left": 56.107, "top": 13.1972, "width": 7.0907, "height": 5.8764, "delay": 514, "drift": -50, "turn": 24, "fall": -175}, {"file": "kernel-25.png", "kind": "kernel", "left": 58.7019, "top": 14.4026, "width": 7.9356, "height": 6.6901, "delay": 544, "drift": -22, "turn": -29, "fall": -182}, {"file": "kernel-26.png", "kind": "kernel", "left": 52.1845, "top": 14.8546, "width": 8.8408, "height": 6.238, "delay": 574, "drift": 26, "turn": 14, "fall": -185}, {"file": "kernel-27.png", "kind": "kernel", "left": 47.2059, "top": 14.4026, "width": 7.2718, "height": 8.1064, "delay": 603, "drift": -32, "turn": -39, "fall": -182}, {"file": "kernel-28.png", "kind": "kernel", "left": 37.8823, "top": 12.504, "width": 7.6942, "height": 7.2928, "delay": 633, "drift": 22, "turn": 4, "fall": -171}, {"file": "kernel-29.png", "kind": "kernel", "left": 43.2833, "top": 13.5588, "width": 6.1855, "height": 8.4078, "delay": 522, "drift": 47, "turn": 47, "fall": -177}, {"file": "kernel-30.png", "kind": "kernel", "left": 33.0244, "top": 12.0822, "width": 8.6296, "height": 8.1366, "delay": 552, "drift": -4, "turn": -6, "fall": -169}, {"file": "kernel-31.png", "kind": "kernel", "left": 27.3216, "top": 14.1012, "width": 7.8451, "height": 4.6409, "delay": 582, "drift": 44, "turn": 37, "fall": -181}, {"file": "kernel-32.png", "kind": "kernel", "left": 29.7355, "top": 16.7833, "width": 6.5175, "height": 5.7257, "delay": 611, "drift": 75, "turn": -16, "fall": -197}, {"file": "kernel-33.png", "kind": "miss", "left": 74.0602, "top": 84.5578, "width": 6.5175, "height": 5.7257, "delay": 620, "drift": -55, "turn": -46, "fall": -510}, {"file": "kernel-34.png", "kind": "kernel", "left": 51.7319, "top": 12.0822, "width": 6.9701, "height": 7.1722, "delay": 530, "drift": -6, "turn": -26, "fall": -169}, {"file": "kernel-35.png", "kind": "kernel", "left": 27.3216, "top": 87.4207, "width": 4.526, "height": 4.671, "delay": 624, "drift": 82, "turn": 17, "fall": -395}, {"file": "kernel-36.png", "kind": "kernel", "left": 74.0602, "top": 16.6627, "width": 3.5001, "height": 3.1341, "delay": 590, "drift": -84, "turn": -36, "fall": -196}, {"file": "kernel-37.png", "kind": "kernel", "left": 23.2482, "top": 3.4032, "width": 6.2459, "height": 5.0326, "delay": 619, "drift": 54, "turn": 7, "fall": -117}, {"file": "kernel-38.png", "kind": "kernel", "left": 74.9956, "top": 56.2607, "width": 6.0045, "height": 7.4133, "delay": 573, "drift": -18, "turn": -46, "fall": -395}, {"file": "kernel-39.png", "kind": "kernel", "left": 57.0122, "top": 12.0822, "width": 8.9615, "height": 9.4625, "delay": 538, "drift": -54, "turn": -3, "fall": -169}, {"file": "kernel-40.png", "kind": "kernel", "left": 25.6621, "top": 16.271, "width": 7.2718, "height": 4.9723, "delay": 568, "drift": 48, "turn": 40, "fall": -194}, {"file": "kernel-41.png", "kind": "kernel", "left": 63.4392, "top": 4.699, "width": 5.5821, "height": 4.7614, "delay": 598, "drift": 6, "turn": -13, "fall": -125}, {"file": "kernel-42.png", "kind": "kernel", "left": 66.2453, "top": 25.7034, "width": 4.9786, "height": 3.8875, "delay": 627, "drift": -69, "turn": 30, "fall": -250}, {"file": "kernel-43.png", "kind": "kernel", "left": 22.1016, "top": 15.6683, "width": 11.6771, "height": 7.8051, "delay": 517, "drift": 50, "turn": -23, "fall": -190}, {"file": "kernel-44.png", "kind": "kernel", "left": 41.835, "top": 11.389, "width": 7.6339, "height": 7.0818, "delay": 546, "drift": 49, "turn": 20, "fall": -164}, {"file": "kernel-47.png", "kind": "kernel", "left": 22.1016, "top": 47.22, "width": 5.0993, "height": 6.6599, "delay": 699, "drift": 92, "turn": -43, "fall": -378}, {"file": "kernel-48.png", "kind": "kernel", "left": 64.4349, "top": 43.4832, "width": 4.4355, "height": 5.786, "delay": 525, "drift": -65, "turn": 0, "fall": -356}, {"file": "kernel-4.png", "kind": "kernel", "left": 40.2358, "top": 34.8344, "width": 3.6812, "height": 5.1532, "delay": 622, "drift": 21, "turn": 28, "fall": -305}];
  let settleTimer, finishTimer, observer, platesReady;

  function finish() {
    clearTimeout(settleTimer);
    clearTimeout(finishTimer);
    figure.classList.remove('collage-playing', 'collage-settled');
  }

  function play() {
    if (reduced.matches || !image.naturalWidth || document.hidden) return;
    finish();
    void stage.offsetWidth;
    figure.classList.add('collage-playing');
    settleTimer = setTimeout(() => figure.classList.add('collage-settled'), 1250);
    finishTimer = setTimeout(finish, 1420);
  }

  function preparePlates() {
    platesReady ||= Promise.all(parts.map(async (part) => {
      const plate = new Image();
      plate.alt = '';
      plate.className = 'collage-slice collage-slice--' + part.kind;
      for (const prop of ['left', 'top', 'width', 'height']) {
        plate.style[prop] = part[prop] + '%';
      }
      plate.style.setProperty('--delay', part.delay + 'ms');
      plate.style.setProperty('--drift', part.drift + '%');
      plate.style.setProperty('--turn', part.turn + 'deg');
      plate.style.setProperty('--fall', part.fall + '%');
      const loaded = new Promise((resolve, reject) => {
        plate.onload = resolve;
        plate.onerror = reject;
      });
      plate.src = 'popcorn-motion/' + part.file;
      await loaded;
      if (plate.decode) await plate.decode();
      return plate;
    })).then((plates) => stage.replaceChildren(...plates));
    return platesReady;
  }

  async function ready(autoplay) {
    if (reduced.matches || !image.naturalWidth) return;
    try {
      if (image.decode) await image.decode();
      await preparePlates();
    } catch { return; }
    if (reduced.matches) return;
    replay.hidden = false;
    if (!autoplay) return;
    if (!('IntersectionObserver' in window)) { play(); return; }
    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .45) return;
      observer.disconnect();
      play();
    }, { threshold: .45 });
    observer.observe(image);
  }

  replay.addEventListener('click', () => {
    const art = image.getBoundingClientRect();
    const viewport = window.innerHeight;
    if (art.top < 0 || art.bottom > viewport) {
      image.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    play();
  });
  reduced.addEventListener?.('change', () => {
    observer?.disconnect();
    finish();
    replay.hidden = true;
    if (!reduced.matches) ready(false);
  });

  if (image.complete) ready(true);
  else image.addEventListener('load', () => ready(true), { once: true });
})();
