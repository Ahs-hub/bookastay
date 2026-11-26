/* ===== Placeholder data (visual only, no backend) ===== */
const stays = [
  {n:'Azure Bay Resort',l:'Grand Baie',d:'Mauritius',t:'Resort',r:4.8,c:312,p:185,i:'stay-1.jpg',s:'Beachfront suites with a lagoon pool and sunset terrace.'},
  {n:'Villa Frangipani',l:'Flic-en-Flac',d:'Mauritius',t:'Villa',r:4.9,c:128,p:240,i:'stay-2.jpg',s:'Private villa with a garden pool, minutes from the beach.'},
  {n:'Lagoon View Guesthouse',l:'Port Mathurin',d:'Rodrigues',t:'Guesthouse',r:4.7,c:96,p:68,i:'stay-3.jpg',s:'Family-run rooms with homemade Creole breakfast.'},
  {n:'Le Morne Boutique Hotel',l:'Le Morne',d:'Mauritius',t:'Hotel',r:4.6,c:204,p:150,i:'stay-4.jpg',s:'Modern rooms below the mountain, ideal for kitesurfers.'},
  {n:'Belle Mare Palms',l:'Belle Mare',d:'Mauritius',t:'Hotel',r:4.7,c:268,p:170,i:'stay-6.jpg',s:'Relaxed east-coast stay beside a long white beach.'}
];
const dests = [
  {n:'Grand Baie',d:'Lively bays, boutiques and sunset dinners.',i:'dest-grand-baie.jpg'},
  {n:'Flic-en-Flac',d:'Long beach, calm water and west-coast sunsets.',i:'dest-flic-en-flac.jpg'},
  {n:'Le Morne',d:'A UNESCO mountain above a famous lagoon.',i:'dest-le-morne.jpg'}
];
const IMG = 'images/'; // put your photos here; a blue gradient shows if one is missing
const hideBroken = 'onerror="this.remove()"';

/* ===== Render cards ===== */
const grid = document.getElementById('stayGrid');
grid.innerHTML = stays.map((s,k)=>`
  <div class="col-12 col-md-6 col-xl-4 stay-item" data-dest="${s.d}" data-type="${s.t}">
    <article class="stay-card">
      <div class="thumb"><img src="${IMG+s.i}" alt="${s.n}, ${s.l}" loading="lazy" ${hideBroken}>
        <span class="type-tag">${s.t}</span>
        <button class="fav" aria-label="Save ${s.n}" aria-pressed="false"><i class='bx bx-heart'></i></button></div>
      <div class="stay-body">
        <h3>${s.n}</h3>
        <div class="loc"><i class='bx bx-map-pin'></i> ${s.l}, ${s.d}</div>
        <div class="rating"><i class='bx bxs-star'></i> <b>${s.r}</b> <span class="text-muted">(${s.c} reviews)</span></div>
        <p>${s.s}</p>
        <div class="stay-foot"><div class="price">€${s.p} <small>/ night</small></div>
          <a href="#" class="btn btn-outline-gm btn-sm">View Details</a></div>
      </div></article></div>`).join('');

document.getElementById('destGrid').innerHTML = dests.map(d=>`
  <div class="col-12 col-sm-6 col-lg-4"><a href="#stays" class="dest-card">
    <img src="${IMG+d.i}" alt="${d.n}" loading="lazy" ${hideBroken}>
    <div class="dest-info"><h3>${d.n}</h3><p>${d.d}</p></div></a></div>`).join('');

/* ===== Filters (frontend demo only) ===== */
const state = {dest:'all',type:'all'};
function applyFilters(){
  let shown = 0;
  document.querySelectorAll('.stay-item').forEach(el=>{
    const ok = (state.dest==='all'||el.dataset.dest===state.dest) && (state.type==='all'||el.dataset.type===state.type);
    el.classList.toggle('d-none',!ok); if(ok) shown++;
  });
  document.getElementById('empty').classList.toggle('d-none',shown>0);
  if(shown && window.gsap) gsap.from('.stay-item:not(.d-none)',{opacity:0,y:16,duration:.4,stagger:.06,ease:'power2.out'});
}
document.querySelectorAll('.chips').forEach(group=>{
  group.addEventListener('click',e=>{
    const b = e.target.closest('.chip'); if(!b) return;
    group.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    b.classList.add('active'); state[group.dataset.group]=b.dataset.value; applyFilters();
  });
});

/* Favourite toggle */
grid.addEventListener('click',e=>{
  const f = e.target.closest('.fav'); if(!f) return;
  const on = f.classList.toggle('on'); f.setAttribute('aria-pressed',on);
  f.querySelector('i').className = on ? 'bx bxs-heart' : 'bx bx-heart';
  gsap.fromTo(f,{scale:.7},{scale:1,duration:.4,ease:'back.out(3)'});
});

/* Default dates for the search panel demo */
const cin = document.getElementById('cin'), cout = document.getElementById('cout');
const today = new Date().toISOString().split('T')[0];
cin.min = cout.min = today;
cin.addEventListener('change',()=>{ cout.min = cin.value; if(cout.value && cout.value<cin.value) cout.value = cin.value; });

/* ===== GSAP ===== */
gsap.registerPlugin(ScrollTrigger);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm){
  // One orchestrated page-load sequence: heading, text, then the search panel
  gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.hero-copy h1',{y:30,opacity:0,duration:.8})
    .from('.hero-copy .lead',{y:20,opacity:0,duration:.6},'-=.4')
    .from('.search-panel',{y:40,opacity:0,duration:.8},'-=.3');

  // Section headings reveal once on scroll
  gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{opacity:0,y:24,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 85%',once:true}}));

  // Stagger groups of cards
  [['.stay-item','#stayGrid'],['.dest-card','#destGrid'],['.why-card','.why-card']].forEach(([item,trig])=>{
    gsap.from(item,{opacity:0,y:30,duration:.6,stagger:.1,ease:'power2.out',scrollTrigger:{trigger:trig,start:'top 85%',once:true}});
  });

  // Subtle hover lift on the "why" icons
  document.querySelectorAll('.why-card').forEach(c=>{
    const i = c.querySelector('i');
    c.addEventListener('mouseenter',()=>gsap.to(i,{y:-4,rotate:-6,duration:.3}));
    c.addEventListener('mouseleave',()=>gsap.to(i,{y:0,rotate:0,duration:.3}));
  });
}
