// Initialisation après injection du header par include.js.
function initBurger() {
  var nav = document.getElementById('nav-menu');
  if (!nav || nav.dataset.menuInitialized) return;
  nav.dataset.menuInitialized = 'true';
  var burger = document.getElementById('burger');
  var overlay = document.getElementById('nav-overlay');
  var panel = document.createElement('div');
  panel.id = 'dd-panel';
  panel.hidden = true;
  document.body.appendChild(panel);
  var active = null;

  function fermerPanel() {
    panel.hidden = true;
    panel.replaceChildren();
    if (active) {
      active.classList.remove('dd-actif');
      active.setAttribute('aria-expanded', 'false');
    }
    active = null;
  }
  function fermerTout() {
    if (burger) burger.classList.remove('open');
    nav.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    if (burger && overlay) document.body.style.overflow = '';
    fermerPanel();
  }
  if (burger && overlay) {
    burger.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('open');
      burger.classList.toggle('open', ouvert);
      overlay.classList.toggle('open', ouvert);
      document.body.style.overflow = ouvert ? 'hidden' : '';
      if (!ouvert) fermerPanel();
    });
    overlay.addEventListener('click', fermerTout);
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fermerTout); });
  }
  nav.querySelectorAll('.nav-dropdown').forEach(function (dropdown) {
    var btn = dropdown.querySelector('.dropbtn');
    var content = dropdown.querySelector('.dropdown-content');
    if (!btn || !content) return;
    btn.setAttribute('aria-controls', panel.id);
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      if (active === btn) { fermerPanel(); return; }
      fermerPanel();
      Array.from(content.children).forEach(function (child) {
        panel.appendChild(child.cloneNode(true));
      });
      active = btn;
      btn.classList.add('dd-actif');
      btn.setAttribute('aria-expanded', 'true');
      var rect = btn.getBoundingClientRect();
      var width = Math.min(Math.max(rect.width, 190), window.innerWidth - 16);
      panel.style.width = width + 'px';
      panel.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)) + 'px';
      panel.style.top = rect.bottom + 'px';
      panel.style.maxHeight = Math.max(0, window.innerHeight - rect.bottom - 8) + 'px';
      panel.hidden = false;
      var premier = panel.querySelector('summary, a');
      if (premier) premier.focus({preventScroll:true});
    });
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      // Laisser le navigateur suivre le lien avant de retirer le panneau.
      window.setTimeout(fermerTout, 0);
    }
  });
  document.addEventListener('click', function (e) {
    if (active && !panel.contains(e.target) && !active.contains(e.target)) fermerPanel();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var previous = active;
      fermerTout();
      if (previous) previous.focus();
    }
  });
  window.addEventListener('scroll', fermerPanel, {passive:true});
  window.addEventListener('resize', fermerPanel);
  var wrapper = nav.closest('.nav-scroll-wrapper');
  if (wrapper) wrapper.addEventListener('scroll', fermerPanel, {passive:true});
}
document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('nav-menu')) initBurger();
});
