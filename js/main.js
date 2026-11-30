(function(){
const C=window.MRT||{};
// apparition au scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// galerie + lightbox
const g=document.getElementById('masonry'),lb=document.getElementById('lb');let cur=0,files=[];
if(g){for(let i=1;i<=C.PHOTOS;i++){const f='img/rallye-'+String(i).padStart(2,'0')+'.jpg';files.push(f);
  const b=document.createElement('button');b.setAttribute('aria-label','Agrandir la photo '+i);
  const im=new Image();im.src=f;im.loading='lazy';im.alt='Le MRT en course, photo '+i;b.appendChild(im);b.onclick=()=>open(i-1);g.appendChild(b)}}
function open(i){cur=(i+files.length)%files.length;lb.querySelector('img').src=files[cur];lb.classList.add('on')}
if(lb){lb.onclick=e=>{if(e.target===lb||e.target.classList.contains('x'))lb.classList.remove('on')};
  lb.querySelector('.pr').onclick=()=>open(cur-1);lb.querySelector('.nx').onclick=()=>open(cur+1);
  addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')open(cur-1);if(e.key==='ArrowRight')open(cur+1)})}
// vidéos YouTube (chargées au clic, sans cookies)
const v=document.getElementById('vids');
if(v){const L=(C.VIDEOS||[]).filter(x=>x&&x.id),ids=(C.YOUTUBE_IDS||[]).filter(Boolean),ch=C.YOUTUBE_CHANNEL_ID;
  const mk=(src,thumb,title,type)=>{const d=document.createElement('div');d.className='vid';if(type)d.dataset.type=type;
    d.innerHTML='<button aria-label="Lire la vidéo">'+(thumb?'<img src="'+thumb+'" alt="" loading="lazy">':'<img src="img/rallye-05.jpg" alt="" loading="lazy">')+'<i></i>'+(title?'<span class="vt">'+title+'</span>':'')+'</button>';
    d.firstChild.onclick=()=>{d.innerHTML='<iframe src="'+src+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vidéo MRT"></iframe>'};v.appendChild(d)};
  const yt=id=>'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0',th=id=>'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
  if(L.length||ids.length){v.classList.add('multi');
    L.forEach(x=>mk(yt(x.id),th(x.id),x.titre,x.type));ids.forEach(id=>mk(yt(id),th(id)));
    const types=[...new Set(L.map(x=>x.type).filter(Boolean))];
    if(types.length>1){const bar=document.createElement('div');bar.className='vfilter';
      ['Tous',...types].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;if(!i)b.className='on';
        b.onclick=()=>{bar.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');v.querySelectorAll('.vid').forEach(d=>{d.style.display=(!i||d.dataset.type===t)?'':'none'})};bar.appendChild(b)});v.before(bar)}}
  else if(ch){v.classList.add('single');const pl=C.PLAYLIST_ID||('UU'+ch.slice(2));
    const d=document.createElement('div');d.className='vid';
    d.innerHTML='<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/videoseries?list='+pl+'&rel=0" allow="encrypted-media; picture-in-picture" allowfullscreen title="Vidéos du MRT"></iframe>';v.appendChild(d);
    const p=document.createElement('p');p.className='cap';p.innerHTML='Utilisez les flèches du lecteur ou la liste de lecture pour passer d\'une vidéo à l\'autre. <a href="https://www.youtube.com/playlist?list='+pl+'" target="_blank" rel="noopener">Ouvrir la playlist →</a>';v.after(p)}
  else v.outerHTML='<div class="soon">Les vidéos du MRT arrivent bientôt.</div>';
  if(C.YOUTUBE_URL){const a=document.createElement('p');a.className='cap';a.innerHTML='<a href="'+C.YOUTUBE_URL+'" target="_blank" rel="noopener">Toutes les vidéos sur YouTube →</a>';(v.isConnected?v:document.getElementById('videos').querySelector('.wrap')).after?.call(v.isConnected?v:document.getElementById('videos').querySelector('.wrap'),a)}}
// réseaux + contact conditionnels
document.querySelectorAll('[data-social]').forEach(a=>{const u=C[a.dataset.social.toUpperCase()];if(u)a.href=u;else a.remove()});
// photos de l'atelier : s'affichent automatiquement si img/atelier-01.jpg, atelier-02.jpg… existent
const sh=document.getElementById('ashots');
if(sh){for(let i=1;i<=12;i++){const im=new Image();im.alt="L'atelier MRT";im.loading='lazy';im.onload=()=>{sh.hidden=false;sh.appendChild(im)};im.src='img/atelier-'+String(i).padStart(2,'0')+'.jpg'}}
// formulaire de contact
const f=document.getElementById('cform');
if(f){const q=new URLSearchParams(location.search),sel=f.formule||f.service,req=document.getElementById('creq');
  if(sel){const v=q.get(f.formule?'formule':'service');if(v){const o=[...sel.options].find(o=>o.value===v||o.text===v);if(o)sel.value=o.value||o.text}}
  const label=()=>{if(f.formule)return 'Photobooth'+(f.formule.value?' – formule '+f.formule.options[f.formule.selectedIndex].text:' – formule à définir');
    if(f.service)return (f.dataset.dem||'Atelier')+' – '+f.service.value;return 'Contact'};
  const upd=()=>{if(req)req.textContent='Votre demande : '+label()};upd();if(sel)sel.addEventListener('change',upd);
  if(req&&location.hash==='#contact'&&q.toString())setTimeout(()=>req.scrollIntoView({block:'center',behavior:'smooth'}),400);
  const m=document.getElementById('cmsg');const show=(t,k)=>{m.className='msg '+k;m.textContent=t};
  f.addEventListener('submit',async e=>{e.preventDefault();if(f.website.value)return;
    if(!f.nom.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)){show("Merci d'indiquer votre nom et une adresse e-mail valide.","er");return}
    if(!C.CONTACT_EMAIL){show("Le formulaire n'est pas encore activé. Merci de revenir très bientôt !","er");return}
    const d0=Object.fromEntries(new FormData(f).entries());delete d0.website;
    const dem=label();const d={demande:dem,...d0};d._subject='Devis '+dem+' – '+(d.nom||'');d._template='table';d._captcha='false';d._replyto=d.email;
    const btn=f.querySelector('button[type=submit]');const t0=btn.textContent;btn.disabled=true;btn.textContent='Envoi en cours…';show('Envoi en cours…','ok');m.scrollIntoView({block:'center',behavior:'smooth'});
    const mail=()=>'mailto:'+C.CONTACT_EMAIL+'?subject='+encodeURIComponent(d._subject)+'&body='+encodeURIComponent(Object.entries(d0).filter(([k])=>k[0]!=='_').map(([k,v])=>k+' : '+v).join('\n')+'\n\nDemande : '+dem);
    let ac,tm,r;const ends=[C.FORM_ID,C.CONTACT_EMAIL].filter((x,i,a)=>x&&a.indexOf(x)===i);
    try{for(const ep of ends){ac=new AbortController();tm=setTimeout(()=>ac.abort(),C.FORM_TIMEOUT||8000);
        try{r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(ep),{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});clearTimeout(tm);break}
        catch(e){clearTimeout(tm);if(ep===ends[ends.length-1])throw e}}
      let js={};try{js=await r.json()}catch(_){}
      if(r.ok&&String(js.success)!=='false'){f.reset();upd();show('Merci ! Votre demande ('+dem+') est bien envoyée, nous revenons vers vous très vite.','ok')}
      else{const act=/activat/i.test(js.message||'');m.className='msg er';m.innerHTML='';
        m.append(act?"Première utilisation : un e-mail d'activation vient d'être envoyé au propriétaire du site. Votre message n'est pas encore parti. ":"L'envoi automatique a échoué. ");
        const dt=document.createElement('small');dt.style.cssText='display:block;opacity:.8;font-weight:400;margin-top:6px';dt.textContent='Détail technique : code '+r.status+(js.message?' – '+js.message:'');m.append(dt);
        const a=document.createElement('a');a.href=mail();a.textContent='Envoyer ma demande par e-mail';a.className='btn p';a.style.cssText='display:inline-block;margin-top:10px';m.append(a)}}
    catch(err){clearTimeout(tm);console.error('Formulaire :',err);m.className='msg er';m.innerHTML='';m.append(ac.signal.aborted?"Le service d'envoi ne répond pas. Votre message n'est pas parti. ":"L'envoi automatique a échoué (connexion ou bloqueur). ");
      const a=document.createElement('a');a.href=mail();a.textContent='Envoyer ma demande par e-mail';a.className='btn p';a.style.cssText='display:inline-block;margin-top:10px';m.append(a)}
    btn.disabled=false;btn.textContent=t0;m.scrollIntoView({block:'center',behavior:'smooth'})})}
})();
