document.addEventListener('DOMContentLoaded', function () {

  var serviceCards = document.querySelectorAll('.service-card-expand');

  serviceCards.forEach(function (card) {
    var btn = card.querySelector('.service-card-expand-btn');
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        card.classList.toggle('active');
        var icon = this.querySelector('i');
        if (card.classList.contains('active')) {
          this.innerHTML = 'Show Less <i class="fas fa-chevron-up"></i>';
        } else {
          this.innerHTML = 'Learn More <i class="fas fa-chevron-down"></i>';
        }
      });
    }

    card.addEventListener('mouseenter', function () {
      if (window.innerWidth > 768) {
        var icon = this.querySelector('.service-card-icon');
        if (icon && !this.classList.contains('active')) {
          icon.style.transition = 'all 0.4s ease';
        }
      }
    });
  });

  var pricingToggle = document.getElementById('pricingToggleModern');
  var monthlyLabel = document.querySelector('.toggle-label-monthly');
  var yearlyLabel = document.querySelector('.toggle-label-yearly');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', function () {
      var amounts = document.querySelectorAll('.pmc-amount');
      amounts.forEach(function (el) {
        var monthly = el.getAttribute('data-monthly');
        var yearly = el.getAttribute('data-yearly');
        var period = el.nextElementSibling;
        if (pricingToggle.checked) {
          el.textContent = yearly;
          if (period) period.textContent = '/month';
          if (monthlyLabel) monthlyLabel.classList.remove('active');
          if (yearlyLabel) yearlyLabel.classList.add('active');
        } else {
          el.textContent = monthly;
          if (period) period.textContent = '/month';
          if (monthlyLabel) monthlyLabel.classList.add('active');
          if (yearlyLabel) yearlyLabel.classList.remove('active');
        }
      });
    });
  }

  if (monthlyLabel && pricingToggle) {
    monthlyLabel.addEventListener('click', function () {
      pricingToggle.checked = false;
      var event = new Event('change');
      pricingToggle.dispatchEvent(event);
    });
  }

  if (yearlyLabel && pricingToggle) {
    yearlyLabel.addEventListener('click', function () {
      pricingToggle.checked = true;
      var event = new Event('change');
      pricingToggle.dispatchEvent(event);
    });
  }

  var deliveryObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        deliveryObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.delivery-step').forEach(function (step, index) {
    step.classList.add('fade-in');
    step.classList.add('delay-' + (index + 1));
    deliveryObserver.observe(step);
  });

  var mapPins = document.querySelectorAll('.map-pin');
  mapPins.forEach(function (pin) {
    pin.addEventListener('mouseenter', function () {
      var icon = this.querySelector('i');
      if (icon) {
        icon.style.color = 'var(--primary-dark)';
        icon.style.transition = 'color 0.3s ease';
      }
    });
    pin.addEventListener('mouseleave', function () {
      var icon = this.querySelector('i');
      if (icon) {
        icon.style.color = '';
      }
    });
  });

  var ctaObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        ctaObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var ctaBox = document.querySelector('.area-cta-box');
  if (ctaBox) {
    ctaBox.style.opacity = '0';
    ctaBox.style.transform = 'translateY(40px)';
    ctaBox.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    ctaObserver.observe(ctaBox);
  }

  var mapObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1)';
        mapObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var mapWrap = document.querySelector('.area-map-wrap');
  if (mapWrap) {
    mapWrap.style.opacity = '0';
    mapWrap.style.transform = 'scale(0.95)';
    mapWrap.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    mapObserver.observe(mapWrap);
  }

  var pricingCards = document.querySelectorAll('.pricing-modern-card');
  var pricingObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        pricingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  pricingCards.forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    pricingObserver.observe(card);
  });

});
