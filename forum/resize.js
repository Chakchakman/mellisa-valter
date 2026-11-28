// Without a cooperating parent, the standalone page and fixed-height embeds
// keep normal document scrolling so all four sections remain reachable.
(() => {
  if (parent === window) return;
  const shell = document.querySelector('.shell');
  let hostOrigin;
  let pending = false;
  let previousHeight = 0;
  function measure() {
    pending = false;
    const height = Math.ceil(shell.getBoundingClientRect().height);
    if (height > 0 && height !== previousHeight) {
      previousHeight = height;
      parent.postMessage({type:'mellisa:height', height}, hostOrigin);
    }
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(measure);
    }
  }
  window.addEventListener('message', event => {
    if (event.source !== parent || event.data?.type !== 'mellisa:connect') return;
    if (!hostOrigin) {
      hostOrigin = event.origin === 'null' ? '*' : event.origin;
      document.documentElement.classList.add('forum-embed');
      new ResizeObserver(schedule).observe(shell);
      window.addEventListener('resize', schedule);
      shell.addEventListener('change', schedule);
      document.fonts?.ready.then(schedule);
    }
    previousHeight = 0;
    schedule();
  });
  parent.postMessage({type:'mellisa:ready'}, '*');
})();
