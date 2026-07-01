(function () {
  var PARTICLE_COUNT = 30;
  var particlesContainer = document.getElementById('particles');
  var errorNumber = document.getElementById('errorNumber');

  function createParticles() {
    for (var i = 0; i < PARTICLE_COUNT; i++) {
      var particle = document.createElement('div');
      particle.className = 'particle';
      var size = Math.random() * 8 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
      particle.style.animationDelay = (Math.random() * 8) + 's';
      particlesContainer.appendChild(particle);
    }
  }

  createParticles();

  errorNumber.addEventListener('click', function () {
    var current = parseInt(errorNumber.textContent, 10);
    if (isNaN(current)) {
      errorNumber.textContent = '404';
      return;
    }
    var next = current + 1;
    var formatted = next.toString();
    while (formatted.length < 3) {
      formatted = '0' + formatted;
    }
    errorNumber.textContent = formatted;
  });

  document.addEventListener('mousemove', function (e) {
    var rect = errorNumber.getBoundingClientRect();
    var centerX = rect.left + rect.width / 2;
    var centerY = rect.top + rect.height / 2;
    var mouseX = e.clientX;
    var mouseY = e.clientY;
    var deltaX = (mouseX - centerX) / (window.innerWidth / 2);
    var deltaY = (mouseY - centerY) / (window.innerHeight / 2);
    var rotateX = deltaY * -15;
    var rotateY = deltaX * 15;
    errorNumber.style.transform = 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
  });
})();
