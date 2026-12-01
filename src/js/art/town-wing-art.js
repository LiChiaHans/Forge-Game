/* ==========================================================================
   Gemini Pixel-Art Illustrated Assets for Town Wings, Contracts, Trials & Skills:
   - 6 Panoramic Illustrated Modal Scene Headers (fishing, excavate, museum, caravan, tavern, depot)
   - 16 Stardew-Style Pixel Fish Icons (4x4 Sprite Sheet)
   - 12 Stardew-Style Ancient Relic Icons (4x3 Sprite Sheet)
   - 16 Wing Item / Dig / Caravan / Trade Route Icons (4x4 Sprite Sheet)
   - 12 Workshop Contract & Trial Mode Wax-Seal Emblems (4x3 Sprite Sheet)
   - 16 Training Hall Forge & Kitchen Skill Icons (4x4 Sprite Sheet)
   ========================================================================== */

const WING_MODAL_ART={
 "fishing":"assets/wings/fishing.160d3fd090b1.jpg",
 "excavate":"assets/wings/excavate.97ebe635984f.jpg",
 "museum":"assets/wings/museum.e6779d1ef72e.jpg",
 "caravan":"assets/wings/caravan.9a0ee157ea80.jpg",
 "tavern":"assets/wings/tavern.cb98c1458ddf.jpg",
 "depot":"assets/wings/depot.f752e6367723.jpg",
 "fish_sheet":"assets/wings/fish_sheet.95f1d30773f0.jpg",
 "relic_sheet":"assets/wings/relic_sheet.1f4b69c4ffe9.jpg",
 "items_sheet":"assets/wings/items_sheet.08bd92ae2efb.jpg",
 "emblems_sheet":"assets/wings/emblems_sheet.d6afa68412e4.jpg",
 "skills_sheet":"assets/wings/skills_sheet.fc003bafe774.jpg"
};

const FISH_SHEET_INDEX={
 spring_trout:0,sakura_carp:1,spring_eel:2,moon_koi:3,
 sun_perch:4,summer_crab:5,tide_squid:6,sun_marlin:7,
 maple_salmon:8,amber_catfish:9,harvest_shrimp:10,golden_sturgeon:11,
 frost_smelt:12,snow_pike:13,crystal_jelly:14,aurora_dragonfish:15
};

const RELIC_SHEET_INDEX={
 old_tongs:0,clay_pot:1,bronze_coin:2,ember_fossil:3,
 spice_mortar:4,rune_tablet:5,star_compass:6,crystal_lens:7,
 dwarf_hammer:8,royal_cookbook:9,dragon_scale:10,crown_seal:11
};

const WING_ITEM_SHEET_INDEX={
 worm:0,star:1,magnet:2,cross:3,
 rock:4,gold:5,chest:6,seed:7,
 local:8,harbor:9,imperial:10,spice:11,
 whetstone:12,frost:13,elixir:14,royal_chest:15,
 // Caravan shop item IDs
 spice_pack:11,fresh_ice:13,kitchen_fever:14,spice_rare:11,
 forge_upg:12,forge_blizz:13,forge_fever:14,dwarf_diamond:12,
 seed_pack:7,ess_bottle:14,dual_fever:14,elf_bundle:7,
 royal_burn:12,royal_upg:12,royal_prep:11,royal_chest_item:15
};

const EMBLEM_SHEET_INDEX={
 coin:0,forge:1,kitchen:2,fever:3,
 expedition:4,rush:5,garden:6,contract:7,
 ironman:8,glass:9,sprint9:10,landmark:11,
 normal:7,iron_forge:8,gourmet_blitz:2
};

const SKILL_SHEET_INDEX={
 mm:0,mn:1,gc:2,mg:3,mc:4,wb:6,cd:7,
 merge:8,purchase:9,spice:10,patience:11,cool:12,fresh:13,pack:14
};

function _spriteCell(sheetUrl,idx,cols,rows,cls){
 const col=idx%cols,row=Math.floor(idx/cols);
 const x=(col/(cols-1)*100).toFixed(3)+'%',y=(row/(rows-1)*100).toFixed(3)+'%';
 return '<span class="px-sprite '+cls+'" style="background-image:url(\''+sheetUrl+'\');background-position:'+x+' '+y+'" aria-hidden="true"></span>';
}

