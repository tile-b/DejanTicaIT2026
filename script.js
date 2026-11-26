// Share dugmad (Facebook i X/Twitter share URL-ovi)
(function () {
  var url = encodeURIComponent(location.href);
  var title = encodeURIComponent(document.title);
  document.getElementById('fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
  document.getElementById('tw').href = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
})();
