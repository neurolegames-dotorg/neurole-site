/* Runs in the <head> of every page, before anything is drawn.
 * Stops the white flash when moving between pages or refreshing:
 *  - sets light/dark straight away (following the device setting), so a
 *    dark page never starts out white
 *  - paints the page background colour immediately
 *  - turns off colour transitions while the page loads, so nothing fades
 *    from white to dark
 *  - lets Chrome/Edge/Safari cross-fade smoothly from one page to the next
 */
(function(){
  var root = document.documentElement;
  try{
    if(root.dataset.theme !== 'light' && root.dataset.theme !== 'dark'){
      var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'dark' : 'light';
    }
  }catch(e){}

  root.classList.add('nl-no-anim');

  var css =
    '@view-transition{navigation:auto;}' +
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.2s;}' +
    'html{background:#FCFBF8;}' +
    'html[data-theme="dark"]{background:#111217;}' +
    'html.nl-no-anim,html.nl-no-anim *{transition:none !important;}' +
    /* the page content used to fade in from invisible, which looked like a blank flash */
    'main{animation:none !important;}';
  var style = document.createElement('style');
  style.id = 'nl-theme-init';
  style.textContent = css;
  (document.head || root).appendChild(style);

  function ready(){
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ root.classList.remove('nl-no-anim'); }); });
  }
  if(document.readyState === 'complete') ready();
  else window.addEventListener('load', ready);
  // coming back with the browser's back button
  window.addEventListener('pageshow', function(e){ if(e.persisted) root.classList.remove('nl-no-anim'); });
})();
