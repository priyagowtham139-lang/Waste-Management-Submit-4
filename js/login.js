document.addEventListener('DOMContentLoaded', function () {

  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const emailAlert = document.getElementById('emailAlert');
  const eyeToggle = document.getElementById('loginEyeToggle');
  const strengthInner = document.getElementById('loginStrengthInner');
  const strengthText = document.getElementById('loginStrengthText');
  const loginForm = document.getElementById('loginForm');
  const forgotLink = document.getElementById('forgotPassword');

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
  });

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const role = document.querySelector('input[name="role"]:checked').value;

    if (!email) {
      emailAlert.textContent = 'Please enter your email';
      emailInput.style.borderColor = '#ff6b6b';
      emailInput.focus();
      return;
    }

    if (!email.endsWith('@gmail.com')) {
      emailAlert.textContent = 'Only Gmail IDs are accepted';
      emailInput.style.borderColor = '#ff6b6b';
      emailInput.focus();
      return;
    }

    if (!password) {
      strengthText.textContent = 'Please enter your password';
      strengthText.style.color = '#ff6b6b';
      passwordInput.focus();
      return;
    }

    localStorage.setItem('userEmail', email);

    if (role === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'user-dashboard.html';
    }
  });

  forgotLink.addEventListener('click', function (e) {
    e.preventDefault();
    window.location.href = '404.html';
  });

});
