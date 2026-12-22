// Runs before first paint: turns on the scroll-driven layouts only when motion is welcome.
// Without JavaScript, or with reduced motion, every page stays a complete static layout.
(function(){
  var q=matchMedia('(prefers-reduced-motion: no-preference)');
  var set=function(){document.documentElement.classList.toggle('anim',q.matches)};
  set();q.addEventListener('change',function(){set();location.reload()});
})();
