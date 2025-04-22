const insta_img = document.querySelector('.instagram-logo');

insta_img.addEventListener('click', () => {
  location.href = insta_img.dataset.url;
});
