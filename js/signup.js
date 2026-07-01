document.addEventListener('DOMContentLoaded', function () {

  const nameInput = document.getElementById('signupName');
  const emailInput = document.getElementById('signupEmail');
  const passwordInput = document.getElementById('signupPassword');
  const confirmInput = document.getElementById('signupConfirm');
  const nameAlert = document.getElementById('nameAlert');
  const emailAlert = document.getElementById('emailAlert');
  const confirmAlert = document.getElementById('confirmAlert');
  const agreeAlert = document.getElementById('agreeAlert');
  const agreeCheck = document.getElementById('agreeCheck');
  const eyeToggle = document.getElementById('signupEyeToggle');
  const confirmEyeToggle = document.getElementById('confirmEyeToggle');
  const strengthInner = document.getElementById('signupStrengthInner');
  const strengthText = document.getElementById('signupStrengthText');
  const signupForm = document.getElementById('signupForm');

  nameInput.addEventListener('keypress', function (e) {
    const char = String.fromCharCode(e.which);
    if (!/^[a-zA-Z\s]$/.test(char) && e.which !== 8 && e.which !== 0) {
      e.preventDefault();
      nameAlert.textContent = 'Only alphabets are allowed';
      this.style.borderColor = '#ff6b6b';
      setTimeout(function () {
        nameAlert.textContent = '';
        if (/^[a-zA-Z\s]*$/.test(nameInput.value)) {
          nameInput.style.borderColor = '';
        }
      }, 2000);
    }
  });

  nameInput.addEventListener('input', function () {
    const val = this.value;
    if (val && !/^[a-zA-Z\s]*$/.test(val)) {
      this.value = val.replace(/[^a-zA-Z\s]/g, '');
      nameAlert.textContent = 'Only alphabets are allowed';
      this.style.borderColor = '#ff6b6b';
      setTimeout(function () {
        nameAlert.textContent = '';
        if (/^[a-zA-Z\s]*$/.test(nameInput.value)) {
          nameInput.style.borderColor = '';
        }
      }, 2000);
    } else {
      nameAlert.textContent = '';
      nameInput.style.borderColor = '';
    }
  });

  emailInput.addEventListener('blur', function () {
    const val = this.value.trim();
    if (val && !val.endsWith('@gmail.com')) {
      emailAlert.textContent = 'Only Gmail IDs are accepted';
      this.style.borderColor = '#ff6b6b';
    } else {
      emailAlert.textContent = '';
      this.style.borderColor = '';
    }
  });

  emailInput.addEventListener('input', function () {
    const val = this.value.trim();
    if (val && !val.endsWith('@gmail.com')) {
      emailAlert.textContent = 'Only Gmail IDs are accepted';
      this.style.borderColor = '#ff6b6b';
    } else {
      emailAlert.textContent = '';
      this.style.borderColor = '';
    }
  });

  eyeToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    const type = passwordInput.getAttribute('type');
    if (type === 'password') {
      passwordInput.setAttribute('type', 'text');
      this.querySelector('i').className = 'fas fa-eye-slash';
    } else {
      passwordInput.setAttribute('type', 'password');
      this.querySelector('i').className = 'fas fa-eye';
    }
  });

  confirmEyeToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    const type = confirmInput.getAttribute('type');
    if (type === 'password') {
      confirmInput.setAttribute('type', 'text');
      this.querySelector('i').className = 'fas fa-eye-slash';
    } else {
      confirmInput.setAttribute('type', 'password');
      this.querySelector('i').className = 'fas fa-eye';
    }
  });

  function checkPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 1) return { level: 'Weak', color: '#ff6b6b', percent: 20 };
    if (score <= 2) return { level: 'Weak', color: '#ff6b6b', percent: 25 };
    if (score <= 3) return { level: 'Medium', color: '#ffa726', percent: 55 };
    if (score <= 4) return { level: 'Strong', color: '#66bb6a', percent: 80 };
    return { level: 'Strong', color: '#66bb6a', percent: 100 };
  }

  passwordInput.addEventListener('input', function () {
    const val = this.value;
    if (!val) {
      strengthInner.style.width = '0';
      strengthText.textContent = '';
      return;
    }
    const result = checkPasswordStrength(val);
    strengthInner.style.width = result.percent + '%';
    strengthInner.style.background = result.color;
    strengthText.textContent = 'Password strength: ' + result.level;
    strengthText.style.color = result.color;

    if (confirmInput.value && val !== confirmInput.value) {
      confirmAlert.textContent = 'Passwords do not match';
      confirmInput.style.borderColor = '#ff6b6b';
    } else if (confirmInput.value && val === confirmInput.value) {
      confirmAlert.textContent = '';
      confirmInput.style.borderColor = '';
    }
  });

  confirmInput.addEventListener('input', function () {
    const pass = passwordInput.value;
    const conf = this.value;
    if (!conf) {
      confirmAlert.textContent = '';
      this.style.borderColor = '';
      return;
    }
    if (conf !== pass) {
      confirmAlert.textContent = 'Passwords do not match';
      this.style.borderColor = '#ff6b6b';
    } else {
      confirmAlert.textContent = '';
      this.style.borderColor = '';
    }
  });

  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirm = confirmInput.value;
    let valid = true;

    if (!name) {
      nameAlert.textContent = 'Please enter your full name';
      nameInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
      nameAlert.textContent = 'Only alphabets are allowed';
      nameInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else {
      nameAlert.textContent = '';
      nameInput.style.borderColor = '';
    }

    if (!email) {
      emailAlert.textContent = 'Please enter your email';
      emailInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else if (!email.endsWith('@gmail.com')) {
      emailAlert.textContent = 'Only Gmail IDs are accepted';
      emailInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else {
      emailAlert.textContent = '';
      emailInput.style.borderColor = '';
    }

    if (!password) {
      strengthText.textContent = 'Please enter a password';
      strengthText.style.color = '#ff6b6b';
      valid = false;
    }

    if (!confirm) {
      confirmAlert.textContent = 'Please confirm your password';
      confirmInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else if (confirm !== password) {
      confirmAlert.textContent = 'Passwords do not match';
      confirmInput.style.borderColor = '#ff6b6b';
      valid = false;
    } else {
      confirmAlert.textContent = '';
      confirmInput.style.borderColor = '';
    }

    if (!agreeCheck.checked) {
      agreeAlert.textContent = 'Please accept the privacy policy and terms & conditions';
      valid = false;
    } else {
      agreeAlert.textContent = '';
    }

    if (valid) {
      window.location.href = '404.html';
    }
  });

});
