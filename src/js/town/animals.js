

const PET_BLOCKS=[[0,174,139,331],[204,166,360,343],[0,337,112,454],[0,481,151,620],[205,487,360,620],[270,356,360,451]];
const townPetAnimations=new Set();let petNavigation=null;
const PET_START_POINTS={cat:[178,558],dog:[178,222],owl:[162,360],fox:[196,430],rabbit:[155,480]};
const townPets={
 cat:{kind:'cat',point:[178,558],anim:null,timer:null,turnTimers:[],hopTimer:null},
 dog:{kind:'dog',point:[178,222],anim:null,timer:null,turnTimers:[],hopTimer:null},
 owl:{kind:'owl',point:[162,360],anim:null,timer:null,turnTimers:[],hopTimer:null},
 fox:{kind:'fox',point:[196,430],anim:null,timer:null,turnTimers:[],hopTimer:null},
 rabbit:{kind:'rabbit',point:[155,480],anim:null,timer:null,turnTimers:[],hopTimer:null}
};
function activeTownPets(){
 if(!sandboxSession||day<1||typeof ensurePetsState!=='function')return [townPets.cat,townPets.dog];
 const owned=ensurePetsState().owned||{};
 return Object.values(townPets).filter(p=>!!owned[p.kind]);
}
function petGround(x,y){
 if(x<20||x>340||y<174||y>607)return false;
 if(townBackgroundFountainBlocked(x,y))return false;
 const blocks=expandedGameEnabled()?townMasterBlocks():PET_BLOCKS;
 if(blocks.some(([x0,y0,x1,y1])=>x>=x0-8&&x<=x1+8&&y>=y0-7&&y<=y1+7))return false;
 if(cityObstacleAt(x,y))return false;
 
 return true;
}
function petDepthScale(y){return Math.max(.62,Math.min(1.35,.55+y/800));}
function petArt(kind){
 if(sandboxSession&&typeof petCozySVG==='function')return '<span class="pet-ground-shadow" aria-hidden="true"></span><span class="town-pet-art"><span class="pet-gait">'+petCozySVG(kind)+'</span></span>';
 if(kind==='owl')return '<svg class="town-pet-art" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><ellipse cx="16" cy="29" rx="11" ry="2" fill="#20372f" opacity=".25"/><g class="pet-body"><path fill="#4a3d68" d="M8 8h16v17H8zM6 12h2v10H6zM24 12h2v10h-2zM7 6h4v3H7zM21 6h4v3h-4z"/><path fill="#7b68a6" d="M9 9h14v14H9z"/><path fill="#e9dcba" d="M10 11h5v5h-5zM17 11h5v5h-5zM11 17h10v6H11z"/><path fill="#1e2433" d="M12 13h2v2h-2zM18 13h2v2h-2z"/><path fill="#e7a645" d="M15 15h2v3h-2zM12 25h3v3h-3zM17 25h3v3h-3z"/></g></svg>';
 if(kind==='fox')return '<svg class="town-pet-art" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><ellipse cx="16" cy="29" rx="13" ry="2" fill="#20372f" opacity=".25"/><g class="pet-body"><path fill="#9d341c" d="M23 14h6v5h-3v4h-4zM6 5h4v6H6zM20 5h4v6h-4z"/><path fill="#e4662d" d="M7 11h16v14H7zM8 8h14v5H8z"/><path fill="#fff1d0" d="M25 14h4v3h-4zM11 17h10v7H11zM13 13h6v4h-6z"/><path fill="#261c1c" d="M10 12h2v2h-2zM18 12h2v2h-2zM15 15h2v2h-2z"/><g class="pet-feet"><path fill="#5c2116" d="M8 25h4v4H8zM18 25h4v4h-4z"/></g></g></svg>';
 if(kind==='rabbit')return '<svg class="town-pet-art" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><ellipse cx="16" cy="29" rx="11" ry="2" fill="#20372f" opacity=".25"/><g class="pet-body"><path fill="#b8b4aa" d="M9 2h4v10H9zM18 2h4v10h-4zM8 12h16v14H8zM24 20h3v4h-3z"/><path fill="#f4f1ea" d="M10 4h2v8h-2zM19 4h2v8h-2zM9 13h14v12H9z"/><path fill="#e9a0a8" d="M10 5h1v5h-1zM20 5h1v5h-1zM15 17h2v2h-2z"/><path fill="#2a2d34" d="M11 14h2v2h-2zM19 14h2v2h-2z"/><g class="pet-feet"><path fill="#d8d4ca" d="M9 26h5v3H9zM18 26h5v3h-5z"/></g></g></svg>';
 const cat=kind==='cat',fur=cat?'#d99a57':'#b2865d',light=cat?'#f5d4a0':'#e4c69a',dark=cat?'#96603c':'#75523d';
 return '<svg class="town-pet-art" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><ellipse cx="16" cy="29" rx="13" ry="2" fill="#20372f" opacity=".25"/><g class="pet-body"><path fill="'+dark+'" d="M24 15h5v-5h2v9h-5z"/><path fill="'+fur+'" d="M7 13h17v4h3v10H6V16h1z"/><path fill="'+light+'" d="M10 18h11v8H10z"/><g class="pet-feet"><path fill="'+dark+'" d="M7 25h5v5H7zM21 25h5v5h-5z"/><path fill="'+light+'" d="M7 28h5v2H7zM21 28h5v2h-5z"/></g>'+(cat?'<path fill="'+dark+'" d="M6 11V3h5l5 4 5-4h5v16H6z"/><path fill="'+fur+'" d="M8 5h3v5h10V5h3v13H8z"/><path fill="#dc9a91" d="M9 6h2v4H9zM21 6h2v4h-2z"/>':'<path fill="'+dark+'" d="M7 5h18v5h4v11h-6v-6H9v6H3V10h4z"/><path fill="'+fur+'" d="M9 6h14v15H9z"/><path fill="'+light+'" d="M13 7h6v13h-6z"/>')+'<path fill="#25343b" d="M10 12h3v3h-3zM20 12h3v3h-3z"/><path fill="#fff0ce" d="M10 12h1v1h-1zM20 12h1v1h-1z"/><path fill="'+light+'" d="M12 16h9v6h-9z"/><path fill="#5b3e3c" d="M15 16h4v3h-4zM16 20h2v2h-2z"/>'+(cat?'<path fill="'+dark+'" d="M3 17h7v1H3zM23 17h7v1h-7zM15 7h2v4h-2z"/>':'<path fill="#cf8790" d="M17 21h3v4h-3z"/>')+'<path fill="#6f8790" d="M10 23h13v3H10z"/><path fill="#e9c674" d="M16 24h3v4h-3z"/></g></svg>';
}
function petTransform(point,rect){return 'translate3d('+(point[0]*(rect.width||360)/360-20)+'px,'+(point[1]*(rect.height||620)/620-40)+'px,0) scale('+petDepthScale(point[1])+')';}
function buildPetNavigation(){
 const nodes=new Map();for(let j=0;j<37;j++)for(let i=0;i<27;i++){const x=22+i*12,y=174+j*12;if(petGround(x,y))nodes.set(i+','+j,[x,y]);}return nodes;
}
function petRoute(start){
 petNavigation=petNavigation||buildPetNavigation();const keys=[...petNavigation.keys()];if(!keys.length)return [];let first=keys[0],dist=Infinity;for(const k of keys){const p=petNavigation.get(k),d=Math.hypot(p[0]-start[0],p[1]-start[1]);if(d<dist){dist=d;first=k;}}
 const parents=new Map([[first,null]]),queue=[first],directions=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let n=0;n<queue.length;n++){const k=queue[n],[i,j]=k.split(',').map(Number);for(const [di,dj]of directions){const next=(i+di)+','+(j+dj);if(!petNavigation.has(next)||parents.has(next))continue;if(di&&dj&&(!petNavigation.has((i+di)+','+j)||!petNavigation.has(i+','+(j+dj))))continue;if(!cityPetSegmentClear(petNavigation.get(k),petNavigation.get(next)))continue;parents.set(next,k);queue.push(next);}}
 const choices=queue.filter(k=>{const p=petNavigation.get(k);return Math.hypot(p[0]-start[0],p[1]-start[1])>85});let last=(choices.length?choices:queue)[rnd((choices.length?choices:queue).length)],route=[];while(last!==null){route.push(petNavigation.get(last));last=parents.get(last);}route.reverse();
 // Only omit collinear points, retaining exact collision-free routes around the buildings.
 const smooth=[];for(let i=0;i<route.length;i++){const a=route[i-1],b=route[i],c=route[i+1];if(!a||!c||(b[0]-a[0])*(c[1]-b[1])!==(b[1]-a[1])*(c[0]-b[0]))smooth.push(b);}return smooth;
}
function ensureValidPetPoint(pt){
 if(Array.isArray(pt)&&petGround(pt[0],pt[1]))return pt;
 petNavigation=petNavigation||buildPetNavigation();
 const vals=[...petNavigation.values()];
 if(!vals.length)return [178,420];
 if(!Array.isArray(pt))return vals[0];
 let best=vals[0],bestD=Infinity;
 for(const v of vals){const d=Math.hypot(v[0]-pt[0],v[1]-pt[1]);if(d<bestD){bestD=d;best=v;}}
 return best;
}
function clearPetTurnTimers(p){if(Array.isArray(p.turnTimers)){p.turnTimers.forEach(clearTimeout);p.turnTimers=[];}}
function petSpeedForKind(kind){
 if(!sandboxSession)return 25+rnd(7);
 if(kind==='rabbit')return 29+rnd(6);
 if(kind==='dog')return 31+rnd(6);
 if(kind==='owl')return 26+rnd(5);
 return 27+rnd(6);
}
function syncTownPetRoster(){
 const el=$('townPets');if(!el)return;
 Object.values(townPets).forEach(p=>{
  if(p.anim){try{p.anim.cancel();}catch{}townPetAnimations.delete(p.anim);p.anim=null;}
  if(p.timer){clearTimeout(p.timer);p.timer=null;}
  clearPetTurnTimers(p);
  if(p.hopTimer){clearTimeout(p.hopTimer);p.hopTimer=null;}
 });
 petNavigation=null;
 const list=activeTownPets(),rect=$('townMap')?.getBoundingClientRect?.()||{width:360,height:620};
 el.innerHTML=list.map(p=>{
  p.point=ensureValidPetPoint(p.point);
  const def=typeof PET_DEFS!=='undefined'?PET_DEFS.find(x=>x.id===p.kind):null;
  const label=def?'摸摸'+def.name:(p.kind==='cat'?'摸摸小貓':'摸摸小狗');
  return '<button id="townPet-'+p.kind+'" class="town-pet"'+(sandboxSession?' data-pet-kind="'+p.kind+'"':'')+' onclick="petLove(\''+p.kind+'\')" aria-label="'+label+'">'+petArt(p.kind)+'</button>';
 }).join('');
 list.forEach(p=>{const btn=el.querySelector?.('#townPet-'+p.kind);if(btn)btn.style.transform=petTransform(p.point,rect);});
 el.dataset.built='1';
 el.dataset.roster=list.map(p=>p.kind).join(',');
}
function initTownPets(){
 const el=$('townPets');
 const roster=activeTownPets().map(p=>p.kind).join(',');
 if(!el.dataset.built||el.dataset.roster!==roster)syncTownPetRoster();
 ensureTownPetsMoving();
}
function ensureTownPetsMoving(){if(townMotionPaused||$('townP').style.display!=='flex'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;activeTownPets().forEach(p=>{if(!p.anim&&!p.timer&&$('townPets').dataset.built&&$('townPets').querySelector?.('#townPet-'+p.kind))moveTownPet(p);});}
function moveTownPet(p){
 if(lowEffects)return;
 const el=$('townPets').querySelector?.('#townPet-'+p.kind),rect=$('townMap').getBoundingClientRect();
 if(!rect||rect.width<10||rect.height<10){if(typeof requestAnimationFrame==='function'&&!p.timer)p.timer=setTimeout(()=>{p.timer=null;ensureTownPetsMoving();},120);return;}
 p.point=ensureValidPetPoint(p.point);
 clearPetTurnTimers(p);
 const route=petRoute(p.point);if(!el||route.length<2)return;p.point=route[0];const distances=[0];for(let i=1;i<route.length;i++)distances.push(distances[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));const length=distances.at(-1),end=route.at(-1);
 const duration=Math.max(3500,Math.min(20000,length/petSpeedForKind(p.kind)*1000));
 const art=el.querySelector?.('.town-pet-art');
 if(art&&!sandboxSession)art.style.transform=end[0]<p.point[0]?'scaleX(-1)':'';
 el.style.transform=petTransform(end,rect);el.classList.add('pet-walking');
 const a=el.animate(route.map((point,i)=>({transform:petTransform(point,rect),offset:distances[i]/length})),{duration,easing:'linear'});p.anim=a;townPetAnimations.add(a);
 if(art&&sandboxSession){
  for(let i=0;i<route.length-1;i++){
   const dx=route[i+1][0]-route[i][0];
   if(Math.abs(dx)<.5)continue;
   const face=dx<0?'scaleX(-1)':'';
   if(i===0)art.style.transform=face;
   else p.turnTimers.push(gameTimeout(()=>{if(p.anim===a)art.style.transform=face;},Math.round(distances[i]/length*duration)));
  }
 }
 a.onfinish=()=>{clearPetTurnTimers(p);p.point=end;p.anim=null;townPetAnimations.delete(a);el.classList.remove('pet-walking');p.timer=gameTimeout(()=>{p.timer=null;if(!townMotionPaused&&$('townP').style.display==='flex')moveTownPet(p);},1200+rnd(2200));};
 if(townMotionPaused)a.pause?.();
}
function petLove(kind){
 const res=sandboxSession&&typeof petTownInteract==='function'?petTownInteract(kind):null;
 if(typeof hapticPulse==='function')hapticPulse(10);
 const el=$('townPets')?.querySelector?.('#townPet-'+kind);if(!el)return;el.querySelector('.pet-love')?.remove();el.querySelector('.pet-gift-bubble')?.remove();
 if(sandboxSession){
  el.classList.remove('is-happy-hop');
  void el.offsetWidth;
  el.classList.add('is-happy-hop');
  const petObj=townPets[kind];
  if(petObj){if(petObj.hopTimer)clearTimeout(petObj.hopTimer);petObj.hopTimer=gameTimeout(()=>{petObj.hopTimer=null;el.classList.remove('is-happy-hop');},600);}
 }
 const bubble=document.createElement('span');bubble.className='pet-love';bubble.setAttribute('aria-label','愛心');bubble.innerHTML='<svg viewBox="0 0 52 30" shape-rendering="crispEdges" aria-hidden="true"><path fill="#263a40" d="M5 1h42v4h4v17h-4v4H30v4h-7v-4H5v-4H1V5h4z"/><path fill="#f4e9c8" d="M6 4h40v3h2v13h-3v3H28v4h-3v-4H6v-3H4V7h2z"/><path fill="#df8491" d="M10 9h5v3h3V9h5v8h-3v3h-4v-3h-3v-3h-3zM29 9h5v3h3V9h5v8h-3v3h-4v-3h-3v-3h-3z"/><path fill="#f8b9b9" d="M11 10h3v2h-3zM30 10h3v2h-3z"/></svg>';el.appendChild(bubble);gameTimeout(()=>bubble.remove(),1800);
 if(res?.giftText){
  const g=document.createElement('span');g.className='pet-gift-bubble';g.textContent='🎁 '+res.giftText;el.appendChild(g);gameTimeout(()=>g.remove(),2100);
 }
}
