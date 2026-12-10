(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const ns = 'http://www.w3.org/2000/svg';
  let language = 'fr';
  try { if (localStorage.getItem('zeph-language') === 'en') language = 'en'; } catch (_) {}
  const tr = (fr, en) => language === 'en' ? en : fr;
  const config = typeof NLA_CONFIG === 'object' ? NLA_CONFIG : {};
  const make = (tag, attrs = {}) => { const el = document.createElementNS(ns, tag); Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v)); return el; };
  function safeLink(value) { try { const u = new URL(value); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch (_) { return ''; } }
  function videoId(value) {
    if (/^[\w-]{11}$/.test(value || '')) return value;
    try { const u=new URL(value); const host=u.hostname.replace(/^www\./,''); let id=''; if(host==='youtu.be') id=u.pathname.split('/')[1]; else if(['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host)) id=u.searchParams.get('v') || u.pathname.split('/')[2]; return /^[\w-]{11}$/.test(id||'')?id:''; } catch (_) { return ''; }
  }
  const vid=videoId(config.gameplayVideo);
  if(vid){ const media=$('gameplay-media'); const iframe=document.createElement('iframe'); iframe.className='gameplay-video'; iframe.src='https://www.youtube-nocookie.com/embed/'+vid; iframe.title='Nine Lives Ago — Gameplay'; iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; iframe.allowFullscreen=true; iframe.referrerPolicy='strict-origin-when-cross-origin'; media.replaceChildren(iframe); const a=document.createElement('a'); a.href='https://www.youtube.com/watch?v='+vid; a.target='_blank'; a.rel='noopener noreferrer'; a.className='gameplay-source'; a.dataset.fr='Voir sur YouTube ↗'; a.dataset.en='Watch on YouTube ↗'; media.after(a); }
  for(const person of config.teammates || []) { if(!person.name) continue; const card=document.createElement('div'); card.className='credit'; const name=document.createElement('strong'); name.textContent=person.name; const role=document.createElement('span'); role.dataset.fr=person.roleFr||person.roleEn||''; role.dataset.en=person.roleEn||person.roleFr||''; card.append(name,role); const url=safeLink(person.url); if(url){const a=document.createElement('a'); a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Portfolio ↗';card.append(a);} $('team-credits').append(card); }
  const download=safeLink(config.downloadUrl); if(download){ const a=document.createElement('a'); a.href=download;a.target='_blank';a.rel='noopener noreferrer';a.className='project-button primary';a.dataset.fr='Télécharger le jeu ↗';a.dataset.en='Download the game ↗';$('download-link').append(a);$('download-link').hidden=false; }
  // Original Illustrator groups are embedded locally, with scoped class names.
  function cat(parent,id,x,y,scale=1,flip=false) {
    const outer=make('g',{transform:`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`});
    const art=make('g'); art.innerHTML=CAT_ART[id]; outer.append(art); parent.append(outer);
    // Use body coordinates to keep a consistent anchor between poses.
    const body=art.children[1];
    // Anchor at centre of body, using bounding box instead of total pose extent.
    const b=body.getBBox(); art.setAttribute('transform',`translate(${-b.x-b.width/2} ${-b.y-b.height-15})`);
    return art;
  }
  const frames=[{x:58,y:184,pose:'Cat',v:0,j:false},{x:166,y:184,pose:'WalkCat',v:6,j:false},{x:274,y:112,pose:'JumpCat',v:8,j:true},{x:382,y:144,pose:'JumpCat',v:6,j:false},{x:490,y:184,pose:'WalkCat',v:6,j:false},{x:600,y:184,pose:'Cat',v:0,j:false}];
  let consumed=0;
  frames.forEach(f=>cat($('ghosts'),'Current'+f.pose,f.x,f.y,.72,true));
  const boxes=(el,items)=>{el.replaceChildren(); for(let i=0;i<frames.length;i++){const div=document.createElement('div'); div.className='frame'+(items[i]===undefined?' empty':'');div.textContent=items[i]===undefined?'—':'F'+(items[i]+1);el.append(div);}};
  function renderQueue(){const i=Math.max(0,consumed-1), f=frames[i];$('live-cat').replaceChildren();Array.from($('ghosts').children).forEach((g,n)=>g.style.visibility=n===i?'hidden':'visible');cat($('live-cat'),'Clone'+f.pose,f.x,f.y,.82,true);$('frame-stat').textContent=`F${i+1} / 6`;$('velocity-stat').textContent=f.v.toString();$('jump-stat').textContent=f.j?'true':'false';boxes($('original-queue'),frames.map((_,n)=>n));boxes($('replay-queue'),frames.map((_,n)=>n).slice(consumed));$('next-frame').disabled=consumed===frames.length;}
  $('next-frame').addEventListener('click',()=>{consumed=Math.min(frames.length,consumed+1);renderQueue();});
  $('restart-replay').addEventListener('click',()=>{consumed=0;renderQueue();});
  renderQueue();
  cat($('tail-reference'),'CloneCat',155,245,1.65);
  const tailArt=cat($('tail-active'),'CloneCat',460,245,1.65);
  const tailPolygon=tailArt.firstElementChild;
  const points=tailPolygon.getAttribute('points').trim().split(/\s+/).map(Number);
  const pivotX=(points[0]+points[8])/2,pivotY=(points[1]+points[9])/2;
  let current=1,target=1,last=0,raf=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function fmt(n,places=2){return n.toLocaleString(language,{minimumFractionDigits:places,maximumFractionDigits:places});}
  function applyScale(){tailPolygon.setAttribute('transform',`translate(${pivotX} ${pivotY}) scale(${current}) translate(${-pivotX} ${-pivotY})`);$('scale-stat').textContent=fmt(current)+'×';}
  function animate(now){const dt=last?Math.min((now-last)/1000,.1):1/60;last=now;current+=(target-current)*Math.min(1,dt*15);if(Math.abs(target-current)<.0005){current=target;raf=0;last=0;applyScale();return;}applyScale();raf=requestAnimationFrame(animate);}
  function updateTail(){const a=+$('amplitude').value,s=+$('sensitivity').value,m=+$('max-scale').value;const samples=Array.from({length:256},(_,i)=>a*Math.sin(i*.47)*(.65+.35*Math.cos(i*.083)));const rms=Math.sqrt(samples.reduce((sum,v)=>sum+v*v,0)/samples.length);target=Math.max(1,Math.min(m,1+rms*s));$('waveform').setAttribute('points',samples.map((v,i)=>`${30+i*600/255},${55-v*140}`).join(' '));$('amplitude-value').textContent=fmt(a,3);$('sensitivity-value').textContent=fmt(s,1);$('max-scale-value').textContent=fmt(m,1)+'×';$('rms-stat').textContent=fmt(rms,3);$('target-stat').textContent=fmt(target)+'×';if(reduced.matches){if(raf)cancelAnimationFrame(raf);raf=0;last=0;current=target;applyScale();}else if(!raf)raf=requestAnimationFrame(animate);}
  for(const id of ['amplitude','sensitivity','max-scale'])$(id).addEventListener('input',updateTail);
  $('tail-reset').addEventListener('click',()=>{$('amplitude').value=.08;$('sensitivity').value=10;$('max-scale').value=2;updateTail();});
  function setLanguage(lang){language=lang==='en'?'en':'fr';document.documentElement.lang=language;document.querySelectorAll('[data-fr][data-en]').forEach(el=>el.textContent=el.dataset[language]);document.querySelectorAll('[data-alt-fr][data-alt-en]').forEach(el=>el.alt=el.dataset[language==='en'?'altEn':'altFr']);document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));$('replay-scene').setAttribute('aria-label',tr('Visualisation de la file de replay','Replay queue visualization'));$('tail-scene').setAttribute('aria-label',tr('Animation de la queue selon le son','Audio-reactive tail animation'));try{localStorage.setItem('zeph-language',language);}catch(_){}updateTail();applyScale();}
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
  if ($('year')) $('year').textContent = new Date().getFullYear();
  setLanguage(language);
})();
