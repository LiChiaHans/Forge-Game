let sceneTransitionCurrent='遊戲首頁',sceneTransitionRun=null,sceneTransitionApplying=false;
function finishSceneTransition(run){
 if(sceneTransitionRun!==run)return;sceneTransitionRun=null;clearTimeout(run.timer);for(const animation of run.animations){animation.onfinish=null;animation.oncancel=null;animation.cancel?.();}
 const cover=$('sceneTransition');cover.hidden=true;cover.style.opacity='';cover.style.removeProperty?.('background-image');cover.style.backgroundImage='';cover.classList?.remove?.('has-art-backdrop');cover.onclick=null;cover.removeAttribute?.('aria-busy');
 if(run.next)performSceneTransition(run.next.name,run.next.action,run.next.force);
}
function sceneTransitionArtUrl(sceneType){
 if(!sandboxSession)return '';
 if(sceneType==='forge'&&typeof WORKSHOP_SANDBOX_ART!=='undefined')return WORKSHOP_SANDBOX_ART.forge||'';
 if(sceneType==='kitchen'&&typeof WORKSHOP_SANDBOX_ART!=='undefined')return WORKSHOP_SANDBOX_ART.kitchen||'';
 if(sceneType==='greenhouse'&&typeof GREENHOUSE_SANDBOX_ART!=='undefined')return GREENHOUSE_SANDBOX_ART.transition||GREENHOUSE_SANDBOX_ART.interior||'';
 return '';
}
function performSceneTransition(name,action,force=false){
 const cover=$('sceneTransition'),reduced=lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 // Shared gameplay functions stay usable on browsers without the full animation API.
 if(booting||sceneTransitionApplying||reduced||typeof cover.animate!=='function'||typeof cover.getAnimations!=='function'||!force&&!sceneTransitionRun&&sceneTransitionCurrent===name){const result=action();sceneTransitionCurrent=name;return result;}
 if(sceneTransitionRun){if(sceneTransitionRun.name!==name)sceneTransitionRun.next={name,action,force};return;}
 const run={name,animations:[],timer:null,next:null,switched:false};sceneTransitionRun=run;
 const sceneType=/冶煉|鍛造/.test(name)?'forge':/餐廳|廚房/.test(name)?'kitchen':/溫室/.test(name)?'greenhouse':/城鎮/.test(name)?'town':'default';
 const artUrl=sceneTransitionArtUrl(sceneType);
 cover.dataset.scene=sceneType;
 if(artUrl){
  cover.classList?.add?.('has-art-backdrop');
  if(cover.style.setProperty)cover.style.setProperty('background-image','url("'+artUrl+'")','important');
  else cover.style.backgroundImage='url("'+artUrl+'")';
  cover.innerHTML='<div class="scene-trans-plate"><b class="scene-trans-title">進入'+name+'</b><small class="scene-trans-skip">輕點跳過</small></div>';
 }else{
  cover.classList?.remove?.('has-art-backdrop');
  cover.style.removeProperty?.('background-image');
  cover.style.backgroundImage='';
  cover.textContent='進入'+name;
 }
 cover.hidden=false;cover.style.opacity='0';cover.setAttribute('aria-busy','true');cover.focus?.({preventScroll:true});
 const fadeOut=()=>{
  if(sceneTransitionRun!==run)return;
  clearTimeout(run.timer);
  const light=cover.animate([{opacity:1},{opacity:0}],{duration:artUrl?220:280,easing:'ease-out',fill:'forwards'});
  run.animations.push(light);light.onfinish=()=>finishSceneTransition(run);light.oncancel=()=>finishSceneTransition(run);
 };
 cover.onclick=artUrl?()=>{if(sceneTransitionRun===run&&run.switched)fadeOut();}:null;
 const dark=cover.animate([{opacity:0},{opacity:1}],{duration:180,easing:'ease-in',fill:'forwards'});run.animations.push(dark);
 dark.onfinish=()=>{
  if(sceneTransitionRun!==run||run.switched)return;run.switched=true;sceneTransitionApplying=true;
  try{action();sceneTransitionCurrent=name;}catch(error){finishSceneTransition(run);throw error;}finally{sceneTransitionApplying=false;}
  run.timer=setTimeout(fadeOut,artUrl?900:170);
 };
 dark.oncancel=()=>finishSceneTransition(run);
}
window.addEventListener('pagehide',()=>{if(sceneTransitionRun){sceneTransitionRun.next=null;finishSceneTransition(sceneTransitionRun);}});
