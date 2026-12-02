// Embeds the published hype-cro task page under the timesheet card.
(() => {
  'use strict';

  const FRAME_ID = 'hype-is-takibi-frame';
  const STYLE_ID = 'hype-is-takibi-style';
  const STORAGE_KEY = 'hypeIsTakibiUrl';
  const DEFAULT_URL = 'https://lively-fox-557729.netlify.app/';
  const CHECK_MS = 1200;

  let pageUrl = '';

  const injectStyles = () => {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #${FRAME_ID} {
        display: block;
        width: 100%;
        height: 240px;
        border: 0;
        border-top: 1px solid #e7e9f2;
        background: #fff;
        overflow: hidden;
      }
      body.dark-layout #${FRAME_ID} {
        border-top-color: #414561;
        background: #21262a;
      }
    `;
    document.head.appendChild(style);
  };

  const remove = () => {
    document.getElementById(FRAME_ID)?.remove();
  };

  const mount = () => {
    const path = window.location.pathname || '';
    if (path !== '/time' || !pageUrl) {
      remove();
      return;
    }

    const card = document.querySelector('.timesheet-card');
    if (!card) return;

    injectStyles();
    let frame = document.getElementById(FRAME_ID);
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = FRAME_ID;
      frame.title = 'hype-cro iş takibi';
      frame.setAttribute('loading', 'lazy');
      frame.setAttribute('scrolling', 'no');
      card.appendChild(frame);
    } else if (frame.parentNode !== card) {
      card.appendChild(frame);
    }
    const src = themedUrl();
    if (frame.getAttribute('src') !== src) frame.src = src;
  };

  // Pass the timesheet theme into the embedded page so it can restyle itself
  const isDark = () => document.body?.classList.contains('dark-layout');

  const themedUrl = () => {
    try {
      const url = new URL(pageUrl);
      if (isDark()) url.searchParams.set('theme', 'dark');
      else url.searchParams.delete('theme');
      return url.toString();
    } catch {
      return pageUrl;
    }
  };

  const applyUrl = (value) => {
    pageUrl = String(value || '').trim();
    mount();
  };

  chrome.storage.local.get(STORAGE_KEY, (data) => {
    applyUrl(data?.[STORAGE_KEY] || DEFAULT_URL);
  });

  window.addEventListener('message', (event) => {
    let origin = '';
    try {
      origin = new URL(pageUrl).origin;
    } catch {
      return;
    }
    if (event.origin !== origin) return;
    const data = event.data || {};
    if (data.source !== 'hype-is-takibi') return;
    const height = Math.min(720, Math.max(160, Number(data.height) || 0));
    const frame = document.getElementById(FRAME_ID);
    if (frame) frame.style.height = height + 'px';
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[STORAGE_KEY]) return;
    applyUrl(changes[STORAGE_KEY].newValue || DEFAULT_URL);
  });

  setInterval(mount, CHECK_MS);
})();
