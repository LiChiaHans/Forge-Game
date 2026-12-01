

function kitchenSVG(body){return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true">'+body+'</svg>';}
function kitchenArt(item){
 if(!item)return '';if(item.k==='waste')return kitchenWasteArt();const t=Math.max(0,Math.min(4,item.t||0));if(item.k==='o')return kitchenIngredientArt(t);if(item.k==='m')return kitchenProcessArt(item.s);if(item.k==='w')return kitchenDishArt(item.c,t);
 if(item.k==='p')return cozyPreparedSVG(item);
 if(item.k==='spice'){const p=KITCHEN_SPICES[item.spice],emblem=item.spice==='herb'?'<path fill="#e2ebbc" d="M25 34h7v-6h8v7h-7v9h-5v-6h-3z"/>':item.spice==='spicy'?'<path fill="#fff0bd" d="M27 30h9v4h4v6h-5v4h-9v-5h5v-4h-4z"/>':'<path fill="#9a7956" d="M28 28h8v6h4v10H24V34h4z"/>';return kitchenSVG('<path fill="#26343a" d="M21 4h23v11h-3v5h5v35H18V20h5v-5h-2z"/><path fill="#b28755" d="M23 6h19v7H23z"/><path fill="#e2cf9b" d="M22 17h20v35H22z"/><path fill="'+p.color+'" d="M23 25h18v23H23z"/><path fill="#fff3d1" d="M24 18h4v10h-4z"/>'+emblem);}
 if(item.k==='z')return kitchenSVG('<path fill="#253740" d="M13 21h39v30H13zM21 11h23v5H21zM16 15h5v12h-5zM44 15h5v12h-5z"/><path fill="#759ca7" d="M16 26h33v22H16z"/><path fill="#bfdae0" d="M16 22h33v7H16zM19 30h4v14h-4z"/><path fill="#e2f4e8" d="M25 25h9v9h-9zM36 30h9v9h-9z"/><path fill="#9acee2" d="M26 27h5v3h-5zM37 32h5v3h-5z"/>');
 if(item.k==='f')return kitchenSVG('<path fill="#26343b" d="M38 5h8v8h-5v7h-5v8h-5v7H18v-7h8v-8h6v-8h6zM17 32h20v7h6v14H10V40h7z"/><path fill="#bb9364" d="M39 7h4v5h-5v8h-5v8h-4v-4h2v-6h5v-6h3z"/><path fill="#e6c486" d="M18 34h17v5h5v11H13V40h5z"/><path fill="#ac814f" d="M17 39h3v10h-3zM25 38h3v12h-3zM33 40h3v10h-3z"/>');
 if(item.k==='u')return kitchenSVG('<path fill="#28343c" d="M12 11h41v43H12z"/><path fill="#d9bd76" d="M15 14h35v37H15z"/><path fill="#f9e5a6" d="M18 17h29v31H18z"/><path fill="#6e9f58" d="M23 21h7v10h-7zM32 19h8v12h-8z"/><path fill="#df9a51" d="M26 29h14v8h-4v7h-6v-5h-4z"/><path fill="#8d683a" d="M18 45h29v3H18z"/><path fill="#fff5c8" d="M43 8h2v8h-2zM40 11h8v2h-8z"/>');
 return '';
}
function kitchenProcessArt(type){const colors=['#e5cc92','#daa17b','#a5c58c'];let icon='';
 if(type===0)icon='<path fill="#263b43" d="M17 28h30v18H17zM13 31h5v8h-5zM46 31h5v8h-5z"/><path fill="#647c7b" d="M20 30h24v13H20z"/><path fill="#d3d5bc" d="M18 25h28v5H18zM27 21h10v5H27z"/><path fill="#c0cdbb" d="M21 32h4v8h-4z"/><path fill="#faf0d2" d="M26 15h2v4h-2zM36 13h2v5h-2z"/>';
 if(type===1)icon='<path fill="#2a3d43" d="M17 18h24v25H17zM37 40h6v6h5v5h-5v-5h-6z"/><path fill="#6c817e" d="M20 21h18v19H20z"/><path fill="#a56b45" d="M23 25h12v11H23z"/><path fill="#e0ae75" d="M25 26h2v8h-2zM30 26h2v8h-2z"/>';
 if(type===2)icon='<path fill="#755338" d="M13 32h38v15H13z"/><path fill="#c5a36b" d="M16 34h32v10H16z"/><path fill="#e5e7cf" d="M23 18h24v10H23z"/><path fill="#57716a" d="M13 19h11v8H13z"/><path fill="#6c9b58" d="M24 32h7v7h-7zM35 34h7v6h-7z"/><path fill="#e3a05b" d="M29 37h4v5h-4z"/>';
 return kitchenSVG('<path fill="#273640" d="M5 4h54v56H5z"/><path fill="'+colors[type]+'" d="M8 7h48v50H8z"/><path fill="#fff0c0" d="M10 9h44v3H10zM10 12h3v40h-3z"/><path fill="#9d7f54" d="M11 53h42v2H11z"/>'+icon);
}
function kitchenHouseArt(p=TOWN_SEASONS[townVisualSeason()]){
 const wood='#71513b',cream=p.snow?'#dfdfc7':'#f0d9a5';let lattice='';
 for(let i=0;i<3;i++){const x=31+i*15,y=112+i*3.7;lattice+='<g transform="matrix(1 .245 0 1 '+x+' '+y+')"><path fill="#5c4736" d="M0 0h13v26H0z"/><path fill="#f0bd64" d="M2 2h9v20H2z"/><path fill="#ffe2a0" d="M3 3h4v9H3z"/><path fill="#86603a" d="M6 1h2v23H6zM1 12h11v2H1z"/><path fill="#fff0c6" d="M2 20h9v3H2z"/><path fill="#c07a58" d="M5 18h4v2H5z"/></g>';}
 const steam=Array.from({length:3},(_,i)=>'<g class="kitchen-steam" style="animation-delay:-'+i+'s"><path fill="#e0d7bd" opacity=".5" d="M48-4h13v-6h-4v-6h-9v5h-4v5h4z"/></g>').join('');
 return '<svg viewBox="0 -28 192 212" shape-rendering="crispEdges" aria-hidden="true" data-workshop="hearth-restaurant"><path fill="#23372c" opacity=".3" d="M8 149l115 30 65-22v9l-65 22L8 157z"/><path fill="#786e58" d="M16 146l107 27 61-21v10l-61 22-107-29z"/><path fill="#c4b58b" d="M16 146l107 27 61-21-7-5-54 18-100-25z"/><path fill="'+wood+'" stroke="#373d32" stroke-width="3" d="M22 79l101 26 57-17v65l-57 20-101-26z"/><path fill="'+cream+'" d="M26 87l92 24v54l-92-23z"/><path fill="#c9b589" d="M127 109l49-14v56l-49 16z"/><path fill="#c8b17a" d="M27 138l90 23v4l-90-23z"/><path fill="'+wood+'" d="M26 91l91 23v6L26 97zM26 133l91 24v6l-91-24zM27 86h6v58h-6zM112 107h7v60h-7zM125 110l50-14v6l-50 14zM173 95h6v58h-6z"/>'+lattice+'<path fill="#594235" d="M83 119l22 6v36l-22-6z"/><path fill="#a67a49" d="M86 122l16 4v32l-16-4z"/><path fill="#eac174" d="M89 126l10 2v13l-10-2z"/><path stroke="#80603b" stroke-width="2" d="M94 127v13M88 133l12 3"/><path fill="#f2d291" d="M98 146h2v3h-2z"/><path fill="#72523c" d="M137 112l27-8v34l-27 9z"/><path fill="#edbf73" d="M140 115l21-6v27l-21 6z"/><path fill="#ffe6a5" d="M142 116l7-2v11l-7 2z"/><path fill="#98713f" d="M150 111h3v27h-3zM139 126l23-6v3l-23 7z"/><path fill="#cfac71" d="M135 140l31-9v5l-31 9z"/><path fill="'+cream+'" stroke="'+wood+'" stroke-width="3" d="M125 102l47-50 17 37z"/><path fill="'+wood+'" d="M168 58h4v31h-4zM149 81l30 8v4l-32-8z"/>'+townWorkshopRoof('restaurant-copper-roof',['#804c3e','#bd7756','#d78e62','#f0ba7f'])+'<path fill="#74533e" d="M45 8h19v38l-19-5z"/><path fill="#b68d63" d="M48 10h11v29l-11-3z"/><path fill="#d9c29a" d="M42 5l25 5v7l-25-5z"/>'+steam+'<path fill="#e1bc76" stroke="#825c3a" stroke-width="2" d="M87 43l16 6v19l-17 8-18-15V42z"/><path stroke="#fff0c5" stroke-width="3" fill="none" d="M78 49v10l10 9M76 48l3 1M80 50v7M95 53c6 1 6 8 1 7l-8 10"/><path fill="#5b4433" d="M27 91l84 21v20l-84-21z"/><g class="town-house-sign" data-sign-plane="front-wall" transform="matrix(1 .245 0 1 0 0)"><path fill="#d2ac68" d="M30 87h78v23H30z"/><path fill="#4d6554" d="M33 90h72v17H33z"/><path stroke="#edce8e" d="M35 92h68M35 105h68"/><text x="69" y="103" font-size="14" font-family="serif" font-weight="bold" text-anchor="middle" fill="#fff0bd">廚房餐廳</text></g><path fill="#8b4c3b" d="M27 111l52 13-5 9-52-13z"/><path fill="#f7d8a0" d="M28 112l7 2-5 8-7-2zM42 115l7 2-5 8-7-2zM56 119l7 1-5 9-7-2zM70 122l7 2-5 8-7-2z"/><path fill="#d2b27b" d="M80 155l27 7 6 6-31-8z"/><path fill="#f5d9a4" d="M85 155l20 5v3l-20-5z"/>'+(p.snow?'<path fill="#f1f6ed" d="M13 75l50-50 110 27-5 4L63 31 20 77zM124 101l12-11 7 2-16 16z"/>':'')+'</svg>';
}

function kitchenItemName(w){return w.k==='waste'?'廚餘':w.k==='o'?KITCHEN_GRADES[w.t]+'食材包':w.k==='p'?KITCHEN_GRADES[w.t]+['炊煮穀物備料','煎烤肉類備料','切拌蔬菜備料'][w.s]:w.k==='w'?KITCHEN_GRADES[w.t]+KITCHEN_NAMES[w.c]:w.k==='m'?KITCHEN_PROCESS[w.s]:w.k==='spice'?KITCHEN_SPICES[w.spice].name+'調味包':({z:'冰水桶',f:'清潔工具',u:'精選食材券'}[w.k]||'道具');}
function kitchenModal(title,html){$('kitchenModalTitle').textContent=title;$('kitchenModalContent').innerHTML=html;$('kitchenModal').hidden=false;}
function kitchenDishMatchesOrder(w,o){return !!(w&&o&&w.k==='w'&&(o.c===null||o.c===w.c)&&w.t>=o.t&&!kitchenRequirementFailure(w,o));}
function kitchenDishMatchesAnyOrder(w){return !!(w&&kitchen?.orders?.some(o=>kitchenDishMatchesOrder(w,o)));}
function kitchenOrderTap(i){
 if(!expandedGameEnabled()||!kitchen||kitchen.done||kitchenMergeJobs.size)return;
 const o=kitchen.orders[i];if(!o)return;
 let chosen=null;
 if(kitchenDeliverPick){
  const w=kitchenDeliverPick.kind==='dish'?kitchen.g[kitchenDeliverPick.index]:kitchen.hand;
  const clr=kitchenDeliverPick.kind==='dish'?()=>{kitchen.g[kitchenDeliverPick.index]=null;}:()=>{kitchen.hand=null;};
  if(kitchenDishMatchesOrder(w,o))chosen={w,clr};
 }
 if(!chosen){
  const candidates=[];
  kitchen.g.forEach((w,idx)=>{if(kitchenDishMatchesOrder(w,o))candidates.push({w,clr:()=>{kitchen.g[idx]=null;}});});
  if(kitchenDishMatchesOrder(kitchen.hand,o))candidates.push({w:kitchen.hand,clr:()=>{kitchen.hand=null;}});
  if(candidates.length===1)chosen=candidates[0];
 }
 if(chosen){
  kitchenDeliverPick=null;
  if(kitchenSell(chosen.w,i,chosen.clr)&&typeof hapticPulse==='function')hapticPulse(20);
  return;
 }
 kitchenOrderHelp(i);
}
function renderKitchen(){
 if(!kitchen)return;if(!kitchen.hand)kitchen.useHeld=false;clearKitchenPreview(false);kitchen.g.forEach(kitchenEnsureFresh);syncWorkshopLook();$('kitchenDate').innerHTML=pxSeasonIcon(seasonIndex())+' '+SEASONS[seasonIndex()].name+' · 第 '+day+' 天夜晚';$('kitchenMoney').innerHTML=pxIcon('coin')+' '+(sandboxSession?'∞':coins)+'　'+pxIcon('heart')+lives;$('kitchenMute').innerHTML=pxIcon(muted?'sound_off':'sound_on');
 if(kitchenDeliverPick){
  const picked=kitchenDeliverPick.kind==='dish'?kitchen.g[kitchenDeliverPick.index]:kitchen.hand;
  if(!kitchenDishMatchesAnyOrder(picked))kitchenDeliverPick=null;
 }
 const pickedDish=kitchenDeliverPick?(kitchenDeliverPick.kind==='dish'?kitchen.g[kitchenDeliverPick.index]:kitchen.hand):null;
 const readyDishes=[...kitchen.g,kitchen.hand].filter(w=>w?.k==='w');
 $('kitchenOrders').innerHTML=kitchen.orders.map((o,i)=>{
  const openOrder=o.c===null;
  const matched=readyDishes.filter(w=>(openOrder||o.c===w.c)&&w.t>=o.t&&!kitchenRequirementFailure(w,o));
  const matchCls=matched.length?(matched.some(w=>guestPreferenceBonus(w,o,true)>0||kitchenMenuBonus(w)>0)?' is-match is-pref-match':' is-match'):'';
  const deliverCls=(pickedDish&&kitchenDishMatchesOrder(pickedDish,o))||(!pickedDish&&kitchen.hand?.k==='w'&&kitchenDishMatchesOrder(kitchen.hand,o))?' is-deliver-target':'';
  const grade=`≥${o.t+1}階`,item=openOrder?'料理':KITCHEN_NAMES[o.c];
  const icon=openOrder?workshopAnyOrderIcon(kitchenTierPalette(o.t).dark):kitchenArt({k:'w',c:o.c,t:o.t});
  const recipe=kitchenOrderRecipeHTML(o);
  return `<button type="button" class="kitchen-order workshop-order${matchCls}${deliverCls}" data-ko="${i}" style="${kitchenEntryStyle(o)}" onclick="kitchenOrderTap(${i})">${workshopOrderContent(o,{food:true,grade,item,icon,recipe})}</button>`;
 }).join('');
 const ch=KITCHEN_CHALLENGES[kitchen.challenge],progress=ch.kind==='rush'?kitchen.served:kitchen.progress;$('kitchenChallenge').textContent=kitchen.done?'晚餐營業完成 · 點此查看結算':kitchenSpecialLabel()+' · '+ch.icon+' '+ch.name+' '+progress+'/'+(ch.kind==='rush'?kitchen.total:ch.goal)+' · 出餐 '+kitchen.served+'/'+kitchen.total;$('kitchenChallenge').title=ch.text;
 $('kitchenQueue').innerHTML='<small>接下來</small>'+kitchen.q.map((t,i)=>'<span class="kitchen-next" '+(i===0?'data-kdrag="ore" onclick="selectKitchenIngredients()" aria-label="選擇放置食材"':'')+'>'+kitchenArt({k:'o',t})+'<b>'+(i+1)+'</b><b class="kitchen-queue-grade">'+(t+1)+'階 '+KITCHEN_GRADES[t]+'</b></span>').join('');
 $('kitchenGrid').innerHTML=kitchen.g.map((w,i)=>{
  const canDeliver=w?.k==='w'&&kitchenDishMatchesAnyOrder(w),isSel=kitchenDeliverPick?.kind==='dish'&&kitchenDeliverPick.index===i;
  const freshCls=w?.k==='w'?(w.fresh<=5?' urgent critical':w.fresh<=KITCHEN_FRESH_WARNING_STEPS?' urgent warn':''):'';
  return '<button class="kc '+(w?.k==='w'?'kitchen-dish':w?.k==='waste'?'kitchen-waste':'')+(canDeliver?' is-deliver-ready':'')+(isSel?' is-deliver-selected':'')+(w?.k==='w'&&Date.now()-(kitchen.forgedAt?.[i]||0)<650?' kitchen-complete':'')+(kitchen.heat[i]>0?' is-overheated':'')+'" data-ki="'+i+'" data-piece-kind="'+(w?.k||'empty')+'" '+(w?.k==='w'?'data-kdrag="dish"':'')+' onclick="kitchenClick('+i+')" aria-label="第'+(i+1)+'格 '+esc(w?kitchenItemName(w):kitchen.heat[i]?'餘熱':'空格')+'" style="'+(kitchen.heat[i]>0?workshopHeatStyle(kitchen.heat[i]):'')+(kitchen.tiles[i]?'box-shadow:inset 0 0 0 2px '+KITCHEN_SPICES[kitchen.tiles[i]].color+';':'')+'">'+(w?kitchenArt(w):'')+(w?.k==='p'?'<span class="piece-stage">備料</span>':'')+(w?.k==='w'?'<small class="kitchen-star">'+('★'.repeat(kitchenStars(w)))+('☆'.repeat(3-kitchenStars(w)))+'</small><span class="kitchen-food-label">'+(w.t+1)+'階 '+KITCHEN_NAMES[w.c]+'</span>':'')+(w?.k==='w'?'<small class="kitchen-fresh'+freshCls+'" title="剩餘保鮮步數">'+w.fresh+'</small>':'')+(w?.k==='waste'?'<span class="kitchen-waste-label">廚餘</span>':'')+(kitchen.heat[i]?'<small class="kitchen-heat">'+kitchen.heat[i]+'</small>':'')+(kitchen.tiles[i]?'<span class="kitchen-seasoning">'+KITCHEN_SPICES[kitchen.tiles[i]].icon+'</span>':'')+'</button>';
 }).join('');
 $('kitchenProcesses').innerHTML='<small>工序</small>'+kitchen.mq.map((s,i)=>'<button '+(i===0?'data-kdrag="process" onclick="selectKitchenProcess()"':'disabled')+' class="'+(i===0?'kitchen-process-ready ':'')+(i===0&&kitchen.mode==='prep'?'selected':'')+'">'+kitchenProcessArt(s)+'<b>'+KITCHEN_PROCESS[s]+'</b></button>').join('');
 const kitchenPouchSvg='<svg class="workshop-pouch-svg" viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true"><path fill="#221912" d="M22 10h20v6h6v8h6v26h-6v6H16v-6h-6V24h6v-8h6z"/><path fill="#5c7d55" d="M24 14h16v6h8v28H16V20h8z"/><path fill="#84a874" d="M18 22h28v10H18zM26 14h12v4H26z"/><path fill="#3d573a" d="M18 32h28v4H18zM18 46h28v4H18z"/><path fill="#efd07a" d="M28 29h8v9h-8z"/><path fill="#fff6d0" d="M30 31h4v3h-4z"/><path fill="#d4b068" d="M22 20h4v4h-4zM38 20h4v4h-4z"/></svg>';
 $('kitchenHand').classList.toggle('is-deliver-ready',!!(kitchen.hand?.k==='w'&&kitchenDishMatchesAnyOrder(kitchen.hand)));
 $('kitchenHand').classList.toggle('is-deliver-selected',kitchenDeliverPick?.kind==='hand');
 $('kitchenHand').innerHTML=kitchen.hand?'<small>手持</small><button class="kitchen-held-item '+(kitchen.useHeld?'selected':'')+'" data-kdrag="hand" onclick="selectKitchenHeld()" aria-label="選擇使用手持物品" aria-pressed="'+kitchen.useHeld+'">'+kitchenArt(kitchen.hand)+'</button><button class="kitchen-stow" onclick="kitchenStow()" aria-label="收回手持物品">×</button>':'<small>道具箱</small><button class="kitchen-hand-bag" onclick="openKitchenBag()" aria-label="廚房道具箱">'+kitchenPouchSvg+'</button>';
 $('kitchenFridge').innerHTML=kitchenFridgeArt()+'<small>'+kitchen.pack.length+'/'+(2*kitchenLevel('pack'))+'</small>';if(typeof renderWorkshopMomentumBars==='function')renderWorkshopMomentumBars();renderKitchenMessage(kitchen.message);syncKitchenFlightTargets();requestAnimationFrame(fitKitchen);queueReviewSave();
}
function fitKitchen(){const screen=$('kitchenP');if(screen.hidden)return;const main=screen.querySelector('main');if(!main||main.clientHeight<1)return;const grid=$('kitchenGrid'),cell=Math.max(24,Math.floor(Math.min((main.clientWidth-54-30)/5,(main.clientHeight-34)/6)));grid.style.width=(cell*5+30)+'px';grid.style.height=(cell*6+34)+'px';grid.style.gridTemplateColumns='repeat(5,'+cell+'px)';grid.style.gridTemplateRows='repeat(6,'+cell+'px)';}
function kitchenOrderHelp(i){
 const o=kitchen.orders[i];if(!o)return;kitchenCancelTarget=o;const target=o.c===null?'任意料理':KITCHEN_NAMES[o.c];
 kitchenModal('客人訂單 · '+target,'<p>'+esc(guestPreferenceText(o,true))+'</p><p>需要 ≥'+kitchenGradeName(o.t)+' '+target+'，剩餘 '+o.wait+' 步。'+(o.need?' '+kitchenNeedText(o)+'；合格成交額外 +10%。':'')+'</p>'+(o.c===null?'<p>任意三份相連備料皆可組合料理。</p>':'<div class="kitchen-dish-preview">'+kitchenArt({k:'w',c:o.c,t:o.t})+'</div>'+kitchenRecipeStrip(o.c,true))+'<ol class="kitchen-method"><li>至少兩包同階食材旁放工序卡（相連同階會一起消耗）：炊煮→主食、煎烤→主菜、切拌→配菜。</li><li>依配方湊出三份備料；第三份連成直線或彎線時，會在最後放置的格子自動完成料理。備料的平均階級取整數，須達客人要求。</li><li>將完成料理拖到這位客人即可出餐。</li></ol><button class="kitchen-wide" onclick="openKitchenRecipes('+o.t+')">查看全部食譜與階級</button><p>無法完成時可取消這張訂單，會扣一顆愛心。</p><div class="kitchen-order-actions"><button onclick="kitchenCancelTarget=null;document.getElementById(\'kitchenModal\').hidden=true">保留訂單</button><button class="kitchen-cancel" onclick="cancelKitchenOrder('+i+')">取消訂單 · ❤️−1</button></div>');
}
