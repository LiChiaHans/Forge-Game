/* ==========================================================================
   Global Benefit Pet System (5 Pets, Lv 1-5, Town Walking & Pet House)
   ========================================================================== */

const PET_DEFS=[
 {id:'cat',name:'鍛爐貓',role:'冶煉夥伴',cost:0,initial:true,
  desc:'冶煉武器售價 +3/5/7/9/12% · 鍛造狂熱充能 +4/8/12/16/20%',
  effects:{forgeSale:[.03,.05,.07,.09,.12],forgeFever:[.04,.08,.12,.16,.20]}},
 {id:'dog',name:'牧羊犬',role:'護衛與商隊夥伴',cost:0,initial:true,
  desc:'遠征防禦 +3/5/7/10/13% · 商隊收益 +3/5/7/9/12%',
  effects:{expDef:[.03,.05,.07,.10,.13],trade:[.03,.05,.07,.09,.12]}},
 {id:'owl',name:'秘法貓頭鷹',role:'溪畔與餐廳夥伴',cost:260,initial:false,
  desc:'釣魚稀有率 +4/7/10/13/16% · 餐廳售價 +3/5/7/9/12%',
  effects:{fishRare:[.04,.07,.10,.13,.16],kitchenSale:[.03,.05,.07,.09,.12]}},
 {id:'fox',name:'熔岩小狐',role:'戰鬥與附魔夥伴',cost:360,initial:false,
  desc:'遠征攻擊 +3/5/7/10/13% · 附魔額外金幣 +1/2/3/4/5',
  effects:{expAtk:[.03,.05,.07,.10,.13],enchantGold:[1,2,3,4,5]}},
 {id:'rabbit',name:'溫室兔',role:'料理與保鮮夥伴',cost:320,initial:false,
  desc:'料理保鮮 +2/4/6/8/10 步 · 餐廳狂熱充能 +4/8/12/16/20%',
  effects:{kitchenFresh:[2,4,6,8,10],kitchenFever:[.04,.08,.12,.16,.20]}}
];
const PET_XP_REQ=[0,100,160,240,340];

function freshPetsState(){
 return {day:0,giftCount:0,owned:{cat:{lv:1,xp:0,petDay:0},dog:{lv:1,xp:0,petDay:0}}};
}

function ensurePetsState(){
 if(day<1)return freshPetsState();
 const m=ensureWorkshopMomentum();
 if(!m.pets||typeof m.pets!=='object')m.pets=freshPetsState();
 const p=m.pets;
 if(!p.owned||typeof p.owned!=='object')p.owned={};
 for(const def of PET_DEFS){
  if(def.initial&&!p.owned[def.id])p.owned[def.id]={lv:1,xp:0,petDay:0};
  if(p.owned[def.id]){
   const st=p.owned[def.id];
   st.lv=Math.max(1,Math.min(5,Math.floor(Number(st.lv)||1)));
   st.xp=Math.max(0,Math.floor(Number(st.xp)||0));
   st.petDay=Math.max(0,Math.floor(Number(st.petDay)||0));
  }
 }
 if(p.day!==day){p.day=day;p.giftCount=0;}
 p.giftCount=Math.max(0,Math.floor(Number(p.giftCount)||0));
 return p;
}

function petFeedCost(lv){return 80+40*(Math.max(1,lv)-1);}
function petNextXp(lv){return lv>=5?0:(PET_XP_REQ[lv]||340);}

function petBonuses(){
 const out={forgeSale:0,forgeFever:0,expDef:0,trade:0,fishRare:0,kitchenSale:0,expAtk:0,enchantGold:0,kitchenFresh:0,kitchenFever:0};
 if(!sandboxSession||day<1)return out;
 const p=ensurePetsState();
 for(const def of PET_DEFS){
  const st=p.owned[def.id];if(!st)continue;
  const idx=Math.max(0,Math.min(4,st.lv-1));
  for(const [k,arr] of Object.entries(def.effects))out[k]+=arr[idx]||0;
 }
 return out;
}
function petGlobalBonuses(){return petBonuses();}

