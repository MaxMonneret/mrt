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
if(f){const p=new URLSearchParams(location.search).get('formule');if(p&&f.formule)f.formule.value=p;
  const m=document.getElementById('cmsg');const show=(t,k)=>{m.className='msg '+k;m.textContent=t};
  f.addEventListener('submit',async e=>{e.preventDefault();if(f.website.value)return;
    if(!C.CONTACT_EMAIL){show("Le formulaire n'est pas encore activé. Merci de revenir très bientôt !","er");return}
    const d=Object.fromEntries(new FormData(f).entries());delete d.website;
    d._subject='Demande photobooth 2027 – '+(d.nom||'');d._template='table';d._captcha='false';
    const btn=f.querySelector('button[type=submit]');btn.disabled=true;
    try{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(C.CONTACT_EMAIL),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
      if(!r.ok)throw 0;f.reset();show('Merci ! Votre demande est bien envoyée, nous revenons vers vous très vite.','ok')}
    catch(_){show("L'envoi a échoué. Écrivez-nous directement à "+C.CONTACT_EMAIL+".",'er')}
    btn.disabled=false})}

// mot qui change dans le titre
const rot=document.getElementById('rot');
if(rot){const w=['mariage','anniversaire','soirée','événement'];let i=0;setInterval(()=>{rot.classList.add('out');setTimeout(()=>{i=(i+1)%w.length;rot.textContent=w[i];rot.classList.remove('out')},350)},2400)}
// effet 3D léger sur les cartes
document.querySelectorAll('.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(800px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)'});
  el.addEventListener('pointerleave',()=>{el.style.transform=''})});
// parallaxe du fond + barre d'action mobile
const bg=document.querySelector('.hero>img.bg'),st=document.getElementById('sticky');
addEventListener('scroll',()=>{const y=scrollY;if(bg&&y<900)bg.style.marginTop=(y*.12)+'px';if(st)st.classList.toggle('on',y>520)},{passive:true});
})();
