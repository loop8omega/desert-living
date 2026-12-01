document.querySelectorAll('.ba input').forEach(function (r) {
  var box = r.closest('.ba');
  function set() { box.style.setProperty('--pos', r.value + '%'); }
  r.addEventListener('input', set);
  set();
});
