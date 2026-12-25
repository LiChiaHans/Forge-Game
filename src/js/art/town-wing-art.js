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

const WING_MODAL_SANDBOX_ART={
 tavern:"assets/wings/tavern_sb.0f1dc442c24f.jpg",
 fishing:"assets/wings/fishing_sb.207631f29837.jpg",
 caravan:"assets/wings/caravan_sb.8603de7bcc9c.jpg"
};
function wingModalSceneArt(mode,night=false){
 const sbKey=mode==='depot'?'caravan':mode;
 const url=(sandboxSession&&WING_MODAL_SANDBOX_ART[sbKey])||WING_MODAL_ART[mode]||WING_MODAL_ART.fishing;
 const outdoor=mode==='fishing'||mode==='excavate'||mode==='caravan'||mode==='depot';
 const timeAttr=night&&outdoor?'night':'day';
 return '<div class="tw-scene-banner" data-scene="'+mode+'" data-time="'+timeAttr+'"><img src="'+url+'" alt="" decoding="async"></div>';
}

const PET_SANDBOX_ART={"cat":"assets/town/pet_cat_sb.b0af0502692b.webp","dog":"assets/town/pet_dog_sb.e0e8984e1c66.webp","rabbit":"assets/town/pet_rabbit_sb.f7ddb3ee2aa2.webp","owl":"assets/town/pet_owl_sb.9bea69b60f49.webp","fox":"assets/town/pet_fox_sb.13a1f2114188.webp"};
function petCozySVG(kind){
 if(typeof sandboxSession!=='undefined'&&sandboxSession&&PET_SANDBOX_ART[kind])return '<img class="town-pet-art pet-cozy-art" src="'+PET_SANDBOX_ART[kind]+'" alt="">';
 const shadow='<ellipse cx="16" cy="29" rx="11" ry="2" fill="#18221c" opacity=".32"/>';
 if(kind==='owl'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#2d2247" d="M7 6h4v2h10V6h4v4h-1v3h2v8h-2v4h-2v2H10v-2H8v-4H6v-8h2v-3H7z"/>'
   +'<path fill="#6d5996" d="M8 7h2v2h12V7h2v4h-1v3h1v6h-2v4H10v-4H8v-6h1v-3H8z"/>'
   +'<path fill="#4a3a6e" d="M7 14h2v5H7zM23 14h2v5h-2zM12 8h8v2h-8z"/>'
   +'<path fill="#f5e9cc" d="M9 11h5v5H9zM18 11h5v5h-5zM11 17h10v6H11z"/>'
   +'<path fill="#d4b375" d="M13 18h2v2h-2zM17 18h2v2h-2zM15 20h2v2h-2z"/>'
   +'<path fill="#1e2236" d="M11 12h2v3h-2zM19 12h2v3h-2z"/>'
   +'<path fill="#ffffff" d="M11 12h1v1h-1zM19 12h1v1h-1z"/>'
   +'<path fill="#f2b249" d="M15 14h2v3h-2zM11 25h3v3h-3zM18 25h3v3h-3z"/>'
   +'<path fill="#e394a6" d="M9 15h2v1H9zM21 15h2v1h-2z"/>'
   +'</g></svg>';
 }
 if(kind==='fox'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#3d1c12" d="M7 4h4v4h10V4h4v7h-1v4h4v5h-2v3h-2v5h-5v-2h-6v2H8v-5H6v-9h2v-3H7z"/>'
   +'<path fill="#d95826" d="M22 15h5v4h-3v4h-2z"/>'
   +'<path fill="#fff3d6" d="M25 15h2v3h-2z"/>'
   +'<path fill="#e86c30" d="M8 5h2v4h12V5h2v7h-1v11H9V12H8z"/>'
   +'<path fill="#ffad85" d="M9 6h1v3H9zM22 6h1v3h-1z"/>'
   +'<path fill="#fff3d6" d="M9 14h4v3h6v-3h4v3h-2v5H11v-5H9z"/>'
   +'<path fill="#231815" d="M11 11h2v3h-2zM19 11h2v3h-2zM15 14h2v2h-2z"/>'
   +'<path fill="#ffffff" d="M11 11h1v1h-1zM19 11h1v1h-1z"/>'
   +'<path fill="#c93636" d="M10 18h12v2H10z"/>'
   +'<path fill="#ffd866" d="M15 19h2v2h-2z"/>'
   +'<g class="pet-feet"><path fill="#4f2116" d="M9 24h4v4H9zM19 24h4v4h-4z"/></g>'
   +'</g></svg>';
 }
 if(kind==='rabbit'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#4c4842" d="M9 2h4v9h6V2h4v10h1v11h2v4h-3v2h-5v-2h-4v2H9v-3H7V12h2z"/>'
   +'<path fill="#f7f3ea" d="M10 3h2v9h8V3h2v10h1v13H9V13h1zM23 22h2v3h-2z"/>'
   +'<path fill="#f2a9b5" d="M11 4h1v6h-1zM20 4h1v6h-1zM9 16h2v1H9zM21 16h2v1h-2zM15 15h2v2h-2z"/>'
   +'<path fill="#2b2626" d="M11 13h2v3h-2zM19 13h2v3h-2z"/>'
   +'<path fill="#ffffff" d="M11 13h1v1h-1zM19 13h1v1h-1z"/>'
   +'<path fill="#6bbf68" d="M10 18h12v2H10zM21 9h3v3h-3z"/>'
   +'<path fill="#a3f09c" d="M22 10h1v1h-1z"/>'
   +'<g class="pet-feet"><path fill="#e6e0d4" d="M10 26h4v2h-4zM18 26h4v2h-4z"/></g>'
   +'</g></svg>';
 }
 if(kind==='dog'){
  return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+shadow+'<g class="pet-body">'
   +'<path fill="#362418" d="M8 5h16v4h2v8h-2v6h2v-4h2v6h-4v4h-4v-2h-8v2H8v-6H6V9h2z"/>'
   +'<path fill="#7a5134" d="M7 10h2v6H7zM23 10h2v6h-2zM24 20h3v3h-3z"/>'
   +'<path fill="#cf9c6d" d="M9 6h14v17H9z"/>'
   +'<path fill="#f5e3c6" d="M12 13h8v10h-8zM15 7h2v4h-2z"/>'
   +'<path fill="#211814" d="M11 10h2v3h-2zM19 10h2v3h-2zM15 13h2v2h-2z"/>'
   +'<path fill="#ffffff" d="M11 10h1v1h-1zM19 10h1v1h-1z"/>'
   +'<path fill="#e38695" d="M15 16h2v2h-2z"/>'
   +'<path fill="#4a8fc4" d="M10 18h12v2H10zM14 20h4v2h-4z"/>'
   +'<g class="pet-feet"><path fill="#f2dec0" d="M9 24h4v4H9zM19 24h4v4h-4z"/></g>'
   +'</g></svg>';
 }
 return '<svg class="town-pet-art pet-cozy-svg" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+shadow+'<g class="pet-body">'
  +'<path fill="#382214" d="M7 5h4v3h10V5h4v12h-1v6h2v-5h2v7h-4v4h-4v-2h-8v2H8v-6H7V12z"/>'
  +'<path fill="#b8763c" d="M24 19h3v4h-3zM15 7h2v3h-2z"/>'
  +'<path fill="#e6a662" d="M8 6h2v4h12V6h2v16H8z"/>'
  +'<path fill="#f0a8a8" d="M9 7h1v3H9zM22 7h1v3h-1zM9 14h2v1H9zM21 14h2v1h-2z"/>'
  +'<path fill="#fae2b8" d="M11 14h10v9H11z"/>'
  +'<path fill="#202b2e" d="M11 11h2v3h-2zM19 11h2v3h-2z"/>'
  +'<path fill="#ffffff" d="M11 11h1v1h-1zM19 11h1v1h-1z"/>'
  +'<path fill="#52322e" d="M15 13h2v2h-2zM5 13h3v1H5zM24 13h3v1h-3z"/>'
  +'<path fill="#d95b38" d="M10 17h12v2H10z"/>'
  +'<path fill="#ffd866" d="M15 18h2v2h-2z"/>'
  +'<g class="pet-feet"><path fill="#fae2b8" d="M9 24h4v4H9zM19 24h4v4h-4z"/></g>'
  +'</g></svg>';
}
