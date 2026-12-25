const assert=require('node:assert/strict'),runtime=require('./harness.cjs'),{c,run,els}=runtime(__dirname+'/../.build/combined.html');

// 1. Strict day/night fishing filter applies in BOTH formal & sandbox modes
for(const sb of [false,true]){
 run(`start('normal');sandboxSession=${sb};setSandboxNight(false)`);
 for(let i=0;i<50;i++){
  const f=c.pickFishingCandidate(false);
  assert.equal(f.night,false,`Daytime fishing (sandbox=${sb}) must never return night fish: `+f.id);
 }
 run('setSandboxNight(true)');
 for(let i=0;i<50;i++){
  const f=c.pickFishingCandidate(false);
  assert.equal(f.night,true,`Nighttime fishing (sandbox=${sb}) must never return day fish: `+f.id);
 }
}

// 2. Formal mode (sandboxSession === false) preserves original town art, fishing, caravan, dock, and 0 pet bonuses
run("start('normal');sandboxSession=false;setSandboxNight(false);renderTown();");
c.openDecorationShop();
assert.equal(els.get('decorShopModeTabs').hidden,true,'Decor shop mode tabs must be hidden in formal mode');
assert.deepEqual(c.activeTownArtList(),run('GEMINI_TOWN_ART'),'Formal mode must use original GEMINI_TOWN_ART');
assert.equal(c.petBonuses().forgeSale,0,'Formal mode petBonuses must be 0');
assert.equal(c.petGlobalBonuses().kitchenSale,0,'Formal mode petGlobalBonuses must be 0');
assert.equal(c.activeTownPets().length,2,'Formal mode only shows cat and dog');
c.startFishingCast();
assert.equal(run('fishGame.phase'),'classic','Formal mode uses classic single-bar fishing');
c.stopFishGame();
run("coins=1000;ensureTownWings().haggleDone=false;ensureTownWings().haggleDisc=0;");
c.doCaravanHaggle();
assert.equal(run('ensureTownWings().haggleDone'),true,'Formal mode haggle completes in 1 click');
c.dispatchTradeShipment('local','venture');
assert.equal(run('ensureTownWings().shipment.strategy'),'steady','Formal mode dock forces steady strategy');

// 3. Sandbox mode (sandboxSession === true): new magical town art + Decor Pet Shop + 2-phase fishing
run("start('normal');sandboxSession=true;coins=500;setSandboxNight(false);renderTown();");
assert.equal(els.get('townDecorShop').title.includes('裝飾寵物店'),true,'Sandbox townDecorShop should be named 裝飾寵物店');
c.openDecorationShop();
assert.equal(els.get('decorShopModeTabs').hidden,false,'Sandbox decorShopModeTabs must be visible');
c.setDecorShopTab('pets');
assert.equal(els.get('decorPetShopBody').hidden,false,'Pets tab should show decorPetShopBody');
assert.deepEqual(c.activeTownArtList(),run('GEMINI_SANDBOX_TOWN_ART'),'Sandbox mode must use GEMINI_SANDBOX_TOWN_ART');
assert.ok(run('GEMINI_SANDBOX_TOWN_ART').every(u=>/^assets\/town\/[0-7]\.[0-9a-f]{12}\.jpg$/.test(u)));
run('ensureTownWings().westFished=0');
c.startFishingCast();
assert.equal(run('fishGame.active'),true);
assert.equal(run('fishGame.phase'),'bite');
run('fishGame.biteReady=true');
c.pullFishingLine();
assert.equal(run('fishGame.phase'),'reel');
run('fishGame.barPos=35;fishGame.barSize=30;fishGame.fishPos=50;fishGame.progress=95;fishGame.chestActive=true;fishGame.chestPos=50;fishGame.chestHoldMs=900');
let catchRes='reeling';for(let s=0;s<15&&catchRes==='reeling';s++){run('fishGame.barPos=35;fishGame.fishPos=50');catchRes=c.stepFishingFrame(50);}
assert.equal(catchRes,'caught');
assert.equal(run('fishGame.active'),false);
assert.ok(run('coins')>500,'Catching fish should award coins');

// Quick cast common-only guard
for(let i=0;i<30;i++)assert.equal(c.pickFishingCandidate(true).rarity,0,'Quick cast must only return rarity 0 fish');

