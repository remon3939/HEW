document.querySelectorAll('.book').forEach((book) => {
  book.addEventListener('click', () => {
    book.classList.add('clicked');
    const url = book.getAttribute('data-url');

    setTimeout(() => {
      location.href = url;
      book.classList.remove('clicked'); // アニメーションをリセット
    }, 500);
  });
});
