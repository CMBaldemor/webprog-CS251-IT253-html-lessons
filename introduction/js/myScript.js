document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.my-nav a');
  const menuToggle = document.querySelector('.menu-toggle');
  const drawerClose = document.querySelector('.drawer-close');
  const navDrawer = document.querySelector('.my-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  const openDrawer = () => {
    navDrawer.classList.add('open');
    navOverlay.classList.add('open');
  };

  const closeDrawer = () => {
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('open');
  };

  menuToggle.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  navOverlay.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      closeDrawer();
    });
  });
});