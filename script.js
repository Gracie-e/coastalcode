/* ============================================
   Coastal Code — Interactions
   ============================================ */

(function () {
  'use strict';

  // Scroll-triggered reveal animations
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Nav background on scroll
  var nav = document.getElementById('nav');
  var scrollThreshold = 80;

  function handleNavScroll() {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = nav.offsetHeight + 20;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // Contact form — check URL for redirect status from Pages Function
  var form = document.getElementById('contactForm');
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var btn = form.querySelector('button[type="submit"]');
    var originalText = btn.textContent;

    if (params.get('status') === 'success') {
      btn.textContent = 'Sent — thanks!';
      btn.disabled = true;
      btn.style.background = 'var(--amber)';
      form.reset();
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
      setTimeout(function () {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    } else if (params.get('status') === 'error') {
      btn.textContent = 'Something went wrong';
      btn.style.background = '#c0392b';
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 3000);
    }
  }
})();