function pixelFishArt(id,locked=false){
 return _spriteCell(WING_MODAL_ART.fish_sheet,FISH_SHEET_INDEX[id]??0,4,4,'is-fish'+(locked?' is-locked':''));
}

function pixelRelicArt(id,locked=false){
 return _spriteCell(WING_MODAL_ART.relic_sheet,RELIC_SHEET_INDEX[id]??0,4,3,'is-relic'+(locked?' is-locked':''));
}

const MUSEUM_REALISTIC_ART={
 "spring_trout":"assets/museum/fish_spring_trout.645f3fb7e335.jpg",
 "sakura_carp":"assets/museum/fish_sakura_carp.7399c54c4053.jpg",
 "spring_eel":"assets/museum/fish_spring_eel.7895ce68b82f.jpg",
 "moon_koi":"assets/museum/fish_moon_koi.ad2ebfad7034.jpg",
 "sun_perch":"assets/museum/fish_sun_perch.971742ab2dc0.jpg",
 "summer_crab":"assets/museum/fish_summer_crab.ce33d3a29de6.jpg",
 "tide_squid":"assets/museum/fish_tide_squid.affffa6ede1f.jpg",
 "sun_marlin":"assets/museum/fish_sun_marlin.77d6eedf887c.jpg",
 "maple_salmon":"assets/museum/fish_maple_salmon.4950a67e6754.jpg",
 "amber_catfish":"assets/museum/fish_amber_catfish.68f99e0d291f.jpg",
 "harvest_shrimp":"assets/museum/fish_harvest_shrimp.4cded6e804d1.jpg",
 "golden_sturgeon":"assets/museum/fish_golden_sturgeon.2c273389b429.jpg",
 "frost_smelt":"assets/museum/fish_frost_smelt.2f7d438d559b.jpg",
 "snow_pike":"assets/museum/fish_snow_pike.2122e76bc0b1.jpg",
 "crystal_jelly":"assets/museum/fish_crystal_jelly.d2ff485dcb18.jpg",
 "aurora_dragonfish":"assets/museum/fish_aurora_dragonfish.1f330d929a66.jpg",
 "old_tongs":"assets/museum/relic_old_tongs.10a5b8a9c6c9.jpg",
 "clay_pot":"assets/museum/relic_clay_pot.65bac3502bd1.jpg",
 "bronze_coin":"assets/museum/relic_bronze_coin.4f5f99dbbf0b.jpg",
 "ember_fossil":"assets/museum/relic_ember_fossil.c44df0a25972.jpg",
 "spice_mortar":"assets/museum/relic_spice_mortar.e3c82148bd65.jpg",
 "rune_tablet":"assets/museum/relic_rune_tablet.c665e8403360.jpg",
 "star_compass":"assets/museum/relic_star_compass.72e6c320b5e7.jpg",
 "crystal_lens":"assets/museum/relic_crystal_lens.7bedd4d7ce07.jpg",
 "dwarf_hammer":"assets/museum/relic_dwarf_hammer.70b0c8d95686.jpg",
 "royal_cookbook":"assets/museum/relic_royal_cookbook.a371dd0bd860.jpg",
 "dragon_scale":"assets/museum/relic_dragon_scale.a06d3405c877.jpg",
 "crown_seal":"assets/museum/relic_crown_seal.b6745c350ad9.jpg"
};

function museumShowcaseArt(kind,id,locked=false){
 const oil=MUSEUM_REALISTIC_ART[id];
 if(oil)return '<img class="mi-oil-img'+(locked?' is-locked':'')+'" src="'+oil+'" alt="" decoding="async">';
 return kind==='fish'?pixelFishArt(id,locked):pixelRelicArt(id,locked);
}

function relicPuzzleTileStyle(id,pieceIdx){
 const pCol=pieceIdx%3,pRow=Math.floor(pieceIdx/3);
 const oil=MUSEUM_REALISTIC_ART[id];
 if(oil)return 'background-image:url(\''+oil+'\');background-size:300% 300%;background-position:'+(pCol/2*100).toFixed(3)+'% '+(pRow/2*100).toFixed(3)+'%';
 const rIdx=RELIC_SHEET_INDEX[id]??0,rCol=rIdx%4,rRow=Math.floor(rIdx/4);
 const tx=rCol*3+pCol,ty=rRow*3+pRow;
 return 'background-image:url(\''+WING_MODAL_ART.relic_sheet+'\');background-size:1200% 900%;background-position:'+(tx/11*100).toFixed(3)+'% '+(ty/8*100).toFixed(3)+'%';
}

