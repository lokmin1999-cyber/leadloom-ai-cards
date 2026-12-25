const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// Active card
function activate(card){ $$('.card').forEach(c => c.classList.toggle('active', c === card)); }
$$('.card').forEach(c => { c.addEventListener('click', () => activate(c)); c.addEventListener('focusin', () => activate(c)); });

// Chip groups
function chips(box, fn){ box.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  [...box.children].forEach(x => x.classList.toggle('on', x === b));
  fn([...box.children].indexOf(b));
});}

// Lead ranking (sample data)
const leads = [['Sokha Chan',92,61,48],['Maya Ortiz',74,95,57],['Liam Berg',58,72,96],['Priya Nair',81,83,70]];
const items = leads.map(l => { const li = document.createElement('li'); li.innerHTML = `<div>${l[0]}<strong></strong></div><span></span>`; $('#leads').append(li); return li; });
function rank(k){
  [...leads.keys()].sort((a,b) => leads[b][k+1] - leads[a][k+1]).forEach((id,pos) => {
    const v = leads[id][k+1];
    items[id].style.top = pos*76 + 'px';
    items[id].querySelector('strong').textContent = v;
    items[id].querySelector('span').style.width = v + '%';
  });
}
chips($('#signals'), rank); rank(0);

// Chat
const flow = {
  start: ['Hi Sam, you were comparing our plans. Can I help?', [['Which fits 10 people?','size'],['Just browsing','browse']]],
  size: ['The Team plan covers that. Want a quick demo?', [['Book a demo','demo'],['Start over','start']]],
  browse: ['No problem. Should I send a one-page summary?', [['Yes, send it','sent'],['Start over','start']]],
  demo: ['Great, a teammate will suggest a time.', [['Start over','start']]],
  sent: ['Done. It’s on its way (demo only).', [['Start over','start']]]
};
function say(text, me){ const d = document.createElement('div'); d.className = 'msg' + (me ? ' me' : ''); d.textContent = text; $('#log').append(d); $('#log').scrollTop = 1e6; }
function step(key){
  if(key === 'start') $('#log').textContent = '';
  const [text, options] = flow[key];
  $('#replies').textContent = '';
  setTimeout(() => {
    say(text);
    options.forEach(([label,next]) => { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { say(label,true); step(next); }; $('#replies').append(b); });
  }, 500);
}
step('start');

// Toggles
$$('input').forEach(i => i.addEventListener('change', () => $('#count').textContent = $$('input:checked').length));

// Scan (simulated)
$('#scanBtn').onclick = e => {
  e.target.disabled = true; $('#radar').classList.add('run'); $('#scanText').textContent = 'Scanning pages…';
  setTimeout(() => { $('#radar').classList.remove('run'); e.target.disabled = false; e.target.textContent = 'Scan again'; $('#scanText').textContent = 'Demo result: 3 high-interest pages.'; }, 2500);
};

// Channels
chips($('#modes'), n => $('#modeText').textContent = ['The agent writes a short, friendly message.','The agent calls with a natural spoken intro.','The agent sends a personal video walkthrough.'][n]);
for(let i=0;i<48;i++){ const b = document.createElement('b'); b.style.setProperty('--h', 12 + (i*17)%42 + 'px'); b.style.animationDelay = -(i%9)/10 + 's'; $('#wave').append(b); }