// Snapping line when fish stays outside bar
run('ensureTownWings().westFished=0');
c.startFishingCast();
run('fishGame.biteReady=true');c.pullFishingLine();
run('fishGame.barPos=0;fishGame.barSize=15;fishGame.fishPos=90;fishGame.fishDir=1;fishGame.progress=5');
let snapRes='reeling';for(let s=0;s<15&&snapRes==='reeling';s++){run('fishGame.barPos=0;fishGame.fishPos=90');snapRes=c.stepFishingFrame(50);}
assert.equal(snapRes,'snapped');

// 4. Sandbox Caravan 3-round haggle & daily requisition
run("start('normal');sandboxSession=true;coins=1000;ensureTownWings().haggleRound=0;ensureTownWings().hagglePatience=100;ensureTownWings().haggleDisc=0;ensureTownWings().haggleDone=false");
run("window.__origRand=Math.random;Math.random=()=>0.1");
c.doCaravanHaggle('mild');
run("Math.random=window.__origRand");
assert.equal(run('ensureTownWings().haggleRound'),1);
assert.equal(run('ensureTownWings().haggleDisc'),0.06);
c.doCaravanHaggle('lock');
assert.equal(run('ensureTownWings().haggleDone'),true);
run("bag.push({k:'u'});ELEMENT_IDS.forEach(e=>seedStock[e]=2);ensureTownWings().reqDone=false");
assert.equal(c.fulfillCaravanRequisition(),true);
assert.equal(c.fulfillCaravanRequisition(),false,'Requisition only once per day');

// 5. Sandbox Dock forecast, strategies, and return random event
run("start('normal');sandboxSession=true;coins=1000;ensureTownWings().shipment=null");
assert.equal(c.dispatchTradeShipment('local','venture'),true);
assert.equal(run('ensureTownWings().shipment.strategy'),'venture');
run("day=day+1;ensureTownWings().shipment.pendingEvent='tailwind'");
const beforeEventCoins=run('coins');
c.resolveShipmentEvent(0);
assert.ok(run('coins')>beforeEventCoins,'Resolving dock event should pay out coins');
assert.equal(run('ensureTownWings().shipment'),null);

// 6. Sandbox Pet system: initial 2 pets, adopt 3, feed/level up, daily pet gift, global bonuses
run("start('normal');sandboxSession=true;coins=2000");
const petsInit=c.ensurePetsState();
assert.ok(petsInit.owned.cat&&petsInit.owned.dog,'Initial pets cat and dog should exist');
assert.equal(c.adoptPet('owl'),true);
assert.equal(c.adoptPet('fox'),true);
assert.equal(c.adoptPet('rabbit'),true);
assert.equal(c.adoptPet('owl'),false,'Cannot adopt same pet twice');
c.feedPet('cat');c.feedPet('cat');
assert.equal(c.ensurePetsState().owned.cat.lv,2);
const pb=c.petBonuses();
assert.equal(pb.forgeSale,0.0625,'Lv 2 lead cat gives +6.25% forgeSale');
assert.equal(pb.enchantGold,1,'Lv 1 fox gives +1 enchantGold');
assert.equal(pb.kitchenFresh,2,'Lv 1 rabbit gives +2 kitchenFresh');
assert.ok(c.contractBonuses().battleAtk>=0.03,'Fox should boost contractBonuses.battleAtk');
const petRes=c.petTownInteract('dog',true);
assert.equal(petRes.xpGain,25);
assert.ok(petRes.giftText.length>0);
assert.equal(c.petTownInteract('dog',true).xpGain,0);

// 7. Town pet wandering & valid ground points + Tavern interactive stage
c.syncTownPetRoster();
for(const p of c.activeTownPets()){
 assert.equal(c.petGround(p.point[0],p.point[1]),true,'Pet '+p.kind+' must start on valid petGround');
}
run("start('normal');sandboxSession=true;coins=500;ensureTownWings().tavernChatted=[];ensureTownWings().regularGifted=[];ensureTownWings().tavernDiceDone=false");
const firstReg=c.todayTavernRegulars()[0].id;
assert.equal(c.chatTavernRegular(firstReg),true);
assert.equal(c.chatTavernRegular(firstReg),false,'Chat only once per day per guest');
assert.equal(c.treatTavernRegular(firstReg,'beer'),true);
assert.equal(c.playTavernDice(firstReg),true);
assert.equal(c.playTavernDice(firstReg),false,'Dice only once per day');

