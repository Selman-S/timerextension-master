// Dark skin for the embedded hype-cro task page. Runs inside that frame.
(() => {
  'use strict';

  const STYLE_ID = 'hype-is-takibi-dark';

  const inject = () => {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      html.ha-dark {
        color-scheme: dark;
        --ink: #ebeefd;
        --muted: #b4b7bd;
        --line: #414561;
        --bg: #21262a;
        --accent: #a78bfa;
      }
      html.ha-dark body { background: #21262a !important; color: #ebeefd !important; }
      html.ha-dark input[type="search"],
      html.ha-dark button {
        background: #2a3036 !important;
        color: #ebeefd !important;
        border-color: #414561 !important;
      }
      html.ha-dark button.is-on {
        background: #6d4dff !important;
        color: #fff !important;
        border-color: #6d4dff !important;
      }
      html.ha-dark article,
      html.ha-dark .row { background: #21262a !important; }
      html.ha-dark .row:hover { background: #323844 !important; }
      html.ha-dark .badge { background: #3b3358 !important; color: #ddd6fe !important; }
      html.ha-dark .notes { color: #c2c6dc !important; }
      html.ha-dark main { scrollbar-color: #6d4dff #2a3036; }
      html.ha-dark main::-webkit-scrollbar-track { background: #2a3036; }
      html.ha-dark main::-webkit-scrollbar-thumb { background: #6d4dff; border-color: #2a3036; }
    `;
    (document.head || document.documentElement).appendChild(style);
  };

  const apply = (dark) => {
    inject();
    document.documentElement.classList.toggle('ha-dark', !!dark);
  };

  apply(new URLSearchParams(location.search).get('theme') === 'dark');
})();
