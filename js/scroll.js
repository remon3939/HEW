document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('.header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.style.opacity = '0.5';
      header.style.transition = 'opacity 0.3s ease-in-out';
    } else {
      header.style.opacity = '1';
    }
  });
});
