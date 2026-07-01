document.addEventListener('DOMContentLoaded', function () {

  var track = document.getElementById('journeyTrack');
  var prevBtn = document.getElementById('journeyPrev');
  var nextBtn = document.getElementById('journeyNext');
  var labels = document.querySelectorAll('.j-label');
  var dots = document.querySelectorAll('.j-dot');
  var progressFill = document.getElementById('journeyProgressFill');
  var cards = document.querySelectorAll('.journey-card-h');
  var currentIndex = 0;
  var totalCards = cards.length;

  function updateSlider(index, animate) {
    if (index < 0) index = 0;
    if (index >= totalCards) index = totalCards - 1;
    currentIndex = index;

    if (animate === true) {
      var card = cards[currentIndex];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }

    labels.forEach(function (l, i) {
      l.classList.toggle('active', i === currentIndex);
    });

    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === currentIndex);
    });

    cards.forEach(function (c, i) {
      c.classList.toggle('active', i === currentIndex);
    });

    var progress = ((currentIndex + 1) / totalCards) * 100;
    if (progressFill) {
      progressFill.style.width = progress + '%';
    }

    if (prevBtn) {
      prevBtn.disabled = currentIndex === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = currentIndex === totalCards - 1;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentIndex < totalCards - 1) {
        updateSlider(currentIndex + 1, true);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (currentIndex > 0) {
        updateSlider(currentIndex - 1, true);
      }
    });
  }

  labels.forEach(function (label) {
    label.addEventListener('click', function () {
      var idx = parseInt(this.getAttribute('data-index'));
      updateSlider(idx, true);
    });
  });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var idx = parseInt(this.getAttribute('data-index'));
      updateSlider(idx, true);
    });
  });

  if (track) {
    track.addEventListener('scroll', function () {
      var scrollLeft = this.scrollLeft;
      var cardWidth = cards.length > 0 ? cards[0].offsetWidth + 24 : 0;
      var idx = Math.round(scrollLeft / cardWidth);
      if (idx !== currentIndex && idx >= 0 && idx < totalCards) {
        currentIndex = idx;
        labels.forEach(function (l, i) {
          l.classList.toggle('active', i === currentIndex);
        });
        dots.forEach(function (d, i) {
          d.classList.toggle('active', i === currentIndex);
        });
        cards.forEach(function (c, i) {
          c.classList.toggle('active', i === currentIndex);
        });
        var progress = ((currentIndex + 1) / totalCards) * 100;
        if (progressFill) {
          progressFill.style.width = progress + '%';
        }
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex === totalCards - 1;
      }
    });
  }

  updateSlider(0);

  var teamCards = document.querySelectorAll('.team-member-card');
  teamCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      var social = this.querySelector('.member-social');
      if (social) {
        social.style.opacity = '1';
        social.style.transform = 'translateY(0)';
      }
    });
    card.addEventListener('mouseleave', function () {
      var social = this.querySelector('.member-social');
      if (social) {
        social.style.opacity = '0';
        social.style.transform = 'translateY(10px)';
      }
    });
  });

  var impactObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var number = entry.target;
        var target = parseInt(number.getAttribute('data-target'), 10);
        var duration = 2500;
        var step = Math.ceil(target / (duration / 16));
        var current = 0;
        var hasPlus = target >= 10000;
        var timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          var display = current;
          if (current >= 1000 && target >= 1000) {
            display = (current / 1000).toFixed(0) + 'K';
          }
          number.textContent = display;
          if (current === target && target >= 10000) {
            number.textContent = (target / 1000).toFixed(0) + 'K+';
          }
        }, 16);
        impactObserver.unobserve(number);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.impact-number').forEach(function (el) {
    impactObserver.observe(el);
  });

  var diamondCards = document.querySelectorAll('.value-diamond');
  diamondCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      var icon = this.querySelector('.diamond-icon');
      if (icon) {
        icon.style.transition = 'all 0.3s ease';
      }
    });
  });

});
