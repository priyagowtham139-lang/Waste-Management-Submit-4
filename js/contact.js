document.addEventListener('DOMContentLoaded', function() {
  var contactForm = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');
  var formName = document.getElementById('formName');
  var formEmail = document.getElementById('formEmail');
  var formPhone = document.getElementById('formPhone');
  var formSubject = document.getElementById('formSubject');
  var formMessage = document.getElementById('formMessage');

  formName.addEventListener('keydown', function(e) {
    if ((e.keyCode >= 48 && e.keyCode <= 57) || (e.keyCode >= 96 && e.keyCode <= 105)) {
      alert('Only alphabets are allowed');
      e.preventDefault();
    }
  });

  formPhone.addEventListener('keydown', function(e) {
    if (!((e.keyCode >= 48 && e.keyCode <= 57) || (e.keyCode >= 96 && e.keyCode <= 105) || e.keyCode === 8 || e.keyCode === 46 || e.keyCode === 9 || e.keyCode === 37 || e.keyCode === 39 || e.keyCode === 189 || e.keyCode === 107)) {
      alert('Only numerals are allowed');
      e.preventDefault();
    }
  });

  formEmail.addEventListener('blur', function() {
    var val = this.value.trim();
    if (val && !val.endsWith('@gmail.com')) {
      alert('Only Gmail address are allowed');
    }
  });
  function showError(input, message) {
    var errorSpan = input.parentElement.querySelector('.form-error');
    if (errorSpan) errorSpan.textContent = message;
    input.classList.add('error');
    input.classList.remove('success');
  }
  function showSuccess(input) {
    var errorSpan = input.parentElement.querySelector('.form-error');
    if (errorSpan) errorSpan.textContent = '';
    input.classList.remove('error');
    input.classList.add('success');
  }
  function validateField(input) {
    var value = input.value.trim();
    var id = input.id;
    if (input.required && !value) {
      showError(input, 'This field is required.');
      return false;
    }
    switch (id) {
      case 'formName':
        if (value.length < 2) { showError(input, 'Name must be at least 2 characters.'); return false; }
        showSuccess(input); return true;
      case 'formEmail':
        if (!value.endsWith('@gmail.com')) { showError(input, 'Only Gmail addresss are allowed'); return false; }
        showSuccess(input); return true;
      case 'formPhone':
        if (value && !/^[\d\s\-\+\(\)]{7,20}$/.test(value)) { showError(input, 'Please enter a valid phone number.'); return false; }
        showSuccess(input); return true;
      case 'formSubject':
        if (!value) { showError(input, 'Please select a subject.'); return false; }
        showSuccess(input); return true;
      case 'formMessage':
        if (value.length < 10) { showError(input, 'Message must be at least 10 characters.'); return false; }
        showSuccess(input); return true;
      default:
        showSuccess(input); return true;
    }
  }
  [formName, formEmail, formPhone, formSubject, formMessage].forEach(function(input) {
    if (!input) return;
    input.addEventListener('blur', function() { validateField(this); });
    input.addEventListener('input', function() {
      if (this.classList.contains('error') || this.classList.contains('success')) {
        validateField(this);
      }
    });
  });
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var isNameValid = validateField(formName);
      var isEmailValid = validateField(formEmail);
      var isPhoneValid = validateField(formPhone);
      var isSubjectValid = validateField(formSubject);
      var isMessageValid = validateField(formMessage);
      if (!isNameValid || !isEmailValid || !isPhoneValid || !isSubjectValid || !isMessageValid) {
        formStatus.innerHTML = '<i class=\"fas fa-exclamation-circle\"></i> Please fix the errors above.';
        formStatus.className = 'form-status error';
        var firstError = contactForm.querySelector('.form-control.error');
        if (firstError) firstError.focus();
        return;
      }
      formStatus.innerHTML = '<i class=\"fas fa-spinner fa-spin\"></i> Sending your message...';
      formStatus.className = 'form-status loading';
      var submitBtn = contactForm.querySelector('.form-submit-btn');
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
      setTimeout(function() {
        formStatus.innerHTML = '<i class=\"fas fa-check-circle\"></i> Thank you! Your message has been sent.';
        formStatus.className = 'form-status success';
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        [formName, formEmail, formPhone, formSubject, formMessage].forEach(function(input) {
          input.classList.remove('success', 'error');
        });
        setTimeout(function() {
          formStatus.innerHTML = '';
          formStatus.className = 'form-status';
        }, 6000);
      }, 1800);
    });
  }
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function(item) {
    var question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function() {
        var isActive = item.classList.contains('active');
        faqItems.forEach(function(i) { i.classList.remove('active'); });
        if (!isActive) item.classList.add('active');
      });
    }
  });
  var cards = document.querySelectorAll('.info-card-3d-inner');
  cards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = (y - centerY) / centerY * -8;
      var rotateY = (x - centerX) / centerX * 8;
      this.style.transform = 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
});
