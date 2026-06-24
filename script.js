/* =============================================
   InfoMargem — script.js
   - Menu mobile (hamburguer)
   - Controle de som do vídeo
   - Scroll suave e active states
============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ──────────────────────────────────────────
     MENU MOBILE — Hamburguer
  ────────────────────────────────────────── */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav   = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    function getHeaderHeight() {
      return document.querySelector('.site-header').offsetHeight + 'px';
    }

    navToggle.addEventListener('click', function () {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      if (isOpen) {
        siteNav.style.top = getHeaderHeight();
      }
    });

    // Fecha o menu ao clicar em um link
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });

    // Fecha ao clicar fora do menu
    document.addEventListener('click', function (e) {
      if (!siteNav.contains(e.target) && !navToggle.contains(e.target)) {
        siteNav.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ──────────────────────────────────────────
     VÍDEO — Controle de Som
  ────────────────────────────────────────── */
  const video      = document.getElementById('analise-video');
  const soundBtn   = document.getElementById('video-sound-btn');
  const soundIcon  = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  if (video && soundBtn) {
    // Estado inicial: mudo (autoplay exige muted)
    video.muted = true;

    soundBtn.addEventListener('click', function () {
      const estaAtivando = video.muted; // vai ativar o som

      video.muted = !video.muted;

      if (estaAtivando) {
        // Som ativado
        soundIcon.className  = 'fa-solid fa-volume-high';
        soundLabel.textContent = 'Com som';
        soundBtn.classList.add('som-ativo');
        soundBtn.setAttribute('aria-label', 'Desativar som');
        soundBtn.setAttribute('title', 'Desativar som');
      } else {
        // Som desativado
        soundIcon.className  = 'fa-solid fa-volume-xmark';
        soundLabel.textContent = 'Sem som';
        soundBtn.classList.remove('som-ativo');
        soundBtn.setAttribute('aria-label', 'Ativar som');
        soundBtn.setAttribute('title', 'Ativar som');
      }
    });

    // Trata erro de autoplay (alguns browsers bloqueiam)
    video.addEventListener('error', function () {
      console.warn('InfoMargem: erro ao carregar o vídeo.');
    });
  }

  /* ──────────────────────────────────────────
     HEADER — Sombra ao rolar
  ────────────────────────────────────────── */
  const header = document.querySelector('.site-header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,.25)';
      } else {
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     ANIMAÇÃO — Fade-in ao entrar na tela
  ────────────────────────────────────────── */
  const observerTargets = document.querySelectorAll(
    '.pilar-card, .ods-card, .stat, .analise-content, .alerta-info-col'
  );

  if ('IntersectionObserver' in window && observerTargets.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity  = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    observerTargets.forEach(function (el) {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

});