export const landingPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Paldo si Hono</title>
<style>
:root{--paper:#f3ecdf;--ink:#1d2a24;--clay:#c8553d;--sun:#e8b04a;--leaf:#2f5d46}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--ink);font:16px/1.55 "Helvetica Neue",Arial,sans-serif}
.wrap{max-width:1080px;margin:0 auto;padding:0 24px}
nav{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:2px solid var(--ink)}
.logo{font:700 21px Georgia,"Iowan Old Style",serif;letter-spacing:-.01em}
.logo i{color:var(--clay)}
nav span{font:12px ui-monospace,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center;padding:56px 0 48px}
h1{font:700 clamp(40px,6.2vw,70px)/1.03 Georgia,"Iowan Old Style",serif;letter-spacing:-.025em}
h1 em{color:var(--clay)}
.lead{margin-top:20px;max-width:470px;font-size:18px}
.cta{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.btn{display:inline-block;padding:12px 20px;border:2px solid var(--ink);background:var(--sun);color:var(--ink);font-weight:700;text-decoration:none;box-shadow:4px 4px 0 var(--ink);transition:transform .12s,box-shadow .12s}
.btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--ink)}
.btn.alt{background:transparent}
.status{margin-top:26px;font:13px ui-monospace,Consolas,monospace}
.status b{display:inline-block;width:9px;height:9px;border-radius:50%;background:#999;margin-right:8px}
.status b.ok{background:#2e9b5f}
.status b.bad{background:var(--clay)}
.frame{border:2px solid var(--ink);border-radius:240px 240px 0 0;overflow:hidden;box-shadow:8px 8px 0 var(--ink);background:#f2c26b}
.frame svg{display:block;width:100%;height:auto}
.cap{margin-top:16px;font-size:12px;opacity:.7}
h2{font:700 28px Georgia,"Iowan Old Style",serif;margin:44px 0 6px}
.sub{font-size:14px;opacity:.75;margin-bottom:12px}
.rows{border-top:2px solid var(--ink)}
.row{display:grid;grid-template-columns:56px minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:baseline;padding:14px 8px;border-bottom:1px solid rgba(29,42,36,.25);color:inherit;text-decoration:none}
a.row:hover{background:rgba(232,176,74,.25)}
.m{font:700 11px ui-monospace,Consolas,monospace;color:var(--leaf);letter-spacing:.08em}
.row code{font:600 14px ui-monospace,Consolas,monospace;word-break:break-all}
.row span.d{font-size:14px;opacity:.8}
.evt{display:grid;grid-template-columns:64px 1fr;gap:18px;align-items:center;padding:14px 8px;border-bottom:1px solid rgba(29,42,36,.25)}
.date{border:2px solid var(--ink);text-align:center;padding:6px 0;background:#fffaf0}
.date small{display:block;font:700 11px ui-monospace,Consolas,monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--clay)}
.date strong{font:700 26px/1.1 Georgia,serif}
.evt h3{font:700 18px Georgia,serif}
.evt p{font-size:14px;opacity:.8}
.tag{font:700 11px ui-monospace,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--leaf)}
footer{margin:64px 0 32px;padding-top:18px;border-top:2px solid var(--ink);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px}
@media(max-width:820px){.hero{grid-template-columns:1fr;gap:36px}.row{grid-template-columns:48px 1fr}.row span.d{grid-column:2}}
</style>
</head>
<body>
<div class="wrap">
  <nav><div class="logo">Paldo si<i>.</i>Honos</div><span>Public API · v1</span></nav>

  <header class="hero">
    <div>
      <h1>Paldo paldo <em>Hello Philthefemboy </em>Paldo paldo.</h1>
      <p class="lead">Festivals, gigs, food fairs, fun runs, and community drives from Hono to Hone. One request, clean data.</p>
      <div class="cta">
        <a class="btn" href="/events">Browse events</a>
        <a class="btn alt" href="/categories">See categories</a>
      </div>
      <p class="status"><b id="dot"></b><span id="status">Checking the API…</span></p>
    </div>
    <figure>
      <div class="frame">
        <svg viewBox="0 0 400 500" role="img" aria-label="Illustration of Mt. Apo at sunset over the Davao Gulf with a sailboat">
          <defs>
            <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter>
          </defs>
          <rect width="400" height="500" fill="#f2c26b"/>
          <rect y="250" width="400" height="120" fill="#f0a65a" opacity=".55"/>
          <circle cx="278" cy="196" r="64" fill="#c8553d"/>
          <path d="M60 92q8-9 16 0q8-9 16 0M118 60q6-7 12 0q6-7 12 0M330 96q6-7 12 0q6-7 12 0" fill="none" stroke="#1d2a24" stroke-width="2" stroke-linecap="round"/>
          <path d="M-10 350L80 268L130 300L190 232L240 275L300 240L410 340V500H-10Z" fill="#a9b48a"/>
          <path d="M-10 392L105 292L150 318L222 178L252 214L274 196L318 262L410 350V500H-10Z" fill="#4f7c5e"/>
          <path d="M205 205L222 178L252 214L240 210L228 224Z" fill="#6f9a7a"/>
          <path d="M-10 440Q80 384 190 418T410 404V500H-10Z" fill="#2f5d46"/>
          <rect y="428" width="400" height="72" fill="#1f6b78"/>
          <path d="M20 448h60M110 462h80M230 446h70M320 466h60M60 486h90M210 484h100" stroke="#f3ecdf" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          <path d="M255 436L300 436L292 450L262 450Z" fill="#1d2a24"/>
          <path d="M277 372V434" stroke="#1d2a24" stroke-width="3"/>
          <path d="M280 376L310 430H280Z" fill="#f3ecdf"/>
          <path d="M274 386L252 430H274Z" fill="#e8b04a"/>
          <path d="M44 440Q52 396 40 352" fill="none" stroke="#1d2a24" stroke-width="5" stroke-linecap="round"/>
          <path d="M40 352Q18 342 6 360M40 352Q62 338 78 354M40 352Q30 328 14 324M40 352Q54 326 72 326" fill="none" stroke="#1d2a24" stroke-width="5" stroke-linecap="round"/>
          <rect width="400" height="500" filter="url(#grain)" opacity=".22"/>
        </svg>
      </div>
      <figcaption class="cap">Illustration: Mt. Apo and the Davao Gulf.</figcaption>
    </figure>
  </header>

  <h2>Endpoints</h2>
  <p class="sub">All requests are GET and return JSON.</p>
  <div class="rows">
    <a class="row" href="/health"><span class="m">GET</span><code>/health</code><span class="d">Service status and database counts</span></a>
    <a class="row" href="/categories"><span class="m">GET</span><code>/categories</code><span class="d">Every category with its slug</span></a>
    <a class="row" href="/events"><span class="m">GET</span><code>/events</code><span class="d">All events, soonest first</span></a>
    <a class="row" href="/events?category=music-arts"><span class="m">GET</span><code>/events?category=music-arts</code><span class="d">Filter by category slug</span></a>
    <a class="row" href="/events?province=Davao%20del%20Norte"><span class="m">GET</span><code>/events?province=Davao del Norte</code><span class="d">Filter by province</span></a>
  </div>

  

  <footer><span>Built on Cloudflare Workers, D1, and R2.</span><span>si hono ang sala , Philippines</span></footer>
</div>
<script>
function $(id){return document.getElementById(id)}
fetch('/health').then(function(r){return r.json()}).then(function(h){
  $('dot').className='ok';
  $('status').textContent='Online · '+h.d1_events+' events · '+h.d1_categories+' categories';
}).catch(function(){
  $('dot').className='bad';
  $('status').textContent='API unreachable';
});
fetch('/events').then(function(r){return r.json()}).then(function(list){
  var box=$('events');box.textContent='';
  if(!list.length){var n=document.createElement('div');n.className='evt';n.textContent='No events yet.';box.appendChild(n);return}
  list.slice(0,6).forEach(function(e){
    var dt=new Date(e.start_date+'T00:00:00');
    var row=document.createElement('div');row.className='evt';
    var date=document.createElement('div');date.className='date';
    var mo=document.createElement('small');mo.textContent=dt.toLocaleDateString('en-PH',{month:'short'});
    var dy=document.createElement('strong');dy.textContent=dt.getDate();
    date.appendChild(mo);date.appendChild(dy);
    var info=document.createElement('div');
    var tag=document.createElement('div');tag.className='tag';tag.textContent=e.category_name;
    var h=document.createElement('h3');h.textContent=e.title;
    var p=document.createElement('p');p.textContent=e.city_or_municipality+(e.province?', '+e.province:'');
    info.appendChild(tag);info.appendChild(h);info.appendChild(p);
    row.appendChild(date);row.appendChild(info);box.appendChild(row);
  });
}).catch(function(){$('events').textContent='Could not load events.'});
</script>
</body>
</html>`