(function () {
  var script = document.currentScript;
  var base = script ? new URL('./', script.src) : new URL('./', location.href);

  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker
        .register(new URL('sw.js', base), { scope: base.href })
        .then(function (reg) { if (reg && reg.update) reg.update(); })
        .catch(function (err) { console.warn('SW failed:', err); });
    });
  }

  var a2hs = document.getElementById('a2hs');
  if (!a2hs) return;

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    a2hs.hidden = false;
  });

  a2hs.addEventListener('click', async function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    var choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') console.log('A2HS accepted');
    deferredPrompt = null;
    a2hs.hidden = true;
  });

  window.addEventListener('appinstalled', function () {
    a2hs.hidden = true;
  });
})();
