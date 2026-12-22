// Runs before first paint. Entrance animation is only switched on when scripts run and motion is welcome.
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) document.documentElement.classList.add('anim');
