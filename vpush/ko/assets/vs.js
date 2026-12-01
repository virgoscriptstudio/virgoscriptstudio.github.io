
(function () {
  function fix() {
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('a[hreflang]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').replace(/[^\/]*$/, page));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();
