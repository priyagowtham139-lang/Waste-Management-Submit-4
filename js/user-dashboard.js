(function () {
  const userEmail = localStorage.getItem('userEmail') || 'User';
  const userName = userEmail.includes('@') ? userEmail.split('@')[0] : userEmail;
  const displayName = userName.charAt(0).toUpperCase() + userName.slice(1);

  const state = {
    currentSection: 'dashboard',
    sidebarOpen: false,
    animated: false,
  };

  const els = {};
  function cacheElements() {
    els.hamburger = document.getElementById('hamburger');
    els.sidebar = document.getElementById('sidebar');
    els.overlay = document.getElementById('overlay');
    els.sidebarClose = document.getElementById('sidebarClose');
    els.mainContent = document.getElementById('mainContent');
    els.header = document.getElementById('stickyHeader');
    els.welcomeName = document.getElementById('welcomeName');
    els.profileName = document.getElementById('profileName');
    els.profileEmail = document.getElementById('profileEmail');
    els.navItems = document.querySelectorAll('.nav-item');
    els.sections = document.querySelectorAll('.section');
    els.statNumbers = document.querySelectorAll('.stat-number');
    els.fadeElements = document.querySelectorAll('.fade-in');
    els.logoutBtns = document.querySelectorAll('.nav-item.logout');
  }

  function initUserData() {
    if (els.welcomeName) els.welcomeName.textContent = displayName;
    if (els.profileName) els.profileName.textContent = displayName;
    if (els.profileEmail) els.profileEmail.textContent = userEmail;
  }

  function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen;
    els.sidebar.classList.toggle('open', state.sidebarOpen);
    els.overlay.classList.toggle('active', state.sidebarOpen);
    els.hamburger.classList.toggle('active', state.sidebarOpen);
    if (state.sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeSidebar() {
    if (!state.sidebarOpen) return;
    state.sidebarOpen = false;
    els.sidebar.classList.remove('open');
    els.overlay.classList.remove('active');
    els.hamburger.classList.remove('active');
    document.body.style.overflow = '';
  }

  function switchSection(sectionId) {
    state.currentSection = sectionId;
    els.navItems.forEach(item => {
      const sec = item.getAttribute('data-section');
      item.classList.toggle('active', sec === sectionId);
    });
    els.sections.forEach(sec => {
      sec.classList.toggle('active', sec.id === sectionId);
    });
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (sectionId === 'dashboard') {
      setTimeout(animateStats, 300);
    }
  }

  function animateStats() {
    els.statNumbers.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1500;
      const start = performance.now();
      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString() + suffix;
      }
      requestAnimationFrame(update);
    });
  }

  function setupIntersectionObserver() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    els.fadeElements.forEach(el => observer.observe(el));
  }

  function handleScroll() {
    if (window.scrollY > 10) {
      els.header.classList.add('scrolled');
    } else {
      els.header.classList.remove('scrolled');
    }
  }

  function initEvents() {
    els.hamburger.addEventListener('click', toggleSidebar);
    els.overlay.addEventListener('click', closeSidebar);
    if (els.sidebarClose) els.sidebarClose.addEventListener('click', closeSidebar);

    els.navItems.forEach(item => {
      item.addEventListener('click', () => {
        const section = item.getAttribute('data-section');
        if (section) switchSection(section);
      });
    });

    els.logoutBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        localStorage.removeItem('userEmail');
        window.location.href = 'login.html';
      });
    });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeSidebar();
    });
  }

  function init() {
    cacheElements();
    initUserData();
    initEvents();
    setupIntersectionObserver();
    switchSection('dashboard');
    setTimeout(animateStats, 400);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
