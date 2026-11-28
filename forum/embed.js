// Include once in the forum footer. Also recognises profiles in older posts.
(() => {
  const origin = 'https://chakchakman.github.io';
  const started = Symbol.for('mellisa-valter.embed.v1');
  if (window[started]) return;
  window[started] = true;
  function frames() {
    return Array.from(document.querySelectorAll('iframe[src]')).filter(frame => {
      const url = new URL(frame.src, location.href);
      return url.origin === origin && /^\/mellisa-valter\/(?:index\.html)?$/.test(url.pathname);
    });
  }
  function connect(frame) {
    frame.contentWindow?.postMessage({type: 'mellisa:connect'}, origin);
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin) return;
    if (!['mellisa:ready','mellisa:height'].includes(event.data?.type)) return;
    const frame = frames().find(item => item.contentWindow === event.source);
    if (!frame) return;
    if (event.data.type === 'mellisa:ready') {
      connect(frame);
      return;
    }
    const height = event.data.height;
    if (!Number.isSafeInteger(height) || height < 1 || height > 100000) return;
    frame.style.setProperty('height', height + 'px', 'important');
    frame.style.setProperty('max-height', 'none', 'important');
    frame.style.setProperty('min-height', '0', 'important');
    Object.assign(frame.style, {display:'block', width:'100%', maxWidth:'100%', border:'0', padding:'0', background:'transparent', boxSizing:'border-box'});
    frame.setAttribute('scrolling', 'no');
  });
  frames().forEach(connect);
})();
