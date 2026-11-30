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
if(v){const ids=(C.YOUTUBE_IDS||[]).filter(Boolean),ch=C.YOUTUBE_CHANNEL_ID;
  const mk=(src,thumb)=>{const d=document.createElement('div');d.className='vid';
    d.innerHTML='<button aria-label="Lire la vidéo">'+(thumb?'<img src="'+thumb+'" alt="" loading="lazy">':'<img src="img/rallye-05.jpg" alt="" loading="lazy">')+'<i></i></button>';
    d.firstChild.onclick=()=>{d.innerHTML='<iframe src="'+src+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vidéo MRT"></iframe>'};v.appendChild(d)};
  ids.forEach(id=>mk('https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0','https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'));
  if(ch&&!ids.length)mk('https://www.youtube-nocookie.com/embed/videoseries?list=UU'+ch.slice(2)+'&autoplay=1&rel=0');
  if(C.YOUTUBE_URL){const a=document.createElement('p');a.className='cap';a.innerHTML='<a href="'+C.YOUTUBE_URL+'" target="_blank" rel="noopener">Toutes les vidéos sur YouTube →</a>';v.after(a)}
  if(!ids.length&&!ch)v.outerHTML='<div class="soon">Les vidéos du MRT arrivent bientôt.</div>'}
// réseaux + contact conditionnels
document.querySelectorAll('[data-social]').forEach(a=>{const u=C[a.dataset.social.toUpperCase()];if(u)a.href=u;else a.remove()});
// formulaire de contact
const f=document.getElementById('cform');
if(f){const q=new URLSearchParams(location.search),sel=f.formule||f.service,req=document.getElementById('creq');
  if(sel){const v=q.get(f.formule?'formule':'service');if(v){const o=[...sel.options].find(o=>o.value===v||o.text===v);if(o)sel.value=o.value||o.text}}
  const label=()=>{if(f.formule)return 'Photobooth'+(f.formule.value?' – formule '+f.formule.options[f.formule.selectedIndex].text:' – formule à définir');
    if(f.service)return 'Atelier – '+f.service.value;return 'Contact'};
  const upd=()=>{if(req)req.textContent='Votre demande : '+label()};upd();if(sel)sel.addEventListener('change',upd);
  if(req&&location.hash==='#contact'&&q.toString())setTimeout(()=>req.scrollIntoView({block:'center',behavior:'smooth'}),400);
  const m=document.getElementById('cmsg');const show=(t,k)=>{m.className='msg '+k;m.textContent=t};
  f.addEventListener('submit',async e=>{e.preventDefault();if(f.website.value)return;
    if(!f.nom.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)){show("Merci d'indiquer votre nom et une adresse e-mail valide.","er");return}
    if(!C.CONTACT_EMAIL){show("Le formulaire n'est pas encore activé. Merci de revenir très bientôt !","er");return}
    const d=Object.fromEntries(new FormData(f).entries());delete d.website;
    const dem=label();d={demande:dem,...d};d._subject='Devis '+dem+' – '+(d.nom||'');d._template='table';d._captcha='false';d._replyto=d.email;
    const btn=f.querySelector('button[type=submit]');btn.disabled=true;
    try{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(C.CONTACT_EMAIL),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
      if(!r.ok)throw 0;f.reset();upd();show('Merci ! Votre demande ('+dem+') est bien envoyée, nous revenons vers vous très vite.','ok')}
    catch(_){show("L'envoi a échoué. Écrivez-nous directement à "+C.CONTACT_EMAIL+".",'er')}
    btn.disabled=false})}
})();
