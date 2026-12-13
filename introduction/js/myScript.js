document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.my-nav a');
  const menuToggle = document.querySelector('.menu-toggle');
  const drawerClose = document.querySelector('.drawer-close');
  const navDrawer = document.querySelector('.my-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  const openDrawer = () => {
    navDrawer.classList.add('open');
    navOverlay.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  navOverlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  const year = document.querySelector('#current-year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const sections = document.querySelectorAll('main section[id]');
  const updateActiveLink = () => {
    let currentId = 'home';
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= 120) {
        currentId = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
});
