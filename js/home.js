(function () {
  var tiltCards = {
    init: function () {
      var cards = document.querySelectorAll('.tilt-card');
      cards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
          var rect = card.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var centerX = rect.width / 2;
          var centerY = rect.height / 2;
          var rotateX = ((y - centerY) / centerY) * -8;
          var rotateY = ((x - centerX) / centerX) * 8;
          card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-6px)';
          var icon = card.querySelector('.fs-icon');
          if (icon) {
            icon.style.transform = 'translateZ(20px) rotateY(' + (rotateY * 0.5) + 'deg)';
          }
        });
        card.addEventListener('mouseleave', function () {
          card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
          var icon = card.querySelector('.fs-icon');
          if (icon) {
            icon.style.transform = '';
          }
        });
      });
    }
  };

  var impactCounters = {
    inited: false,
    init: function () {
      var numbers = document.querySelectorAll('.impact-number');
      if (!numbers.length) return;
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var target = parseFloat(el.getAttribute('data-target'));
            animateImpactNumber(el, target);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      numbers.forEach(function (el) { observer.observe(el); });
    }
  };

  function animateImpactNumber(el, target) {
    var duration = 2000;
    var start = 0;
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  var faqModern = {
    init: function () {
      var items = document.querySelectorAll('.faq-m-item');
      items.forEach(function (item) {
        var question = item.querySelector('.faq-m-question');
        if (!question) return;
        question.addEventListener('click', function () {
          var isActive = item.classList.contains('active');
          items.forEach(function (i) { i.classList.remove('active'); });
          if (!isActive) {
            item.classList.add('active');
          }
        });
      });
    }
  };

  var marquee = {
    track: document.getElementById('marqueeTrack'),
    init: function () {
      if (!this.track) return;
      var items = this.track.querySelectorAll('.marquee-item');
      if (items.length <= 8) return;
      var paused = false;
      this.track.addEventListener('mouseenter', function () {
        this.style.animationPlayState = 'paused';
      });
      this.track.addEventListener('mouseleave', function () {
        this.style.animationPlayState = 'running';
      });
    }
  };

  var scrollAnimations = {
    init: function () {
      var els = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale, .wcu-card, .story-card, .tech-card, .article-card, .twall-card');
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) translateX(0) scale(1)';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      els.forEach(function (el) {
        if (!el.classList.contains('fade-in') && !el.classList.contains('fade-in-left') && !el.classList.contains('fade-in-right') && !el.classList.contains('fade-in-scale')) {
          el.style.opacity = '0';
          el.style.transform = 'translateY(25px)';
          el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        }
        observer.observe(el);
      });
    }
  };

  function initHeroParallax() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    window.addEventListener('scroll', function () {
      var scrolled = window.pageYOffset;
      var blobs = hero.querySelectorAll('.hero-blob');
      blobs.forEach(function (blob, i) {
        var speed = 0.03 + (i * 0.02);
        blob.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
      });
      var icons = hero.querySelectorAll('.float-icon');
      icons.forEach(function (icon, i) {
        var speed = 0.02 + (i * 0.015);
        var dir = i % 2 === 0 ? 1 : -1;
        icon.style.transform = 'translateY(' + (scrolled * speed * dir) + 'px)';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    tiltCards.init();
    impactCounters.init();
    faqModern.init();
    marquee.init();
    scrollAnimations.init();
    initHeroParallax();
  });
})();