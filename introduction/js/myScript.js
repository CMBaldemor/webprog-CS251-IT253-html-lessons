document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.my-nav a');
  const menuToggle = document.querySelector('.menu-toggle');
  const drawerClose = document.querySelector('.drawer-close');
  const navDrawer = document.querySelector('.my-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const closeDrawer = () => {
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    navDrawer.classList.add('open');
    navOverlay.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  });

  drawerClose.addEventListener('click', closeDrawer);
  navOverlay.addEventListener('click', closeDrawer);
  navLinks.forEach(link => link.addEventListener('click', closeDrawer));
});