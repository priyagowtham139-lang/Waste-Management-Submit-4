document.addEventListener('DOMContentLoaded', function () {

  var header = document.querySelector('.header');

  var hamburger = document.querySelector('.hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');
  var mobileOverlay = document.querySelector('.mobile-menu-overlay');

  if (hamburger && mobileMenu) {
    function toggleMenu() {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      if (mobileOverlay) mobileOverlay.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);

    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', toggleMenu);
    }

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', toggleMenu);
    });

    var mobileClose = document.querySelector('.mobile-close');
    if (mobileClose) {
      mobileClose.addEventListener('click', toggleMenu);
    }
  }

  var footerLogo = document.querySelector('.footer .logo');
  if (footerLogo) {
    footerLogo.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }



  var observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale').forEach(function (el) {
    observer.observe(el);
  });

  function createParticles() {
    var container = document.querySelector('.particles-container');
    if (!container) return;
    for (var i = 0; i < 25; i++) {
      var particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = (Math.random() * 5 + 2) + 'px';
      particle.style.height = particle.style.width;
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.opacity = Math.random() * 0.4 + 0.15;
      container.appendChild(particle);
    }
  }
  createParticles();

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'));
    var duration = 2000;
    var step = Math.ceil(target / (duration / 16));
    var current = 0;
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 16);
  }

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter-number').forEach(function (el) {
    counterObserver.observe(el);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});

function validateEmail(input) {
  var email = input.value.trim();
  if (!email.endsWith('@gmail.com')) {
    alert('Only Gmail ID\\'s are allowed');
    return false;
  }
  return true;
}

function validateAndSubmit(input, successMsg) {
  if (validateEmail(input)) {
    alert(successMsg || 'Subscribed!');
  }
}