// 8. Round 4: is-pixel-ui toggle, 4-season night fireflies, foreground lights, and fountain-safe guest paths
const bodyClasses=new Set();
c.document.body.classList={
 add(...xs){xs.forEach(x=>bodyClasses.add(x));},
 remove(...xs){xs.forEach(x=>bodyClasses.delete(x));},
 toggle(x,f){const on=f===undefined?!bodyClasses.has(x):!!f;if(on)bodyClasses.add(x);else bodyClasses.delete(x);return on;},
 contains(x){return bodyClasses.has(x);}
};
run("start('normal');sandboxSession=false;renderTown();");
assert.equal(c.document.body.classList.contains('is-pixel-ui'),false,'Formal mode must not have is-pixel-ui');
run("sandboxSession=true;renderTown();");
assert.equal(c.document.body.classList.contains('is-pixel-ui'),true,'Sandbox mode must enable is-pixel-ui');

run("setSandboxNight(true)");
for(let si=0;si<4;si++){
 c.renderTownWeather(si);
 assert.ok(els.get('townWeather').innerHTML.includes('night-firefly'),`Season ${si} night must render night-firefly particles`);
}
c.renderGeminiTown();
assert.equal(els.get('townNightLightsFront').hidden,false,'Foreground night lights must be visible at night');
assert.ok(els.get('townNightLightsFront').innerHTML.includes('gemini-lamp-light'),'Foreground night lights must contain lamp glow SVG');

for(const night of [false,true]){
 for(let i=0;i<8;i++){
  const route=c.geminiTownGuestRoute(i,night);
  assert.ok(route.length>=2,'Guest route must have waypoints');
  for(const [gx,gy] of route){
   assert.equal(c.townBackgroundFountainBlocked(gx,gy),false,`Guest waypoint [${gx},${gy}] (night=${night}) must avoid fountain`);
  }
 }
}

// 9. v2.0: fast-forward merge, pet workshop/expedition assist, 5-heart VIP, Fish King & formal isolation
run("start('normal');sandboxSession=false;heat[0]=5;");
assert.equal(c.triggerPetAssist('forge'),false,'Pet assist must not trigger in formal mode');
assert.equal(run('heat[0]'),5);
assert.equal(c.claimTavernVip(c.todayTavernRegulars()[0].id),false,'VIP must be blocked in formal mode');
assert.equal(c.startFishKingChallenge(),false,'Fish King must be blocked in formal mode');

run("start('normal');sandboxSession=true;coins=500;heat[0]=5;heat[1]=3;");
assert.equal(c.triggerPetAssist('forge'),true,'Cat forge assist should trigger in sandbox');
assert.equal(run('heat[0]'),4,'Hottest cell should cool by 1');
assert.equal(c.triggerPetAssist('forge'),false,'Forge assist only once per day');

run("setSandboxNight(true);startKitchenNight(true);ensurePetsState().owned.rabbit={lv:3,xp:0,petDay:0};kitchen.g[0]={k:'w',c:0,t:0,fresh:10};");
assert.equal(c.triggerPetAssist('kitchen'),true,'Rabbit kitchen assist should trigger in sandbox');
assert.equal(run('kitchen.g[0].fresh'),15,'Lv3 rabbit should add +5 freshness');
assert.equal(c.triggerPetAssist('kitchen'),false,'Kitchen assist only once per night');

const battleMock={stats:{atk:100},hpMax:200,shield:0,enemyHp:500,log:[]};
assert.equal(c.triggerPetAssist('expedition',battleMock),true,'Expedition pet assist should trigger once');
assert.ok(battleMock.shield>0||battleMock.enemyHp<500,'Expedition assist should grant shield or deal damage');
assert.equal(c.triggerPetAssist('expedition',battleMock),false,'Expedition assist only once per battle');

run("const r=todayTavernRegulars()[0].id;ensureTownWings().regulars[r]=5;ensureTownWings().tavernVipDone=false;");
const vipCoins=run('coins');
assert.equal(c.claimTavernVip(run('todayTavernRegulars()[0].id')),true);
assert.equal(run('coins'),vipCoins+270);
assert.equal(c.claimTavernVip(run('todayTavernRegulars()[0].id')),false,'VIP only once per day');

run("ensureTownWings().fishKingDone=false;");
assert.equal(c.startFishKingChallenge(),true);
assert.equal(run('fishGame.isKing'),true);
run('fishGame.biteReady=true');c.pullFishingLine();
assert.equal(run('fishGame.barSize'),22,'Fish King barSize must be 22');
assert.equal(run('fishGame.progress'),35,'Fish King initial progress must be 35');
run('fishGame.barPos=43;fishGame.fishPos=50;fishGame.progress=95');
let kingRes='reeling';for(let s=0;s<15&&kingRes==='reeling';s++){run('fishGame.barPos=43;fishGame.fishPos=50');kingRes=c.stepFishingFrame(50);}
assert.equal(kingRes,'caught');
assert.equal(run('ensureTownWings().fishKingDone'),true);

