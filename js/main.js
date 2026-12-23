/* Carrousel : défilement, vignettes, glisser à la souris, plein écran. */
const $ = s => document.querySelector(s),
  track = $('#track'),
  slides = [...track.children],
  n = slides.length,
  thumbs = $('#thumbs'),
  lb = $('#lb'),
  cap = $('#cap');
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches,
  B = RM ? 'auto' : 'smooth';
let i = -1,
  li = 0,
  moved = false,
  drag = null,
  bk = 0,
  raf = 0;
const im = k => slides[k].querySelector('img');
slides.forEach((s, k) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Photo ' + (k + 1));
  b.onclick = () => go(k);
  thumbs.append(b);
  im(k).onclick = () => {
    if (moved) return;
    if (k !== i) go(k);
    else {
      lbShow(k);
      lb.showModal();
    }
  };
});

function pad() {
  const c = track.clientWidth;
  track.style.paddingLeft = Math.max(0, (c - slides[0].offsetWidth) / 2) + 'px';
  track.style.paddingRight = Math.max(0, (c - slides[n - 1].offsetWidth) / 2) + 'px';
}
const left = k => slides[k].offsetLeft - (track.clientWidth - slides[k].offsetWidth) / 2;

function show(k) {
  const first = i < 0;
  i = k;
  const t = slides[k].dataset.cap;
  if (first || RM) cap.textContent = t;
  else {
    cap.style.opacity = 0;
    setTimeout(() => {
      cap.textContent = t;
      cap.style.opacity = 1;
    }, 180);
  }
  $('#count').textContent = (k + 1) + ' / ' + n;
  [...thumbs.children].forEach((b, j) => {
    b.classList.toggle('on', j === k);
    b.setAttribute('aria-current', j === k);
  });
}

function fx() {
  raf = 0;
  const c = track.scrollLeft + track.clientWidth / 2;
  let best = 0,
    bd = 1e9;
  slides.forEach((s, k) => {
    const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c);
    if (d < bd) {
      bd = d;
      best = k;
    }
    s.style.setProperty('--d', Math.min(1, d / (track.clientWidth * .6)).toFixed(3));
  });
  if (best !== i) show(best);
}

function go(k) {
  k = (k + n) % n;
  track.scrollTo({
    left: left(k),
    behavior: B
  });
}
track.addEventListener('scroll', () => {
  if (!raf) raf = requestAnimationFrame(fx);
}, {
  passive: true
});
$('#prev').onclick = () => go(i - 1);
$('#next').onclick = () => go(i + 1);
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    go(i - 1);
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    go(i + 1);
  }
});
track.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button) return;
  drag = {
    x: e.clientX,
    s: track.scrollLeft,
    i
  };
  moved = false;
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) {
    moved = true;
    track.classList.add('drag');
  }
  if (moved) track.scrollLeft = drag.s - dx;
});
addEventListener('pointerup', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x,
    d = drag;
  drag = null;
  if (!moved) return;
  track.classList.remove('drag');
  let t = i !== d.i ? i : (Math.abs(dx) > 40 ? Math.max(0, Math.min(n - 1, d.i + (dx < 0 ? 1 : -1))) : i);
  go(t);
  setTimeout(() => moved = false, 0);
});
addEventListener('resize', () => {
  pad();
  track.scrollTo({
    left: left(i),
    behavior: 'auto'
  });
});

function lbShow(k) {
  li = (k + n) % n;
  $('#lbimg').src = im(li).src;
  $('#lbimg').alt = im(li).alt;
  $('#lbcap').textContent = slides[li].dataset.cap + '  (' + (li + 1) + '/' + n + ')';
}
$('#lbx').onclick = () => lb.close();
$('#lbp').onclick = () => lbShow(li - 1);
$('#lbn').onclick = () => lbShow(li + 1);
lb.addEventListener('close', () => go(li));
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') lbShow(li - 1);
  if (e.key === 'ArrowRight') lbShow(li + 1);
});
let sx = 0;
lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, {
  passive: true
});
lb.addEventListener('touchend', e => {
  const d = e.changedTouches[0].clientX - sx;
  if (Math.abs(d) > 50) lbShow(li + (d < 0 ? 1 : -1));
});
pad();
track.scrollLeft = 0;
fx();