function petEffectSummary(def,lv){
 const idx=Math.max(0,Math.min(4,(lv||1)-1)),e=def.effects;
 if(def.id==='cat')return '冶煉售價 +'+Math.round(e.forgeSale[idx]*100)+'% · 鍛造狂熱 +'+Math.round(e.forgeFever[idx]*100)+'%';
 if(def.id==='dog')return '遠征防禦 +'+Math.round(e.expDef[idx]*100)+'% · 商隊收益 +'+Math.round(e.trade[idx]*100)+'%';
 if(def.id==='owl')return '釣魚稀有 +'+Math.round(e.fishRare[idx]*100)+'% · 餐廳售價 +'+Math.round(e.kitchenSale[idx]*100)+'%';
 if(def.id==='fox')return '遠征攻擊 +'+Math.round(e.expAtk[idx]*100)+'% · 附魔額外 +'+e.enchantGold[idx]+'💰';
 return '料理保鮮 +'+e.kitchenFresh[idx]+' 步 · 餐廳狂熱 +'+Math.round(e.kitchenFever[idx]*100)+'%';
}

function petGrantXp(id,amount){
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def||st.lv>=5)return false;
 st.xp+=Math.max(0,amount|0);
 let leveled=false;
 while(st.lv<5&&st.xp>=petNextXp(st.lv)){
  st.xp-=petNextXp(st.lv);st.lv++;leveled=true;
 }
 if(st.lv>=5)st.xp=0;
 if(leveled){
  workshopToolSound('upgrade');
  if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('decorShopP')?.style.display==='flex'?$('decorPetShopBody'):null);
  toast(pxIcon('star')+' '+def.name+' 升至 Lv '+st.lv+'！'+petEffectSummary(def,st.lv));
 }
 return leveled;
}

