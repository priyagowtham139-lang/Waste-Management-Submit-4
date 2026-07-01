document.addEventListener('DOMContentLoaded', function() {
  var filterBtns = document.querySelectorAll('.cat-filter');
  var cards = document.querySelectorAll('.masonry-card');
  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      filterBtns.forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
      var filter = this.getAttribute('data-filter');
      cards.forEach(function(card) {
        var cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          setTimeout(function() { card.style.opacity = '1'; card.style.transform = ''; }, 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  var nameInput = document.querySelector('#subscribeForm input[type="text"]');
  if (nameInput) {
    nameInput.addEventListener('keydown', function(e) {
      if ((e.keyCode >= 48 && e.keyCode <= 57) || (e.keyCode >= 96 && e.keyCode <= 105)) {
        document.getElementById('subscribeMsg').textContent = 'Only alphabets are allowed';
        document.getElementById('subscribeMsg').className = 'subscribe-msg error';
        e.preventDefault();
      }
    });
  }
});

function handleSubscribe() {
  var subscribeForm = document.getElementById('subscribeForm');
  var subscribeMsg = document.getElementById('subscribeMsg');
  if (!subscribeForm || !subscribeMsg) return;
  var name = subscribeForm.querySelector('input[type="text"]').value.trim();
  var email = subscribeForm.querySelector('input[type="email"]').value.trim();
  if (!name) {
    subscribeMsg.textContent = 'Please enter your name.';
    subscribeMsg.className = 'subscribe-msg error';
    return;
  }
  if (!email || !email.endsWith('@gmail.com')) {
    subscribeMsg.textContent = 'Only Gmail address are allowed';
    subscribeMsg.className = 'subscribe-msg error';
    return;
  }
  alert('Thank you for subscribing!');
  subscribeForm.reset();
  subscribeMsg.textContent = '';
  subscribeMsg.className = 'subscribe-msg';
}
