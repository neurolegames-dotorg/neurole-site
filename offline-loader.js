/* Neurole offline loading screen (shared by all games)
 *
 * Include on a game page with:
 *   <script src="/offline-loader.js?v=1" data-game="diagnosely"></script>
 * data-game is one of: diagnosely, synapse, brainer
 *
 * When the page opens with no internet:
 *   1. The synapse "Loading . . ." screen shows, with the neurotransmitters
 *      and sparkles flowing across the gap like the home-page neuron.
 *   2. After a few seconds, if there is still no internet, it fades into a
 *      greyed-out, empty version of the game.
 *   3. As soon as the internet comes back, the page reloads by itself.
 *
 * Diagnosely is different: it never shows the synapse screen. The empty,
 * greyed-out outline of the game shows from the moment the page opens and
 * is swapped for the real case as soon as it has loaded.
 *
 * It also registers /sw.js, which keeps a copy of the game pages so they
 * can open at all without wifi.
 */
(function(){
  'use strict';
  var script = document.currentScript;
  var GAME = (script && script.getAttribute('data-game')) || '';
  var GREY_AFTER_MS = 4000;     // how long the loading screen shows before greying out
  var CYCLE_MS = 6000;          // time for a molecule to cross the gap
  var root = document.documentElement;

  // ---- offline cache ----
  if('serviceWorker' in navigator && location.protocol === 'https:'){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }

  var OFFLINE = navigator.onLine === false;

  // Diagnosely: the outline of the game IS the loading screen
  var OUTLINE_ONLY = GAME === 'diagnosely';
  if(OUTLINE_ONLY) root.classList.add('nl-offline', 'nl-boot');

  // Offline: hide the page straight away so the broken game never flashes
  if(OFFLINE && !OUTLINE_ONLY) root.classList.add('nl-wait');

  var css = '' +
    'html.nl-wait body > *:not(#nl-loader){visibility:hidden !important;}' +
    '#nl-loader{position:fixed;inset:0;z-index:2147483000;background:var(--paper,#fff);display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .45s ease;}' +
    '#nl-loader.nl-out{opacity:0;pointer-events:none;}' +
    '.nl-stage{position:relative;display:flex;align-items:center;width:min(580px,92vw);}' +
    '.nl-end{width:30%;height:auto;flex:0 0 auto;position:relative;z-index:2;}' +
    '.nl-gap{position:relative;flex:1;align-self:stretch;min-height:120px;}' +
    '.nl-mol{position:absolute;left:0;top:50%;transform:translate(-50%,-50%);height:auto;opacity:0;will-change:left,opacity;}' +
    '.nl-loading{margin:34px 0 0;font:700 clamp(30px,6vw,44px)/1 Lora,"Crete Round",Georgia,serif;color:#5C305C;letter-spacing:.01em;}' +
    '.nl-loading i{font-style:normal;display:inline-block;margin-left:.18em;animation:nlDot 1.4s ease-in-out infinite;}' +
    '.nl-loading i:nth-child(2){animation-delay:.2s;}.nl-loading i:nth-child(3){animation-delay:.4s;}' +
    '@keyframes nlDot{0%,60%,100%{opacity:1;}30%{opacity:.25;}}' +
    '.nl-home{margin-top:26px;font:400 16px/1.2 Arial,Helvetica,sans-serif;color:#5C305C;text-decoration:underline;text-underline-offset:3px;opacity:0;transition:opacity .6s ease;}' +
    '.nl-home.nl-show{opacity:1;}' +
    ':root[data-theme="dark"] .nl-mol.nl-ink{filter:invert(1);}' +
    ':root[data-theme="dark"] .nl-loading{color:#D9A9CF;}' +
    '@media (prefers-reduced-motion:reduce){.nl-loading i{animation:none;}}' +

    /* ---------- greyed-out empty game (after the loading screen) ---------- */
    'html.nl-offline .adsbygoogle,html.nl-offline .ad-slot{display:none !important;}' +
    'html.nl-offline button:not(.hamburger-btn):not(.mobile-nav-close):not(.theme-toggle-btn),html.nl-offline input{pointer-events:none;}' +

    /* Diagnosely */
    'html.nl-offline #result-area,html.nl-offline #sheet-warning-banner,html.nl-offline #closest-note,' +
    'html.nl-offline:not(.nl-boot) .dx2-intro,html.nl-offline .dxe,html.nl-offline .why-pop,html.nl-offline .dx2-ac{display:none !important;}' +
    'html.nl-boot .dx2-intro button{pointer-events:auto;}' +
    'html.nl-offline #game-content{display:block !important;}' +
    'html.nl-offline .dx2-cols{display:grid !important;}' +
    'html.nl-offline #guess-area{display:block !important;}' +
    // same boxes in the same places as the real game, so nothing jumps
    'html.nl-offline .dx2-case{display:block !important;min-height:88px;}' +
    'html.nl-offline .dx2-case > *,html.nl-offline #hint-badge{visibility:hidden;}' +
    'html.nl-offline .dx2-qbox > *:not(.dx2-empty){display:none !important;}' +
    'html.nl-offline .syn-dot{background:#C9C9C9 !important;border-color:#C9C9C9 !important;}' +
    'html.nl-offline .choice-btn-placeholder{background:#EDEDED !important;border:none !important;min-height:52px;border-radius:12px !important;}' +
    'html.nl-offline .choice-btn-placeholder::before,html.nl-offline .choice-btn-placeholder::after{display:none !important;}' +
    ':root[data-theme="dark"].nl-offline .choice-btn-placeholder{background:#26252C !important;}' +
    'html.nl-offline .progress-bar-wrap{visibility:hidden;}' +
    'html.nl-offline #specimen{border:none !important;box-shadow:none !important;}html.nl-offline #specimen::before,html.nl-offline #specimen::after{display:none !important;}' +

    /* The Synapse */
    'html.nl-offline #syn-start,html.nl-offline #htp-backdrop,html.nl-offline #syn-end,html.nl-offline #syn-reopen{display:none !important;}' +
    'html.nl-offline #syn-game{display:block !important;}' +
    'html.nl-offline .syn-actions .btn{opacity:.45;}' +

    /* The Brainer */
    'html.nl-offline #round-setup,html.nl-offline #ai-col,html.nl-offline #learn-fab,html.nl-offline #neuro-result-modal{display:none !important;}' +
    'html.nl-offline #game-play{display:block !important;}' +
    'html.nl-offline #specimen-img,html.nl-offline #specimen-cap{visibility:hidden !important;}' +
    'html.nl-offline #specimen{min-height:240px;background:#EDEDED !important;border-color:transparent !important;border-radius:14px;}' +
    ':root[data-theme="dark"].nl-offline #specimen{background:#26252C !important;}' +
    'html.nl-offline #score-tag,html.nl-offline #score-pill,html.nl-offline #difficulty-badge{visibility:hidden !important;}';

  var style = document.createElement('style');
  style.id = 'nl-loader-style';
  style.textContent = css;
  (document.head || root).appendChild(style);

  var MOLS = [
    { src: '/loader-serotonin.png',      w: 62, ink: true,  top: 30 },
    { src: '/loader-sparkle.png',        w: 22, ink: false, top: 66 },
    { src: '/loader-dopamine.png',       w: 58, ink: true,  top: 72 },
    { src: '/loader-norepinephrine.png', w: 46, ink: true,  top: 36 },
    { src: '/loader-sparkle.png',        w: 16, ink: false, top: 50 },
    { src: '/loader-dopamine.png',       w: 50, ink: true,  top: 46 }
  ];

  function buildLoader(){
    var el = document.createElement('div');
    el.id = 'nl-loader';
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<div class="nl-stage" aria-hidden="true">' +
        '<img class="nl-end" src="/loader-neuron-left.png" alt="">' +
        '<div class="nl-gap" id="nl-gap"></div>' +
        '<img class="nl-end" src="/loader-neuron-right.png" alt="">' +
      '</div>' +
      '<p class="nl-loading">Loading<i>.</i><i>.</i><i>.</i></p>';
    document.body.appendChild(el);

    // Molecules and sparkles drift from the left neuron to the right one,
    // fading in and out at each end, the same way as the home-page synapse.
    var gap = el.querySelector('#nl-gap');
    var parts = MOLS.map(function(m, i){
      var img = document.createElement('img');
      img.src = m.src; img.alt = '';
      img.className = 'nl-mol' + (m.ink ? ' nl-ink' : '');
      img.style.width = m.w + 'px';
      img.style.top = m.top + '%';
      gap.appendChild(img);
      return { el: img, phase: i / MOLS.length };
    });
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var start = null, running = true;
    function render(frac){
      parts.forEach(function(p){
        var pos = (p.phase + frac) % 1;
        p.el.style.left = (pos * 100) + '%';
        var o = 1;
        if(pos < 0.12) o = pos / 0.12;
        else if(pos > 0.88) o = (1 - pos) / 0.12;
        p.el.style.opacity = String(Math.max(0, Math.min(1, o)));
      });
    }
    function loop(ts){
      if(!running) return;
      if(start === null) start = ts;
      render(((ts - start) % CYCLE_MS) / CYCLE_MS);
      requestAnimationFrame(loop);
    }
    if(reduce) render(0.05); else requestAnimationFrame(loop);
    return { el: el, stop: function(){ running = false; } };
  }

  // ---------- empty, greyed-out version of each game ----------
  function todayLabel(){
    try{
      return new Date().toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric', timeZone:'America/New_York' });
    }catch(e){ return ''; }
  }

  function skeleton(){
    if(GAME === 'diagnosely'){
      var date = document.getElementById('game-date-today');
      if(date && /loading/i.test(date.textContent)) date.textContent = todayLabel();
      var g = document.getElementById('past-guesses');
      if(g && !g.querySelector('.dx2-slot')){
        g.innerHTML = '<div class="dx2-slot"></div><div class="dx2-slot"></div><div class="dx2-slot"></div><div class="dx2-slot"></div><div class="dx2-slot"></div>';
      }
      var input = document.getElementById('mobile-dx-input');
      if(input){ input.disabled = true; input.placeholder = ''; }
    }
    else if(GAME === 'synapse'){
      var grid = document.getElementById('syn-grid');
      if(grid && grid.querySelectorAll('.syn-tile').length !== 16){
        grid.innerHTML = new Array(17).join('<div class="syn-tile syn-tile-placeholder"></div>');
      }
      ['syn-solved','syn-msg'].forEach(function(id){ var e = document.getElementById(id); if(e) e.innerHTML = ''; });
      var dots = document.getElementById('syn-dots');
      if(dots && !dots.children.length) dots.innerHTML = new Array(5).join('<span class="syn-dot"></span>');
    }
    else if(GAME === 'brainer'){
      var ch = document.getElementById('choices');
      if(ch && !ch.querySelector('.choice-btn-placeholder')){
        ch.innerHTML = new Array(5).join('<button class="choice-btn choice-btn-placeholder" disabled></button>');
      }
      var bar = document.getElementById('progress-bar');
      if(bar) bar.style.width = '0%';
    }
  }

  // ---------- run ----------
  // reason: 'offline' (no internet), 'nocase' (no puzzle in the sheet for today)
  // or 'notfound' (the 404 page)
  var started = false;
  function begin(reason){
    if(started) return; started = true;
    reason = reason || 'offline';

    // Diagnosely: no synapse screen, just keep the empty outline up
    if(OUTLINE_ONLY){
      root.classList.add('nl-offline');
      root.classList.remove('nl-boot');
      skeleton();
      if(reason === 'offline') window.addEventListener('online', function(){ location.reload(); });
      return;
    }

    var loader = buildLoader();

    // Missing page (404): the neuron screen stays, and a link home fades in
    if(reason === 'notfound'){
      var home = document.createElement('a');
      home.className = 'nl-home'; home.href = '/'; home.textContent = 'Go to the homepage';
      loader.el.appendChild(home);
      setTimeout(function(){ home.classList.add('nl-show'); }, 2500);
      return;
    }

    var timer = setTimeout(function(){
      if(reason === 'offline' && navigator.onLine) return;   // reload handles it
      root.classList.add('nl-offline');
      root.classList.remove('nl-wait');
      skeleton();
      // Game code may still be trying to load; keep the empty board in place
      var keep = setInterval(skeleton, 1000);
      setTimeout(function(){ clearInterval(keep); }, 15000);
      loader.el.classList.add('nl-out');
      setTimeout(function(){ loader.stop(); loader.el.remove(); }, 500);
    }, GREY_AFTER_MS);

    if(reason === 'offline'){
      window.addEventListener('online', function(){
        clearTimeout(timer);
        location.reload();
      });
    }
  }

  // Games can show the same screen themselves, e.g. when there is no case today:
  //   window.NeuroleLoader.show('nocase')
  // Diagnosely also calls outline() when it starts loading a case and ready()
  // once the case is in, which swaps the outline for the real game.
  var oldPlaceholder = null;
  window.NeuroleLoader = {
    show: function(reason){ begin(reason || 'nocase'); },
    outline: function(){
      var input = document.getElementById('mobile-dx-input');
      if(input && oldPlaceholder === null) oldPlaceholder = input.placeholder;
      skeleton();
    },
    ready: function(){
      if(OFFLINE || started) return;
      root.classList.remove('nl-offline', 'nl-boot');
      var input = document.getElementById('mobile-dx-input');
      if(input){ input.disabled = false; if(oldPlaceholder !== null) input.placeholder = oldPlaceholder; }
      var g = document.getElementById('past-guesses');
      if(g) g.innerHTML = '';
    }
  };

  if(OFFLINE){
    if(document.body) begin('offline');
    else document.addEventListener('DOMContentLoaded', function(){ begin('offline'); });
  }
})();