let petAssistTimer=null,petAssistUsed={forgeDay:0,kitchenDay:0,battleId:null};
function spawnPixelSparkleBurst(target=null){
 if(!sandboxSession||typeof document==='undefined'||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const host=target&&typeof target.appendChild==='function'?target:document.body;
 if(!host)return;
 const node=document.createElement('div');
 node.className='pixel-sparkle-burst';
 node.setAttribute('aria-hidden','true');
 node.innerHTML=Array.from({length:8},(_,i)=>{
  const a=(i/8)*Math.PI*2,dx=Math.round(Math.cos(a)*28),dy=Math.round(Math.sin(a)*24);
  return '<i style="--dx:'+dx+'px;--dy:'+dy+'px;--d:'+(i*25)+'ms"></i>';
 }).join('');
 if(host===document.body){node.style.position='fixed';node.style.left='50%';node.style.top='42%';}
 host.appendChild(node);
 setTimeout(()=>node.remove(),760);
}

function showPetAssistBanner(petId,title,desc){
 if(!sandboxSession||typeof document==='undefined')return;
 const box=$('petAssistBanner');if(!box)return;
 if(petAssistTimer!==null){clearTimeout(petAssistTimer);petAssistTimer=null;}
 const art=typeof petCozySVG==='function'?petCozySVG(petId):(typeof petArt==='function'?petArt(petId):'');
 box.innerHTML='<span class="pet-assist-ico">'+art+'</span><div class="pet-assist-copy"><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></div>';
 box.hidden=false;
 spawnPixelSparkleBurst(box);
 petAssistTimer=setTimeout(()=>{box.hidden=true;petAssistTimer=null;},2200);
}

function triggerPetAssist(context,payload=null){
 if(!sandboxSession||day<1)return false;
 const p=ensurePetsState();
 if(context==='forge'){
  if(petAssistUsed.forgeDay===day||!p.owned.cat)return false;
  const hot=heat.map((h,i)=>({h,i})).filter(x=>x.h>0).sort((a,b)=>b.h-a.h);
  if(!hot.length)return false;
  petAssistUsed.forgeDay=day;
  const count=p.owned.cat.lv>=3?2:1,cooled=hot.slice(0,count);
  cooled.forEach(x=>{heat[x.i]=Math.max(0,heat[x.i]-1);});
  showPetAssistBanner('cat','鍛爐貓 · 火候加持','替最熱 '+cooled.length+' 格降溫 1 階！');
  return true;
 }
 if(context==='kitchen'){
  if(petAssistUsed.kitchenDay===day||!p.owned.rabbit||!kitchen)return false;
  const dishes=kitchen.g.filter(w=>w?.k==='w');
  if(!dishes.length)return false;
  petAssistUsed.kitchenDay=day;
  const bonus=p.owned.rabbit.lv>=3?5:3;
  dishes.forEach(w=>{w.fresh=(w.fresh||0)+bonus;});
  showPetAssistBanner('rabbit','溫室兔 · 保鮮露珠','全盤料理保鮮 +'+bonus+' 步！');
  return true;
 }
 if(context==='expedition'&&payload){
  if(petAssistUsed.battleId===payload)return false;
  const hasFox=!!p.owned.fox,hasDog=!!p.owned.dog;
  if(!hasFox&&!hasDog)return false;
  petAssistUsed.battleId=payload;
  if(hasFox&&(!hasDog||Math.random()<.5)){
   const dmg=Math.max(8,Math.round(payload.stats.atk*(p.owned.fox.lv>=3?.65:.45)));
   payload.enemyHp=Math.max(1,payload.enemyHp-dmg);
   payload.log.push({actor:'hero',text:'🦊 熔岩小狐火焰連擊！造成 '+dmg+' 點額外傷害！'});
   showPetAssistBanner('fox','熔岩小狐 · 炎牙助陣','開場火焰連擊造成 '+dmg+' 點傷害！');
   return true;
  }
  const shieldGain=Math.max(10,Math.round(payload.hpMax*.12));
  payload.shield=(payload.shield||0)+shieldGain;
  payload.log.push({actor:'hero',text:'🐶 牧羊犬堅盾守護！賦予 +'+shieldGain+' 點額外護盾！'});
  showPetAssistBanner('dog','牧羊犬 · 堅盾守護','開場賦予 +'+shieldGain+' 點額外護盾！');
  return true;
 }
 return false;
}

function adoptPet(id){
 if(day<1)return false;
 const p=ensurePetsState(),def=PET_DEFS.find(x=>x.id===id);
 if(!def||p.owned[id])return false;
 if(!sandboxSession&&coins<def.cost){toast('金幣不足 '+def.cost+'，無法領養「'+def.name+'」。');return false;}
 if(!sandboxSession)coins-=def.cost;
 p.owned[id]={lv:1,xp:0,petDay:0};
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse(20);
 toast('🐾 成功領養「'+def.name+'」！已加入小鎮散步並生效全局加成。');
 if(typeof syncTownPetRoster==='function')syncTownPetRoster();
 if(typeof ensureTownPetsMoving==='function')ensureTownPetsMoving();
 renderPetHouse();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function feedPet(id){
 if(day<1)return false;
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def||st.lv>=5)return false;
 const cost=petFeedCost(st.lv);
 if(!sandboxSession&&coins<cost){toast('金幣不足 '+cost+'，無法餵食「'+def.name+'」。');return false;}
 if(!sandboxSession)coins-=cost;
 const leveled=petGrantXp(id,50);
 if(!leveled)workshopToolSound('clean');
 if(typeof hapticPulse==='function')hapticPulse(10);
 toast('🍖 餵食 '+def.name+'（+50 XP）'+(leveled?' · 升級了！':''));
 renderPetHouse();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function petTownInteract(id,forceGift=false){
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def)return null;
 let xpGain=0,giftText='';
 if(day>0&&st.petDay!==day){
  st.petDay=day;
  xpGain=25;
  petGrantXp(id,xpGain);
  if(p.giftCount<3&&(forceGift||Math.random()<0.35)){
   p.giftCount++;
   const r=Math.random();
   if(r<.55){const g=25+rnd(31);coins+=g;giftText='💰'+g;}
   else if(typeof isKitchenEnabled==='function'&&isKitchenEnabled()&&r<.8){if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'o',t:0});giftText='🥬家常食材';}
   else{const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;giftText='🌱'+ELEMENTS[e].name+'花種';}
   toast('🎁 '+def.name+' 送了小禮物：'+giftText+'！');
  }
  saveNow();
  if($('decorShopP')?.style.display==='flex'&&decorShopTab==='pets')renderPetHouse();
 }
 return {xpGain,giftText};
}

