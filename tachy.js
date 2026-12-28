/* Tachy: name as many as you can in 50 seconds. Every answer is a heartbeat, and rarer answers beat harder.
   Questions live in tachy-questions.js. Live rooms use PeerJS (browser to browser), so there is no server to run. */
(() => {
const SECONDS = window.TACHY_SECONDS || 50, ROUNDS = 3, UNIQUE = 20, RECALL = 25, FIRST_DAY = '2026-12-28', LIVE = window.TACHY_LIVE !== false;
const app = document.getElementById('tachy'), reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = (k, v) => { try{ if(v === undefined) return JSON.parse(localStorage.getItem('tachy_'+k)); localStorage.setItem('tachy_'+k, JSON.stringify(v)); }catch(e){ return null; } };
const today = new Date().toLocaleDateString('en-CA', {timeZone:'America/New_York'}), dayNo = Math.max(1, Math.round((Date.parse(today)-Date.parse(FIRST_DAY))/864e5)+1);
const h = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for(const [k, v] of Object.entries(props)) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(Boolean)); return e; };
const screen = (cls, ...kids) => { stopRound(); document.body.classList.toggle('playing', cls === 't-play'); app.replaceChildren(h('section', {className:cls}, ...kids)); scrollTo(0, 0); };
const btn = (text, cls, fn) => h('button', {type:'button', className:cls, textContent:text, onclick:fn});