const sbWing=run('TOWN_WING_SANDBOX_ART');
assert.equal(sbWing.west_0,'assets/town/west_sb_0.be068c0e1c1e.jpg');
assert.equal(sbWing.east_4,'assets/town/east_sb_4.8ccf94839a8c.jpg');

// 10. Nano Banana 6 scenes dual-mode isolation + CSS bugfixes verification
const fs=require('node:fs');
const pixelCss=fs.readFileSync(__dirname+'/../src/styles/44-pixel-ui-theme.css','utf8');
assert.ok(pixelCss.includes('.pet-assist-banner[hidden]')&&pixelCss.includes('.ws-micro-banner[hidden]'),'CSS must hide [hidden] and :empty banners');
assert.ok(pixelCss.includes(':not(.es-guest-npc)')&&/body\.is-pixel-ui \.es-guest-npc(?:,\s*body\.is-pixel-ui \.town-sticker)?\s*\{\s*border:\s*0!important/.test(pixelCss),'CSS must exclude .es-guest-npc from button borders');

let ghArtVal='';
els.get('greenhouseP').querySelector=()=>({style:{setProperty(k,v){if(k==='--greenhouse-art')ghArtVal=v;}}});

run("start('normal');sandboxSession=false;syncWorkshopLook();renderGreenhousePanel();");
assert.equal(els.get('app').dataset.wallArt,'forge17','Formal forge uses original interior');
assert.ok(ghArtVal.includes('greenhouse.1631eba6d696.webp'),'Formal greenhouse uses original interior');
assert.ok(!c.wingModalSceneArt('fishing',false).includes('fishing_sb'));

run("start('normal');sandboxSession=true;syncWorkshopLook();renderGreenhousePanel();");
assert.equal(els.get('app').dataset.wallArt,'forge17sb','Sandbox forge uses Nano Banana forge_sb');
assert.equal(els.get('kitchenP').dataset.wallArt,'kitchen17sb','Sandbox kitchen uses Nano Banana kitchen_sb');
assert.ok(ghArtVal.includes('greenhouse_sb.647ac1400279.jpg'),'Sandbox greenhouse uses Nano Banana greenhouse_sb');
assert.ok(c.wingModalSceneArt('fishing',false).includes('fishing_sb.207631f29837.jpg'));
assert.ok(c.wingModalSceneArt('tavern',false).includes('tavern_sb.0f1dc442c24f.jpg'));
assert.ok(c.wingModalSceneArt('caravan',false).includes('caravan_sb.8603de7bcc9c.jpg'));
assert.ok(c.wingModalSceneArt('depot',false).includes('caravan_sb.8603de7bcc9c.jpg'));

// 11. Round 5: text-shadow:none, .town-sticker borderless, #decorShopP [hidden], art transition, top-right UI, and pet redesign
assert.ok(pixelCss.includes('text-shadow:none!important'),'CSS must disable text-shadow in pixel UI');
assert.ok(pixelCss.includes(':not(.town-sticker)')&&pixelCss.includes('.town-sticker'),'CSS must exclude .town-sticker from button borders');
assert.ok(pixelCss.includes('#decorShopP [hidden]{display:none!important}'),'CSS must force [hidden] inside #decorShopP');

run("start('normal');sandboxSession=false;renderTown();");
assert.equal(els.get('townSandboxStrip').hidden,true,'Sandbox strip must be hidden in formal mode');
assert.equal(c.sceneTransitionArtUrl('forge'),'','Formal mode transition has no art backdrop');

run("start('normal');sandboxSession=true;coins=5000;renderTown();");
assert.equal(els.get('townSandboxStrip').hidden,false,'Sandbox strip must be visible in sandbox mode');
assert.ok(els.get('townArchitectBtn').innerHTML.includes('佈置'),'Sandbox architect button shows label');
assert.ok(c.sceneTransitionArtUrl('forge').includes('forge_sb'));
assert.ok(c.sceneTransitionArtUrl('kitchen').includes('kitchen_sb'));
assert.ok(c.sceneTransitionArtUrl('greenhouse').includes('greenhouse_trans_sb.707c82f0fdf1.jpg'));

// Lead pet +25% bonus, mood, daily errand, dual-tier treats
const baseCatSale=0.03;
assert.equal(c.petBonuses().forgeSale,Math.round(baseCatSale*1.25*10000)/10000,'Default leadPet cat gets +25% bonus');
assert.equal(c.setLeadPet('dog'),true);
assert.equal(c.petBonuses().forgeSale,baseCatSale,'Non-lead cat reverts to base bonus');
assert.equal(c.feedPet('cat','special'),true);
assert.equal(c.ensurePetsState().owned.cat.mood,100,'Special treat sets mood to 100');
assert.equal(c.ensurePetsState().owned.cat.lv,2,'Special treat (+115 XP) levels Lv1 cat to Lv2');
assert.equal(c.dispatchPetErrand('dog'),true);
assert.equal(c.dispatchPetErrand('dog'),false,'Errand only once per day');

// Round 6: Nano Banana pet sprites + lead banner XP bar + formal isolation
assert.ok(c.petCozySVG('cat').includes('pet_cat_sb.b0af0502692b.webp')&&c.petCozySVG('cat').includes('<img'),'Sandbox cat uses transparent WebP');
assert.ok(c.petCozySVG('dog').includes('pet_dog_sb.e0e8984e1c66.webp'),'Sandbox dog uses transparent WebP');
assert.ok(c.petCozySVG('rabbit').includes('pet_rabbit_sb.f7ddb3ee2aa2.webp'),'Sandbox rabbit uses transparent WebP');
assert.ok(c.petCozySVG('owl').includes('pet_owl_sb.9bea69b60f49.webp')&&c.petCozySVG('fox').includes('pet_fox_sb.13a1f2114188.webp'),'Sandbox owl and fox use transparent WebP');
c.renderPetHouse();
assert.ok(els.get('decorPetShopBody').innerHTML.includes('pet-lead-banner')&&els.get('decorPetShopBody').innerHTML.includes('pet-xp-bar'),'Lead banner includes XP bar');

// Round 7: Pet locomotion structure (.pet-ground-shadow, .pet-gait, data-pet-kind, .is-happy-hop) & formal isolation
c.syncTownPetRoster();
const sbPetsHtml=els.get('townPets').innerHTML;
assert.ok(sbPetsHtml.includes('data-pet-kind="cat"')&&sbPetsHtml.includes('pet-ground-shadow')&&sbPetsHtml.includes('pet-gait'),'Sandbox town pets have data-pet-kind, shadow, and gait wrapper');
els.get('townPets').querySelector=sel=>{
 if(sel==='#townPet-cat')return {classList:{_s:new Set(),add(x){this._s.add(x);},remove(x){this._s.delete(x);},contains(x){return this._s.has(x);}},querySelector(){return null;},appendChild(){},offsetWidth:48};
 return null;
};
let hopTriggered=false;
const origQuery=els.get('townPets').querySelector;
els.get('townPets').querySelector=sel=>{const r=origQuery(sel);if(r&&sel==='#townPet-cat'){const origAdd=r.classList.add.bind(r.classList);r.classList.add=x=>{if(x==='is-happy-hop')hopTriggered=true;origAdd(x);};}return r;};
c.petLove('cat');
assert.ok(hopTriggered,'petLove triggers is-happy-hop in sandbox mode');

// Round 8: Nano Banana town buildings, ambient sparks/motes, and pixel icons
assert.equal(c.townBuildingSpriteUrl('forge',0),'assets/town/b_forge_sb.7455f4c80f7e.webp','Sandbox forge uses Nano Banana building');
assert.equal(c.townBuildingSpriteUrl('fountain',0),'assets/town/b_fountain_sb.7b7819cf28e4.webp','Sandbox fountain uses Nano Banana fountain');
const fxHtml=c.geminiTownEffects();
assert.ok(fxHtml.includes('gemini-forge-sparks')&&fxHtml.includes('gemini-day-motes'),'Town effects include sparks and day motes');
assert.ok(c.pxIcon('paw').includes('<svg')&&c.pxIcon('sparkle').includes('<svg'),'HUD pixel icons include paw and sparkle');
assert.ok(els.get('decorPetShopBody').innerHTML.includes('px-ico-check')&&els.get('decorPetShopBody').innerHTML.includes('px-ico-sparkle'),'Pet shop uses pixel icons');

run("sandboxSession=false;");
assert.ok(c.petArt('cat').includes('<svg')&&!c.petArt('cat').includes('pet_cat_sb')&&!c.petArt('cat').includes('pet-ground-shadow'),'Formal mode keeps original SVG pet art');
assert.ok(!c.townBuildingSpriteUrl('forge',0).includes('b_forge_sb'),'Formal mode keeps original town buildings');

console.log('PASS: Round 5/6/7/8 sandbox isolation (art transitions, redesigned pets, Nano Banana sprites/buildings, pet gait & happy hop, pixel icons).');
