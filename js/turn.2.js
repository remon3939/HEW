$('#flipbook').turn({
  width: 1050,
  height: 750,
  autoCenter: true,
});

// ▼ 右矢印クリックで次のページへ
$('.right').click(() => {
  $('#flipbook').turn('next');
});

// ▼ 左矢印クリックで前のページへ
$('.left').click(() => {
  $('#flipbook').turn('previous');
});
