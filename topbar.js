/* The arrow at the top right of every game. It slides the top bar away for more room, and brings it back.
   The choice is remembered on this device. */
(function(){
  var bar = document.querySelector('.masthead, .dx2-title'); if(!bar) return;
  var tools = document.querySelector('.dx2-toolbar'), fixed = bar.classList.contains('masthead'), root = document.documentElement, KEY = 'neurole_topbar_hidden';
  var css = document.createElement('style');
  css.textContent = '.tb-arrow{position:' + (fixed ? 'fixed' : 'absolute') + ';top:' + (fixed ? 14 : 18) + 'px;right:12px;z-index:51;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer;pointer-events:auto !important;opacity:1 !important;}' +
    '.tb-arrow:hover{background:rgba(127,127,127,.16);} .tb-arrow:focus-visible{outline:3px solid #2457e6;outline-offset:1px;}' +
    '.tb-arrow svg{width:26px;height:26px;transition:transform .25s ease;} .bar-up .tb-arrow svg{transform:rotate(180deg);} ' + (fixed ? '.bar-up .tb-arrow{top:6px;}' : '') + '' +
    '.masthead{transition:transform .25s ease;} .bar-up .masthead{transform:translateY(-102%) !important;visibility:hidden;}' +
    '.bar-up body{--head:0px !important;} ' + (fixed ? '.bar-up body{padding-top:0 !important;}' : '') +
    '@media(max-width:760px){.bar-up body:not(.g):not(.t){padding-top:'+(fixed?'46px':'0')+' !important;}}' +
    '@media(max-width:1160px){.bar-up .dx2-tools{margin-right:44px;}}' +
    '.dx2-title{padding-right:60px;} .bar-up .dx2-title{display:none !important;}' +
    '.bar-up .g-top{padding-right:58px;} .bar-up .t-num.r{right:62px;}' +
    '@media(max-width:560px){body.playing .tb-arrow{display:none;} body.playing .t-num.r{right:12px !important;}}' +
    '@media(prefers-reduced-motion:reduce){.tb-arrow svg,.masthead{transition:none;}}';
  document.head.appendChild(css);
  var b = document.createElement('button'); b.type = 'button'; b.className = 'tb-arrow';
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
  function set(up, save){
    root.classList.toggle('bar-up', up); b.setAttribute('aria-expanded', String(!up)); b.setAttribute('aria-label', up ? 'Show the top bar' : 'Hide the top bar'); b.title = up ? 'Show the top bar' : 'Hide the top bar';
    if(!fixed && tools){ (up ? tools : document.body).appendChild(b); b.style.top = up ? 'calc(50% - 22px)' : ''; }   // Diagnosely: the arrow joins the toolbar while the title is away
    if(save) try{ localStorage.setItem(KEY, up ? '1' : ''); }catch(e){}
    window.dispatchEvent(new Event('resize')); setTimeout(function(){ window.dispatchEvent(new Event('resize')); }, 280);
  }
  b.addEventListener('click', function(){ set(!root.classList.contains('bar-up'), true); });
  document.body.appendChild(b);
  var was = ''; try{ was = localStorage.getItem(KEY); }catch(e){} set(was === '1');
})();
