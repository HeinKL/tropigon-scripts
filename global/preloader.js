(function () {

  // ── INITIAL STATE ─────────────────────────────────────
  document.body.classList.add('is-loading');

  gsap.set('#block-1, #block-2, #block-3, #block-4, #block-5, #block-6', {
    opacity: 0,
  });

  // ── TIMELINE ──────────────────────────────────────────
  const tl = gsap.timeline({ delay: 0.8 });

  // All blocks fade in together
  tl.to('#block-1, #block-2, #block-3, #block-4, #block-5, #block-6', {
    opacity: 1,
    duration: 1,
    ease: 'power2.out',
  }, '-=0.9')

  // Blocks 1, 2, 3, 5 change color one by one
  .to('#block-1', { backgroundColor: '#F9F7F4', borderColor: '#F9F7F4', duration: 0.35, ease: 'power2.inOut' })
  .to('#block-2', { backgroundColor: '#F9F7F4', borderColor: '#F9F7F4', duration: 0.35, ease: 'power2.inOut' }, '-=0.2')
  .to('#block-3', { backgroundColor: '#F9F7F4', borderColor: '#F9F7F4', duration: 0.35, ease: 'power2.inOut' }, '-=0.2')
  .to('#block-5', { backgroundColor: '#F9F7F4', borderColor: '#F9F7F4', duration: 0.35, ease: 'power2.inOut' }, '-=0.2')

  // Hold
  .to({}, { duration: 0.4 })

  // Zoom out preloader
  .to('#preloader', {
    scale: 1.5,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.inOut',
    transformOrigin: '50% 50%',
    onComplete: onPreloaderComplete,
  });

  // ── ON COMPLETE ───────────────────────────────────────
  function onPreloaderComplete() {
    const preloader = document.getElementById('preloader');
    preloader.style.display = 'none';
    document.body.classList.remove('is-loading');
  }

  // ── RESET FUNCTION ────────────────────────────────────
  function resetPreloader() {
    const preloader = document.getElementById('preloader');
    preloader.style.display = 'block';
    preloader.style.opacity = '1';
    preloader.style.transform = 'scale(1)';

    gsap.set('#block-1, #block-2, #block-3, #block-4, #block-5, #block-6', {
      opacity: 1,
      borderColor: '#333333',
      backgroundColor: '#1B1B1B',
    });

    document.body.classList.add('is-loading');
    tl.restart();
  }

  // ── BACK NAVIGATION (bfcache) ─────────────────────────
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) resetPreloader();
  });

})();