function pixelWingItemArt(id){
 return _spriteCell(WING_MODAL_ART.items_sheet,WING_ITEM_SHEET_INDEX[id]??6,4,4,'is-item');
}

function pixelEmblemArt(id,fallback=''){
 let idx=EMBLEM_SHEET_INDEX[id];
 if(idx===undefined){
  const s=String(id||fallback||'');
  if(/forge|冶煉|鍛|錘/.test(s))idx=1;
  else if(/kitchen|廚|餐|料/.test(s))idx=2;
  else if(/fever|狂熱|火/.test(s))idx=3;
  else if(/exp|遠征|戰|劍/.test(s))idx=4;
  else if(/rush|速|急|時|sprint/.test(s))idx=5;
  else if(/seed|花|溫室|植/.test(s))idx=6;
  else if(/iron|鐵人|硬派/.test(s))idx=8;
  else if(/glass|脆|風險/.test(s))idx=9;
  else if(/gold|金|商|財/.test(s))idx=0;
  else idx=7;
 }
 return _spriteCell(WING_MODAL_ART.emblems_sheet,idx,4,3,'is-emblem');
}

function pixelSkillArt(key){
 const idx=SKILL_SHEET_INDEX[key];
 if(idx===undefined)return '';
 return _spriteCell(WING_MODAL_ART.skills_sheet,idx,4,4,'is-skill');
}

function wingModalSceneArt(mode,night=false){
 const url=WING_MODAL_ART[mode]||WING_MODAL_ART.fishing;
 const outdoor=mode==='fishing'||mode==='excavate'||mode==='caravan'||mode==='depot';
 const timeAttr=night&&outdoor?'night':'day';
 return '<div class="tw-scene-banner" data-scene="'+mode+'" data-time="'+timeAttr+'"><img src="'+url+'" alt="" decoding="async"></div>';
}

