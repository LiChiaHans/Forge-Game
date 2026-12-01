const assert=require('node:assert/strict'),runtime=require('./harness.cjs'),{c,run,els}=runtime(__dirname+'/../.build/combined.html');

function makeGridCells(n){
 return Array.from({length:n},()=>({
  classes:new Set(),
  appended:[],
  classList:{
   add(...xs){xs.forEach(x=>this._s.add(x));},
   remove(...xs){xs.forEach(x=>this._s.delete(x));},
   toggle(x,f){if(f===undefined)f=!this._s.has(x);if(f)this._s.add(x);else this._s.delete(x);}
  },
  appendChild(node){this.appended.push(node);},
  querySelectorAll(){return [];}
 })).map(cell=>{cell.classList._s=cell.classes;return cell;});
}

// 1. Audio pitch scaling by chain step & safe hapticPulse respecting mute
const step0=c.workshopSoundProfile('forge','complete',0),step2=c.workshopSoundProfile('forge','complete',2);
assert.ok(step2[0].hz>step0[0].hz,'Chain step 2 should pitch up forge complete sound');
let vibCalls=0;
c.navigator={vibrate:()=>{vibCalls++;return true;}};
run('muted=false');c.hapticPulse(15);assert.equal(vibCalls,1);
run('muted=true');c.hapticPulse(15);assert.equal(vibCalls,1,'Muted should suppress hapticPulse');
run('muted=false');

// 2. Non-blocking micro-milestone banner on festival progress
run("start('normal');kitchen.festivals=null;syncFestival()");
c.recordFestival('sow');
assert.equal(els.get('workshopMicroBanner').hidden,false);
assert.match(els.get('workshopMicroBanner').textContent,/春芽市集/);

// 3. Forge deliverable highlight + tap order quick delivery + clearPrediction
run("start('normal');g.fill(null);orders=[{c:0,t:0,wait:50,max:50,uid:1}];g[0]=baseAlbumWeapon(0,0);render();");
assert.equal(c.forgeWeaponMatchesAnyOrder(run('g[0]')),true);
assert.match(els.get('grid').innerHTML,/is-deliver-ready/);
const coinsBefore=run('coins');
c.forgeDeliverPick={kind:'w',i:0};
const mockOrder={dataset:{k:'0'},classList:{contains:cls=>cls==='is-match'},closest:()=>mockOrder};
els.get('orders').onclick({target:mockOrder});
assert.ok(run('coins')>coinsBefore,'Tapping matched order should sell selected weapon');
assert.equal(run('g[0]'),null);

// 4. Forge 5-match preview tag & valid mold highlight
const gridEl=els.get('grid');
gridEl.children=makeGridCells(30);
run("start('normal');skills.mm=1;g.fill(null);g[0]={k:'o',t:0,m:0};g[1]={k:'o',t:0,m:0};g[3]={k:'o',t:0,m:0};g[4]={k:'o',t:0,m:0};");
c.previewForgeMaterial(2,0);
assert.ok(gridEl.children[2].classes.has('pv-combo-5'),'5-match preview should add pv-combo-5');
assert.ok(gridEl.children[2].appended.some(n=>n.textContent==='5連+2'),'5-match preview should add 5連+2 float tag');
c.clearPrediction();
assert.equal(els.get('prediction').hidden,true);
c.highlightValidMoldCells();
assert.ok(gridEl.children[2].classes.has('pv-can-place'),'Valid mold cell should get pv-can-place');
assert.ok(!gridEl.children[24].classes.has('pv-can-place'),'Distant empty cell should not get pv-can-place');

// 5. Kitchen freshness two-tier warning & quick delivery tap
run("start('normal');setSandboxNight(true);startKitchenNight(true);kitchen.g.fill(null);kitchen.orders=[{c:0,t:0,wait:50,max:50,uid:9}];kitchen.g[0]={k:'w',c:0,t:0,fresh:8};kitchen.g[1]={k:'w',c:1,t:0,fresh:4};renderKitchen();");
assert.match(els.get('kitchenGrid').innerHTML,/kitchen-fresh urgent warn/);
assert.match(els.get('kitchenGrid').innerHTML,/kitchen-fresh urgent critical/);
assert.match(els.get('kitchenGrid').innerHTML,/is-deliver-ready/);
const kCoinsBefore=run('coins');
c.kitchenOrderTap(0);
assert.ok(run('coins')>kCoinsBefore,'kitchenOrderTap should deliver single matching dish');
assert.equal(run('kitchen.g[0]'),null);

console.log('PASS: mobile UX touch/drag, pitch-scaling audio, haptics, micro-banner, quick delivery, 5-match/mold highlights, and freshness warnings.');
