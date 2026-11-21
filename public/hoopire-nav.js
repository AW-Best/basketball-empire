(() => {
 const current = document.body.dataset.hpGame;
 const params = new URLSearchParams(location.search);
 const mode = params.get('mode');
 const active = current === 'basketball' ? (mode === 'buzzer-beater' ? 'buzzer' : 'dynasty') : current;
 document.querySelectorAll('[data-hp-link]').forEach(link => {
  if(link.dataset.hpLink === active) link.setAttribute('aria-current','page');
 });
 // Wait for the legacy game's dynamically loaded script before opening a mode.
 if(current === 'basketball' && !params.has('room') && ['buzzer-beater','dynasty-circuit'].includes(mode)){
  const openMode = () => document.querySelector(`[data-game-mode="${mode}"]`)?.click();
  if(window.hoopireArcadeReady) openMode();
  else window.addEventListener('hoopire:arcade-ready', openMode, {once:true});
 }
})();
