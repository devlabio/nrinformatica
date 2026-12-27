/* NR Informática — botão Instalar app / Instalado */
(function () {
  'use strict';
  var deferredPrompt = null;
  var installed = false;

  var css = [
    '.nr-install-btn{appearance:none;border:0;cursor:pointer;display:inline-flex;align-items:center;gap:9px;',
    'font:800 16px/1.1 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#fff;text-decoration:none;',
    'background:linear-gradient(135deg,#38bdf8 0%,#2563eb 55%,#1d4ed8 100%);padding:14px 22px;border-radius:999px;',
    'box-shadow:0 10px 28px rgba(37,99,235,.45),inset 0 1px 0 rgba(255,255,255,.45);',
    'transition:transform .18s ease,box-shadow .18s ease,filter .18s ease;white-space:nowrap}',
    '.nr-install-btn:hover{transform:translateY(-2px);filter:brightness(1.08);box-shadow:0 16px 34px rgba(37,99,235,.55),inset 0 1px 0 rgba(255,255,255,.5)}',
    '.nr-install-btn:active{transform:translateY(0) scale(.98)}',
    '.nr-install-btn:focus-visible{outline:3px solid #fbbf24;outline-offset:3px}',
    '.nr-install-btn img{width:24px;height:24px;object-fit:contain;filter:drop-shadow(0 2px 5px rgba(0,0,0,.45))}',
    '.nr-install-btn.nr-header{margin-left:auto;padding:10px 17px;font-size:15px}',
    '.nr-install-btn.nr-header img{width:21px;height:21px}',
    '.nr-install-btn.nr-hero{margin:14px 0 0 10px;vertical-align:middle}',
    '.nr-install-btn.is-installed{background:linear-gradient(135deg,#22c55e,#15803d);cursor:default;',
    'box-shadow:0 10px 26px rgba(22,163,74,.42),inset 0 1px 0 rgba(255,255,255,.4)}',
    '.nr-install-btn.is-installed:hover{transform:none;filter:none}',
    '.nr-install-tip{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:9999;width:min(92vw,430px);',
    'background:#0b1e38;color:#eaf2ff;border:1px solid rgba(125,211,252,.45);border-radius:20px;padding:20px 22px;',
    'box-shadow:0 24px 60px rgba(0,0,0,.55);font:400 16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}',
    '.nr-install-tip h3{margin:0 34px 8px 0;font-size:20px;color:#fff}',
    '.nr-install-tip p{margin:0}',
    '.nr-install-tip button{position:absolute;top:10px;right:12px;border:0;background:transparent;color:#bcd7ff;',
    'font-size:24px;line-height:1;cursor:pointer;padding:6px}',
    '@media(max-width:640px){.nr-install-btn.nr-header{padding:9px 13px;font-size:14px;gap:6px}',
    '.nr-install-btn.nr-header img{display:none}.nr-install-btn.nr-hero{margin:14px 0 0}}'
  ].join('');

  function makeButton(extraClass) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nr-install-btn ' + extraClass;
    btn.setAttribute('aria-label', 'Instalar a app NR Informática');
    btn.innerHTML = '<img src="icons/icon-192.png" alt="" aria-hidden="true"><span>Instalar app</span>';
    btn.addEventListener('click', onInstallClick);
    return btn;
  }

  function buttons() { return document.querySelectorAll('.nr-install-btn'); }

  function setInstalled() {
    installed = true;
    try { localStorage.setItem('nr-app-instalada', '1'); } catch (e) {}
    buttons().forEach(function (btn) {
      btn.classList.add('is-installed');
      btn.disabled = true;
      btn.setAttribute('aria-label', 'NR Informática já instalada');
      btn.innerHTML = '<span aria-hidden="true">✓</span><span>Instalado</span>';
    });
    hideTip();
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true;
  }

  function showTip() {
    hideTip();
    var ua = navigator.userAgent || '';
    var ios = /iphone|ipad|ipod/i.test(ua);
    var android = /android/i.test(ua);
    var text = ios
      ? 'No Safari, toca em <b>Partilhar</b> e depois em <b>Adicionar ao ecrã principal</b>. A app fica com o nome <b>NR Informática</b>.'
      : android
        ? 'No menu <b>⋮</b> do browser, toca em <b>Instalar app</b> ou <b>Adicionar ao ecrã principal</b>.'
        : 'No menu do browser, escolhe <b>Instalar NR Informática</b> — ou usa o ícone de instalação na barra de endereço.';
    var tip = document.createElement('div');
    tip.className = 'nr-install-tip';
    tip.setAttribute('role', 'dialog');
    tip.setAttribute('aria-label', 'Como instalar a app');
    tip.innerHTML = '<button type="button" aria-label="Fechar">×</button>' +
      '<h3>📲 Instalar a NR Informática</h3><p>' + text + '</p>';
    tip.querySelector('button').addEventListener('click', hideTip);
    document.body.appendChild(tip);
  }

  function hideTip() {
    var tip = document.querySelector('.nr-install-tip');
    if (tip) tip.remove();
  }

  function onInstallClick() {
    if (installed) return;
    if (!deferredPrompt) { showTip(); return; }
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    promptEvent.prompt();
    promptEvent.userChoice.then(function (choice) {
      if (choice && choice.outcome === 'accepted') setInstalled();
    }).catch(function () {});
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var header = document.querySelector('header');
    if (header) header.appendChild(makeButton('nr-header'));
    var heroWhats = document.querySelector('.hero a[href*="wa.me"]');
    if (heroWhats && heroWhats.parentNode) {
      heroWhats.parentNode.insertBefore(makeButton('nr-hero'), heroWhats.nextSibling);
    }

    if (isStandalone()) { setInstalled(); return; }
    try {
      if (localStorage.getItem('nr-app-instalada') === '1') setInstalled();
    } catch (e) {}
    if (navigator.getInstalledRelatedApps) {
      navigator.getInstalledRelatedApps().then(function (apps) {
        if (apps && apps.length) setInstalled();
      }).catch(function () {});
    }
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
  });
  window.addEventListener('appinstalled', setInstalled);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