function openPetHouse(){
 if(!sandboxSession||day<1)return;
 ensurePetsState();
 decorShopTab='pets';
 openDecorationShop();
}
function closePetHouse(){
 $('decorShopP').style.display='none';
}

function renderPetHouse(target){
 const body=target||$('decorPetShopBody');if(!body)return;
 const p=ensurePetsState(),pb=petBonuses();
 const summary='<div class="pet-bonus-summary">'
  +'<span>⚒冶煉 +'+Math.round(pb.forgeSale*100)+'%</span>'
  +'<span>🍲餐廳 +'+Math.round(pb.kitchenSale*100)+'%</span>'
  +'<span>🧊保鮮 +'+pb.kitchenFresh+'步</span>'
  +'<span>⚔遠征 +'+Math.round(pb.expAtk*100)+'%/🛡+'+Math.round(pb.expDef*100)+'%</span>'
  +'<span>🎣稀有 +'+Math.round(pb.fishRare*100)+'%</span>'
  +'<span>📦商隊 +'+Math.round(pb.trade*100)+'%</span>'
  +'</div>';
 const cards=PET_DEFS.map(def=>{
  const st=p.owned[def.id];
  if(!st){
   return '<div class="pet-card is-locked">'
    +'<div class="pet-avatar-box">'+petArt(def.id)+'</div>'
    +'<div class="pet-card-info"><b>'+def.name+' <small>'+def.role+'</small></b><p class="pet-bonus-tag">'+def.desc+'</p></div>'
    +'<div class="pet-actions"><button type="button" class="tw-act" onclick="adoptPet(\''+def.id+'\')" '+(!sandboxSession&&coins<def.cost?'disabled':'')+'>領養 💰'+def.cost+'</button></div>'
    +'</div>';
  }
  const req=petNextXp(st.lv),pct=st.lv>=5?100:Math.min(100,Math.round(st.xp/req*100));
  const cost=petFeedCost(st.lv),petted=day>0&&st.petDay===day;
  return '<div class="pet-card is-active">'
   +'<div class="pet-avatar-box">'+petArt(def.id)+'</div>'
   +'<div class="pet-card-info">'
   +'<b>'+def.name+' <span class="pet-lv-pill">Lv '+st.lv+'/5</span></b>'
   +'<small class="pet-bonus-tag">'+petEffectSummary(def,st.lv)+'</small>'
   +'<div class="pet-xp-bar"><i style="width:'+pct+'%"></i><span>'+(st.lv>=5?'MAX':'XP '+st.xp+'/'+req)+'</span></div>'
   +'</div>'
   +'<div class="pet-actions">'
   +'<button type="button" class="tw-act" onclick="petLove(\''+def.id+'\');renderPetHouse()" '+(petted?'disabled':'')+'>'+(petted?'已撫摸':'💕 撫摸')+'</button>'
   +(st.lv>=5?'<button type="button" class="tw-act" disabled>已滿級</button>':'<button type="button" class="tw-act is-feed" onclick="feedPet(\''+def.id+'\')" '+(!sandboxSession&&coins<cost?'disabled':'')+'>🍖 💰'+cost+'</button>')
   +'</div></div>';
 }).join('');
 body.innerHTML='<p class="tc-intro">寵物在小鎮自由散步並提供全局加成！每日每隻免費撫摸 1 次（+25 XP，機率贈送小禮物，每日最多 3 次禮物）。持有 💰'+(sandboxSession?'∞':coins)+'</p>'+summary+'<div class="pet-card-grid">'+cards+'</div>';
}
