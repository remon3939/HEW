const backBtn = document.querySelector('.back-btn');
const insta_img = document.querySelector('.instagram-logo');
backBtn.addEventListener('click', () => {
  location.href = backBtn.dataset.url;
});

insta_img.addEventListener('click', () => {
  location.href = insta_img.dataset.url;
});