/* ---------- questions ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const bare = s => norm(s).replace(/^(the|a|an) /, '').replace(/ (disease|syndrome|nerve|nerves|gland|bone|bones|hormone)$/, '').replace(/(..)s$/, '$1');
const QS = []; for(const line of window.TACHY_QUESTIONS.trim().split('\n')){
  if(line[0] === '#'){ const [id, topic, prompt] = line.slice(2).split('|'); QS.push({id, topic, prompt, answers:[], keys:new Map()}); continue; }
  const [p, name, about, also] = line.split('|'), q = QS.at(-1), a = {p:+p, name, about, n:q.answers.length}; q.answers.push(a);
  for(const k of [name, ...also.split(',').filter(Boolean)]) for(const f of [norm(k), bare(k)]) if(f && !q.keys.has(f)) q.keys.set(f, a);
}
const byId = id => QS.find(q => q.id === id);
function far(a, b){ const d = [...Array(b.length+1).keys()]; for(let i = 1; i <= a.length; i++){ let p = d[0]; d[0] = i; for(let j = 1; j <= b.length; j++){ const t = d[j]; d[j] = Math.min(d[j]+1, d[j-1]+1, p+(a[i-1] !== b[j-1])); p = t; } } return d[b.length]; }
/* exact first, then small typos. Hypo and hyper are never treated as a typo of each other. */
const twist = s => (s.match(/hyp[oe]r?/g) || []).join();
function find(q, text){
  const t = norm(text), b = bare(text); if(!t) return null;
  if(q.keys.has(t)) return q.keys.get(t); if(q.keys.has(b)) return q.keys.get(b);
  if(t.length < 5) return null;
  let best = t.length > 8 ? 2.5 : 1.5, hit = null, tie = false;
  for(const [k, a] of q.keys){ if(k.length < 5 || k[0] !== t[0] || twist(k) !== twist(t) || Math.abs(k.length-t.length) > 2 || /\d/.test(k+t)) continue; const d = far(t, k); if(d < best){ best = d; hit = a; tie = false; } else if(d === best && a !== hit) tie = true; }
  return tie ? null : hit;
}
function rng(s){ return () => { s = (s+0x6D2B79F5)|0; let t = Math.imul(s^s>>>15, 1|s); t = t+Math.imul(t^t>>>7, 61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const shuffle = (a, r = Math.random) => { a = [...a]; for(let i = a.length-1; i > 0; i--){ const j = Math.floor(r()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const daily = () => { const out = []; for(let k = (dayNo-1)*ROUNDS; out.length < ROUNDS; k++){ const q = shuffle(QS, rng(77+Math.floor(k/QS.length)))[k%QS.length]; if(!out.includes(q)) out.push(q); } return out; };
const hide = a => { let t = a.about; for(const w of norm(a.name).split(' ')) if(w.length > 3) t = t.replace(new RegExp('\\b'+w.slice(0, Math.max(4, w.length-2))+'\\w*', 'gi'), '…'); return t; };

/* ---------- the strip ---------- */
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const HEIGHT = {10:.3, 25:.48, 50:.72, 100:1};
const wave = u => .13*Math.exp(-(((u+10)/3)**2)) - .14*Math.exp(-(((u+3.2)/1.3)**2)) + Math.exp(-((u/1.7)**2)) - .3*Math.exp(-(((u-3.6)/1.5)**2)) + .2*Math.exp(-(((u-13)/4.2)**2));
function strip(cv, beats, upto = 1, live){
  const w = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(3, devicePixelRatio || 1); if(!w) return;
  if(cv.width !== Math.round(w*dpr)){ cv.width = w*dpr; cv.height = H*dpr; }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = css('--t-paper'); c.fillRect(0, 0, w, H);
  for(const [step, col] of [[8, '--t-grid'], [40, '--t-grid2']]){ c.beginPath(); for(let x = .5; x < w; x += step){ c.moveTo(x, 0); c.lineTo(x, H); } for(let y = .5; y < H; y += step){ c.moveTo(0, y); c.lineTo(w, y); } c.strokeStyle = css(col); c.lineWidth = step > 8 ? 1 : .7; c.stroke(); }
  const base = H*.78, amp = H*.62, end = upto*w, pts = beats.map(b => [b.t*w, HEIGHT[b.p] || .3]);
  c.beginPath(); for(let x = 0; x <= end; x += .75){ let y = 0; for(const [bx, a] of pts) if(Math.abs(x-bx) < 26) y += wave(x-bx)*a; c.lineTo(x, base-y*amp); }
  c.strokeStyle = css('--t-ink'); c.lineWidth = 2.2; c.lineJoin = 'round'; c.stroke();
  if(live){ c.beginPath(); c.arc(end, base, 5, 0, 7); c.fillStyle = css('--t-rare'); c.fill(); }
}
const drawn = new Set(); const draw = (cv, ...a) => { const f = () => strip(cv, ...a); drawn.add([cv, f]); requestAnimationFrame(f); return cv; };
addEventListener('resize', () => drawn.forEach(d => d[0].isConnected ? d[1]() : drawn.delete(d)));
new MutationObserver(() => drawn.forEach(d => d[0].isConnected ? d[1]() : drawn.delete(d))).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
const canvas = label => h('canvas', {className:'t-strip', role:'img', 'aria-label':label});

/* ---------- sound ---------- */
let audio, quiet = store('quiet') || false;
function beep(p){ if(quiet) return; try{ audio ||= new AudioContext(); audio.resume(); const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.frequency.value = {10:520, 25:620, 50:780, 100:1040}[p] || 220; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t+.16); o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.17); }catch(e){} if(p >= 50 && navigator.vibrate) try{ navigator.vibrate(p/3); }catch(e){} }

/* ---------- one game ---------- */
let game, raf = 0, room = null;
function stopRound(){ cancelAnimationFrame(raf); raf = 0; }
function begin(mode, qs, extra = {}){ game = {mode, qs, r:0, rounds:[], bonus:0, ...extra}; countdown(); }
function countdown(){
  const q = game.qs[game.r]; let n = 3;
  const inp = h('input', {className:'t-field', 'aria-label':'Get ready', style:'position:absolute;opacity:0;pointer-events:none;height:1px'}), num = h('div', {textContent:n});
  screen('t-play', h('div', {className:'t-count'}, h('p', {textContent:game.calm ? 'Learning mode: no clock' : `Question ${game.r+1} of ${game.qs.length}`}), num, inp)); inp.focus({preventScroll:true});   // opens the phone keyboard early
  if(game.calm) return round(q);
  const id = setInterval(() => { if(!num.isConnected) return clearInterval(id); if(--n) num.textContent = n; else { clearInterval(id); round(q); } }, reduce ? 500 : 700);
}
function round(q){
  const R = {q, beats:[], found:[], half:[], score:0, tries:[]}; game.rounds[game.r] = R;
  const cv = canvas('Your heartbeat strip'), score = h('p', {className:'t-num l', textContent:'0'}), clock = h('p', {className:'t-num r'}), msg = h('p', {className:'t-msg', 'aria-live':'polite', textContent:'Type one answer at a time.'});
  const input = h('input', {id:'t-answer', placeholder:'Your answer', 'aria-label':'Your answer', autocomplete:'off', autocapitalize:'off', spellcheck:false, enterKeyHint:'send'}), chips = h('ul', {className:'t-chips'}), clue = h('p', {className:'t-clue', hidden:true}), rivals = h('div', {className:'t-rivals'});
  let hinted = null; const t0 = performance.now(), at = () => game.calm ? Math.min(.96, (R.beats.length+1)/(q.answers.length+1)) : Math.min(1, (performance.now()-t0)/1000/SECONDS);
  const form = h('form', {className:'t-form', onsubmit(e){ e.preventDefault(); enter(); }}, input, h('button', {className:'t-btn pink', textContent:'Enter'}));
  const say = (t, c = '') => { msg.className = 't-msg '+c; msg.textContent = t; };
  function enter(){
    const v = input.value.trim(); input.value = ''; input.focus({preventScroll:true}); if(!v || at() >= 1) return;
    const a = find(q, v); if(!a){ R.tries.push(v.slice(0, 40)); beep(0); return say(`“${v.slice(0, 40)}” isn’t on our list.`, 'no'); }
    if(R.found.includes(a)) return say(`${a.name} is already on your strip.`);
    const p = a === hinted ? a.p/2 : a.p; if(a === hinted){ R.half.push(a); hinted = null; clue.hidden = true; }
    R.found.push(a); R.score += p; R.beats.push({t:at(), p:a.p}); score.textContent = R.score; beep(a.p);
    say(`${a.name}, +${p}`, 'ok'); chips.prepend(h('li', {className:'p'+a.p}, a.name, h('b', {textContent:p})));
    if(game.calm) strip(cv, R.beats, at(), true); if(room) room.progress(R.score, R.found.length);
    if(R.found.length === q.answers.length) over();
  }
  function hint(){ hinted = q.answers.find(a => !R.found.includes(a)); if(!hinted) return; clue.textContent = 'Clue: '+hide(hinted); clue.hidden = false; input.focus({preventScroll:true}); }
  const over = () => { if(raf || game.calm){ stopRound(); room ? room.finish(R) : learn(R); } };
  screen('t-play', h('div', {className:'t-head'}, cv, score, clock), h('div', {className:'t-in'}, h('h1', {textContent:q.prompt}), form, msg, rivals, clue,
    h('div', {className:'t-row'}, btn('Give me a clue (half points)', 't-link', hint), game.calm && btn('I’m done', 't-link', over)), chips));
  if(room) room.board = () => rivals.replaceChildren(...room.others().map(p => h('span', {}, p.name+' ', h('b', {textContent:p.live})))), room.board();
  input.focus({preventScroll:true});
  if(game.calm){ clock.remove(); draw(cv, R.beats, 0.01, true); return; }
  (function tick(){ const t = at(), left = Math.ceil(SECONDS*(1-t)); clock.textContent = left; clock.classList.toggle('low', left <= 10); strip(cv, R.beats, t, true); if(t >= 1) return over(); raf = requestAnimationFrame(tick); })();
}

/* ---------- after each question: teach ---------- */
const missed = R => R.q.answers.filter(a => !R.found.includes(a));
function card(a, R, who){ const l = h('li', {className:R.found.includes(a) ? 'me' : ''}, h('b', {textContent:a.name}), h('span', {textContent:a.p}), h('p', {textContent:a.about})); if(who) l.append(h('em', {textContent:who})); return l; }
function learn(R, res){
  const miss = missed(R), five = miss.slice(0, 5), last = game.r+1 >= game.qs.length, cv = canvas(`Your strip: ${R.found.length} answers, ${R.score} points`);
  if(!game.calm || miss.length) remember(R.q, five);
  const rest = h('ul', {className:'t-cards', hidden:true}, ...R.q.answers.map(a => card(a, R, res && res.tag(a, R)))), more = btn(`See all ${R.q.answers.length} answers`, 't-link', () => { rest.hidden = !rest.hidden; more.textContent = rest.hidden ? `See all ${R.q.answers.length} answers` : 'Hide the full list'; });
  const next = () => { if(room) return room.next(); if(last) return check(); game.r++; countdown(); };
  screen('t-learn', draw(Object.assign(cv, {style:'height:120px'}), R.beats, 1), h('div', {className:'t-in'},
    h('h1', {textContent:R.score+' points'}), h('p', {className:'t-soft', textContent:`You named ${R.found.length} of ${R.q.answers.length}. ${R.q.prompt}.`}),
    res && standings(res.players), res && res.mine.length && h('p', {}, h('b', {textContent:'Only you said: '}), `${res.mine.join(', ')}. +${UNIQUE} each.`),
    five.length && h('h2', {textContent:miss.length > 5 ? 'Learn these five first' : 'The ones you missed'}), h('ul', {className:'t-cards'}, ...five.map(a => card(a, R))),
    more, rest, R.tries.length && h('p', {className:'t-soft'}, `Not on our list: ${R.tries.join(', ')}. Think one is right? `, h('a', {href:'https://neurole.org/contact.html', target:'_blank', rel:'noopener', textContent:'Tell us', style:'text-decoration:underline'}), ' and we’ll check it.')),
    h('div', {className:'t-foot'}, h('div', {className:'t-in'}, room && !room.host ? h('p', {className:'t-soft', style:'margin:12px 0', textContent:last ? 'Waiting for the host to show the final scores.' : 'Waiting for the host to start the next question.'}) : btn(room ? last ? 'Final scores' : 'Next question' : last ? 'Quick check' : 'Next question', 't-btn', next))));
}
/* missed answers come back the next day, then after 3, 7 and 21 days */
const GAP = [1, 3, 7, 21], day = n => new Date(Date.parse(today)+n*864e5).toISOString().slice(0, 10);
function remember(q, list){ const M = store('review') || []; for(const a of list) if(!M.some(m => m.q === q.id && m.a === a.name)) M.push({q:q.id, a:a.name, s:0, due:day(1)}); store('review', M.slice(-150)); }
function mark(q, a, ok){ const M = store('review') || [], m = M.find(m => m.q === q.id && m.a === a.name); if(!m) return; if(m.due > today && ok) return; m.s = ok ? m.s+1 : 0; m.due = day(GAP[Math.min(m.s, 3)]); store('review', m.s > 3 ? M.filter(x => x !== m) : M); }
const due = () => (store('review') || []).filter(m => m.due <= today).map(m => { const q = byId(m.q), a = q && q.answers.find(a => a.name === m.a); return a && {q, a, old:true}; }).filter(Boolean);

/* ---------- quick check: did it stick? ---------- */
function check(only){
  const now = only ? [] : game.rounds.flatMap(R => shuffle(missed(R).slice(0, 5)).slice(0, 1).map(a => ({q:R.q, a}))), items = [...now, ...shuffle(due()).slice(0, only ? 10 : 2)]; let i = 0, right = 0;
  if(!items.length) return only ? home() : results();
  (function ask(){
    if(i >= items.length){ if(only) return screen('t-learn', h('div', {className:'t-in'}, h('h1', {textContent:`${right} of ${items.length} remembered`}), h('p', {textContent:'The ones you got come back later. The ones you missed come back tomorrow.'}), btn('Back to start', 't-btn', home))); game.bonus = right*RECALL; game.asked = items.length; return results(); }
    const {q, a, old} = items[i], opts = shuffle([a, ...shuffle(q.answers.filter(x => x !== a)).slice(0, 3)]), go = btn(i+1 < items.length ? 'Next' : 'See results', 't-btn', () => { i++; ask(); }), out = h('p', {className:'t-msg', 'aria-live':'polite'}); go.hidden = true;
    const box = h('div', {className:'t-opts'}, ...opts.map(o => btn(o.name, '', e => { [...box.children].forEach((b, k) => { b.disabled = true; if(opts[k] === a) b.className = 'y'; }); const ok = o === a; if(!ok) e.currentTarget.className = 'x'; else right++; mark(q, a, ok); beep(ok ? 50 : 0); out.className = 't-msg '+(ok ? 'ok' : 'no'); out.textContent = ok ? only ? 'Right.' : `Right, +${RECALL}` : `It was ${a.name}. ${a.about}`; go.hidden = false; go.focus({preventScroll:true}); })));
    screen('t-learn', h('div', {className:'t-in'}, h('p', {className:'t-soft', textContent:`${old ? 'From an earlier day' : 'Quick check'}, ${i+1} of ${items.length}`}), h('h1', {textContent:'Which one is it?'}), h('p', {className:'t-q', textContent:hide(a)}), box, out, go));
  })();
}

/* ---------- results ---------- */
const bars = R => R.beats.map(b => ({10:'▂', 25:'▃', 50:'▅', 100:'█'})[b.p]).join('') || '▁';
async function share(b, text, url){ const old = b.textContent; try{ if(navigator.share && matchMedia('(hover:none)').matches && LIVE) await navigator.share({text:text+'\n'+url}); else { await navigator.clipboard.writeText(text+'\n'+url); b.textContent = 'Copied'; setTimeout(() => b.textContent = old, 1600); } }catch(e){} }
const page = () => /^https?:/.test(location.protocol) && LIVE ? location.href.split(/[?#]/)[0] : 'https://neurole.org/tachy.html';
const figures = rounds => h('div', {className:'t-strips'}, ...rounds.map(R => h('figure', {}, draw(canvas(R.q.prompt), R.beats, 1), h('figcaption', {textContent:`${R.q.prompt.replace(/^Name (the )?/, '').replace(/^./, c => c.toUpperCase())}: ${R.score}`}))));
function results(){
  const total = game.rounds.reduce((s, R) => s+R.score, 0)+game.bonus, isDaily = game.mode === 'daily', n = game.rounds.reduce((s, R) => s+R.found.length, 0);
  if(isDaily){ const S = store('streak') || {n:0, last:'', best:0}; if(S.last !== today){ S.n = S.last === day(-1) ? S.n+1 : 1; S.last = today; S.best = Math.max(S.best, total); store('streak', S); }
    store('daily', {date:today, bonus:game.bonus, asked:game.asked, rounds:game.rounds.map(R => ({q:R.q.id, score:R.score, beats:R.beats, found:R.found.map(a => a.n)}))}); }
  showResults(total, n, isDaily);
}
function showResults(total, n, isDaily){
  const S = store('streak') || {}, text = `Tachy ${isDaily ? 'Daily '+dayNo : ''}: ${total}\n${game.rounds.map(bars).join('\n')}`.replace(' :', ':'), rival = game.rival;
  screen('t-learn', figures(game.rounds), h('div', {className:'t-in'}, h('p', {className:'t-total', textContent:total}),
    h('p', {style:'font-size:18px;margin:8px 0 20px'}, rival != null ? total > rival ? `You beat your friend’s ${rival}. ` : total === rival ? 'A tie with your friend. ' : `Your friend still leads with ${rival}. ` : '', `${n} answers${game.bonus ? `, plus ${game.bonus} from the quick check` : ''}.${isDaily && S.n > 1 ? ` That’s ${S.n} days in a row.` : ''}`),
    h('div', {className:'t-row'}, btn('Share', 't-btn pink', e => share(e.currentTarget, text, page())), btn('Challenge a friend', 't-btn alt', e => share(e.currentTarget, `I got ${total} on Tachy. Same three questions, your turn:`, `${page()}#vs-${game.qs.map(q => q.id).join('-')}-${total}`))),
    h('p', {className:'t-row', style:'margin-top:14px'}, btn('Practice a topic', 't-link', topics), btn('Back to start', 't-link', home)),
    isDaily && h('p', {className:'t-soft', textContent:'New questions at midnight Eastern. The answers you missed come back tomorrow for a quick check.'})));
}
const standings = players => h('table', {className:'t-table'}, h('tbody', {}, ...[...players].sort((a, b) => b.score-a.score).map((p, i) => h('tr', {}, h('td', {textContent:i+1}), h('td', {textContent:p.name+(room && p.id === room.me ? ' (you)' : '')}), h('td', {textContent:p.score})))));

/* ---------- start, topics ---------- */
function startDaily(){
  const d = store('daily'); if(d && d.date === today && d.rounds.every(x => byId(x.q))){ game = {mode:'daily', qs:d.rounds.map(x => byId(x.q)), bonus:d.bonus, asked:d.asked, rounds:d.rounds.map(x => ({...x, q:byId(x.q)}))}; return showResults(d.rounds.reduce((s, x) => s+x.score, 0)+d.bonus, d.rounds.reduce((s, x) => s+x.found.length, 0), true); }
  begin('daily', daily());
}
function home(){
  if(room){ room.close(); room = null; } if(location.hash) history.replaceState(null, '', location.pathname);
  const cv = canvas('A heart monitor strip with small, medium and tall beats'), D = due().length, done = (store('daily') || {}).date === today;
  const demo = [[.07,10],[.16,25],[.24,10],[.35,50],[.44,10],[.53,100],[.63,25],[.71,50],[.8,10],[.9,100]].map(([t, p]) => ({t, p}));
  const tier = [[10, 'Everyone says it'], [25, 'Most people know it'], [50, 'You studied for this'], [100, 'Hardly anyone says it']];
  screen('t-start', h('div', {className:'t-hero'}, cv), h('div', {className:'t-in t-home'}, h('h1', {textContent:'Tachy'}),
    h('p', {className:'lead', textContent:'Name as many as you can in 50 seconds. Every right answer is a heartbeat, and the rare ones beat harder.'}),
    h('div', {className:'t-row'}, btn(done ? 'See today’s result' : 'Play today’s three', 't-btn pink', startDaily), btn('Play with friends', 't-btn', () => lobby()), btn('Practice', 't-btn alt', topics)),
    D > 0 && h('p', {style:'margin:14px 0 0'}, btn(`Review ${Math.min(10, D)} you missed before`, 't-link', () => check(true))),
    h('ul', {className:'t-how'}, ...tier.map(([p, t]) => h('li', {}, draw(canvas(''), [{t:.5, p}], 1), h('b', {textContent:p}), t))),
    h('p', {className:'t-fine'}, 'For learning, not medical advice. ', btn(quiet ? 'Turn sound on' : 'Turn sound off', 't-link', e => { quiet = !quiet; store('quiet', quiet); e.currentTarget.textContent = quiet ? 'Turn sound on' : 'Turn sound off'; }))));
  if(reduce) draw(cv, demo, 1); else { const t0 = performance.now(); (function go(){ if(!cv.isConnected) return; const t = Math.min(1, (performance.now()-t0)/2600); strip(cv, demo, t, t < 1); if(t < 1) requestAnimationFrame(go); else draw(cv, demo, 1); })(); }
}
function topics(){
  if(room){ room.close(); room = null; }
  const calm = h('input', {type:'checkbox', id:'t-calm', checked:!!store('calm'), onchange(){ store('calm', this.checked); }}), groups = [...new Set(QS.map(q => q.topic))];
  screen('t-learn', h('div', {className:'t-in'}, h('h1', {textContent:'Practice a topic'}), h('label', {className:'t-switch'}, calm, 'Learning mode: no clock, take your time'),
    ...groups.flatMap(g => [h('h2', {textContent:g}), h('div', {className:'t-topics'}, ...QS.filter(q => q.topic === g).map(q => btn(q.prompt, '', () => begin('practice', [q], {calm:calm.checked}))))]), btn('Back', 't-link', home)));
}

/* ---------- live rooms ---------- */
const LETTERS = 'BCDFGHJKLMNPQRSTVWXZ', PREFIX = 'neurole-tachy-', clean = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Player';
function lobby(code = ''){
  if(!LIVE || !window.Peer) return screen('t-learn', h('div', {className:'t-in'}, h('h1', {textContent:'Play with friends'}), h('p', {textContent:LIVE ? 'Live rooms could not load. Check your connection and reload the page.' : 'Live rooms work once the game is on neurole.org. This preview can’t connect two phones.'}), btn('Back', 't-btn', home)));
  const name = h('input', {id:'t-name', className:'t-field', maxLength:14, placeholder:'Your first name or nickname', 'aria-label':'Your name', autocomplete:'off', value:store('name') || ''}), box = h('input', {id:'t-room', className:'t-field', maxLength:4, placeholder:'Room code', 'aria-label':'Room code', autocomplete:'off', autocapitalize:'characters', spellcheck:false, value:code}), msg = h('p', {className:'t-msg no', 'aria-live':'polite'});
  const go = fn => () => { const n = name.value.trim(); if(!n){ msg.textContent = 'Add a name first.'; return name.focus(); } store('name', n); fn(clean(n)); };
  const create = btn('Start a room', 't-btn pink', go(n => openRoom(n, null, msg)));
  screen('t-learn', h('div', {className:'t-in'}, h('h1', {textContent:'Play with friends'}), h('p', {textContent:'Up to 8 people, each on their own phone or computer. Everyone gets the same three questions at the same time, and answers nobody else says earn a bonus.'}),
    name, h('div', {className:'t-form'}, box, btn('Join', 't-btn', go(n => { const c = box.value.trim().toUpperCase(); if(!/^[A-Z]{4}$/.test(c)){ msg.textContent = 'Room codes are four letters.'; return; } openRoom(n, c, msg); }))), msg, !code && h('p', {className:'t-soft', textContent:'No code yet?'}), !code && create,
    h('p', {className:'t-fine', textContent:'Rooms connect your devices directly, so only share a code with people you know.'}), btn('Back', 't-link', home)));
}
function openRoom(name, code, msg){
  const host = !code, opt = window.TACHY_PEER || {}; code ||= Array.from({length:4}, () => LETTERS[Math.floor(Math.random()*LETTERS.length)]).join('');
  msg.className = 't-msg'; msg.textContent = 'Connecting…';
  const peer = host ? new Peer(PREFIX+code, opt) : new Peer(opt), links = new Map(); let dead = false, up = null, players = [], finds = {}, timer = 0;
  const fail = t => { if(dead) return; R.close(); room = null; lobby(host ? '' : code); const m = app.querySelector('.t-msg'); if(m) m.textContent = t; };
  const all = m => links.forEach(c => c.open && c.send(m)), pub = () => players.map(({id, name, score, live}) => ({id, name, score, live}));
  const R = room = {host, code, me:host ? 'host' : null, board:null, others:() => players.filter(p => p.id !== R.me),
    close(){ dead = true; clearTimeout(timer); peer.destroy(); },
    progress(live, n){ if(host){ players[0].live = players[0].score+live; push(); } else up.send({k:'live', live}); },
    finish(r){ screen('t-play', h('div', {className:'t-count'}, h('p', {textContent:'Time! Waiting for everyone’s answers.'}))); const m = {k:'done', r:game.r, found:r.found.map(a => a.n), score:r.score}; host ? done('host', m) : up.send(m); },
    next(){ if(game.r+1 >= game.qs.length){ all({k:'end', players:pub()}); final(pub()); } else launch(game.r+1); }};
  const push = () => { all({k:'live', players:pub()}); R.board && R.board(); };
  function wait(){
    const list = h('ul', {className:'t-chips'}, ...players.map(p => h('li', {textContent:p.name}))), link = `${page()}#join-${code}`;
    screen('t-learn', h('div', {className:'t-in'}, h('p', {className:'t-soft', textContent:'Room code'}), h('p', {className:'t-code', textContent:code}), host && btn('Send the invite', 't-btn alt', e => share(e.currentTarget, `Join my Tachy room, code ${code}`, link)), h('h2', {textContent:`${players.length} in the room`}), list,
      h('p', {style:'margin-top:26px'}, host ? btn('Start the game', 't-btn pink', () => { game = null; launch(0); }) : 'Waiting for the host to start.'), btn('Leave', 't-link', home)));
  }
  function launch(r){ clearTimeout(timer); const qs = r ? game.qs : shuffle(QS).slice(0, ROUNDS); finds = {}; players.forEach(p => { if(!r) p.score = 0; p.live = p.score; }); all({k:'go', r, qs:qs.map(q => q.id), players:pub()}); play(r, qs); }
  function play(r, qs){ if(!r || !game || game.mode !== 'room') game = {mode:'room', qs, r, rounds:[], bonus:0}; game.r = r; countdown(); }
  function done(id, m){
    if(!game || m.r !== game.r || finds[id] || !Array.isArray(m.found)) return; const q = game.qs[game.r];
    finds[id] = [...new Set(m.found)].filter(n => q.answers[n]).slice(0, 80); const p = players.find(p => p.id === id); if(p) p.round = Math.max(0, Math.min(+m.score || 0, q.answers.reduce((s, a) => s+a.p, 0)));
    clearTimeout(timer); players.every(p => finds[p.id]) ? settle() : timer = setTimeout(settle, 6000);           // don't wait forever for someone who left
  }
  function settle(){ clearTimeout(timer); const count = {}; Object.values(finds).flat().forEach(n => count[n] = (count[n] || 0)+1);
    players.forEach(p => { const f = finds[p.id] || [], u = players.length > 1 ? f.filter(n => count[n] === 1).length : 0; p.score += (p.round || 0)+u*UNIQUE; p.live = p.score; p.round = 0; }); const m = {k:'res', r:game.r, finds, count, players:pub()}; all(m); show(m); }
  function show(m){ players = m.players; const r = game.rounds[game.r] || {q:game.qs[game.r], beats:[], found:[], half:[], score:0, tries:[]}, who = n => players.filter(p => (m.finds[p.id] || []).includes(n)).map(p => p.id === R.me ? 'you' : p.name), solo = players.length > 1 ? r.found.filter(a => m.count[a.n] === 1).map(a => a.name) : [];
    learn(r, {players, mine:solo, tag:a => { const w = who(a.n); return w.length ? 'Said by '+w.join(', ') : ''; }}); }
  function final(list){ players = list; const top = [...list].sort((a, b) => b.score-a.score);
    screen('t-learn', figures(game.rounds.filter(Boolean)), h('div', {className:'t-in'}, h('h1', {textContent:top[1] && top[0].score === top[1].score ? 'It’s a tie' : top[0].id === R.me ? 'You win' : `${top[0].name} wins`}), standings(list), host ? btn('Play again', 't-btn pink', () => launch(0)) : h('p', {textContent:'Waiting for the host to start another game.'}), btn('Leave', 't-link', home))); }
  peer.on('error', e => fail(e.type === 'peer-unavailable' ? 'No room with that code. Check the letters.' : e.type === 'unavailable-id' ? 'That code is taken. Try again.' : 'Could not connect. Some school and hospital networks block live rooms.'));
  if(host){
    peer.on('open', () => { players = [{id:'host', name, score:0, live:0}]; wait(); });
    peer.on('connection', c => c.on('open', () => {
      if(links.size >= 7 || game && game.mode === 'room' && raf){ c.send({k:'no'}); return setTimeout(() => c.close(), 400); }
      links.set(c.peer, c); const gone = () => { if(!links.delete(c.peer)) return; players = players.filter(p => p.id !== c.peer); all({k:'room', players:pub()}); if(app.querySelector('.t-code')) wait(); else if(game && Object.keys(finds).length && players.every(p => finds[p.id])) settle(); };
      c.on('close', gone); c.on('error', gone);
      c.on('data', m => { if(!m || typeof m !== 'object') return; const p = players.find(p => p.id === c.peer);
        if(m.k === 'hi' && !p){ players.push({id:c.peer, name:clean(m.name), score:0, live:0}); all({k:'room', players:pub()}); if(app.querySelector('.t-code')) wait(); }
        else if(m.k === 'live' && p){ p.live = p.score+Math.max(0, Math.min(+m.live || 0, 4000)); push(); } else if(m.k === 'done' && p) done(c.peer, m); });
    }));
  }else peer.on('open', id => { R.me = id; up = peer.connect(PREFIX+code, {reliable:true}); const slow = setTimeout(() => fail('Could not reach that room. Some school and hospital networks block live rooms.'), 12000);
    up.on('open', () => { clearTimeout(slow); up.send({k:'hi', name}); }); up.on('close', () => fail('The host left the room.'));
    up.on('data', m => { if(m.k === 'no') return fail('That room is full or already playing.'); if(m.players) players = m.players;
      if(m.k === 'room'){ if(!game || game.mode !== 'room') wait(); } else if(m.k === 'live') R.board && R.board(); else if(m.k === 'go') play(m.r, m.qs.map(byId)); else if(m.k === 'res'){ stopRound(); show(m); } else if(m.k === 'end') final(m.players); }); });
  addEventListener('pagehide', () => R.close(), {once:true});
  game = null;
}

/* ---------- links: #join-ABCD opens a room, #vs-a-b-c-420 is a friend's challenge ---------- */
const hash = location.hash.slice(1), vs = hash.match(/^vs-([a-z-]+)-(\d{1,5})$/), qs = vs && vs[1].split('-').map(byId).filter(Boolean);
if(/^join-[A-Za-z]{4}$/.test(hash)) lobby(hash.slice(5).toUpperCase());
else if(qs && qs.length) screen('t-learn', h('div', {className:'t-in'}, h('h1', {textContent:`Beat ${vs[2]} points`}), h('p', {style:'font-size:18px', textContent:`A friend sent you their ${qs.length === 1 ? 'question' : qs.length+' questions'}. You get ${SECONDS} seconds for each one.`}), h('p', {}, btn('Start', 't-btn pink', () => begin('challenge', qs, {rival:+vs[2]}))), btn('See the start page', 't-link', home)));
else home();
window.__tachy = {find, QS, byId};
})();
