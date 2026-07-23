/* ============================================================
   CEM — Comunidade Evangélica Missionária
   script.js
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Ano dinâmico no rodapé ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar: fundo sólido ao rolar ---------- */
  var navbar = document.getElementById('navbar');
  function updateNavbarState() {
    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }
  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState, { passive: true });

  /* ---------- Menu hambúrguer (mobile) ---------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  function closeMenu() {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em um link (comportamento esperado em mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Fecha o menu ao pressionar "Esc"
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Animações ao rolar a página (scroll reveal) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: exibe tudo imediatamente caso IntersectionObserver não esteja disponível
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Links de navegação: destaca item ativo (opcional, melhora UX) ---------- */
  var sections = document.querySelectorAll('main section[id], .hero[id]');
  var navLinks = document.querySelectorAll('.navbar__link[href^="#"]');

  function setActiveLink() {
    var scrollPos = window.scrollY + 140;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.navbar__link[href="#' + id + '"]');
      if (!link) return;

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (l) { l.classList.remove('is-active'); });
        link.classList.add('is-active');
      }
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ---------- Nota para futuras integrações ----------
     O botão "Saiba mais" do Yakissoba Missionário aponta para
     a seção de contato (#contato). Quando houver uma página ou
     modal dedicado ao evento, basta atualizar o atributo href
     do botão em index.html.
  ------------------------------------------------------ */
})();