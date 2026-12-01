(function () {
  // 拡大表示用の枠を、ページに1つだけ作る
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  var big = document.createElement('img');
  box.appendChild(big);
  document.body.appendChild(box);

  function close() {
    box.classList.remove('is-open');
    big.removeAttribute('src');
  }

  document.addEventListener('click', function (e) {
    var img = e.target.closest('.TitleImage, .InGameImage, .ResultImage');
    if (img) {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.classList.add('is-open');
    } else if (box.classList.contains('is-open')) {
      close();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