function petCozySVG(kind){
 const shadow='<ellipse cx="32" cy="57" rx="18" ry="4" fill="#18221c" opacity=".28"/>';
 if(kind==='owl'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 64 64" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#4a3b69" d="M16 26c-4 3-6 10-4 17l6-3zM48 26c4 3 6 10 4 17l-6-3z"/>'
   +'<ellipse cx="32" cy="36" rx="16" ry="18" fill="#6f5b99" stroke="#31254a" stroke-width="2"/>'
   +'<path fill="#524178" d="M19 14l7 6 6-3 6 3 7-6-2 10H21z"/>'
   +'<ellipse cx="32" cy="41" rx="10.5" ry="11" fill="#f3e7c8"/>'
   +'<path fill="#d4b375" d="M27 36l2 3-2 3-2-3zM37 36l2 3-2 3-2-3zM32 42l2.5 3.5-2.5 3.5-2.5-3.5z"/>'
   +'<circle cx="25" cy="26" r="6.5" fill="#fff5db" stroke="#31254a" stroke-width="1.6"/>'
   +'<circle cx="39" cy="26" r="6.5" fill="#fff5db" stroke="#31254a" stroke-width="1.6"/>'
   +'<circle cx="25.5" cy="26" r="3.4" fill="#1f2338"/><circle cx="38.5" cy="26" r="3.4" fill="#1f2338"/>'
   +'<circle cx="24.2" cy="24.5" r="1.4" fill="#fff"/><circle cx="37.2" cy="24.5" r="1.4" fill="#fff"/>'
   +'<path fill="#f2b249" stroke="#31254a" stroke-width="1.4" d="M29 29h6l-3 5z"/>'
   +'<path fill="#e394a6" opacity=".6" d="M18 30h4v2.5h-4zM42 30h4v2.5h-4z"/>'
   +'<path fill="#e89c38" stroke="#31254a" stroke-width="1.4" d="M23 53h5v4h-5zM36 53h5v4h-5z"/>'
   +'</g></svg>';
 }
 if(kind==='fox'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 64 64" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#d95826" stroke="#3d1c12" stroke-width="2" d="M40 44c9-1 16-7 15-16-4 3-9 4-13 6z"/>'
   +'<path fill="#fff3d6" d="M51 29c2 3 2 7-1 10-2-3-2-6 1-10z"/>'
   +'<path fill="#e66a2e" stroke="#3d1c12" stroke-width="2" d="M20 34h24v18H20z"/>'
   +'<ellipse cx="32" cy="44" rx="8" ry="8" fill="#fff2d6"/>'
   +'<path fill="#c4451f" stroke="#3d1c12" stroke-width="2" d="M16 10l9 8-9 5zM48 10l-9 8 9 5z"/>'
   +'<path fill="#ffad85" d="M18 13l4 4-4 2zM46 13l-4 4 4 2z"/>'
   +'<ellipse cx="32" cy="25" rx="14" ry="11.5" fill="#eb6e30" stroke="#3d1c12" stroke-width="2"/>'
   +'<path fill="#fff3d6" d="M19 26c3 6 9 9 13 9s10-3 13-9c-4 1-8 0-13-4-5 4-9 5-13 4z"/>'
   +'<circle cx="25.5" cy="24" r="2.8" fill="#231815"/><circle cx="38.5" cy="24" r="2.8" fill="#231815"/>'
   +'<circle cx="24.5" cy="22.8" r="1.1" fill="#fff"/><circle cx="37.5" cy="22.8" r="1.1" fill="#fff"/>'
   +'<ellipse cx="32" cy="28" rx="2.5" ry="1.8" fill="#231815"/>'
   +'<path fill="#c93636" stroke="#3d1c12" stroke-width="1.4" d="M22 34h20v4H22z"/>'
   +'<circle cx="32" cy="38" r="2.6" fill="#ffd866" stroke="#3d1c12" stroke-width="1.2"/>'
   +'<g class="pet-feet"><rect x="21" y="50" width="7" height="7" rx="2" fill="#4f2116"/><rect x="36" y="50" width="7" height="7" rx="2" fill="#4f2116"/></g>'
   +'</g></svg>';
 }
 if(kind==='rabbit'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 64 64" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<circle cx="46" cy="46" r="5" fill="#fffaf0" stroke="#4c4842" stroke-width="1.8"/>'
   +'<ellipse cx="24" cy="14" rx="4.5" ry="11" fill="#f7f3ea" stroke="#4c4842" stroke-width="2"/>'
   +'<ellipse cx="40" cy="14" rx="4.5" ry="11" fill="#f7f3ea" stroke="#4c4842" stroke-width="2"/>'
   +'<ellipse cx="24" cy="14.5" rx="2" ry="7" fill="#f2a9b5"/><ellipse cx="40" cy="14.5" rx="2" ry="7" fill="#f2a9b5"/>'
   +'<ellipse cx="32" cy="42" rx="13.5" ry="12" fill="#f7f3ea" stroke="#4c4842" stroke-width="2"/>'
   +'<ellipse cx="32" cy="27" rx="13" ry="10.5" fill="#faf7f0" stroke="#4c4842" stroke-width="2"/>'
   +'<circle cx="26" cy="26" r="2.7" fill="#2b2626"/><circle cx="38" cy="26" r="2.7" fill="#2b2626"/>'
   +'<circle cx="25" cy="24.8" r="1.1" fill="#fff"/><circle cx="37" cy="24.8" r="1.1" fill="#fff"/>'
   +'<ellipse cx="22" cy="29.5" rx="2.5" ry="1.5" fill="#f5a6b8" opacity=".75"/><ellipse cx="42" cy="29.5" rx="2.5" ry="1.5" fill="#f5a6b8" opacity=".75"/>'
   +'<ellipse cx="32" cy="29" rx="2.2" ry="1.5" fill="#eb8a9b"/>'
   +'<path fill="#6bbf68" stroke="#2c4f2b" stroke-width="1.3" d="M23 36h18v4H23z"/>'
   +'<circle cx="41" cy="19" r="3" fill="#7be077" stroke="#2c4f2b" stroke-width="1.2"/>'
   +'<g class="pet-feet"><rect x="21" y="51" width="8" height="5" rx="2.5" fill="#e6e0d4" stroke="#4c4842" stroke-width="1.5"/><rect x="35" y="51" width="8" height="5" rx="2.5" fill="#e6e0d4" stroke="#4c4842" stroke-width="1.5"/></g>'
   +'</g></svg>';
 }
 if(kind==='dog'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 64 64" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#9c6c46" stroke="#362418" stroke-width="2" d="M44 43c5-1 8-5 8-10-3 2-6 3-9 5z"/>'
   +'<ellipse cx="32" cy="42" rx="14" ry="12" fill="#c79465" stroke="#362418" stroke-width="2"/>'
   +'<ellipse cx="32" cy="44" rx="8" ry="8" fill="#f2dec0"/>'
   +'<path fill="#7a5134" stroke="#362418" stroke-width="2" d="M14 21c-2 6-1 13 3 15l5-9zM50 21c2 6 1 13-3 15l-5-9z"/>'
   +'<ellipse cx="32" cy="25" rx="13.5" ry="11.5" fill="#cf9c6d" stroke="#362418" stroke-width="2"/>'
   +'<ellipse cx="32" cy="29" rx="7.5" ry="5.5" fill="#f5e3c6"/>'
   +'<circle cx="26" cy="23.5" r="2.8" fill="#211814"/><circle cx="38" cy="23.5" r="2.8" fill="#211814"/>'
   +'<circle cx="25" cy="22.4" r="1.1" fill="#fff"/><circle cx="37" cy="22.4" r="1.1" fill="#fff"/>'
   +'<ellipse cx="32" cy="27.5" rx="3" ry="2.1" fill="#2e1e19"/>'
   +'<path fill="#e38695" d="M30.5 31h3v3.5a1.5 1.5 0 0 1-3 0z"/>'
   +'<path fill="#4a8fc4" stroke="#223e54" stroke-width="1.4" d="M21 34l11 5 11-5v4l-11 5-11-5z"/>'
   +'<g class="pet-feet"><rect x="21" y="50" width="7.5" height="6.5" rx="2.5" fill="#f2dec0" stroke="#362418" stroke-width="1.5"/><rect x="35.5" y="50" width="7.5" height="6.5" rx="2.5" fill="#f2dec0" stroke="#362418" stroke-width="1.5"/></g>'
   +'</g></svg>';
 }
 return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 64 64" aria-hidden="true">'+shadow+'<g class="pet-body">'
  +'<path fill="#b8763c" stroke="#382214" stroke-width="2" d="M44 45c7-1 12-7 10-15-3 3-4 8-11 10z"/>'
  +'<ellipse cx="32" cy="42" rx="13.5" ry="12" fill="#e09e58" stroke="#382214" stroke-width="2"/>'
  +'<ellipse cx="32" cy="44" rx="7.5" ry="8" fill="#fae2b8"/>'
  +'<path fill="#d48d48" stroke="#382214" stroke-width="2" d="M18 11l8 7-8 4zM46 11l-8 7 8 4z"/>'
  +'<path fill="#f0a8a8" d="M20 14l4 3.5-4 2zM44 14l-4 3.5 4 2z"/>'
  +'<ellipse cx="32" cy="26" rx="13.5" ry="11" fill="#e6a662" stroke="#382214" stroke-width="2"/>'
  +'<path fill="#b87235" d="M30 16h4v4h-4zM26 17h2v3h-2zM36 17h2v3h-2z"/>'
  +'<circle cx="25.5" cy="25" r="2.8" fill="#202b2e"/><circle cx="38.5" cy="25" r="2.8" fill="#202b2e"/>'
  +'<circle cx="24.5" cy="23.8" r="1.1" fill="#fff"/><circle cx="37.5" cy="23.8" r="1.1" fill="#fff"/>'
  +'<ellipse cx="21.5" cy="28.5" rx="2.3" ry="1.4" fill="#f09292" opacity=".7"/><ellipse cx="42.5" cy="28.5" rx="2.3" ry="1.4" fill="#f09292" opacity=".7"/>'
  +'<path fill="#52322e" d="M30.5 27.5h3l-1.5 2z"/>'
  +'<path stroke="#52322e" stroke-width="1.5" stroke-linecap="round" d="M16 26h5M16 29h5M43 26h5M43 29h5"/>'
  +'<path fill="#d95b38" stroke="#382214" stroke-width="1.4" d="M21 34h22v4H21z"/>'
  +'<circle cx="32" cy="39" r="3" fill="#ffd866" stroke="#382214" stroke-width="1.3"/>'
  +'<g class="pet-feet"><rect x="21" y="50" width="7.5" height="6.5" rx="2.5" fill="#fae2b8" stroke="#382214" stroke-width="1.5"/><rect x="35.5" y="50" width="7.5" height="6.5" rx="2.5" fill="#fae2b8" stroke="#382214" stroke-width="1.5"/></g>'
  +'</g></svg>';
}
