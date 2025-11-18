const closeIcon = document.querySelector('.js-close-icon');
const headerNav = document.querySelector('.js-header__nav');
const menuIcon = document.querySelector('.js-menu-icon');
const overlayDiv = document.querySelector('.js-overlay');

menuIcon.addEventListener('click', () => {
  headerNav.classList.toggle('expanded');
  overlayDiv.classList.toggle('enabled');
});

closeIcon.addEventListener('click', () => {
  headerNav.classList.toggle('expanded');
  overlayDiv.classList.toggle('enabled');
});