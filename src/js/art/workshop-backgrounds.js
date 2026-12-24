
const WORKSHOP_ART={"forge":"assets/interiors/forge.4296ba06a3b2.webp","kitchen":"assets/interiors/kitchen.957bd2e9fd2b.webp"};
const WORKSHOP_SANDBOX_ART={"forge":"assets/interiors/forge_sb.c8a158c9c8b6.jpg","kitchen":"assets/interiors/kitchen_sb.82aa3be0d965.jpg"};
function syncWorkshopLook(){
 syncCozyItemLook();const enabled=expandedGameEnabled()&&day>0,app=$('app'),screen=$('kitchenP');
 const si=typeof townVisualSeason==='function'?townVisualSeason():0,sId=typeof SEASONS!=='undefined'&&SEASONS[si]?SEASONS[si].id:'spring';
 const tMode=typeof isSandboxNight==='function'&&isSandboxNight()?'night':'day';
 app.dataset.workshop=enabled?'forge':'';screen.dataset.workshop=enabled?'kitchen':'';document.body.classList.toggle('workshop-backend',enabled);
 if(enabled){
  const art=sandboxSession?WORKSHOP_SANDBOX_ART:WORKSHOP_ART,tag=sandboxSession?'17sb':'17';
  app.dataset.season=sId;app.dataset.time=tMode;screen.dataset.season=sId;screen.dataset.time=tMode;
  if(app.dataset.wallArt!=='forge'+tag){app.style.setProperty('--workshop-wall','url("'+art.forge+'")');app.dataset.wallArt='forge'+tag;}
  if(screen.dataset.wallArt!=='kitchen'+tag){screen.style.setProperty('--workshop-wall','url("'+art.kitchen+'")');screen.dataset.wallArt='kitchen'+tag;}
 }else{
  app.dataset.season='';app.dataset.time='';screen.dataset.season='';screen.dataset.time='';
  app.style.setProperty('--workshop-wall','none');screen.style.setProperty('--workshop-wall','none');app.dataset.wallArt='';screen.dataset.wallArt='';
 }
}