// Nav scrolled state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Hero video autoplay fallback
const video = document.getElementById('heroVideo');
if (video) {
  const tryPlay = () => video.play().catch(() => {});
  tryPlay();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
  window.addEventListener('pointerdown', tryPlay, { once: true });
}
