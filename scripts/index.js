const closeIcon = document.querySelector('.js-close-icon');
const headerNav = document.querySelector('.js-header__nav');
const menuIcon = document.querySelector('.js-menu-icon');
const overlayDiv = document.querySelector('.js-overlay');

function toggleMenu() {
  headerNav.classList.toggle('expanded');
  overlayDiv.classList.toggle('enabled');
}

menuIcon.addEventListener('click', () => {
  toggleMenu();
});

closeIcon.addEventListener('click', () => {
  toggleMenu();
});

overlayDiv.addEventListener('click', () => {
  toggleMenu();
});

