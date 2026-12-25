
// Backend runs write only to a disposable memory overlay, including layout templates and avatar preferences.
let sandboxSession=false,sandboxEpoch=0,sandboxProfile=null;
const sandboxStorage=new Map();
const gameStorage={
 getItem(key){if(sandboxSession&&sandboxStorage.has(key))return sandboxStorage.get(key);return localStorage.getItem(key);},
 setItem(key,value){if(sandboxSession){sandboxStorage.set(key,String(value));return;}localStorage.setItem(key,String(value));},
 removeItem(key){if(sandboxSession){sandboxStorage.set(key,null);return;}localStorage.removeItem(key);}
};
function gameTimeout(fn,ms,...args){const epoch=sandboxSession?sandboxEpoch:null;return window.setTimeout(()=>{if(epoch!==null&&(!sandboxSession||epoch!==sandboxEpoch))return;fn(...args);},ms);}/* ==========================================================================
   Unified 16x16 Pixel-Art HUD SVG Icon Library
   Replaces inconsistent OS emojis across Forge, Kitchen, Town & Title HUDs
   ========================================================================== */

const HUD_PIXEL_ICONS={
 coin:'<path fill="#1e1510" d="M5 1h6v1h2v2h1v8h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2z"/><path fill="#c47d1e" d="M5 2h6v1h2v10h-2v1H5v-1H3V3h2z"/><path fill="#f5c84c" d="M5 3h6v1h1v8h-1v1H5v-1H4V4h1z"/><path fill="#fff3b0" d="M5 4h2v2H5zM7 3h3v1H7z"/><path fill="#9c5c12" d="M7 5h2v6H7z"/><path fill="#ffe894" d="M8 5h1v5H8z"/>',
 star:'<path fill="#1e1510" d="M7 1h2v3h1v1h4v2h-1v1h-2v1h1v4h-2v-1H9v-1H7v1H6v1H4V9h1V8H3V7H2V5h4V4h1z"/><path fill="#d4881c" d="M7 2h2v4h4v1h-2v2h1v3h-2v-1H6v1H4V9h1V7H3V6h4z"/><path fill="#ffd84d" d="M7 3h2v3h3v1h-2v2h1v2H9v-1H7v1H5V9h1V7H4V6h3z"/><path fill="#fff6bd" d="M7 3h1v3H5v1h2v1h1z"/>',
 trophy:'<path fill="#1e1510" d="M3 1h10v2h2v4h-1v1h-2v1h-1v1H9v2h2v2H5v-2h2v-2H5V9H4V8H2V7H1V3h2z"/><path fill="#c9801e" d="M4 2h8v6h-1v1H9v3h1v1H6v-1h1V9H5V8H4zM2 4h2v3H2zM12 4h2v3h-2z"/><path fill="#f7ca48" d="M5 2h6v5h-1v1H6V7H5zM6 12h4v1H6z"/><path fill="#fff3b5" d="M6 3h2v3H6zM7 9h1v3H7z"/>',
 heart:'<path fill="#1e1510" d="M2 3h4v1h1v1h2V4h1V3h4v1h1v4h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3V8H2V4h1z"/><path fill="#a82032" d="M3 4h3v1h1v1h2V5h1V4h3v4h-1v2h-1v1H9v1H7v-1H5v-1H4V8H3z"/><path fill="#e84355" d="M3 4h3v1h1v1h2V5h1V4h2v3h-1v2H9v2H7V9H5V7H4V5z"/><path fill="#ff9ca8" d="M4 5h2v2H4z"/>',
 heart_empty:'<path fill="#1e1510" d="M2 3h4v1h1v1h2V4h1V3h4v1h1v4h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3V8H2V4h1z"/><path fill="#38343b" d="M3 4h3v1h1v1h2V5h1V4h3v4h-1v2h-1v1H9v1H7v-1H5v-1H4V8H3z"/><path fill="#524d57" d="M4 5h2v2H4z"/>',
 heart_sm:'<path fill="#1e1510" d="M2 4h4v1h1v1h2V5h1V4h4v4h-1v2h-2v2H9v1H7v-1H5v-2H3V8H2z"/><path fill="#ff5a76" d="M3 5h3v1h1v1h2V6h1V5h3v3h-1v2h-2v1H9v1H7v-1H6v-1H4V8H3z"/><path fill="#ffc2cf" d="M4 6h2v1H4z"/>',
 hourglass:'<path fill="#1e1510" d="M3 1h10v3h-1v2h-1v1h-1v2h1v1h1v2h1v3H3v-3h1v-2h1V9h1V7H5V6H4V4H3z"/><path fill="#a36b38" d="M4 2h8v1H4zM4 13h8v1H4z"/><path fill="#d9eef5" d="M5 4h6v2h-1v1H9v2h1v1h1v2H5v-2h1V9h1V7H6V6H5z"/><path fill="#f2c45a" d="M6 5h4v1H9v1H7V6H6zM7 8h2v2h1v2H6v-2h1z"/>',
 flame:'<path fill="#1e1510" d="M7 1h2v2h1v1h1v2h1v2h1v3h-1v2h-2v1H6v-1H4v-2H3V8h1V6h1V4h1V3h1z"/><path fill="#d9481e" d="M7 2h2v2h1v2h1v2h1v3h-1v2H5v-2H4V8h1V6h1V4h1z"/><path fill="#ff8f26" d="M7 4h2v2h1v2h1v3h-1v1H6v-1H5V8h1V6h1z"/><path fill="#ffe866" d="M7 7h2v2h1v2H6V9h1z"/><path fill="#fffbe0" d="M7 10h2v2H7z"/>',
 spring:'<path fill="#1e1510" d="M9 2h4v4h-1v2h-2v1H9v4h3v2H4v-2h3V9H6V8H4V6H3V3h4v1h1v2h1V4h1z"/><path fill="#4d8f38" d="M10 3h2v3h-1v1H9V5h1zM4 4h3v3H5V6H4z"/><path fill="#8ad45b" d="M10 3h1v2h-1zM5 4h2v2H5z"/><path fill="#62a844" d="M7 7h2v6H7z"/><path fill="#7a502c" d="M5 13h6v1H5z"/>',
 summer:'<path fill="#1e1510" d="M7 1h2v2H7zM7 13h2v2H7zM1 7h2v2H1zM13 7h2v2h-2zM3 3h2v2H3zM11 3h2v2h-2zM3 11h2v2H3zM11 11h2v2h-2zM5 4h6v1h1v6h-1v1H5v-1H4V5h1z"/><path fill="#f08c1e" d="M7 2h2v1H7zM7 13h2v1H7zM2 7h1v2H2zM13 7h1v2h-1zM5 5h6v6H5z"/><path fill="#ffd84d" d="M6 5h4v1h1v4h-1v1H6v-1H5V6h1z"/><path fill="#fff6bd" d="M6 6h2v2H6z"/>',
 autumn:'<path fill="#1e1510" d="M7 1h2v2h2V2h2v3h-1v2h2v2h-2v1h-2v1H9v3H7v-3H6v-1H4V9H2V7h2V5H3V2h2v1h2z"/><path fill="#b8421b" d="M7 2h2v2h3v1h-1v2h2v1h-2v2H9v1H7v-1H5V8H3V7h2V5H4V4h3z"/><path fill="#e87c24" d="M7 3h2v2h2v2H9v2H7V7H5V5h2z"/><path fill="#f7be44" d="M7 4h2v3H7z"/><path fill="#6b3e22" d="M7 11h2v2H7z"/>',
 winter:'<path fill="#1e1510" d="M7 1h2v2h2v1h-1v2h2V5h1v2h2v2h-2v2h-1v-1h-2v2h1v1H9v2H7v-2H5v-1h1v-2H4v1H3V9H1V7h2V5h1v1h2V4H5V3h2z"/><path fill="#5fa8d6" d="M7 2h2v12H7zM2 7h12v2H2zM4 4h2v2H4zM10 4h2v2h-2zM4 10h2v2H4zM10 10h2v2h-2z"/><path fill="#c7f0ff" d="M7 3h2v10H7zM3 7h10v2H3zM7 6h2v4H7z"/><path fill="#ffffff" d="M7 7h2v2H7z"/>',
 moon:'<path fill="#1e1510" d="M7 1h5v2h-1v1h-1v2h-1v4h1v2h1v1h1v2H7v-1H5v-1H4v-2H3V5h1V3h1V2h2z"/><path fill="#d4a030" d="M7 2h3v1H9v2H8v6h1v2h1v1H7v-1H5v-2H4V5h1V3h2z"/><path fill="#ffe47a" d="M6 3h2v2H7v6h1v2H6v-1H5V4h1z"/><path fill="#fff8cc" d="M6 4h1v3H6z"/>',
 sun:'<path fill="#1e1510" d="M7 1h2v2H7zM7 13h2v2H7zM1 7h2v2H1zM13 7h2v2h-2zM5 4h6v1h1v6h-1v1H5v-1H4V5h1z"/><path fill="#f5b82e" d="M5 5h6v6H5z"/><path fill="#ffe866" d="M6 5h4v1h1v4h-1v1H6v-1H5V6h1z"/><path fill="#fffbe0" d="M6 6h2v2H6z"/>',
 town:'<path fill="#1e1510" d="M7 1h2v1h2v1h2v1h2v3h-1v7H2V7H1V4h2V3h2V2h2z"/><path fill="#b84c35" d="M7 2h2v1h2v1h2v1h1v1H2V5h1V4h2V3h2z"/><path fill="#de744b" d="M7 3h2v1h2v1H5V4h2z"/><path fill="#e8cfa0" d="M3 7h10v6H3z"/><path fill="#6e482b" d="M6 9h4v4H6z"/><path fill="#f7ca59" d="M4 8h2v2H4zM10 8h2v2h-2z"/>',
 home:'<path fill="#1e1510" d="M7 1h2v1h2v1h2v1h2v3h-1v7H2V7H1V4h2V3h2V2h2z"/><path fill="#c45c38" d="M7 2h2v1h2v1h2v2H3V4h2V3h2z"/><path fill="#f0d9ad" d="M4 7h8v6H4z"/><path fill="#7a4c28" d="M7 9h2v4H7z"/>',
 shop:'<path fill="#1e1510" d="M2 2h12v5h-1v7H3V7H2z"/><path fill="#d44b3b" d="M3 3h2v3H3zM7 3h2v3H7zM11 3h2v3h-2z"/><path fill="#fff0c7" d="M5 3h2v3H5zM9 3h2v3H9z"/><path fill="#8f5d32" d="M4 7h8v6H4z"/><path fill="#f2c45a" d="M5 8h6v3H5z"/>',
 book:'<path fill="#1e1510" d="M2 2h12v12H2z"/><path fill="#8c3b2b" d="M3 3h10v10H3z"/><path fill="#b8563c" d="M5 3h7v9H5z"/><path fill="#f2e2b8" d="M4 11h9v2H4z"/><path fill="#f5ca5a" d="M7 5h4v2H7zM6 8h5v1H6z"/>',
 skill:'<path fill="#1e1510" d="M7 1h2v3h2v1h3v2h-3v1h-1v2h1v3H9v-1H7v1H5v-3h1V8H5V7H2V5h3V4h2z"/><path fill="#f5b82e" d="M7 2h2v3h4v2H9v4H7V7H3V5h4z"/><path fill="#fff4ad" d="M7 3h2v3h2v1H9v2H7V7H5V6h2z"/>',
 quest:'<path fill="#1e1510" d="M5 1h6v1h2v12H3V2h2z"/><path fill="#9c6a38" d="M4 3h8v10H4z"/><path fill="#f2e0b6" d="M5 4h6v8H5z"/><path fill="#c99b44" d="M6 2h4v2H6z"/><path fill="#6e4b2c" d="M6 6h4v1H6zM6 8h4v1H6zM6 10h3v1H6z"/>',
 check:'<path fill="#1e1510" d="M12 2h3v3h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H5v-1H4v-1H3v-1H2V9H1V6h3v1h1v1h1v1h1V8h1V7h1V6h1V5h1V4h1z"/><path fill="#3db860" d="M12 3h2v2h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H5v-1H4v-1H3V9H2V7h2v1h1v1h1v1h1V9h1V8h1V7h1V6h1V5h1z"/><path fill="#9cf2ad" d="M12 4h1v1h-1zM10 6h1v1h-1zM8 8h1v1H8z"/>',
 sound_on:'<path fill="#1e1510" d="M6 2h3v12H6v-2H4v-1H2V5h2V4h2zM11 4h2v2h1v4h-1v2h-2v-2h1V6h-1z"/><path fill="#c49a52" d="M3 6h3v4H3zM6 4h2v8H6z"/><path fill="#ffe89c" d="M4 7h2v2H4zM6 5h1v6H6z"/><path fill="#8be0b0" d="M11 5h1v6h-1zM13 6h1v4h-1z"/>',
 sound_off:'<path fill="#1e1510" d="M6 2h3v12H6v-2H4v-1H2V5h2V4h2zM10 5h2v1h1V5h2v2h-1v2h1v2h-2v-1h-1v1h-2V9h1V7h-1z"/><path fill="#7c756c" d="M3 6h3v4H3zM6 4h2v8H6z"/><path fill="#e85858" d="M11 6h1v1h1V6h1v1h-1v2h1v1h-1V9h-1v1h-1V9h1V7h-1z"/>',
 ambient:'<path fill="#1e1510" d="M5 2h6v1h2v2h1v8h-4V8h2V5h-1V4H5v1H4v3h2v5H2V5h1V3h2z"/><path fill="#d4a048" d="M5 3h6v1H5zM4 4h1v4H4zM11 4h1v4h-1z"/><path fill="#6cc4b8" d="M3 9h2v3H3zM11 9h2v3h-2z"/><path fill="#bdf5ea" d="M3 9h1v2H3zM11 9h1v2h-1z"/>',
 friends:'<path fill="#1e1510" d="M4 2h4v4H7v1h2v1h1v5H2V8h1V7h1V6H4zM10 3h3v3h-1v1h2v6h-4V8h1V7h-1z"/><path fill="#f5ca92" d="M5 3h2v3H5zM10 4h2v2h-2z"/><path fill="#5a94c9" d="M3 8h6v4H3z"/><path fill="#88c2f0" d="M4 9h2v2H4z"/><path fill="#d98c4a" d="M10 8h3v4h-3z"/>',
 architect:'<path fill="#1e1510" d="M3 2h7v3H8v2h1v7H6V7h1V5H3zM11 3h3v11h-3z"/><path fill="#a8b8c4" d="M4 3h5v1H4z"/><path fill="#e3f0f7" d="M4 3h3v1H4z"/><path fill="#c48342" d="M7 5h1v8H7z"/><path fill="#f2c45a" d="M12 4h1v9h-1z"/>',
 save:'<path fill="#1e1510" d="M2 2h10v1h1v1h1v10H2z"/><path fill="#4a7099" d="M3 3h8v1h1v9H3z"/><path fill="#e8e4d5" d="M5 3h5v4H5z"/><path fill="#38506b" d="M8 4h1v2H8z"/><path fill="#f2e6c9" d="M4 9h8v4H4z"/><path fill="#b89860" d="M5 10h6v1H5z"/>',
 chest:'<path fill="#1e1510" d="M1 3h14v11H1z"/><path fill="#8f5428" d="M2 4h12v9H2z"/><path fill="#bf793d" d="M2 4h12v3H2z"/><path fill="#5e3619" d="M2 7h12v2H2z"/><path fill="#f0c451" d="M6 6h4v4H6zM2 4h1v9H2zM13 4h1v9h-1z"/><path fill="#fff3b5" d="M7 7h2v2H7z"/>',
 carrot:'<path fill="#1e1510" d="M10 1h3v2h2v3h-3v1h-1v2h-1v1H9v1H8v1H7v1H6v1H3v-3h1v-1h1V9h1V8h1V7h1V6h1V4h1z"/><path fill="#58a842" d="M11 2h2v2h-2zM12 4h2v1h-2z"/><path fill="#e87024" d="M9 5h2v2h-1v2H9v1H8v1H7v1H6v1H4v-2h1v-1h1V9h1V8h1V7h1z"/><path fill="#ffa447" d="M8 6h2v1H8zM6 9h2v1H6z"/>',
 chef:'<path fill="#1e1510" d="M4 2h3v1h2V2h3v1h2v4h-1v2h-1v5H4V9H3V7H2V3h2z"/><path fill="#f5f0e1" d="M4 3h8v5H4zM3 4h10v3H3zM5 9h6v4H5z"/><path fill="#d4ccb8" d="M5 8h6v1H5zM5 12h6v1H5z"/>',
 scroll:'<path fill="#1e1510" d="M3 1h10v2h1v9h-2v2H2v-2h1V3H2V1z"/><path fill="#c9a05c" d="M3 2h10v1H3zM3 12h8v1H3z"/><path fill="#f5e3ba" d="M4 3h8v9H4z"/><path fill="#8c6239" d="M5 5h6v1H5zM5 7h6v1H5zM5 9h4v1H5z"/><path fill="#c93838" d="M9 9h2v2H9z"/>',
 news:'<path fill="#1e1510" d="M2 2h12v12H2z"/><path fill="#e8dec4" d="M3 3h10v10H3z"/><path fill="#4a5866" d="M4 4h8v2H4z"/><path fill="#7c8791" d="M4 7h4v4H4zM9 7h3v1H9zM9 9h3v1H9zM9 11h3v1H9z"/>',
 landmark:'<path fill="#1e1510" d="M7 1h2v1h2v1h2v1h2v2h-1v6h1v2H1v-2h1V6H1V4h2V3h2V2h2z"/><path fill="#d9c698" d="M7 2h2v1h2v1h2v1H3V4h2V3h2zM2 12h12v1H2z"/><path fill="#b8a172" d="M3 6h2v6H3zM7 6h2v6H7zM11 6h2v6h-2z"/><path fill="#fff2cc" d="M4 6h1v6H4zM8 6h1v6H8z"/>',
 fish:'<path fill="#1e1510" d="M6 3h5v1h2v2h2v4h-2v2h-2v1H6v-1H4v-1H2v1H1V4h1v1h2V4h2z"/><path fill="#4b8ec2" d="M6 4h5v1h2v2h1v2h-1v2h-2v1H6v-1H4V5h2zM2 6h2v4H2z"/><path fill="#85c7f2" d="M6 5h5v2H6z"/><path fill="#1e1510" d="M11 6h1v1h-1z"/>',
 fishing:'<path fill="#1e1510" d="M11 1h3v2h-1v2h-1v2h-1v2h-1v2H9v3H7v-3h1V9h1V7h1V5h1V3h1zM3 6h2v4H4v3H2v-3h1z"/><path fill="#a36d3b" d="M12 2h1v2h-1v2h-1v2h-1v2H9v3H8v-3h1V8h1V6h1V4h1z"/><path fill="#e84848" d="M3 7h2v2H3z"/><path fill="#ffffff" d="M3 9h2v1H3z"/><path fill="#8fd4f5" d="M2 11h4v1H2z"/>',
 pickaxe:'<path fill="#1e1510" d="M4 2h8v2h2v3h-2V6h-1v1H9v1H8v2H7v2H6v2H4v-2h1v-2h1V8h1V6H6V5H4V4H2V2z"/><path fill="#9eb0bf" d="M4 3h8v2h1v1h-2V5H8v1H7V5H5V4H4z"/><path fill="#dce9f2" d="M5 3h5v1H5z"/><path fill="#9c6434" d="M8 6h1v2H8v2H7v2H6v1H5v-2h1V9h1V7h1z"/>',
 sword:'<path fill="#1e1510" d="M11 1h4v4h-1v1h-1v1h-1v1h-1v1h-1v1h1v2H9v-1H8v1H7v1H6v1H4v-1H3v-1H2v-2h1v-1h1V9h1V8H4V6h2v1h1V6h1V5h1V4h1V3h1z"/><path fill="#b8c9d6" d="M12 2h2v2h-1v1h-1v1h-1v1h-1v1H9v1H8V8h1V7h1V6h1V5h1V4h1V3z"/><path fill="#eef7fc" d="M12 2h1v2h-1v1h-1v1h-1v1H9v1H8V7h1V6h1V5h1V4h1z"/><path fill="#e3b142" d="M5 7h2v1h1v1h1v2H8v-1H7V9H6V8H5z"/><path fill="#7a4c28" d="M4 10h2v2H4zM3 11h2v2H3z"/>',
 shield:'<path fill="#1e1510" d="M3 1h10v8h-1v2h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4V9H3z"/><path fill="#5d7894" d="M4 2h8v7h-1v2H9v1H7v-1H5V9H4z"/><path fill="#8aa8c7" d="M5 3h3v7H6V9H5z"/><path fill="#f2c45a" d="M7 3h2v8H7zM5 5h6v2H5z"/>',
 gem:'<path fill="#1e1510" d="M4 2h8v1h1v1h1v3h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5V9H4V8H3V7H2V4h1V3h1z"/><path fill="#38a6d6" d="M5 3h6v1h2v3h-1v1h-1v1h-1v1H9v1H7v-1H6V9H5V8H4V7H3V4h2z"/><path fill="#8be8ff" d="M5 4h3v3H4V5h1zM8 4h3v1H8z"/><path fill="#e3fbff" d="M5 4h2v2H5z"/>',
 bolt:'<path fill="#1e1510" d="M7 1h5v2h-1v2h-1v1h3v2h-1v1h-1v1h-1v1H9v1H8v2H5v-2h1v-2h1V9H4V7h1V6h1V4h1z"/><path fill="#f5b82e" d="M8 2h3v2h-1v2H9v1h3v1h-1v1h-1v1H9v1H8v2H6v-2h1V9h1V8H5V7h1V6h1V4h1z"/><path fill="#fff4ad" d="M8 3h2v2H9v2H7V6h1z"/>',
 leaf:'<path fill="#1e1510" d="M8 2h6v5h-1v2h-1v1h-2v1H8v1H6v2H4v-2h1v-1H4V9H3V6h1V4h2V3h2z"/><path fill="#4e9e42" d="M8 3h5v4h-1v2h-2v1H7V9H5V6h1V4h2z"/><path fill="#8ee06c" d="M8 4h4v2h-1v1H8V6H7V5h1z"/><path fill="#336e2c" d="M5 10h2v2H5z"/>',
 test:'<path fill="#1e1510" d="M5 1h6v2h-1v3h1v1h1v2h1v4h-1v1H4v-1H3V9h1V7h1V6h1V3H5z"/><path fill="#d8edf5" d="M7 3h2v4H7zM6 7h4v1H6z"/><path fill="#52c982" d="M5 8h6v1h1v4H4V9h1z"/><path fill="#a3ffbe" d="M6 9h2v2H6z"/>',
 play:'<path fill="#1e1510" d="M3 2h3v1h2v1h2v1h2v1h1v4h-1v1h-2v1H8v1H6v1H3z"/><path fill="#f0b83a" d="M4 3h2v1h2v1h2v1h2v4h-2v1H8v1H6v1H4z"/><path fill="#fff0a6" d="M5 4h2v1h2v1H5z"/>',
 lock:'<path fill="#1e1510" d="M5 1h6v2h1v4h2v7H2V7h2V3h1zM6 3v4h4V3z"/><path fill="#9aa8b5" d="M5 2h6v1h1v4h-2V3H6v4H4V3h1z"/><path fill="#c48b3b" d="M3 8h10v5H3z"/><path fill="#f2c45a" d="M4 9h8v3H4z"/><path fill="#2b211a" d="M7 10h2v2H7z"/>',
 mood_warn:'<path fill="#1e1510" d="M4 2h8v1h1v1h1v8h-1v1h-1v1H4v-1H3v-1H2V4h1V3h1z"/><path fill="#e8a832" d="M4 3h8v1h1v8h-1v1H4v-1H3V4h1z"/><path fill="#ffd966" d="M5 4h6v3H5z"/><path fill="#2b1b14" d="M5 6h2v2H5zM9 6h2v2H9zM5 10h6v1H5z"/>',
 mood_angry:'<path fill="#1e1510" d="M4 2h8v1h1v1h1v8h-1v1h-1v1H4v-1H3v-1H2V4h1V3h1z"/><path fill="#d93838" d="M4 3h8v1h1v8h-1v1H4v-1H3V4h1z"/><path fill="#ff6e59" d="M5 4h6v2H5z"/><path fill="#2b1414" d="M4 5h2v1h1v2H5V6H4zM10 5h2v1h-1v2H9V6h1zM5 10h6v2H5z"/><path fill="#fff0d1" d="M6 11h4v1H6z"/>',
 puzzle:'<path fill="#1e1510" d="M5 2h4v2h4v4h-1v2h1v4H3V4h2z"/><path fill="#e3a83b" d="M6 3h2v2h4v2h-1v3h1v3H4V5h2z"/><path fill="#ffe485" d="M5 6h3v2H5z"/>',
 dish:'<path fill="#1e1510" d="M5 2h2v3H5zM9 2h2v3H9zM1 7h14v3h-1v2h-2v2H4v-2H2v-2H1z"/><path fill="#e8dfc8" d="M2 8h12v2h-1v2H3v-2H2z"/><path fill="#d97236" d="M4 8h8v2H4z"/><path fill="#f7c85c" d="M5 12h6v1H5z"/>',
 medal:'<path fill="#1e1510" d="M4 1h8v5h-1v1h1v4h-1v2H9v1H7v-1H5v-2H4V7h1V6H4z"/><path fill="#c93842" d="M5 2h6v4H5z"/><path fill="#f5c84c" d="M5 7h6v4h-1v2H6v-2H5z"/><path fill="#fff3b5" d="M6 8h2v2H6z"/>',
 palette:'<path fill="#1e1510" d="M5 2h6v1h2v2h1v5h-2v2h-2v1H5v-1H3v-2H2V5h1V3h2z"/><path fill="#d4a36a" d="M5 3h6v1h2v5h-2v2H5v-1H3V5h2z"/><path fill="#e84848" d="M5 4h2v2H5z"/><path fill="#4b94e8" d="M9 4h2v2H9z"/><path fill="#58b84e" d="M4 7h2v2H4z"/><path fill="#ffd84d" d="M7 8h2v2H7z"/>',
 bag:'<path fill="#1e1510" d="M5 2h6v2h2v2h1v7h-1v1H3v-1H2V6h1V4h2z"/><path fill="#8c542c" d="M5 3h6v2h2v8H3V5h2z"/><path fill="#b87642" d="M4 6h8v3H4z"/><path fill="#f0c451" d="M7 7h2v3H7z"/>',
 paw:'<path fill="#1e1510" d="M3 3h3v3H3zM7 2h2v3H7zM10 3h3v3h-3zM2 7h3v3H2zM11 7h3v3h-3zM5 8h6v1h1v4h-1v1H5v-1H4V9h1z"/><path fill="#f2b89b" d="M4 4h1v1H4zM7 3h2v1H7zM11 4h1v1h-1zM3 8h1v1H3zM12 8h1v1h-1zM5 9h6v4H5z"/><path fill="#ffd8c4" d="M6 10h4v2H6z"/>',
 compass:'<path fill="#1e1510" d="M5 1h6v1h2v2h1v8h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2z"/><path fill="#d4a048" d="M5 2h6v1h2v10h-2v1H5v-1H3V3h2z"/><path fill="#1d2f40" d="M5 4h6v8H5zM4 5h8v6H4z"/><path fill="#e85848" d="M8 4h2v2H8zM7 6h2v2H7z"/><path fill="#fff3c4" d="M6 8h2v2H6zM5 10h2v2H5z"/>',
 gift:'<path fill="#1e1510" d="M4 1h3v2h2V1h3v3h2v3h-1v7H3V7H2V4h2z"/><path fill="#f2c45a" d="M5 2h1v2H5zM10 2h1v2h-1zM7 4h2v9H7z"/><path fill="#d94848" d="M3 5h4v2H3zM9 5h4v2H9zM4 8h3v5H4zM9 8h3v5H9z"/><path fill="#ffe89c" d="M7 5h2v2H7z"/>',
 meat:'<path fill="#1e1510" d="M2 5h6v1h2v2h4v2h-1v2h-3v-1H8v2H3v-1H2z"/><path fill="#b84232" d="M3 6h5v1h2v4H8v1H3z"/><path fill="#e87a68" d="M4 7h4v2H4z"/><path fill="#f5ead4" d="M10 9h3v2h-3zM5 8h2v2H5z"/>',
 drink:'<path fill="#1e1510" d="M3 3h8v2h3v6h-3v3H3z"/><path fill="#f2b838" d="M4 6h6v7H4z"/><path fill="#fff8e0" d="M4 4h6v2H4zM5 3h4v1H5z"/><path fill="#d4963a" d="M11 6h2v4h-2z"/><path fill="#ffe885" d="M5 7h2v4H5z"/>',
 chat:'<path fill="#1e1510" d="M2 2h12v9H7l-3 3v-3H2z"/><path fill="#f5ecd2" d="M3 3h10v7H6l-2 2v-2H3z"/><path fill="#5c6878" d="M5 5h2v2H5zM8 5h2v2H8z"/>',
 dice:'<path fill="#1e1510" d="M2 2h12v12H2z"/><path fill="#f5eedc" d="M3 3h10v10H3z"/><path fill="#261c18" d="M4 4h2v2H4zM10 4h2v2h-2zM7 7h2v2H7zM4 10h2v2H4zM10 10h2v2h-2z"/>',
 crown:'<path fill="#1e1510" d="M1 4h2v2h2V4h2v2h2V4h2v2h2V4h2v9H1z"/><path fill="#f2c444" d="M2 5h1v2h2V5h2v2h2V5h2v2h2V5h1v7H2z"/><path fill="#fff3ad" d="M4 8h8v2H4z"/><path fill="#d93848" d="M7 9h2v2H7z"/><path fill="#48b8e8" d="M3 9h2v2H3zM11 9h2v2h-2z"/>',
 sparkle:'<path fill="#1e1510" d="M7 1h2v4h1v1h4v2h-4v1H9v4H7V9H6V8H2V6h4V5h1z"/><path fill="#ffd84d" d="M7 2h2v4h4v2H9v4H7V8H3V6h4z"/><path fill="#fffbe0" d="M7 5h2v3H7zM6 6h4v2H6z"/>'
};

function pxIcon(name,cls=''){
 const body=HUD_PIXEL_ICONS[name];
 if(!body)return '';
 return '<svg class="px-ico px-ico-'+name+(cls?' '+cls:'')+'" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+body+'</svg>';
}

function pxSeasonIcon(seasonIdOrIndex){
 const ids=['spring','summer','autumn','winter'];
 const key=typeof seasonIdOrIndex==='number'?ids[seasonIdOrIndex]||ids[0]:(ids.includes(seasonIdOrIndex)?seasonIdOrIndex:'spring');
 return pxIcon(key);
}

function pxHearts(count,max=3,showEmpty=true){
 const filled=Math.max(0,Math.min(max,Number(count)||0));
 let out='';
 for(let i=0;i<filled;i++)out+=pxIcon('heart');
 if(showEmpty)for(let i=filled;i<max;i++)out+=pxIcon('heart_empty');
 return out;
}

const HUD_EMOJI_TO_PX={
 '💰':'coin','⭐':'star','🏆':'trophy','❤️':'heart','🖤':'heart_empty',
 '⏳':'hourglass','🔥':'flame','🌱':'spring','☀️':'summer','☀':'sun',
 '🍂':'autumn','❄️':'winter','❄':'winter','🌙':'moon','🏘':'town',
 '🏠':'home','🛒':'shop','📖':'book','📚':'book','🌟':'skill',
 '📋':'quest','✅':'check','🔊':'sound_on','🔇':'sound_off','🎧':'ambient',
 '👥':'friends','🏗':'architect','💾':'save','📦':'chest','🥕':'carrot',
 '👨‍🍳':'chef','📜':'scroll','📰':'news','🏛':'landmark','🐟':'fish',
 '🎣':'fishing','⛏':'pickaxe','⚔':'sword','🛡':'shield','💎':'gem',
 '⚡':'bolt','🌿':'leaf','🧪':'test','▶':'play','🔒':'lock',
 '🧩':'puzzle','🍽':'dish','🍲':'dish','🏅':'medal','🎨':'palette',
 '🎒':'bag','🎲':'dice','🏰':'landmark','🔔':'star','⛲':'landmark',
 '👑':'crown','🌸':'spring','🎉':'star','🌶':'flame','🥣':'dish','⚒':'architect',
 '🐾':'paw','🧭':'compass','🎁':'gift','🍖':'meat','🍻':'drink','💬':'chat','✨':'sparkle'
};

function pxIconFor(emojiOrKey,cls=''){
 const key=HUD_PIXEL_ICONS[emojiOrKey]?emojiOrKey:HUD_EMOJI_TO_PX[emojiOrKey];
 return key?pxIcon(key,cls):emojiOrKey;
}

function hydrateHudPixelIcons(root){
 if(typeof document==='undefined')return;
 const scope=root||document;
 if(typeof scope.querySelectorAll!=='function')return;
 scope.querySelectorAll('[data-px]').forEach(el=>{
  const key=el.getAttribute('data-px');
  if(!key||el.dataset.pxDone==='1')return;
  const svg=pxIcon(key);
  if(svg){el.outerHTML=svg;}
 });
 const homeAlbum=typeof document.getElementById==='function'?document.getElementById('homeAlbum'):null;
 if(homeAlbum&&!homeAlbum.querySelector?.('.px-ico')){
  homeAlbum.innerHTML=pxIcon('book')+' 圖鑑館';
 }
}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>hydrateHudPixelIcons());
 else hydrateHudPixelIcons();
}


/* UNITY_ART_BEGIN */
const UNITY_ART = {"anvil":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAgCAYAAABU1PscAAABKklEQVRYCWNgGAWjITCyQ4CRWO8v37bpP7FqSVUX6eVHtDvQzWZCFxhq/CHvAZSo23FsF82SCbVi1sPKDcXNQz4GhrwHWKgVtdQ2JyIyH8XIDw+voyQdmOSQjwGsvhKQ18TIzNOnd8I8DabPXL6DwieVY6KrAteSmVkOZ+Ni4IoBoj2AbnByViq6EEn8udNmk6QelweGfBLCmolx+RYtyDCSGZo8Xi6RduA1AySJNQkR1IVFQUhWKVEeWjOtm2p2gpwx5JPQqAewpCa6Co3GAF2DezhaRnKR1jV7OlHFJbmBVZaaSZKbRvMAuSFNLX1ER9eG1gCaJh1kDwVUbyDaXVjbQsiG+dga083hMHthdm45fJagRwh6AGbonB2PYcxBRY9m4kEVHUPRMQBD0jdCNF77ZAAAAABJRU5ErkJggg==","fire0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAAA8ElEQVRIDWNgGAWjITDAIcCIbP/JAJ3/yHzzDVdQ5JHlqMVmopZB5JrDQq5GbPrICUEMB6jac8PNPslA+ygZXlEACjpSQxAjCuDhD2WQaiC6fkL8wRcFgoHxYEe/X7+QkOOJkkcOQYYNmFoIRgG6FmQD0XMJulpi+FSPAlAIwkKRKg4g1UBiLEVWgxIC6GU/MXxQlMAwIfXIFsPYKA6ACVKTJhSCKLXdbGuN/ylL88D2g3KBoIM1ddwiqMIAMm/tmo9g81KP3oDbi5EL5kRPglua4gBnUsRANhPdIAwHICuYk7MNmUsTNs3TAE1cTU1DATlTPcFWt4hxAAAAAElFTkSuQmCC","fire1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAAA6ElEQVRIDWNgGAWjITDAIcBIiv0nA3T+I6s333CFJP3IemFsJhhjoOgBdwALqT5XteeGaznJQHmUoDiAFnEMdy0OxtCLAnSPUBolKFEAMhyfgeiWU4NPchQIBsYzgDC1AEYIUGowvhDEVnARdACygbcPfqXUfRj6SY4CdBMojRIUB4CCCNlA9CAjhw8KQRhGdzyIj+IAbApoLYZSm8221vifsjQPbOf79QsZBB2sqWL/+wNHweasXfMRTKcevQG3FyMRzomeBLc0xQHOpIgBsxibIRgOQFY0J2cbMpcm7AFPAzTxFSmGAgDb7j1jQiaPUwAAAABJRU5ErkJggg==","fire2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAABBUlEQVRIDWNgGAWjITDAIcBITftPBuj8RzbPfMMVguazIGtAZ5NjILoZhPhMhBTQWh5vCJBjuao9N1zbSQbCUULQAaQaCLedSMbwiwJ0jyOHIMMGdFkGBoJRgK4F2UD0OEZXSwwfxQHo2Y4YA9DVCAbGg4Xer1+ILoWVTzANgAyEGYrVBAoFUUKAHLOQo+T2wa8kG4HhAEoNRHcBLPRwRQlKFKCX3dj4yFGCTR7ZAejyyHIwNooDYIL0pFFqq9nWGv+DQ/jh9gs6WMPZFDEEVRhAUbB2zUewMalHb8DtxUgDMEUglSkOYPUUE3OiJ+E0A8MByCrn5GxD5tKEPeBpgCa+IsVQAHkPP9xlDs7NAAAAAElFTkSuQmCC","hearth":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAoCAYAAAC4h3lxAAABd0lEQVRYCWNgGAWjIUBRCDAS0p1SmPefkBpays/pn4TXjUy0tJweZrNgs0RcXnlAQx3ZTchuefnwLkZsDPkYGPIewIgSUPQFhwX95+LmQI5JnOxvX3+A5QZK/ZCPgSHvAaylEM70gkXiwoUbWERJE7KyNiBNA5LqkRkDJ45dQAoDypnI5llYkRYbOJMQrHSh3HmkmYDLXpD42lXrMErN4ZuEiC3XSQtfwqrR7YXFCEg8NjEKo4kz5GNg1AOEEwVtVYzGAG3Dl7Dpo/UA4TCirQqcMSDBz4bT5ks4ZSiXQLf3xcdfYENB4tmpEaP1AOVBTGUTRotRKgcoycYN+RjAWQrBcj/JQUKhBlz2gsSHZX8Ao4cDCkDk4TxsAcrHwQ4X/odRMsOliGYwIbni04+fOPVhG1rEmYTC3fRRDDJXRTgaRYLGnJO3ER6aNPsuhm3DNxOjexU5JNDlBpKPNQawpbWBdCQ+u7F6AJ+GwSY35D0w2AKUZPcAAMXtXOAC/Y2tAAAAAElFTkSuQmCC","ore0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAA60lEQVR4nGNgGC6AEZvg1jKn/6QY4t21D6s5MMCCS8LK1Rivwcd2nyXaERiWlLoZYPhCwNQfTH84vRGrIch6unddwPAVEwMdAAsxinD5gFgwsD45hidiD1x4x+BgIES0JeBIElFU/78wVJok1x3AY1H86qdw9pv7NxnBPklU5cSZbHH5yMFACKdFMPNAoPs+kRGPCzhALUIXG/iIP0ZCLiYF0MUnTHQNrgNIEUhKHkAH6AkBbsn829+xJj9ywHwks1AsIcY1lAAWWK6Ei6hiFvWkgH9//oLpd4/vMOL0ydzrXxiGZOoaBQykAABEgUowbcujTwAAAABJRU5ErkJggg==","ore1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAA80lEQVR4nGNgGC6AEZtg66zF/0kxpDotFqs5MMCCSyIy0BCvwcvXnyfaERiWeESnY/hCkfUDmL7/WwCrIch6diydieErJgY6ABZiFOHyAbFgYH2yHE/EHj54hMHW3oZoS8CRJKKo/r+wsoYk1x3GY1F/ewuc/eb+TUawT0ysHHAmW1w+srW3wWkRzDwQ2HH/JnERjwvYQi1CFxv4iF9OQi4mBdDFJ0x0Da7DSBFISh5AB+gJAW7JmWMHsCY/csAZJLNQLCHGNZQAFliuhItYOZBUYaGDf3/+gul3j+/AzcQo+4VkVSiyBAaQLaFL6hoFDKQAAEHTTFrI/w4tAAAAAElFTkSuQmCC","ore2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAA7ElEQVR4nGNgGC6AEZtgUPWS/6QYsq41Bqs5MMCCSyI8TB+vwStXXSTaERiWGPsUYPgiTP4jmF71kB+rIch6zm6ZgOErJgY6ABZiFOHyAbFgYH2yEk/EPrx4hkFe34RoS8CRJKKo/t8uqpYk1z3EY9GhZc1w9pv7NxnBPpHX9sSZbHH5SF7fBKdFMPOglhAX8biAPNQidLGBj/iVJORiUgBdfMJE1+B6iBSBpOQBdICeEOCWPLy6HWvyIwc8RDILxRJiXEMJYIHlSpiAvLYnSRUWOvj35y+Yfvf4DiNOn9y/uIVhSKauUcBACgAAB/VKhm29oy0AAAAASUVORK5CYII=","ore3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAA70lEQVR4nGNgGC6AEZvg6Vk2/0kxxDTtCFZzYIAFl4SJRwxeg8/sWEK0IzAs6UvSxvQFnw6E/nQFqyHIeormXcXwFRMDHQALUapw+IBYMLA+OYMnYg+feM9gayFItCXgSBJRVP+/vVKUJNcdxmORZ/trOPvN/ZuMYJ9UObLgTLa4fGRrIYjTIph5IFB0n9iIxwFsoRahiw18xJ8hIReTAujiEya6BtdhpAgkJQ+gA/SEALekbf8frMmPHNCGZBaKJcS4hhLAAsuVcBFHLEU9CeDfn79g+t3jO3AzMcp+IVkViiyBAWRL6JK6RgEDKQAA+7VKMSfeOMsAAAAASUVORK5CYII=","ore4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAA80lEQVR4nGNgGC6AEZvg3II9/0kxJHmCC1ZzYIAFl4SrqwFeg3fvvkC0IzAsSXKtwPCFrPUNMP34qAZWQ5D1zNvdgeErJgY6ABZiFOHyAbFgYH2yG0/EHr26h8Fa24VoS8CRJKKo/r/TfypJrjuKx6Lyjdlw9pv7NxnBPvFTCcSZbHH5yFrbBadFMPNAYN79DuIiHhewhlqELjbwEb+bhFxMCqCLT5joGlxHkSKQlDyADtATAtySTXfWY01+5IBNSGahWEKMaygBLLBcCRdRYSCpwkIH//78BdPvHt+Bm4lR9gvJqlBkCQwgW0KX1DUKGEgBAPydS+tRyT47AAAAAElFTkSuQmCC","part0_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABN0lEQVRYCWNgGAWjITDSQ4CRlgEgKKf2f0mEDNiKmBVPwPT7R7dQ7GSilQNAlt+b60/QeJo4AGb5sd1nUXyPzTU0cQDI58RYDnIQ1R3wfnfpf2Itp7oDkC3HFtzoCRCkBiVFYtNErBi65bBUD9OPzXKQHFWigJDlMEdgoyl2ACjFIxuM7nOQHC7fg+QojgJk35NqOcUOoNRyihxADcvJdgC1LAc5gOREiGw5yABKAUmJEN1ychIduoNJCgFYEQsyhBqWg8zBGwLzS9xQ8jhIAzIoWvUAzsWX1+GKsDBICgEs+sFC5FoO0kyxAyixHOQAvFEAUiCiqP4/RIkDxASDlbe/w5hgmpkZvxFv7t/Eq4CiECBkOYpLcXDIdgA1LAe5iQWHw+DC4CBU0ofnBkrjHG7wKGOwhAAAACiWl1S04YkAAAAASUVORK5CYII=","part0_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABM0lEQVRYCWNgGAWjITAaAjQMAUE5tf+tsxaDMYgNwujWMaELUIsPsuzs2XUEjaOJA2CWL19/HuyAnpZmnA6hiQNAPifGcpCrqO6Ae6+v/CfWcqo7ANlybGH+/tEtRnRxDAF0BcTy0S1Hj3dsloPMpkoUELIcnycodgB63kb3OchyXL4HyVEcBci+J9Vyih1AqeUUOYAalpPtAGpZDnIAyYkQ2XKQAZQCkhIhuuXkJDp0B5MUArAiFmQINSwHmYM3BOaXuGHU3yBNMFC06gGMiTevwxVhYZAUAlj0g4XwFTS49MDEKXYAJZaDHIE3CkAKRBTV/4cocYCYYLDy9ncYE0wzM+M34s39m3gVUBQChCxHcSkODtkOoIblIDex4HAYXBgchEr68NxAaZzDDR5lDJYQAADqAZlposJ9hAAAAABJRU5ErkJggg==","part0_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABO0lEQVRYCWNgGAWjITDSQ4CRlgEgKKf23zG2DmzF/sVNYPr9o1sodjLRygEgy2dsXkvQeJo4AGb5ylUXUXyPzTU0cQDI58RYDnIQ1R2w8uLl/8RaTnUHIFuOLbjREyBIDUqKxKaJWDF0y2GpHqYfm+UgOapEASHLYY7ARlPsAFCKRzYY3ecgOVy+B8lRHAXIvifVcoodQKnlFDmAGpaT7QBqWQ5yAMmJENlykAGUApISIbrl5CQ6dAczowvg4/8Ttm6AyVPDcpBZeENgfokbSh6HWQ6ji1Y9gDHx5nW4IiwMktMAFjPIthxkFsUOwFfKYXMsuhjeKAApFlFU/x+ixAHXt/L2dzgbxGBmxm/Em/s38SqgKAQIWY7iUhwcsh1ADctBbmLB4TC4MDgIlfThuYHSOIcbPMoYLCEAAJJ+lkRj+4lQAAAAAElFTkSuQmCC","part0_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABOUlEQVRYCWNgGAWjITDSQ4CRlgEgKKf2f1eNGNgKt5ZXYPr9o1sodjLRygEgy98dKSJoPE0cALP8zI4lKL7H5hqaOADkc2IsBzmI6g74/2jGf2Itp7oDkC3HFtzoCRCkBiVFYtNErBi65bBUD9OPzXKQHFWigJDlMEdgoyl2ACjFIxuM7nOQHC7fg+QojgJk35NqOcUOoNRyihxADcvJdgC1LAc5gOREiGw5yABKAUmJEN1ychIduoNJcsDpWTbwLEcNy0GOweuA+SVucAvRXQ7iF616ABfGl9fhirAwSE4DWMzAW9BgU48sRrEDyPU5zBF4owCkSERR/X+IEgdMPcPK29/hbBCDmRm/EW/u38SrgKIQIGQ5iktxcMh2ADUsB7mJBYfD4MLgIFTSh+cGSuMcbvAoY7CEAACnCJdCLEuz0gAAAABJRU5ErkJggg==","part0_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABN0lEQVRYCWNgGAWjITDSQ4CRlgEgKKf2vydoGtiKknVZYPr9o1sodjLRygEgyy9OP0bQeJo4AGb57t0XUHyPzTU0cQDI58RYDnIQ1R3waOub/8RaTnUHIFuOLbjREyBIDUqKxKaJWDF0y2GpHqYfm+UgOapEASHLYY7ARlPsAFCKRzYY3ecgOVy+B8lRHAXIvifVcoodQKnlFDmAGpaT7QBqWQ5yAMmJENlykAGUApISIbrl5CQ6dAeTFAKwIhZkCDUsB5mDNwTml7ih5HGQBmRQtOoBnIsvr8MVYWGQFAJY9IOFyLUcpJliB1BiOcgBeKMApEBEUf1/iBIHiAkGK29/hzHBNDMzfiPe3L+JVwFFIUDIchSX4uCQ7QBqWA5yEwsOh8GFwUGopA/PDZTGOdzgUcZgCQEAu/GW82c6fGsAAAAASUVORK5CYII=","part1_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABXklEQVRYCe1WKw7CQBDdAgYPCgOqloQzgESiuUQNB8D0CBg0R6AeR4IFAwYFCYYEWRiSKdNltt1fqGHNzn5m3ps3swUh/uOvQMUKBD7xo1E/nUXDXMh5nLzX8XrHYtVytytYVE6AlcVWCCiBynd5eGRHl9M+w/2ZAstJJyNAjZ8RoKDUbtCFq42dfkuidJNstcJ5V6DdDdk+mK7OLCGvBAD8sBgLOXsVODDKupGlZ7CpC05fAIT3ooAKXOYvg3shUAReJD2Scy6BquNlcC57IOFEwBXciYAPcCBg1YRQd3CWh67s1M+4BKqmswEHIkYK6ILTDMtsIwLcV44DUHU8d7fObXJ7kP2gef86spUeA5X+GrZ6YRqwLSeEDJ6+OgruY3CYr8fPnw+6j7ZRCdAJZg6cnuvapa+gSAEEgcxVo0yBAtdPSNW7xxsmTYc+OFuXAAO4gEMMJwKu4JhEpfMTKKSZd6owRNgAAAAASUVORK5CYII=","part1_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABXklEQVRYCe2WOwrCQBCG10dpaXpt9CrewQMIgpBaLMVaEAQPIFZi6xXEwsbGRu3jHVZHmDhZZ5Psg6RJmp3d7M73z2OjQlRPlYGSM1DzyR8MR3K9nCRcjsPVd37cblhWPbG7hEnpApq+g8aUq36DTl/iWvS8xeUoLAPhdIb8xFiYgASVTLyWADv9Hl3l7nAhGL3pPQO01hS7XMzpNLa9CgD46bwXavQ6OKiIuzGWZGnkhdMbACgvGdDB1VhUuBcBafC01KM45xLoOl6Fc9GDCCcBrnAnAT7gIMCqCaHucFh98qadnjMuga7pbOAgxCgDeeE0wizbSAD3leMAuo7n9ja4RW4Nom8Fvb9XtqlHR5m/hu1uX9bYlhNChctPR8F+dA7j6/H780HX0TYqAR6CkYPT93ntzFuQlgGEQOS6JysDKUd/LnX3HneYNB2ewdG6BOjABQ4+nAS4wjGIUsc3TR2Wihz3GqsAAAAASUVORK5CYII=","part1_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABYUlEQVRYCWNgGAWjITDAIcBITfuNfQr+l7UmoxjZVT0XzD+7ZQJWu5hQVA8AZ8AdgDVYyA0IUBTg0vvoyna41OsHN+H20i0EbKNr4Q5AZtDNAciWIrNZkDmUsmEpfeXFy/9XrrpIlHFUDwFRBXWs6eDw0masDqKqA0CWT9m4hgHd97gsB7kInhqxOo8EQWItR84BIOOpEgK4LEd3P7rlVHEAPsvxBT3McRRHAa4Uj245Nt+DHEGRAyi1nCIHUMNykAPISoSgeAdpRgfEBjuyPpKjAFeiI8dykENICgFiLUf2ISE2SQ7AVsphswBXisemlhmbIDYxkO8/M6tjSJEb9DCDCNaGIorq/xmxJjkGBnTL/wNTFEg9zHAQ/eY+ovGBLA5jkxQFME0gGpvlyPLEsgnmAnwhALME5HNcgFAI4NGKMBJXvoepICXRwfTAaLKjAGYAJZaDzKDIAZRaDvPEgNIA6cOZXECxBHAAAAAASUVORK5CYII=","part1_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABW0lEQVRYCe2WKxLCMBCGU+AIIHCgKjgFlmPgEUWiqpAgMCgUZ2DQaCwCwcAgKXcILDPbbsOmbR5DDTXZpMl+/z5SEOL//DNQcwYCn/zFeCCjeJJzuYxXn/l0c2JZjdzuGia1C2j5DhpTrvrt9EKJa8ntnJbjZxnYzTrIz40/E5CjkonXEmCny/taHvdbgtGb3jNAa02xo3lCp6ntVQDAH4dIqNHr4KAi7cZUkqVRFU5vAKC8ZEAHV2NR4V4EFMGLUo/inEug63gVzkUPIpwEuMKdBPiAgwCrJoS6w2H1qZp2es64BLqms4GDEKMMVIXTCMtsIwHcV44D6Dqe29vkFrk1iH7YvXy9sk09Oir9NWz3QxmwLSeECpfvjoL96BzG5zX780HX0TYqAR6CkYPT91Xt0ltQlAGEQOS6pywDBUczl7p7jztMmg7P4GhdAnTgAgcfTgJc4RhEreMLbqGXv0TjEBQAAAAASUVORK5CYII=","part1_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABXElEQVRYCe2WKxLCMBCGw2M4AXjA9ACcAc8ZsBgEAomsQGCwnAGDqkYyg0XBYOkdAsvMttuwaZrHtIaabNJkv38fKQjxf/4ZaDgDrZD8+XQtN8tVweVmt/3OD0nMstqF3Q1MGhfQDR00plz1OxhGEtdej1tWjtoyEM/2yC+MtQkoUMkkaAmw05+nVCbJlWD0ZvAM0FpT7Pq4oNPMDioA4Jf9WajR6+CgIuvGTJKjURVObwCggmRAB1djUeFBBJTBy1KP4rxLoOt4Fc5FDyK8BPjCvQSEgIMApyaEusNh9amadnrOugS6pnOBgxCrDFSF0whNtpUA7ivHAXQdz+3tcIvcGkQ/7k1+XrmmHh0Zfw37o0i22JYTQoXLT0fBfnQOY3rP/3zQdbStSoCHYOTg9H1V23gLyjKAEIhc95gyUHI0d6m797jDpunwDI7OJUAHPnDw4SXAF45BNDq+ASf1lrEMYmWjAAAAAElFTkSuQmCC","part2_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA+klEQVRYCWNgGAWjITAaAgMcAoy47BeQU/uPS44c8Q+PbmG1i4kcw6iph4WQYakaXGAlVaWuhJTC5du6d8PZs298g7OxMQY8BAbcAQSjABZsx3afhTHhtJWrMZyNHOxwQSIYAx4Cow4YDYHREBjwECC6IDpw4R1GsWJFfPWAoRcmQNAByJUJrGKCacZFI+vBpQYmjrWOhknCaFjbgFQH4GoDwMwF0QOeBgiGgIii+v8/fzEbR+ihgS3YWZgZGd7cv4nXDoJpABRMIINgAJtjYHIgGlktsjguNlEOwKYZm4+xqSMkhvAaIZVQeViCxKWcmISHS++o+ICEAABGbDHYnk9TOAAAAABJRU5ErkJggg==","part2_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA80lEQVRYCWNgGAWjITAaAgMcAoy47BeQU/uPS44c8Q+PbmG1i4kcw6iph4WQYRa2jmAl0ybkElIKl88qmAxnnzi8H87GxhjwEBhwBxCMAliwLV9/HsaE05GBhnA2crDDBYlgDHgIjDpgNARGQ2DAQ4DogujwwSMYxQpyQYQhSaQAQQcgVyawiomQ2ch6CKnFWkeja4K1DUh1AK42ALL5A54GCIaAiKL6/z9/MRtH6KGBLdhZmBkZ3ty/idcOgmkAFFwgg2AAm2NgciAaWS2yOC42UQ7Aphmbj7GpIySG8BohlVB5WILEpZyYhIdL76j4gIQAAKuyMWETBei1AAAAAElFTkSuQmCC","part2_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA80lEQVRYCWNgGAWjITAaAgMcAoy47BeQU/uPS44c8Q+PbmG1i4kcw6iph4WQYcp6XmAlZa3JhJTC5buq58LZdy9tg7OxMQY8BAbcAQSjABZsK1ddhDHhdHiYPpyNHOxwQSIYAx4Cow4YDYHREBjwECC6IHp48QxmsYJUEGFKEidC0AHIlQmsYiJkNLIeQmqx1tHommBtA1IdgKsNgGz+gKcBgiEgoqj+/89fzMYRemhgC3YWZkaGN/dv4rWDYBoABRfIIBjA5hiYHIhGVossjotNlAOwacbmY2zqCIkhvEZIJVQeliBxKScm4eHSOyo+ICEAALWcMaxFYXGdAAAAAElFTkSuQmCC","part2_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA8klEQVRYCWNgGAWjITAaAgMcAoy47BeQU/uPS44c8Q+PbmG1i4kcw6iph4WQYXUurGAlhQ25hJTC5fsbJsPZTXt+w9nYGAMeAgPuAIJRAAu2MzuWwJhw2sQjBs5GDna4IBGMAQ+BUQeMhsBoCAx4CBBdEB0+8R6jWDHxwBAiWYCgA5ArE1jFRMgWZD2E1GKto9E1wdoGpDoAVxsA2fwBTwMEQ0BEUf3/n7+YjSP00MAW7CzMjAxv7t/EawfBNAAKLpBBMIDNMTA5EI2sFlkcF5soB2DTjM3H2NQREkN4jZBKqDwsQeJSTkzCw6V3VHxAQgAATlExR/LHVNIAAAAASUVORK5CYII=","part2_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA9klEQVRYCWNgGAWjITAaAgMcAoy47BeQU/uPS44c8Q+PbmG1i4kcw6iph4WQYUHqQWAlDQUlhJTC5Rsm9MDZ626ug7OxMQY8BAbcAQSjABZsu3dfgDHhtKurAZyNHOxwQSIYAx4Cow4YDYHREBjwECC6IDp6dQ9GsYJcEGFIEilA0AHIlQmsYiJkNrIeQmqx1tHommBtA1IdgKsNgGz+gKcBgiEgoqj+/89fzMYRemhgC3YWZkaGN/dv4rWDYBoABRfIIBjA5hiYHIhGVossjouNMBmHClAIIEuR6gBCIUDQAciWg9iwBIkuDuMTk/BgakfpQRECAEb6Nhtc79ekAAAAAElFTkSuQmCC","portrait0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABFElEQVRYCWNgGOmAETkAxJU1/yPzacV+efc63F4WfJb0ZOjhkyZarmTGJZxqmXDK0Eli1AGjIQDPDqA0B8uG1Er96OkYlhuQs+FoFGCNAvSgA/G7PVRRhHWNNVH42DgerZuwCTOMRgFysOCtC5AVwtgtx5+BmStxREH4lL0Q+RxnmBa89IDnApJDoMZSCq+PVhLpc5ghAx4CA+4AkqMAFnQgeuvW88hcMNvb2xBDDJ8A0Q7AVvCQahk2hwx4FBBdFGNzPbliyEUx0VGAbNnGviRkLgbbv2gehhguAZwOMI/0xaWHoDg+vSeXb0bRP+BpYNQBONMASkShcdpOv0YTIZ874FGAEgLI+ZOBwZcmHVVUOxgYAIBCNZmo3cgRAAAAAElFTkSuQmCC","portrait1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABFUlEQVRYCWNgGOmAETkAxJU1/yPzacV+efc63F4WfJb4x6TjkyZabuOSmTjVMuGUoZPEqANGQwCeHUBpDpYNqZX60dMxLDcgZ8PRKMAaBehBB+J3e6iiCOsaa6LwsXE8WjdhE2YYjQLkYMFbFyArhLFbjj8DM1fiiILwKXsh8jnOMC146QHPBSSHQI2lFF4frSTS5zBDBjwEBtwBJEcBLOhA9Nat55G5YLa3tyGGGD4Boh2AreAh1TJsDhnwKCC6KMbmenLFkItioqMA2bKNfUnIXAy2f9E8DDFcAjgd4OocjUsPQXF8enfvXYqif8DTwKgDcKYBlIhC40zZ+hNNhHzugEcBSggg508GZwaadFRR7AAGHACPjTWbRUeNRQAAAABJRU5ErkJggg==","portrait2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABFUlEQVRYCWNgGOmAETkAxJU1/yPzacV+efc63F4WfJaUmZnjkyZaruvUSZxqmXDK0Eli1AGjIQDPDqA0B8uG1Er96OkYlhuQs+FoFGCNAvSgA/G7PVRRhHWNNVH42DgerZuwCTOMRgFysOCtC5AVwtgtx5+BmStxREH4lL0Q+RxnmBa89IDnApJDoMZSCq+PVhLpc5ghAx4CA+4AkqMAFnQgeuvW88hcMNvb2xBDDJ8A0Q7AVvCQahk2hwx4FBBdFGNzPbliyEUx0VGAbNnGviRkLgbbv2gehhguAZwOyLXWwqWHoDg+vZOPXkPRP+BpYNQBONMASkShcfasPYEmQj53wKMAJQSQ8yeDtRZNOqoodgADDgAuLTWb5iz1OgAAAABJRU5ErkJggg==","weapon0_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABvUlEQVR4nO2XzU1DMRCEXycIiQI4cM6RLjgBDdBJyqCIHKkgHdAD5yAjrWRF7ye7M37rx5uRVhEHPLOf144zDJIkSZIkSUHd3z1csjMMWTmK6fn4csmGkJLDTN8Pj7Ax8v/MHG7Tz9cDbIzsHjNHyBQ1RnaPmSNsihgju8fMEQ6NGKO7lwJgzDQjPCuHS2aKGqPhWTncGjP++TquHp6Rw63aNGo8tYYHACMH3HzEuJc1qADMNBuAJ4cA9AZg7TUEQABIAGrTTADeHF0ByFhDAFoAiLzgstYQAAaAyNi1ANDF+O/+/AvA3gHs8gI8V7/kopdXxhoCIAAEAFbo+c1YIwxgy0UBMEZ+KwVDaAWgjOwaBUPYOgD4bpgCkH2254o2BXPN109QtFqsR5mCufFnhH57fvpbp3ynl8/yN1rWLGUKWgOw5q1QCFPNh6dg6QKsIZQGzCjSfARC7bkEgH4ErgEUk+/TBwTAgnp23Dy7AOCZgGsI3uat4VsmoOk7ALkL2JdgEwBLEFAABqHb5j0Q1nzdTZ3zZgBugZBd9GewF0JvvwXozTMhbBpADSH73Kc0X0PotZo3L0mSJP0j/QJw0pSCWi4LhAAAAABJRU5ErkJggg==","weapon0_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAByElEQVR4nO2XPUoEQRCF9yhGnsDEUDNTc09hYu4JvIOwR1gw8yRmph5hpYWCZpjZmar3eqrHeQ8KEbTeq69/tvdwkCRJkiRJCurq+uacneGQlaOYHj8+z9kQUnKY6e39I2yM/D8zh9v0+fUNNkZWj5kjZIoaI6vHzBE2RYyR1WPmCIdGjNHVSwEwZpoRnpXDJTNFjdHwrBxujRl//3ytHp6Rw63aNGo81cMDgJEDHj5i3EsPKgAzzQbgySEAvQFYu4cACAAJQG2aCcCboysAGT0EoAWAyAsuq4cAMABEtl0LAF1s/92ffwHYO4BdXoDH6ptc9PLK6CEADABTtYUeAhAFUFfZasMa/s1crdmDAmAJ+V4LhtAKwNgKtigYwtYBwJ8OUwC8Z3bNou2CS8PXT1C0WvSj7IJL258R+unh7q9PedSUn+V3tGxYyi5oDcCGt0IhTA0f3gVzF2ANoQxgRpHhIxBqzzkA9CMwBFBMTu8vEAAL6llx8+wCgGcHDCF4h7eBl+yApu8A5C5gX4JNAMxBQAEYhG6H90BY83U3dc6bAVgCIbvoz2AvhN6+C9CHZ0LYNIAaQva5Txm+htBrNR9ekiRJ+kf6BWVq95iVDztFAAAAAElFTkSuQmCC","weapon0_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACFElEQVR4nO2Y30kEQQzGtwsbkAM7EARfrwHfLMKnK8MHe7CNwzbsQrCBkxECYdzZmSRfNnOSQJDjbvJ9+c2fnXVZMjIyMjIyMjKUcXN7f4n2sET5KKKn9/MlGkKIDxI9PD6bhS3jkT7EoseXN7OwZfaQPlSiVmHL7CF9qEUtwpbZQ/pQm7YIW2cvBMCaaIR5lA9RkKhV2Goe5UMca8Kf31+7m0f4EAcX1Qq3akgAIHyYm9cIz1IDCoBEowFIfEABFDErgDLOCkDiY0oAe9ZIAAkABKDs2xkASH1MBSCiBgwAF9Waj6jhAkBzg4uqkQAQADT7zgNAHoCRAKyHV0SNBIAA8HF+/ZPSvRtVIwEgAJRld2Lv8trTO6IGBEArr6HGVQOgGQ8BwLMstTrr3/RSW4P/brQGBMAI+VnTDMELwNoMeqQZAgIAPaa0AGi8FoILAMme589pTUrHw1bBVvP8CtpLaqD1fa9eb/xaPcgq2Fr+EgitBu4enn7rlEdc+Vs+ryWNb33Pk5qFrAJvANQ8ZQvCKIBW8+pV0DsAOQR6N6//R9cCUDe/BaEFgGv2AMC3QA2ATmsLADI6CoBrTgFAsgJqCK3mewBGVoDrPWDkLNjrEHQB0INgBUAQthobAeDWvASC101udLwrgBEI0TdB+DVYCmG2dwF48xYIEW+DbgA4hD0ama55DmHWdG8+IyMjI+MfxQ+Hx/Y6K0fF3wAAAABJRU5ErkJggg==","weapon0_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACLUlEQVR4nO2ZPU7EQAyF9zCUFEhIVHScgI6aghMgRM+NkGi4BCVX2HZPEDQSlowZZ+K/eEC25Cba8Xv+4kwycDhUVFRUGOLi7HLJ9nDI8tFEj+93SzaEFB8g+nx7bha2rPf0IRZ9fbkyC1vunqcPlahV2HL3PH2oRS3Clrvn6UNt2iJsvXspAHqiGea9fIijABDh5fSWYt7DhzhANBuAlw9xeAjPUkMcWDTTvJcPcfSEQXRP8x4+pgKQUcPcvEZ4lhoFwBNAE7Oa37tGAfAC0MZuBgBSH1MByKhRAAqAEwAsqjWfUSMEgOYLLquGCwDN2M1SowBYm68N8FvYunll1CgAHgBOH0+/UvrsZtUoAB4A2tgdhf/NmaWGCwAu/0KNAqAFgLONGk36m1HuWcMFwBbys6YZQhSA3i4ekWYIHgCwmR6AphEFwPx24ABInlfcaC/bK82ynvu9eQrWmsefoKMEI/Q6NA/J1eXWc0khqKdgbfwlEHoN0OYxhMfrmx8J6+n1XkKzLlMQBYBr/vP+oQuhrW3Xtc2rp2C0AWIIcDanf6OjALjmAUAPAm4CN4w11wCEPAIUQBMBMSsAMDx6BLDmFAC2TAAHgWt+BGA0AWGvQclesGUT5JqXbIIhAEYQtAAoBK75rQDCmpdA6B1Q4DkFQ70DDGx6mvW0VhiALRC8vuS0690/g6UQtGeBKc8A3hD2Pg2GAsAQRs9lVoY2jyHMmuHNV1RUVFT8o/gCW7fA8KtGChUAAAAASUVORK5CYII=","weapon0_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACgUlEQVR4nO2ZTU7EMAyFexKkuQVIiAW34ABIrFhzFW7Agv3cgj0rtrCcExQFyZLJOE38VwdkSxajMvV7/ppkmnZZMjIyMhRxuLheoz0sHj4eP7+6BYvo8fV9jYZg7qM03wMAoreXD2phzfmWPn4CmsfZEn26f1ELa66epY+zaI0ALKoV1lw9Sx9k9K68Vlhz9Sx9iE1rhLVXLwQAJRph3soHOxJAJXw6rSHmLXywA0SjAVj5YIeF8Cw12IFFI81b+WAHJQyi5X9a85oaXB+mAMpx+Cs1v3cNdfOUMHyevYYrgC3xWWqYAoD5hoVb4rPUMAcAiw+Ils0TJT5LDTMApTglXI5RKzHHPKcG14crABAcHb4RNVwBcFfwiBouAEBcY36vGmYAsOjILegsNVwASG5ho2qYAKiHncR8VI0EoG1eIjxLDVMA2sUrokYCsADw8fZ8lty5G1UjAVgAKMPuyHybM0sNEwCt/As1EoAUAE7YZ+Osv9PLPWuYABghP2uqIXgBoFZxj1RDsACAzVAAioYXAPWvQwsAZ77iRqnELzQk57e+rx4FW83Xb3a3EozUxw/Es3zO+a2sIYhHwdbw50CgGqibxxBuru5+JZxfH6cSmjUZBV4AWs3jZ/k1gHJc2rx4FPQWQAwBP4vfAtBqHgBQEHATuGGsuQXAZQrUAIoIiGkBgOHeFMCaUwAYGQEtCK3mewB6I8DtZ5CzFowsgq3mOYtgD0DRMYcgBVBDaDU/CmCkeTGAUQjUBgXmKRiiNjCw6EnOr2tRAKj1xgWC1Z2c9Pze4qcaASMQpHuBvfYAJgCkEPbeDbo9Iqsh9OZlVLo2jyHMmu7NZ2RkZGT8o/gG3OcnFTiF+m8AAAAASUVORK5CYII=","weapon1_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABX0lEQVR4nO3awQ3CMAwF0GyCkBiAA+ce2YITMFDHYBAmYBbOIFeyCMahiUpJan9LFgK1Uv4TTUlKCCgUqlatV5sHde1xVCkKfusPQ7tDiMNfjp0vhDj8udsO7QohBUCv5gHi8BLA/LdAhtcAzCJo4VMAJhFKAczNBxrA/doDAAAAAAAAXAAEBSEFYDJ8AAAAAAAAAAAAAAAAAAAAAAAAOAUIAkEDMB0+AAAAABh7OOoOgN6bAuD//OQ2XQal5zQLxIFyWh5bci4fXzvvR+WGSB1Hn8vnA1o3e5lMAeBQJgBogCUIueH5jtEsQIgmwfgez51C0MLLczl005NgXKkZXws1FnYxocdq8be5XxaFPO13b+0iOBcAAPBaE7gF4ODx4qj2uP5WuAQAAACfk6DrX4Ely+XaY52lUgByJWgWIRfALEIOQPMbHlNK7glIgHgfoPZYZ6tvGySmg2vVyu3vCakFTUyReHgyAAAAAElFTkSuQmCC","weapon1_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABaklEQVR4nO3asQ3CMBAFUI9CxQQ0lNDR0jMFIzABU7ADHZPQ0TIC6CKdMIcvcQjBzt0/6ZookfxfFBsnhIBCoUrVbL54UJceR5Gi4KfzpWl3CBx+fzg27QohvvPL9bZpNwhxeAlgHkGGTwGYRUiF1wDMIWjh2wBMIXwLQMdNA9zuVwAAQPwOAAAAAGAPICgIbQCmwgcAAAAAAAAAAAAAAAAAAAAAAIBTgJBA0ABMhg8ZAKbvfgAAALI/jroCoGOmAPg/P7lNj0Hfa6rF4UA5Lc/tcy2fXzrvR+WG0M6j46lvhJP5ZjgEgEOZAKAB9kHIDc8rRrUAIZoE4zWeW0NIhZfXcuiqJ8G4tBk/Faor7GRCd9Xkl7lfFoXcbVZv7SI4FwAA8NoXuAXg4PHmqPS4/lZ4BAAAAJ+ToOtfgX22y6XHOkppAHInaBYhF8AsQg5A9S88hpR8JyAB4vcApcc6WrW9IDEdPFW1LH9Pa42fnQ/uSmkAAAAASUVORK5CYII=","weapon1_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABk0lEQVR4nO3ZwWnDMBQGYG3RBUKgGxQCvebQa28doqcMkh26RiFjZIGcC13A5YU8oqiSLMV1Jb//fyACiQ36v1iyJTvHYjWrh9XT0LoPzUrC7z4+B0gEDb993+MhaHgFgELww0tbP7+dGwRCGD4EMI0QCx8DMImQCp8CMIWQC58DMIMwBcAEQg7g+P01CiC/EQAFwH8wIgABCGADQEqC3gNgIry7XAUSBhogdwW8HE4EgAfQBgugV4CPAAMgn7BDQBrnAAIQABsA/kmQAAQwDuASCDkAU+FdIYDZf98RgABVL0ehAHS7zAyAdLqmyTCoPadbGA1U0sJja87V41vn/VWlIVLHyfepd4SLGB5TADSUCQDd5ipFKA2vd4xuAZw3Cfr3eG0phFj48FwN3fUk6Fdqxo+FGgu7mNBjtfjb3F+WhHzcvN40iOBaBCDAdW0AC6DB/cVR6379W3EIEIAAmJMg9FNgzXK5dV9nqRRAuBI0i1AKYBahBKD7DY8pFe4JhAD+PkDrvs5WuQ0S08Fj1cvt7weXwu6TV76PWwAAAABJRU5ErkJggg==","weapon1_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACAElEQVR4nO3aPU7DQBAF4D0MJQUSEhUdJ6CjpuAECNHnRkhpcglKrkCbEwSN0ZNGk/0ZJ7Z3d3ZGGgXZTrzvixPvRoRQse5u7k/UNcdQrSj47+Fl6uEQEP5r9zD1UAj8nQfAMAg8vAQwjyDDxwDMIsTCU38+305tGiEVPgdgBiEXvgTQPUIpvAagWwRNeC1AlwhLA9AxXQEEBcLpuFcBdBk+MAAKOjQALvUSQGpi1C1AKHwMNABdhw8O4ABTpRBKACbCBwf4rxgCAH5e384ATIUPDlAGQA8LgCsAfw8FQI/DfgSo/TvAARxgbIDYTNABHMABHKB5gDkD1ABcsxTeHItOSAG0/+KyFgDOj7EsFlBzYkxlNRApANp+CQAPDshqV0EJAtvQAODvHA/Pjy0FP35/1Pu+iAFIiByS3IbwqdeRwdFNAuQ69Txs5+HkMXxfdYBLEFLH03oA+2MhU139djkHIHcsfhKbi2AOAIG6AVgCoevwHACTGrQWgYenx1xg2U0AhMi9PoWCQccmMdrn5eYJTVVswBi0nMK+Pz6d7as2zd2ieGh65ACxoitg2xGuXDy4BsBcOQC73Q0LgOD8Vld7XJuVfwQcwAHG/BJMzQ67md5eU9pVo1mEFIBc9ZlF0AKYRdAANLfOX7LkWl8C8DV/7bGuVrkfPkwHj1Urt78/9Ocg6p63KiIAAAAASUVORK5CYII=","weapon1_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACiElEQVR4nO2ZTU7EMAyFexIkbgESYsEtOAASK9ZchRuwmD23YM+KLSznBINcyZJl7MRNk9ht8yRrRNtJ/b5xfpkmR11f3V0gPHNwExj/OH3NcTgIaP716X2OQ0GgvzwCOAQE7O9ongMIB+Hl57daIty4BoBCcAUB5msB0MxDPNw8zyFBcKsGNE+jtK2U+RSAEF1ibQXkzFsAuEJo+csvAeBeCUsljfZrAUC4D4xWQZLn88UEwQqAtuntLytMNgcB7lsAYHvwXHgAmCyMH5gw/F0DAIXq7VMUNU8BYKnnAGgLIwogdBWkAFgqwAIA2g1ZBTzJlgBCQpCSpImWAuD9n8P19j1LSzJXBWsAhKoCLwBhq4AnmAMAz0oA6PdDdwGUNgvUBhDS/KQsgqbExogCwJAApNoOJ2nZuqQCKAQJQGjzKL5rywGAz1QX0NrdjFIAsKwtADartYOgd/6rNQAMAGUrwQFgABgABoDQAKzJWQHwWAKgOyh6Tp97eUsAdLfYFYJ0VK0lkAIA90oA8G2yS3fhEDQQeI2fDdBfTvoXWKotfN/355vfWCEB4CBSkPg17Z8gUltgHCMkgFRo38Pr1Bx/ht5zB1ACQXuenvJKJrVwnyqXAEg9y4+6DwsADW0GQA0ImzY/sQNLGlYI1Dx8pgzzCAFgEuZ6DYp01k+vWb6nrRHCSUqYHnPThdD97eO/e27L3B6ipuGTApAEFdA3w8aixi0AdqcBgEx3PQDAONKq7SLRCqBTXYt34WzTou1i9eoC0jqk9juK1HsMCGMcNQB0HgTDSFsdbmZ5u0bWXeNuIWgA+K5vtxCsAHYLwQIg3D6/pvhenwOge37vXJspdfCxa+OSokx/f2EL0usoVNQkAAAAAElFTkSuQmCC","weapon2_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACBElEQVR4nO2YwU0DQQxF0wlCogAqSCecEA1QBPf0wIUbDXCkgnRAD5xBc7C0Gs14vsfxjp34S/+UaLT/xfZ4czikUqlUKpWy0v3dw9+sVz+7WiXE7/dp2qEh9MJ/PB9hE4RwILhfXgKAILiqBqR3ubKWAmhVw7KZoe1pDYBtNSybGasBcH45PvoEoLkGi0MDKN8/n55URiG4BFAeqrgVjD4bGYXgCkD5Xnmgn69XNQAUghsAVPZ1AA0ABIILAL2enxl+UgjmADThZ4efBIIpAKvwXE/PQDBZhix/+dFkXw7BuuyR+30ZBMnEn+15dMvjIPSGohrCDADpwJOsuj0I3BkqCNYA6HwtBLPdwBJAfbZ03w8NoHeuZN/fvmeEAtA78+3zHYKwrQB6zwgDgDuvAEAghG2B0VkEYAThJgBwocICGPU/Et4tgHoiS4cgGt4tgHoiS69BNLxrAGgFtCCg4d0C2HMVvioAZ+HLUCu8KQAEwl6vw73wyJU5HR6BsMcfIkvDW0MIEd4SQpjwl4DQCsLZXfgRgBEEqSXh3QDgINRGqqBes5GWWQ4AhYC2Aq3Z6MB0AWALQdr7PYcDQBC0li5LrgC0jAaSelcAo8FlAQC9Ok0BEATOFgAo3Mjm4RGNILgs7UuLg3D14Uk9CDcRnoQMzaUDbQ/N3v+rnzuVSqVSqRvQPxwl277+IGxfAAAAAElFTkSuQmCC","weapon2_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACBElEQVR4nO2YMU4EMQxF9yhUnICGliNwFQroOQEtNdIcYSU6TkJHyxFAKSyNosT5jteJs+Mv/WpX0fy3tuPZ0ykUCoVCoZCVbm7v/no9+9nVSiF+fr+7vTSEWvin1zfYBGE5ENwvLwFAEFxVA9K7XFlLAZSqYdrM0Pa0BsC+GqbNjNkAON8/PPoEoLkGk5cGkL6/fX6pjEJwCSA9VHIpGH3WMgrBFYD0vfRA548XNQAUghsAVPZ5AA0ABIILALWe7xl+UgjmADThe4efBIIpAKvwXE/3QDBZhix/+dZknw7BuuyR+30aBMnE7+15dMvjINSGohpCDwDpwJOsujUI3BkqCNYA6HwtBLPdwBJAfrZ0318aQO1cyb6/f89YCkDtzOf3DYKwrwB6z1gGAHdeAoBAWLYFWmcRgBaEQwDgQi0LoNX/SHi3APKJLB2CaHi3APKJLL0G0fCuAaAVUIKAhncLYOQqfFUANuHLUCm8KQAEwqjX4Vp45MrsDo9AGPGHyNTw1hCWCG8JYZnwl4BQCsLZXfgWgBYEqSXh3QDgIORGqiBfs5GWmQ4AhYC2Aq3Z6MB0AWAPQdr7NS8HgCBoLV2WXAEoGQ0k9VAArcFlAQC9Ok0BEATOFgAoXMvm4RG1ILgs7UuLg3D14Uk1CIcIT0KG5tSBNkK99//s5w6FQqFQ6AD6BzYGuGwg8p4uAAAAAElFTkSuQmCC","weapon2_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACkElEQVR4nO2bzU0EMQyFt4ttAFEDJ657oASK4LRlcKAH2kBQxjTAGYkGQEFEiqzEebbjjWdnLPmyP1m/L7bjCeJw2G23aXa8uftJPjuOKZaEL99ff75JCBnA7f3jDmBzAMr0Pz29XHcZ5Ean8dmxm63caY2HgiANpiU+pTzqGYLmt8UCETFoMNzOSwBkCGg25PhcsodC4JxLaymAWjb0fteldBBxiGsBlNnA9QzXY3U2AM6zcNfGqQFgOQaTSwG4idcASJ8/v76ZHIUQEkAKKnlNWH6v5yiEUAByM3p/ezYDQCGEAZDTPgefXrMCQCCEANCq+bJDoy6F4A5AK17bCKUQpp7/WvFcTWsguI7AHjvf6+zTIXinPXK+T4Mg6fjamkenPA5CqymaIWgASBueZNRtQeDWMEHwBlA+XlsguM0GngDo2tJ5f9UAWutK5v3yOWNVAFprPnx8QhDKDMjPGQgAGAIdR0cC4NZLABAI2hJYyL0EtOMjAfTWygB6ELQATuQ6rQqhVlszAHCiLADod8KUACreAoA+jQ5tgjRrpE0QFW8BoDoJUAC0I0uPQVR82DmABiMdhFDxYQFcchS+KgBn8GFo+f9jSk28KwAEQk2wBIJl53sAhl2RcRC4c38UgKnivSGsQrwnhNWIHwGhJoTzcOJ7AHoQpC4RHwYAB4E6kgV0zEZKZjoAFAJaCnnMRhtmCAAlBGntt3x1ABZyC6N16bAUCkDNUUFSvyiAXuPyAIAenW4QjpXLxZp7ACjF9cplad35jQLQS7UeBK/URuMziUdTjIPgWddlFrpAkH7eAsCyk+7NEDWkaXINbXb8Q0x7/s+O29XK8rjYGR7NXLv2GmwHsHUAh63/6+xuQewXB5O3tUrnLHIAAAAASUVORK5CYII=","weapon2_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACo0lEQVR4nO2bT0pEMQzG5zAuXQiC93Dn2oVHEPfeSHDjJVx6BbdzgicVAqG06ZekmWZmXiCg+KYv369J+kc9HHbbbZnd3dxvxVfHscSK8O34+e9XCYEAvD3e7gCuDgBP/4/3h8suA2p0Fl8du9v4TFs8FQRtMD3xx+9X2AmC5d1qgYgYNBhp5jUACAKaDRRfSPbUECSX0loLoJUNo/eGlA4iDnErAJ4NUs8IXVZXA5CchIc2TgsAPisW1wIIE28BUJ7//XpyOQohJYASVPGWMPrZyFEIqQBQ2lNgHgAohDQAKO1rAR4ACIQUAHo1b2l+WgjhADzirc1PA2Hp+q8RTwGXr8tRuOcWCKFb4FkzzwGUZ1JDiEh7CpSfLVJC0HR8Tc1z8T/PL24IvabohmABgDQ8Pi4B8ECQlkYXhAgA9ZgEwJMJYXuD2QBa43EACAQSlB5AHUhvrBoAhyAJ4ueM9ACkcVoAJAg8A/j30+4I6u2otwRGY/QA9MrBWgJbdZ0GzbgXAPJ5CUALghUA/fKFx90FwAdeDYAL8AKoP5OmBFDxHgD1ldzUJlhnDbL8jQC0xHsAmFYCFEDdkdE9QA9AT3zafUAdjHYjhIpPC8C7FUbFXwSA1mHIIz4UAAKh1/Q0x2GPeAnAtCsyCYLU9CQAmguRpeIjIFCQ9Ex68bMhcABnI34GhJYQydOJHwEYQdC6RnwaABKE2pEsqLfZPfGpAKAQ0FIgCJL4dAA4BG3t9/zsAGzVLYzVR8JTA2g5KkjrJwUwqtkIAOjSGQaBb10ljwDAxUke+ofXfPalF4wgRKU2Gp9LPJpiEoTIuuZZGAJB+7wHgGcmw5shakjTlBra6vinmHX9Xx13qPHy4Eff1XGd1EK79jnYDuDaARyu/V9nd0tif0BkrAzkjiqAAAAAAElFTkSuQmCC","weapon2_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACwElEQVR4nO2bPU5DMQzHexKk3oKBibsgMTFzFW7AwM4t2JlYYXwnKAqSJctyHH/ExG2fJUtUvCb+/2I7eREcDrvttsyON3en5qvjWGJN+Lad/vwqIQCA+9vHmgCevn9SgyoNoInPBIDTv81TqgxAPPbIeNDoPD5PlcNmZABeaY8vhUABWIPpif/6eFE7QPDMbXleLUYbjLTyFgAAQZsNEF9K9lAIkktpbQXAZcNo3pTS0YjTuBcAzgapZ6Ruq6sBSA7CUxunBwBeFY9bAaSJ9wBoz7+/fYZcC6EkgBZUc04Y/G7kWgilAEDaQ2ARAFoIZQBA2lMBEQAaCCUA9Gre0/ysENIBRMR7m58FwtL93yIeAm4/Pz+8dt0DIfUIPGvlMYD2TGkIGWkPgeJ3i5IQLB3fUvNYPL4N8kLoNcUwBA8ATcM7MtdhEQjS1hiCkAGAjgkAIpmQdjaYDYAbDwPQQABB5QHQQHpjUQAYgiQIv2eUByCNwwGQIOAMwJ+n3RHQ42i0BEZj9AD0ysFbAhu5TlOteBSA5vsSAA6CFwDebbo7A1dbqwFAHDMA0O+UKQGt+AgAeiU3tQnSrNFsfyMAnPgIANdOoAVAO7L2DNAD0BNf9hxAg7EehLTiywKIHoW14i8CAPcyFBGfCkADodf0LK/DEfESgGlXZBIEqelJACwXIkvFZ0CAIOGZ8uJnQ8AAzkb8DAicEMnLiR8BGEGwukV8GQASBOqaLKDH7J74UgC0ELSlABAk8eUAYAjW2u/52QHYyC2M10fCSwPgXCvI6v8KYFSzGQC0WycHoc07TfwoZTMAYHGSc394DfNOAzBKtRGErNTm4uPmD4nvpZgFQmZd4yykWeASTge3Ph8BEGlq9HtTAHgDGTVNqaEtCXq2eff/1XGn2pFci13UimtNu6tcrO0Arh3A4dr/dXa3IvYLxY7gc12RF6wAAAAASUVORK5CYII=","weapon3_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABS0lEQVR4nO2bzQ3CMBSDswlCYgAOnHtkC07AQB2DQZiAWTiDEulJT1HSH4oItW3p3eMPP1NKG4IkNdF2s3vFaX2OJorGH/0pDSUEA3Dt9nwAzPzt3KWhS4EBeN77NFQp8LtvAKhSUANAkQJvPgdAkYIxAPApoAaQmy8BgF6DMQDx04dNQcl8DQBkCuYCgEpBzfwQAKgUfAoAIgVD5scAQKRgKYDVp2AJgNWbN1F3QBCA6QAgzZumXAhBAwgzfgxBmjf5O8GlDoA3P2dan/erGrseKA0UhCEAFv18BEAABAAPQM0sPIDA/jWYy6/E5XhIA2/aK5o1474PWp/rZ/IA6BMgAKwAVIIqQfIVEAB2ACpBlSD5CggAOwCVoEqQfAUEgB0AbQnS3w22v8RrAw2hBIDm4YggAAKQZBCiWZrHY3JZ4/t3BmnMe/2L8TdHZQeJbs6FYAAAAABJRU5ErkJggg==","weapon3_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABT0lEQVR4nO2bvQ3CMBSEPQoVE9BQQkdLzxSMwARMwQ50TEJHywggW3rSk2XnhyBM7u6k1/s+7h0hJCFIUhMtlqtXnNbnaKJo/HK9paGEYADW2z0fADN/PJ3T0KXAADye9zRUKfC7bwCoUlADQJECbz4HQJGCPgDwKaAGkJsvAYBegz4A8dOHTUHJfA0AZArGAoBKQc18FwCoFHwKACIFXeb7AECkYCqA2adgCoDZmzdRd0AQgOEAIM2bhlwIQQMII34MQZo3+TvBpQ6ANz9mWp/3q+q7HigNFIQuABb9fARAAAQAD0DNLDyAwP41mMuvxGG3SQNv2iuaNeO+D1qf62fyAOgTIACsAFSCKkHyFRAAdgAqQZUg+QoIADsAlaBKkHwFBIAdAG0J0t8Ntr/EawMNoQSA5uGIIAACkGQQolmax2NyWeP7dwZpzHv9i/E3T4l/IUwn2vQAAAAASUVORK5CYII=","weapon3_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABf0lEQVR4nO2awQkCQQxFpwsbEMEOBMGrB6/eLMKThdiDbQiWYQOeBRtQsvAhjDOzrKjR/HwI4i3/zU92WSalUMhEo/HsLmXdh4nE+O5w7IoSAgBMFhs+ADC/3O67oksBAJxv166oUqBnHwCoUlADQJECbT4HQJGCPgDuU0ANIDdfAuB6DPoAyOm7TUHJfA2AyxQMBeAqBTXzLQCuUvAqABcp0O/8QwG4SIE+fTE4FMDfp6AVf5yu6xFIDQgwL790AGAeJf9pAOTmNQR35iFAqJlfnS5P4+AKQFKfwGsAYNqleagEgc58DgGm87Lu961qPQlaj0nrvt+mlklJQKkoAOAVOQAEABIANbPuAaTCY7CvrPv9qPRITOfrrtyb1hKzMK73gXVfX5MGQJ+AAMAKIJZgLEHyEQgA7ABiCcYSJB+BAMAOIJZgLEHyEQgA7ABolyD91+DS/YD8poh1nx9TCYDLe0E1BQB2AElBELP6kiSFeUhfk9FXZKz7+rp+xfgDwMsnkXBcK3kAAAAASUVORK5CYII=","weapon3_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABqUlEQVR4nO2aMWoEMQxFfZgtUwQWUqXLCdKl3iInCCH93iiQJpdImStsuyfYoAHBx7E9dmDWkb4EYhm28XuWZJhxShFz4na3v0jOXseUEPDT59OSdBIU/v14tySVBNx5FUAloSbg7fHGvwCEl7ycP5akqIIcviTArYQSfE2ASwmjAlzNgxp8S4CbKmjBrwkwL2ENvkeAaQkoQCDXBEjflwSYnAel3ReQvwgwWQU95T8iwFwVUAvohR8RYKoNthJgpgqoBYzAa0n3CjDRBiMCFF5+ewW4qQKF15RnFy2g0ZKQw6MEF/CpIaAG/314bkowJyBVJLQEKKQL+FQQoCC5BITPX5ebFpBAAgLmEkr/4clgFl4Dd7Z2DNbmhXl4jRbk+ev1V7rYeYzWsRgCQgCRAAHrTVcCEpwGvTl7vZsGTv+X+4cl3UNjCKyCY+/PXtfVAgXQV0AIYBUQQzCGIHkLhAB2ATEEYwiSt0AIYBcQQzCGIHkLhAB2AbRDkP5tcOl+QH5TZPY6N4uSANdfhPIIAewCEkgQWBXg9ntgLfCaDF6Rmb2uq8d/Af8BgANPC0lpNK0AAAAASUVORK5CYII=","weapon3_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB/0lEQVR4nO2aPU7EMBCFfRIkbgESouAWHACJipqrcAMKem5BT0UL5Z5g0UQa6cmMHZvE8dgzTxrtSrvrnfclfnF+QnD10eXFzZmqdx9dRMbf3z6XMgeBzT8/vC5lCgJueQagFsLT98/uDaUA3F096gJA5vcGgOapTqfzUur2AjaPtXXM2LwEQBWEsOMUkMynAKiC0AuAujzYopT5HABVe8EW5cyvARgeAi9ztwCgGna5TE2TOX5dA0DzXjLPY/T2UyVunMOMzNL7/wIYCgI3TUcQBLBlDxgGAppvAUA1hNh8KwAqIWCjpeZLAEgQaGxVEKQGWwNQBQETvxYA/7YGAH2PSwWAAIseqcE18/RaAgDHVLs4wubYXM48htoaALWmJeWWwblkn2Y5XGseQ00CoGq+l0qCkAPAJqcwHwQAGGAp8/Hl8qEBBIAQpzdCkD7DI8Ow5lmpQCw5UgxvnpUz+fXx8qem2PKo3ILIATgAQwDwPGGtpgIQovOEkurdb1Nh+t9e3y81vWkUmWXjOPd793WYEID5PcABWAXgIeghaHwKOADrADwEPQSNTwEHYB3A0SFIV6Bbjl+lo0OQ70G0Gr9aR04B6VZci/+pUo8MUGGc5QAsrwTNXw2WQkn1M4B7SgIw9R2hWA7AOoAgPFjJxk2YZ+FjMviITO++DpcW4796GjcmUYinFgAAAABJRU5ErkJggg==","weapon4_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACSElEQVR4nO2YwW1DMQiGs0lVKQN0gmzSU9UFuknG6BA9doJskB16TvWehIQQYIzxs93yS9wS4/8ztvE7nVKpVCqVSqVSMXp+Oj+2mH3McMEkb9fXPaImTMecDgQ1jqN1wjDu59tlDzruUBiacQ6EZ3xsHkckZJfwCnChVYM1JPNblP7b3fzP91UNMGCtEC6wWWrekr+beToBujrvl5cH/h1XFdLKcqsMY0gApPzdAFDa3ORh0nRVICylDf8DQ9Lqa/mHAYBJayVKV5X+HlcM/k9N/nDz3AS2ZFvUAKAgONM46Lay5g8HwCW/f324AZSMUwC1+UPNa/TpBKRzoNa4BUApf1cA0h60VkErAEv+EPNwp0cDgNWzdpPDAGhGtLu8tA2sAFrzhwHAe84akQC8+ZvMe3v5UuV4toA3misADqKWvdoKAHeEpQhZfQoBg5AmXWO+FgDuCDXTuGkKMc+BkKqiNwCuCqjp7s9hCkM7sKIAYJPSy/MQ0xII6cCKAIBNHvbsbQVgrQYNgLTqSwGg1UBBcADonu7e6fUGoG0LCsBifFkAlq7Oes8vDQBXg7XclwEgXY006B1uNY1BTQdAezd4AHA9PR5/agBSyeOgAErQABwYXwqABAWfAVKVSHt/eQA38rCqPfyWB+A5BBPALA8gKg8ED4DpVh/EAfB8v7N+41sCwL+vgASQAGIBLHEGYAilz10WANyX3qkeQiCu1z8iRvve5WmBI2J5ABH9wGjvuxJAAjiHGFoWwGnQLTDacyqVSqVSf0C/WOXgwQHB57sAAAAASUVORK5CYII=","weapon4_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACS0lEQVR4nO2YsU1EMQyGbxQqJriGlhFYhYaeCdgB6UZAortJ6GgZ4dB7kiXLsh3HcV4S8C+5u4vzf3ES551OqVQqlUqlUqkY3d2fb1vMPma4YJKXz+seUROmY04HghrH0TphGPf59W0POu5QGJpxDoRnfGweRyRkl/AKcKFVgzUk81uU/tvd/PfPlxpgwFohXGCz1LwlfzfzdAJ0dR4en274d1xVSCvLrTKMIQGQ8ncDQGlzk4dJ01WBsJQ2/A8MSauv5R8GACatlShdVfp7XDH4PzX5w81zE9iSbVEDgILgTOOg28qaPxwAl/zj/cUNoGScAqjNH2peo08nIJ0DtcYtAEr5uwKQ9qC1CloBWPKHmIc7PRoArJ61mxwGQDOi3eWlbWAF0Jo/DADec9aIBODN32Te28uXKsezBbzRXAFwELXs1VYAuCMsRcjqUwgYhDTpGvO1AHBHqJnGTVOIeQ6EVBW9AXBVQE13fw5TGNqBFQUAm5RenoeYlkBIB1YEAGzysGdvKwBrNWgApFVfCgCtBgqCA0D3dPdOrzcAbVtQABbjywKwdHXWe35pALgarOW+DADpaqRB73CraQxqOgDau8EDgOvp8fhTA5BKHgcFUIIG4MD4UgAkKPgMkKpE2vvLA7iQh1Xt4bc8AM8hmABmeQBReSB4AEy3+iAOgOf7nfUb3xIA/n0FJIAEEAtgiTMAQyh97rIA4L70TvUQAnG9/hEx2vcuTwscEcsDiOgHRnvflQASwDnE0LIAToNugdGeU6lUKpX6A/oF/NJZbUUVOSgAAAAASUVORK5CYII=","weapon4_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACdklEQVR4nO2YsW0DMQxFb4ssEHgGV2lTZAQPkcpjpMgOWcNIxrgFUgfIAg50AAGCICmeRFmSww+wMGyL+k+UjrplCYVCoVAoFAr56OHxeE0x+pjugkmePy5beE2YjjkcCGocR+2EYdzn1/ct6LhdYWjGORAl42PzODwhFwmvABdaNVhDMp8i99/m5tffHzXAgLVCuMBmqXlL/mbm6QTo6hyeTlf8O64qpJXlVhnGkABI+ZsBoLS5ycOk6apAWEob/geGpNXX8ncDAJPWSpSuKv09rhj8nz353c1zE0jJUuwBQEFwpnHQbWXN7w6AS/55ecsCSJ81ELkDUQKay+9qXqNPJyCdA3uNWwDk8jcFIO1B6zaoBWDJ72IenuneAGD1rN1kNwCaEe1ZntsG6TsLgNr8bgDwnrOGNHnc5FgBlOavMl/ay2uVwzVJFgilUV0BcBDV7FXJvBUC7ghz4bL6FAIGIcEoNf/y9W2CsJJ7AWcaN00u5jkQUlXkDjzpuwTAAoGrAmq62UVIgqEdWHsBgBHOuGT+pqYlENKBZakCi3nuFtn02lsLQKsGCkEyL636VABoNQAIelHCY9A93bzTaw1A2hZcI2QxPi0AbltAK5wr97sCgKvBWu7TAJAejTToM9xqGoMaDoB2bygBwPX0ePyhAUglj4MCkMyu6MUJXvmpAEhQ8BkgVQmYpnt/egBncrHae/hND6DkEAwAo1yAqEoglAAYbvVBHICS93fWd3xTAPj3FRAAAoAvgCnOAAxBe3tsBcC96R3qIgTiev1bRG/fm0paYI+YHoBHP9Db+6YAEACOLoamBbB0egr09hwKhUKh0B3oD+VPZ2KZ60DcAAAAAElFTkSuQmCC","weapon4_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACu0lEQVR4nO2ZPU5DMQzHexhGhkpI3IONmYEjIHZuhMTCJRi5AmtPUBQkS8bY8UeSJo9nSxa0zYvz/9nxy2sPh7S0tLS0tG52vLo5j5hzxLzdrSzy6/2+62Jhzt7zdje80F6LhTlfX25/HOZdDgQV3wMCFY8hLFMNkA1OfMtCJfEUxJRqgKCacArB45p4rhqGwoiIbnGLeA7EEBicaEsGwc+ntyZxnFvjN0OQxBdRNce3w/L3+e46DKDMQV9b4uM+0U08B+D08fTLi1jIBCwGz+XNMhbEAZDi02Y5LPt0AcVh0TQr4JbShuuwIG/8cg1cf1EAELRWojSrdDztI9wYLX4YgLX8IUPFPQAoCE40drqtrPHD28CafQgcBaAJpwC88QGAqwoi2acLkPqAV7gFgBbfXQUeANIetFZBKwBLfFcV1E56IwBA9iwQWgGYqsCb/doCLNugfGYB0BrfXAUaALznrC4tHh9yrACi8U0AtIVo52/Ja+LxawuEiEuP0VUI1n3pLdfaltAgcHva47gi1EZoyUhP8Z8PjyYIdE97hYcOQ55q0Bqe9FkBYIHgrYKQcKkavLerMt4LABbMCfeIN5d7BIQVAieYe88iXmpoQ7KugYj0BFwNFIIk3pv1pkffUQBoNQAIDIGKp03L2/CWAyBtC+4gFBW+CQDctoCjcKTcpwDoAQF/A9RS7lPEawAsdwvudmUVWQM1HQB+n57HIwC4cz2ef2kAUmXQhxQMoAYNw5N6xdIApPG4B9S2Cid08wDwPb8m+N8CiDTBBLAyAC+ECIDp4jUI3Jm+t28GwO4roBeA8tywawAwbtcA8NilAWAI+JATBUCb3/QHIQkAd9Yf7csA6PElScSP3l9+R0GIAqj9qKk57gVTxCeABPAXwKijb+1IjP+/OIAD+sVotk8Rn5aWlpaWtn37BiVuPp0bC3g0AAAAAElFTkSuQmCC","weapon4_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADE0lEQVR4nO2ZO04EMQyG9yRI3IKCirsgUVFzFW5AQc8t6KlooeQEiwKy9GP8ToaZYRPJ2lcmzv/FcTyzh8Nss80222zf7fzs8kjvb9/ej3bvfTbU+OuHj4/jsb028VUAqoOO1sYcMS5qVH8k8WgZB0+PL0Mmy8fsHZf0XV3c2ADIshGAEx0Fgca8u374Mho3OzYubgpA1BEXP2rFUDxCyIzNIzsFQN0vcI0mvgeCJp6D8KIBNZUASBDIqSecQ8iYJ16KBg5D06MC8IhlRfdYRLwEgsPgAEzxEgC6ILui2LeN1SNOsqh/TU8IgCUeyUqGx2F7bWNVAbQx+OeIf8wTaQCaeAnA6/P9D8MtQ5PBsbKrjIIkAJp/3n8IAIk+n0AzmjRfFbJIaPNI1Fbf8t+uoevNIogD0BJedALoVAtRvkq8P88jUh/PPwJAbSqAg3O2SxNoDpplAHAQkmg0LiLqv1xBRlefHFcBeMI5gKx/AuCGvifeW30+AS0PZIVHAHj+eRQMBaDtwWgU9AKI+E9FgVXpLQGAVi8CoRdAKAqyq29NILIN2m8RAL3+w1HgAcA9FzVt8ngsRQFU/YcAeBPx6m/NLPH4OQKhYtpttAkhui+z4WptCQ+CtKczhhHhJsLIiowUj88drPH5ns4KD9cC1WjwEp72G3/4MioKSsK1aMgeV61/FoB2EyYltCHhXgERhSAJlr6LiNcS2iKr7oGo5ASMBg5BE59d9XTN/xcAeDQQCITAxfOklU14mwOgbQupEKoK3wUAaVtQKVwJ91UAjICAT4B6wn0V8R6AyGkhHVdRkRao1QHg97werwCQ6nocf9MAtMjgNykIwIKG8LRcsWkAWn/MAdZWkYTuHgCe+ZbgfwugkgQngC0DyEKoAFhdvAdBqulH224AnHwEjALQ7htOGgD1O2kA2HfTABACFjlVADz5rX4jpAGQav2lLQOg5ZHFAIx4SFKx8+BfXvQEaigAhFAFYP2p6Rnmgoh4tJMCgCCGCZ8AFABLlb5WSYzvhwuMQtiCrSJ+ttlmm2222fbfPgE//LIMN5bRrAAAAABJRU5ErkJggg==","weapon5_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABPElEQVR4nO2azQ2CYBBE6cSQWIAHzx7twpNaEGVYiBVYi2cNBxJEPmTZ4Uf2TTIXY9hvXtgxEbIMIYQQQr+Ub7avf/Eo4R/FyWXLNbzzpBAU4btCXQ+7L5ffbfu8r2UQVOGnBiCB0DywYjctADx2Q2gL/7wXLlsBeGe5IFgB3M6HTlehVAD6zGpeDwAAAAAAAAAAAAAAAAAQAGg7dMoKAJZ53AEAAMB4AKy72DyEFYBn1uDwXRC8tgDw2B0+BcFjKwDP3SYJr4YwJQBZ+CaEKTtgMeHrEBQd0DfEUI8SXqVVhFCoDHk57j8cInileh+EBVAFrxfi3OeaTKwAAABACVKC0VcAANEBUIKUYPAVAEB0AJQgJRh8BUICCP2naG54/3eVEFIAUk935z6vXAAAQP9n/qsEkEX/FUAL1RuEOar6b6jtSwAAAABJRU5ErkJggg==","weapon5_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABQElEQVR4nO2aMQ6CUBBEOQqVJ7Cx1M7W3lN4BE/gKbyDnSexs/UIGgoSRMC/7ADKvkmmMYb988KOiZBlCCGEEPqmfLF8/osHCX++XF22XMM7TwpBEb4r1Gqz+3Dx3abPUy2DoAo/NgAJhPqBFbtpAeCxG0JT+Pvj5rIVgHeWC4IVwOF46nQZSgUgZVb9egAAAAAAAAAAAAAAAACAAEDTodusAGCZxx0AAAAMB8C6i/VDWAF4ZvUO3wXBawsAj93h2yB4bAXgudsk4dUQxgQgC1+HMGYH/Ez4KgRFB6SG6OtBwqs0ixAKFSH32/WbQwQvVe2DsADK4NVCnPpco4kVAAAAKEFKMPoKACA6AEqQEgy+AgCIDoASpASDr0BIAKH/FM0N7//OEkIbgLanu1OfVy4AACD9mf8sAWTRfwXQj+oFjnrZsXwdi0MAAAAASUVORK5CYII=","weapon5_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABhklEQVR4nO2awQ3CMAxFu0UXQEhsgITElQNXbgzBiUHYgTWQGIMFOCOxAKiHSiEkbVy7aWr/L/kC1PF/qt2mpaogCIIgCOpTvVh/5hKjmD9fb6yg5OCuJwpBwnyXqeX2+BfNb0Ofp4YYBCnzuQGIQPALluhNCgBOsCGEzD/eL1ZQAXDXYkGgAtidLp3RmpICkLKWn69IALFeNwGgzRmCoB6Any9UsFoAsVxu0aoANN+7l7bQ8fv78weCKgBuUbHjGwAuBLMA+s6U2QMI5fHNq26BUC7fvHoAfr5YwUUDoOzKJG6EqDvB4s8A3ApjMzRTANRe9IugAuCsNdh8FwRu5H4iNNh8DAInqAA4Z5uIeWkIOQGImfch5JwBxZh3IUjMgFQTQ2MU81JSYUJCjcnV5vATJoy3cueBWQCtcXcgTl1XNqEFAAAAMAQxBK23AABYB4AhiCFovAUAwDoADEEMQeMtYBKA6YeiNeH/vyohxADE3u5OXa+4AAAA0t/5qwRQWb8KQIXqCyd6RR8h7+7dAAAAAElFTkSuQmCC","weapon5_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACBElEQVR4nO2ZPU4EMQyF5zCUFCshUdFxAjpqCk6AEP3eCImGS1ByBdo9waIgZWWseGI7nvxMbMlCYmdfnr+NvbOZZfHwyMbh6uYcsrUPTph7DWLn08df9gwieoNeTUSj4Onr1VbcMLDP6LXIJxSFwlC8NQj8qVM+VcJQFAv3sBtSHimfIo9c4ZBvD9eXnVA7Ux4pn2wIEuFY/M/nIyutr5V8UGwIXADS4teKosCGv7nktCrWLQagKX4rACkI1QBoUgJAOxOqAaCuo1IKQKrdFMD78ZbM8Ppa22gA4DWqAaDMrQEISQEI/7MAACEMAyDqYAhTAMAaEMLuAVBrRAi7BkDpfz89XyB0C2DNGBcApR0AQAgaADkIQwDI7ZThAaTej4vXtsAQAFJDEBZfMgSHAYAhwOK7BYBNcX+phbS4EZKsR0EwBVC6A7a4Fc7tgi4BWP0YcgC1AEh6MdWbUgDadUwBlJwA4dzyRAgnhlAMQHoGWOtMkLsLHIAEABaL5mvOgJJ11mphAYC9BF+zmAHcIrSJ64EzIQsgvil7kTI0RViuvYWuKoKZl7v7f9mVwa3jAG6BpwUQC4cDsLWvauEt4AAcgA9BH4Kzt4ADmB2AD0EfgpO3gAOYHYAPQR+Ck7fAlABaHoo2j9RDFyp3CYECoHqIOWI4AAfAf+a/SwDL7N8CHp3GLy4io/+tQDqpAAAAAElFTkSuQmCC","weapon5_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACPElEQVR4nO2ZQU4DMQxFexKk3gIkxIJbcAAkVqy5Cjdg0T23YM+KLSznBEVGcmWsOLGdTCYzY0tfldqpY7/anjRzOISFFe14dXsGLR2HxprHCs6m6fynkUFgbDTWJk7R4dfHa1vnDY3HibFWxfn8/XNxSh1T50uD4L+6FKfZMSSfAzBCNfDEc3GaYsTkqVKOQffXT5dK6K1U8lKcagjUcakCMPn306dKra/VVoAJghaANflcUhJYeC0pBUECgNe7+oo69iQ/F4AUhG4APLIA8M6EbgCk6yRZAVh9Lwrg5fFNFHyeaxsPAL5GNwBScDkAIAkAvNcCAIWwGgDoh0MYHkBqo8RVAsDXoRByADRrDw9A2msghOEB1LQA/y4CwFe8/w/ZArnAtABKv+hE/mVaAZQgDAuAgpAqZTMAclVAt8CbBZAagjT5mtvgagCAKACa/LAAeFDaf2qg3EYIAGg2Qpb1JAhNAdRWACp1366pgFwVDAmg1Z+hANALgKUXU71pBeBdpymAmhMgrjlPhLg4hGoA1jPAXmeC2ioIABYA3BkG33MG1KyTy0UFgPYS/azFDNAm4RXPh86EIgD8UvEip3mSaLn2HH5dBsHc3Tz801ABzm1Hsv/fLQBMnA7ApePqZtECASAAxBCMIbj3FggAewcQQzCG4M5bIAB0BACHIXP5dlnPIYhnm3P4dluvIZh6xtF6DZdFC+wVwJKHootb6qGLpE1CkAC4HmKu0QJAANA/898kgMPe7wJhg9ovjXZrgHBhcRkAAAAASUVORK5CYII=","weapon6_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABm0lEQVR4nO2bsW3DMBBFbxNDgAdw4dpltnCVeCCPkUEygWdJbYPFOQeaR5ECA8L/3wEHuFDB/0jqyZAoEhX1NrXs9nevZ4/t3yuF/P25ug0Nwwv//Xl6toUwe7zDqwWAhTB7vMOrFQAkhNreLwGAg7AFwOV0wAEgnVsAMrz2GgDo8Lfr+QUCDYAUPrUGTOHT79Tw4S2Ar4/jM6jdFhThFYBC0IZ7+lsLb9uCmD3uYdUaPnW6DgqAt++98LRLXwHMHvOwysPrsqabfet7DwJs+JLvcxAU4T3fwz3sSIfyoH3fqjwoAD3Ko9v30L6XbN/T+j4HQOv7HIIFARVeVpRX8j0UgFbl0fi+pjwoAKG8zvBQAOzsh+8rvqdZ+jXfQwGoKY/S96UbH73vLYTZ4x5Wobx4ofHne5qnvS2+hwQQvg/fE/leOpUHByCUFy80CH0vzgsNOt8vzkcM8L4vHUsp+R526dfO6OQgKADooQQFAel7icNKbQAgl71WCwC4Mzp5efcAnX3oFaC1mO/yFQDk39xaaVjIAwo9hTbrD9UJG0Za2nySAAAAAElFTkSuQmCC","weapon6_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABoElEQVR4nO2bsW3DMBBFbxRVniCNS7tLm95TeARPkCmyQzpPki5tRkjA4uwDzaNIgQaR/++AA1yo4H8k9WRIFImK+je17F5+vZ49tqdXCvn98+U2NAwv/PnyfmsLYfZ4h1cLAAth9niHVysASAi1vV8CAAdhC4D98Q0HgHRuAcjw2msAoMN/fF4fINAASOFTa8AUPv1ODR/eAji9Hm5B7bagCK8AFII23NPfWnjbFsTscQ+r1vCp03VQALx974WnXfoKYPaYh1UeXpc13exb33sQYMOXfJ+DoAjv+R7uYUc6lAft+1blQQHoUR7dvof2vWT7ntb3OQBa3+cQLAio8LKivJLvoQC0Ko/G9zXlQQEI5XWGhwJgZz98X/E9zdKv+R4KQE15lL4v3fjofW8hzB73sArlxQuNu+9pnva2+B4SQPg+fE/ke+lUHhyAUF680CD0vTgvNOh8vzgfMcD7vnQspeR72KVfO6OTg6AAoIcSFASk7yUOK7UBgFz2Wi0A4M7o5OXdA3T2oVeA1mK+y1cAkH9za6VhIQ8o9BTarP8BlTKJABYTu34AAAAASUVORK5CYII=","weapon6_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAByklEQVR4nO2bTUoEMRCFc4u5gAjeQBDczsKtOw/hymO48A5eYxiP4QVcC15AqcVriphK0hAJvpeCYn6YRb2vKnlN9ySlFSv+TRwurr+jnF3bn4eJfP/6DJMaRi4en4+PL1t6CLPrHR4eAN7bqwfgIcyud3h40fkk0EOIxMtAqAG4vH0oAsD3s2sfFiUIUuKRrU2QWvzT6+kXBBkAJt7yfHrexJtYS3rxHsDVzf0GwS8LCfEAAAhIuqu/lnifHsTsuodFr3hL+x0VgGjdR+KpR//u7aMJYHbNw6Ik3sZarvsYewAoQaAV77uf7/AAISE+8nt4/uyah0bvpkft9/noS/p9rfty657a71O27m2kW6NPBSC64JH1e0xB7vf0o9/j91QAei1Pxu9rlkcFYFneTvFUAHz3l99X/J5+9P1DjcjvqQDUbmzK+X10Z1fC71u3tWkB9D7QoB99SfEYa5mrvbzzJZuT6P7y++X3Qn6fdloeHYBleZ3dpxYv5/ep8EBD0u/96Ev5felYSsnvaUe/dkYnByEBAIcSAILS71Ol+5KHlSIAdH9U9tEDgO6MTh7RHoDuU08A4uD+lw8AEE4vHgGxlAcU9gRb138AyXmYUXuu50UAAAAASUVORK5CYII=","weapon6_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABxUlEQVR4nO2bO24DMQxEdRiXKQy4TZcTpHOdwicIglwsjS+RMldw6xM4YDEGoYiSFpAhZEYECH8qziOlWeyuUlqx4t/Efne4RTm7toeHibxdv8KkhpGLx+/r98c9PYTZ9Q4PDwDf7dMD8BBm1zs8vOh8EughROJlINQAfL4+FQHg/9m1D4sSBCnxyNYmSC3+cj7+gSADwMRbmkiIN7GW9OI9gPfnlzsEvywkxAMAICDprv5a4n16ELPrHha94i29E8yue0hE6z4STz36P2+nJoDZNQ+Lkngba7nuY+wBoASBVrzvfr7DA4SE+Mjv4fmzax4avZsetd/noy/p97Xuy617ar9P2bq3kW6NPhWA6IJH1u8xBbnf049+j99TAei1PBm/r1keFYBleRvFUwHw3V9+X/F7+tH3DzUiv6cCULuxKef30Z1dCb9v3damBdD7QIN+9CXFY6xlrvbyzpdsTqL7y++X3wv5fdpoeXQAluV1dp9avJzfp8IDDUm/96Mv5felYyklv6cd/doZnRyEBAAcSgAISr9Ple5LHlaKANC9qOyjBwDdGZ08oj0A3aeeAMTevZcPABBOLx4BsZQHFLYEW9d/AUfBFoBE176NAAAAAElFTkSuQmCC","weapon6_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACNUlEQVR4nO2bQU7EMAxFexKkuQVIiAW34AasuA93YM8t2M+KLSznBEVeuPoydppO0kli11I0UqdK85+d/E4nnaaB4nT3OLceQ5Mg4dQul3kOB4GFU3u+f50Zhmytx7lLoPi3n98FAB/D5g6GFIoA+Lvvr/elIYQqA6ALVunoypAApHj6RAASQhEMEt8rAFn2EoJ2ziYgLB7bTRQroS2A2txPAdDOz7p46wqYAACJ1wDwsRQATiKfm33xngBgCW8RXwSgl5DiU4ugBcCF+M+P8z8IYQCQeGooktcFFm8tksOLRwBPDy8LBJwWKBKPDQtAE88AGAKWvRQ49I+nNfHYEITV1+0VFEaueGroBK3HXSWseW+JHzLDVkjxZF9rAFqPuVpo4qmsw2Wfy54BaBDcisfsyxWeQYQQb/k9e37rMVeN3EVvze+HDKv0Q/p9Kvvh5r1rv5/EvKeSXit9VwCsG56wfs9VIP3efenn+L0rALmWF8bvU5bnCsBheRvFuwKA2T/8PuH37ksf/9Sw/N4VgNSDzXB+bz3ZDeH3a4+13QLI/UPDfemHFM9lHeZuT2Zes7kQ2T/8/vD7QH4/bbQ8dwAOy8vMfk/iaa9QcSej+j1vlyvuaES/1zZLX9WRVvoj+X1RBZxg9yWC0Py+p9LHqAZAexFBgugRQFFoAPj1FAbh0u+nRPZ3fVmpp8gBMORm5NzIAYBV0Hq8u4S1BnD2XVcAx0nswcfSdy+eg8UO+xJCrfCW9T8c7Ul9qafIPgAAAABJRU5ErkJggg==","weapon7_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABWUlEQVR4nO3Yyw3CMBAEUHeCkFIAB84c6YITUFDKoBAqoBbOICuaKIry8Scf7+6MtPfMS+w4cY5hVsvxUP1yZ+8OyfEX/33X2SMSIbT8636ZHZEISwKIQ4h59EMBRCGsBfC8nGQDxO7+BNAK8LieJ4cABCAAAVQDmH8LmAUwfxLMARBTHlnya1BceSQEQW15BAi+SMqILo+Y/B84l+6B6FPf2tn7ujbL0IlQ9R3vhwAEqNp1bxaAm6D1JUAAjQA5pz7xJ8Tuzr72FIkAgNB/AalT7EcSASKXAL73/aj4NUYAywApb4BUAD/FvQm2BijuKSAAAQhAANMAzvo5wBGgSQxCCkDR5R0BmoQixAKIKO8I0CQEIQZAVHlHgCZzCKEAIssjUwghAKLLI2MIcwAqyiNDCFN3XVV5BAi+3BgAiqsrj6DcEIDKuz6WPoKp8kh3SZgrj6he71LyB37b9v/ig3jkAAAAAElFTkSuQmCC","weapon7_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABXUlEQVR4nO3Yuw3CQBAE0CuFiAqcEEJGSk4VlEAFVEEPZFRCRkoJoJM1loVs38e/290ZaXPPs+98tnMMM1s22+o7dtbukB1/8e/Pa/SIRIgtf7negiMSYUoAcQgpj34sgCiEuQB2h5NsgNTdnwBaAc7H/eAQgAAEIIBqAPNvAbMA5k+CYwDElEem/BoUVx6JQVBbHgGCL5IzossjJv8HhtI+EN0fz2bWvq7F0nUiVH3H/0MAAlTNujcLwE3Q+hIggEaAMac+8SfE9s4+9xSJAIDYfwG5U+xHEgESlwC+9/2o+DVGAMsAOW+AXAA/xb0JlgYo7ikgAAEIQADTAM76OcARoE4KQg5A0eUdAerEIqQCiCjvCFAnBiEFQFR5R4A6IYRYAJHlkSGEGADR5ZE+hBCAivJIF8LQXVdVHgGCL9cHgOLqyiMo1wWg8q735R/BVHmkvSTMlUdUr3cp+QFKKBGv6ErksgAAAABJRU5ErkJggg==","weapon7_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABpElEQVR4nO3ZzWkDMRAF4OkiDQSDOzAEcvUhV99SRE4pJD24jUDKcAM5B9yAgzDPLEI/M1I21ozmgQ4+GPw+rXa1MpHHs1oeHneX3nHvDs0JP/50/ukeKhG45fdvH9WhEuEvAdQhSC59LoAqhLUANs+vugGkd38HsAqwfToUhwM4gAM4gGmA6Z8C0wJMvxPsAVBTHokRQoFWAHXlEc6VYLY8AoRQpGWoLo9MeR5Yy3JD9H78vI17/65/S2pHaHrG4ziAA+xu635aAL8Jzr4EHMAiQM+uT/0OcXlnX3sMiQAA7llA6xj2JckBhEsA7/thmDgac4AGgPCdGkB8cjQkQMsTAKdFqSPw1KwvPw/3JJACxOeFHIShrwIJQOmPE/MAufIvX98iBJUApWPyACBBMAuAYiYBcgjS8kMCUAeCifLU8SSQlB8agBoRzJQnIQB3K6wKgAQIe+HLkIry5ADXcBAkAKrKkwNcU0PgAqgsj5QQOACqyyM5hBqAifJICqE066bKI0AI5XIAKG6uPIJyKQCTs55LjDBVeWS5JKYrj5he71ryC3RMfHNVsx54AAAAAElFTkSuQmCC","weapon7_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABwUlEQVR4nO2aPU4DMRCFfRhKikhIVHQ5QTpqCk6AED03QkqTS6TkCrQ5QdAoemBZ/pnZzWY943nSKCmSyO/zjD32JgSXazFt7h7Oc2NtD5NFgz+f9rNDJQSu+dPxvRkqIVwTgDoIktTnAlAFYSkAH7t73QCkq78DsArg7WlbDQfgAByAPQAY/LAAfBdwAN4JzgKgxjx0zdOgOvMQB4JZ8xAgkJEpodo8NOR9YEtxQxSn/NrjuplyHaHpGU/lABzAf6s7LABfBEcvAQdgEcCcrk99h0gD+zk83yS6hAAA3LuAqdHtIckBCEvg6/Px79hL77nhACwBoO+YADBlB8BtEb1KAFB0txNIAaT3hVII3WWBBEDtwYkpADjhccx/v7wWIeB31AOoXZMTgBIE9QAAgQMAxlLzKgFws6BkvjT7XQIIzCzIQSiZBwD6TPfmgyALUgg18/Ejsu4BBMFuwGmEVNR+Km4ZtFphNYtfTtwsqB2G1JoPDuAiTmssOQ6rMh8cwEUtCFwAKs1DNQgcAKrNQyUILQAmzEM5CLVZN2UeAgQyVwIQ/6d47fEuIpjLATA56yWlEIYyD8UlMZx5yHS9a9Ev+b1ibbu7Vd0AAAAASUVORK5CYII=","weapon7_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACQUlEQVR4nO2ZvU0EQQyFtxIkugAJEdAFBSAREdMKHRCQ0wU5ESmEV8GhCR5Y1njG8//7JEun0+2u37den2f2OLa2iuny4uacGq09RMskfzqdk2NICFrzXx8v3mgG4en7J/qiOQE0gWDMxwIIKX0tgKoQYJ5GyPGlANxdPdavgpjjJACh3X8DaA0gVj4At9f3ztgANoANYD4ASH5ZAPtfYAMYcBKMVQkAw5iHcq4GhzMPaSBMax4CBGMkJoY2Dy25H+gTHYhoybfOq5psE+HUd5xrA9gA/kfdZQHsJrj6I7ABzAggZeobfkI0ib2/fVaJriAgGQDQ7gXEBl0kNQeB1R5KsyYAeu2m5mlCIWX8/PD6t+w1n7XBATSBgIub94c9AKgKgZpPBWCOyQHA5FEFAr8oBRDTyZF0CAAT9HiaS1EIvORSANjKN6YKeC5VIcQCcL04SQVQZR+R9wBKnRrFCk9jnp6Dm8V56He2aqy6iSo1QhcA1zY5BxkKoPoOcggAQNAAwHm4eReAZtvntlmAP++aKpDMS3e/GwCHZRqUALggSOYBwPxGaoBdvDyh/+e2ru9rhi7z9BWZDUBz8xBfEfoAaAYhW/l3tRK0SfsY+EZhqfl1UfI+aavAtRjKbd5UWn6ngnoDgF5Txq0gzWgcshxONU+jjGOmXgBA1SvgUEDQAsjR+JoAODwQNACG6Po+SRB8AKYwD9kguO76VOYhQDDmJAB0v691vkVEN0+nLnmfOISlzEP0kVjOPDT18z6KfgHc0Wdi85fNxQAAAABJRU5ErkJggg==","weapon8_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACM0lEQVR4nO2bS04DMQyGcxM0EgdgwbpLbsEKOFCPwUE4Qc/SddEgWTKu7TidPJzHL3lRDaT5v3E8nkQNYWmpiban59serefRRLvx68/5L6aDgM1/f5zmg0ABTAUBzH+dXu5iWAhQ7Pa4nN9v+DON1nPNKmwaAlJ+aAjUOJjG5jEUGt1CiBnXAOBa0F0mWI2nAKC1orVHUSnGUwHQZeEOhlTgtJAMxgBwMFyZrwmgebGUJmg1HwMA5jTz+3jNIJQGYMkCGLM6BG1iFvPSGI8CqA7BI4BqEFInxZkvBaA4BEtlbg2gKAQ8IXiX9wigCAQ6maMAuDFzAuC+bwGYCUD2ZcCt/xoAHn3kZs8CSwH0BiBbFljT3xMAPMYh87kAcHcjBuCCXojgcwrsIul/BECsF+C2yeluMr1e7K5rAHI9mqwA8N/TwP9XbJPECwBpblV2hzgI3FKoDaCqpFqAQTwCgDPuEkAwQMCHndZHoSXaOWakLQcNROyO7tc+317vwh2AoBTGGAitM+sKQIhsi0sQtCwAADCWewDBcDCSCgBnAR63vrME4Wp+9AWFWwauMwAktaupr6ndAgBprarl+d49ACqpf5eWAb4+BABOWnMjFcHhIEjqrhfIrQVgAfhfKKcDEJRC2Hpe1TRcL5CqBUAAMA0ErghOlQWrG1y9QEcbpLm1oZ/SSDE0BA5AsTN/b5LuPrfPOCQEK4DpsqD48bc3behndQCg6PG3R4FZADGNcapad/0X6cFzpUwBelQAAAAASUVORK5CYII=","weapon8_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACN0lEQVR4nO2bO04EMQyGc5StOAENJXS09JyCI3ACTrF3oNuT0NFyhEWDZMl4bceZycN5/JKL1UA2/zeOx5NoQ1haaqLT3f11i9bzaKLN+PfP119MBwGbf3v/mA8CBTAVBDD/8PRyE8NCgGK3xfnzcsWfabSea1Zh0xCQ8kNDoMbBNDaPodDoFkLMuAYA14LuMsFqPAUArRWtPYpKMZ4KgC4LdzCkAqeFZDAGgIPhynxNAM2LpTRBq/kYADCnmd/GawahNABLFsCY1SFoE7OYl8bYC6A6BI8AqkFInRRnvhSA4hAslbk1gKIQ8ITgXd4jgCIQ6GSOAuDGzAmA+74FYCYA2ZcBt/5rANj7yM2eBZYC6A1Atiywpr8nAHiMQ+ZzAeDuRgzAGb0QwecU2EXS/wiAWC/AbZPT3WR6vdhd1wDkejRZAeC/p4H/r9gmiRcA0tyq7A5xELilUBtAVUm1AIPYA4Az7hJAMEDAh53WR6El2jlmpC0HDUTsjm7XXp8fb8IdgKAUxhgIrTPrCkCIbItLELQsAAAwlnsAwXAwkgoAZwEet76zBOFqfvQFhVsGrjMAJLWrqa+p3QIAaa2q5fnePQAqqX+XlgG+PgQATlpzIxXB4SBI6q4XyK0FYAH4XyinAxCUQth6XtU0XC+QqgVAADANBK4ITpUFqxtcvUBHG6S5dUI/pZFiaAgcgGJn/t4k3X1un3FICFYA02VB8eNvbzqhn9UBgKLH3x4FZgHENMapat31X8KPlCfzVHZrAAAAAElFTkSuQmCC","weapon8_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACeUlEQVR4nO2bzUmEQQyGp4ttQAQ7EASvHrx6swhPW4g9bBuCZdiAZ8EGVkaIxGyS+f+fF3L4WJ2d9/kymXw/a8zWVhMdrm7PNlrPo4ms8Y/vr99YDgI2//Dyuh4ECmApCGD++v75IqaFAMXOxvH0dsbHNFrPNauwaQhI+akhUONgGpvHUGgMC8FlXAOAa8FwmeBrPAQArRWtPYoKMR4KgC6L7mBIBU4LyaALAAejK/M1ATQvltIEfc27AIA5zbwdrxmE0gB8sgDGrA5Bm5iPeWmMWADVIcQAgN5fAmCPUwBUgxA6KXz2bXDjwMURhRDzXUUh+FRmn/THY+HLYgohFnYxCHhCMOEUANQ8hRALoAgEOpkcADjzj++ffxBSANDvGwqAtlVOA4CDgM2nLoHsy4Bb/zkAYAjYvE8W+DZdxQCk7AKG2Qm4bTAFQLYs8E3/WABHpRFK6TqzZUAOANzZoONSAEd0QQTHIbCLpH8KAKkZkgBgIxgEjmJnXQOQa2vyBYD/ngb+v2I3SXoBIM2tyt0hDgK3FGoDqCqpFmAQMQA4410CMB4Q8MPOkGbIFe0cM9KWgwbCdUbtZzd3TxfRHQCjFEYXCK0zGwqAcdwWlyBoWQAAYKzuARiPByOhAHAW4HHrOwsQruapFyjcMug6A0BSuxp6mTosAJDWqvrs78MDoJL6d2kZ4M+nAMBJa26kIjgdBEnD9QK5tQFsAP8L5XIAjFIIW8+rmqbrBUK1AQgAloHAFcGlsmB3g7sXGOgGaW4dhBcn6Cs0redZTByAYs/8e5N09rn7jFNC8AWwXBYUf/zdmw7oZ3UAoOjj7x4FZuk7xsup1ln/AeiHzFApopgXAAAAAElFTkSuQmCC","weapon8_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACuElEQVR4nO2bPU7EQAyF9zCUFEhIVHScgI6aghMgRM+NkGi4BCVX2HZPEDQrGT15Pbbnf3cSSy6ijRK/Lx7bmcBut9lmQ+zm6nYJPjqOIRaEL4evo68OAoo//LytDwIHsCoIJP798frEp4VAxS74/vtpwWPuo2Otaiia/PPj7ug1IZwdPC6cRKN4hMLdIwaBnU03sYRrALAWaE+Ui+Y+BIJXeAoAXit2rHtIHq7dHUKKcARA7S94DABfFh4AXSHEChx3DI4EpgIgCB4AXSBIQWpPPQgrBWBBkMA3gRAL0Ep9LHAaABJaCqAZhBoAtCKYuwy0JVgNgpaeHvGxa7QEUBVCCwDhuDUAvH8T8RoAfnO8DgniEGoDKM4CS3wOAC4GIeR0Am8NKgZANywBEBNBEM4KAA+mBgBJwO/zyz+EFgCyl0FPAFqrrAEgKwtqA5AgoPhWS6AKALxhKQAUguKtLCgBkLUMPAUwB4DVBlsBSMoCb/rnAtAGoWkABN+zrS5+XQ5gDy9EdGxBaFIDagHQpkEJAGYBgsDfhgDQvAUAPJ97l0HoXABIcQ2bBGNLYVoAUsD85rkAJOEWgJwu0OR1OCUIbRiyvASAJ5uKIHhBeFL69f7hxK0ROnZPz0eWqhA8IPgs0ApAM+EWBArACkwDQDvFEgBN/AKf3JsK1yDwtE8FgFmA2+YSAG1w6iKeQ6APH5anLgM6l8RLU+IQ4Txwqa2ltiMNwI51ja4CvcafSOqAYwG4OJPSFN/mpPO1IjiFaSkcK4LTQYiZdxaY1jYAEQCh/Y2OrYtRfZAKYegeo+PrYtY0OL1NNwuk2gYgAmA1EKQiuKos2KbBbRhK2yCdyqwtr+TP2pdmEgCsA133+3pb7OkjgKn/ucoLYHVZgMKnFk+Gu78EYNiW9ygjsQv88dTomIZYr6f+B0IzyYV5+mYkAAAAAElFTkSuQmCC","weapon8_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC5UlEQVR4nO2bPU4kQQyF5yRI3AIkRLC34ABIG23MVfYGG5DPLTYnImXDOcGsCsnSk3HZ9WNX1RRjyRItWt1+X7tsdzUcDle72hS7vXk4J58dxxRLwk+n86d/Owgo/v3v73Uh/Pr4FxIUB7AkhCQ+AgCJ/3H384svA4HEo/dcj4pd8uPr2xmPufupcDAv4Uk0+cvzn0/3hBAGrxUAF06iUTxC4V4iBoEt000s4RoArAXaE+WiuU+BUCq8BgCvFQfWPSRPGTscQo1wBEDtL3kOAF8WJQCGQsgVOO4pIPqZBNYCIAglAIZAkILUnnoS1gvAgsBbdxiEXIBW6mOB0wCQ0F4AYRA8AGhFsHUZSADcIWjpWSI+d41IAK4QIgCk42gAeP8Q8RoAfnO8DgniELwBdGeBJb4FABeDEFo6gQWgKwswILphD4CcCIKwFAAejAcAa5SNANC8DEYC0FqlB4CmLPAGIEHA4KKWgAsAvGEvABSC4q0s6AHQtAxKCmALAKsNRgGoyoLS9G8FoA1C2wBIfmRbXfy6HMARXojo2IIQUgO8AGjToAQAswBB4O+mANA8AgCez33IILQKACmuaZNgbilsC0AKmN+8FYAk3ALQ0gVCXoelIFqGIct7AJRkUxeEUhAlKf14//TFrRE6B6DkI4srhBIQfBaIAhAm3IJAQnMQrHWdBNNOsQRAE3+CT+6hwjUIPO1rAWAW4La5BEAbnIaI5xDow4fltcuAziXx0pQ4RTgPXGprpd0Ar6PVgCXEasafSO2AYwG4OJPSFN/mpPO1IriFaSmcK4LbQchZ6SywrV0BZACk9jc7tiFG9UEqhKl7zI5viFnT4Pa23SxQa1EALqaO5AD0QKAXKN9Ig0wqgj1ZIL02+0ftaFHT4PLCyaKGoYsCULNBupVZW17Vn7UvzSQAWAeG7veNttzTRwBL/nOVl5UC+HZZgMK3Fk+Gu78EYNqW9ywjsSf446nZMU2xUU/9Pz7MK+QYsF8ZAAAAAElFTkSuQmCC","weapon9_0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACRklEQVR4nO2awW3DMAxFs0lRoAN0gmzSU5EFOkTv2aGX3LpAj52gG3SHnFvI6AdYgaJESRZlxgSIAEps6z3RlgTncNhjD5O4v3v4CWndj6EB6JDXz/OStM26f6tFDB3y8nxckra5EsGNNgXn0kVVcNClAjZdFTlwjQCpKqw5/0WqzEsE4LhaEaYytNBcSX+dn5asFTG8KmpGmxs1gAMoFjFlVfQa7RieJv2+tSrM4VPgkgBOhlYEZHSVUCqAK/NaAS23x+n4OFZAKTRX4qVgmttjqAAtOABS7dqqMBWA9nDBkLUCcLz2oYfjTAWEi31/vAwXQK9rLsCiAuh1TQVo7/9eAijoLmAXsAvYpgB89hTQHV6S0CIA56MzyeYEtKwEuelUOw0OKX+tAG6NH2duI5XLaQXkqiF1jtf3N1U1SRUzrQBpQxUEUAl0lcelWwEUzp2AlAQt/CYE5DofC9DATy2gdBag50KHXcwCIxdCmxfQuhSeRkCNhPj3WgHSb1cTIEmYRcCq8JIArYQWAWajn5NgLWAIvLUA89HvJaG3gKHwu4AOD8MaAdOUf04C2gHVQ8B15GuwVgHorPS6TCvgNPI1WA8JdOcmCeB2eRwgzWngJQElz4LULq/0vp9CQIuElhXfNPA5AZKEFvipBBwqJbiBR2gluIJHaCS4g0eUSnAJj9BIcAePkCRc/v4pjvWAO3hESgLgXMMjOAm5RZAbeEQs4abgEXSbLIG7hEfQN0KpUXcLTyOW4HrUU0FviZuDR9xMyc8ev5ga2aze621oAAAAAElFTkSuQmCC","weapon9_1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACRklEQVR4nO2aMU7EMBBF9yhUnIBmW47AVbaAnhPQUiPtEZDoOAndthwB5IgvDdZ47LEdjzObkUYreTeJ3/MktpU9HPbYwyRubu9+Qlr3Y2gAOuTl+2tJ2mbdv9Uihg55en5Zkra5EsGNNgXn0kVVcNClAjZdFTlwjQCpKqw5/0WqzEsE4LhaEaYytNBcSZ8/PpesFTG8KmpGmxs1gAMoFjFlVfQa7RieJv2+tSrM4VPgkgBOhlYEZHSVUCqAK/NaAS23x/H+YayAUmiuxEvBNLfHUAFacACk2rVVYSoA7eGCIWsF4HjtQw/HmQoIF3t/exougF7XXIBFBdDrmgrQ3v+9BFDQXcAuYBewTQH47CmgO7wkoUUAzkdnks0JaFkJctOpdhocUv5aAdwaP87cRiqX0wrIVUPqHI+vZ1U1SRUzrQBpQxUEUAl0lcelWwEUzp2AlAQt/CYE5DofC9DATy2gdBag50KHXcwCIxdCmxfQuhSeRkCNhPj3WgHSb1cTIEmYRcCq8JIArYQWAWajn5NgLWAIvLUA89HvJaG3gKHwu4AOD8MaAdOUf04C2gHVQ8Bl5GuwVgHorPS6TCvgOPI1WA8JdOcmCeB2eRwgzWngJQElz4LULq/0vp9CQIuElhXfNPA5AZKEFvipBBwqJbiBR2gluIJHaCS4g0eUSnAJj9BIcAePkCSc/v4pjvWAO3hESgLgXMMjOAm5RZAbeEQs4argEXSbLIG7hEfQN0KpUXcLTyOW4HrUU0FviauDR1xNyc8evzwMzFwBl/k7AAAAAElFTkSuQmCC","weapon9_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACdElEQVR4nO2awU0DMRBF0wUNoNTAiWsOlEARnCiDAz3QRhTKSAOckWgA5IgvTazx2GN7d+zZjDRCMXF2/5tvrx1nt7vFLUzi7v7hN6T1fawaEB3y/PN9SdpmfX+LRSw65OHl/ZK0zRUIrtpUOJcuXMGJLgUwtStywjUAJFdY67yKlM1LAKBfLQhTGFrRnKVfP46XrAWxuitqqs1VDcIhKAYxpCt6VTsWT5P+v9UV5uJTwiUAHAwtCMDoCqEUAGfzWgAtw2P/+LwugFLRnMVLhWmGx6oAtMIhINWudYUpALSHC4asBYD+2kkP/UwBhIudjm+rA6DXNQeQc0B47xIAhnBAadUpoB4AqNApAPR2gAsA+LtJAPhMOo9sCkDo//T5dQWhB4Du4iUItYsg9AcAupqcCoAWQvwZAECdMJz9tQC4NX7qOwQKgELI5bAApDU+1zcGQCHknDQNAGkjxQGIJ0Yu3QOgIqcHkBsCWvFTAEjddA5AifihAeSeAtxjMBY/9VOgZiEUi59+HaBdCucsPTyAWhe0bIak9y4GQIJQA4CbNFsBLCpeAlCzJ6CvNQDMqp+DsCSAMzlRNqu+JQAINK9+Lwi1Q8C8+jcAGQClEGqHwBD2z0FAu3RYUjMJrnYI0goANysdl2kB7Nc8BusBge7cJADcLi81+3MOMBUvASiZC1K7vNJxPwSAFggtK75hxOcASBBaxA8FYFcJwY14hBaCK/EIDQR34hGlEFyKR2gguBOPkCAc/n8pjvWAO/GIFASIcy0ewUHILYLciEfEEDYlHkG3yZJwl+IR9DwgVXW34mnEEFxXPRV0SGxOPGIzlh89/gCtBdJNW+X+EAAAAABJRU5ErkJggg==","weapon9_3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACk0lEQVR4nO2aMW7DMAxFc5iOHQIU6D26de7QIxTde6MAXXqJjr1CV5/AhYx+gCEoSpQdUZJNgAjgQLb+45clRTmdjjjCJc53D3NI735UDYgOOU+fS9Jr3v27WXDRIafvtyXptaFASNWmwqUcwhWS6FwAXbsiJdwCQHOFt86riNk8BwDalYJwhWEVLVn69+t5yVIQ1V1RUm2pahB++XhckoNo0hVbVZuLp0m/X+sKd/Ex4RoACYYVBGBsCiEXgGTzkOE7K4A1w+P96b4ugFS1Q4ZOSRanmQMixxVVAaSESxlrk4IgucIVAK6HB/IKWwCgfS6AkPS5rgDQgdoA6HPdAXg4gD7XFYB1/G8FABCk98ABoBcA+NwlANyTvkd2BSC0/3l5vYKwBYDNxWsQShdBaA8AdDXZFQArBH4PAKBOaM7+VgDSGj/2GwIFQCGkslkA2hpfassBUAgpJ3UDQNtISQD4i1HK4QFQkd0DSA0Bq/guAMQ6nQKQI75pAKlZQJoGufiuZ4GShRAX3/06AB3JXQpzS8cE477NAeAQaGe22gzRe2ribwpAg2B1wdm4HXavfgqA1QUcmAagmeqnIMRcIEEoAeBefSsAbSjkAmiu+lYIMRfkAODim6i+FUDMBRYArnO/FUCuC1IALNV3AaBBwHV6WFIKAOLnmsdgawGgs5NyXGaZBS61j8G2gEB3bhoAaZcniafZjHgNQM4mKbbLk156c+Svde4A1kCw7vaaq34OAA1CyVa3SQCnQgjDiEdYIQwlHmGBMJx4RC6EIcUjLBCGE4/QIEz//xTHemA48YgYBIgbWjxCgqCJHko8gkPYlXgE3SZrwocUj6DnAbGqDyueBocwdNVjQYfE7sQjdmP51uMPnUmTsT4qpJQAAAAASUVORK5CYII=","weapon9_4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADHUlEQVR4nO2aTU4DMQyFcxKk3oIFq94FiRVrrsINWLDnFuxZdQvLngCUqpaejO3YmUySTmvJQkyVmbzPL3+dpnSLWwyJ3d3Db87R/egaJDrn8fh7Srw2un+rBRed8/D5ekq8NhWI5++fRR2Rqo3CpZzGFVl8LQBJtBfAFK4g8ZiediXhEQCWK9YncA6PcM3mHgDUrhbE6jAsAFHRkqU/3r9OWQuiuytqqi1VjYS/PL6dkoOYxhV4s1bV5uIx8fOlrpA0hMWjgFbCLQASjCgIgoH9roLAd2q1Ns+ZP4sCWDI89vdP//ocgkCN8yQo3Sxa7Zz5PpLFMT0gPK7gfab/VwFQEi6l1qYEQXKFB0DW4XYBb4iNJfFEmFc4AoDaewHkxOd6ALhdIAHQXJCvUQd6A8DnegC4XMBFegGMcAA+lwPQdBQheBouHf+tABAEaR6wdBSHgmQdzQWXBsA1D/QEQH+nApDYMliaA2oB4C6tNYBFq0AvAHx9bgWAri3aCHEILQFIGxTcTU4DACFYu8EIBGlscie0sj/ve1h8cp4IOQBpj6+1RwAIoZQeALz/VQASnKc9AKw9vtSWA0AIJSd5AKQl3wdobogC0NppAPjEKGUEQLPoCQBFXjyA0hCIir8IAFqnSwA84qcGUFoFtC0qim+5CgwBEN0IcfGt9gHDAFBHvFthbmlNMN13OgAcAnam1WEI72mJXxWABSHqgl3wODy8+iUAURdwYBaAaapfgqC5QIJQA2B49aMArKHgBTBd9aMQNBd4AHDxU1Q/CkBzQQTA0LU/CsDrghKASPWHALAg7OCbmP35ZUktABJ/dLwG6yreAkCdPRivyyKrwIvzNVh3ABYEPLlZAKRTniQecxrxFgDPIUk75UmT3lH5ad1wAEsgRE9701XfA8CCUHPUnRJAqoSwGfEUUQi9xec+rKMcIgKht/guAFIAQm/xmOsoh4hA6DXmuzmAwoJwOP+IgfYDPSa87gCSAYHEXeRsHw0JgiV6U+IpOISrEk+Bx2RL+CbFU+D7AK3qmxWPwSFsuupa4JC4OvEUV2P52eMP2+day4ExQAcAAAAASUVORK5CYII=","legend0":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADFElEQVR4nO2asW1cMQyGbwyPkMKZIGU6A+5dZIJMkNJAZnDlCTyJGwMe4AZImREuYMHgN0FKFEmdHgwRIHyWj/zJ7+nppHc+nbZt27YtYTe3Xy+razitqoNEH9+eLqshTKvj/PrLTMiiX37cpYUz8ZV1fDBq3gLAot9//0wLZ65eZR0fjJtH10SzwpmrV1mHaXIGSNGMcObqVdbRtFkAslfvagB6oiuKr6pj2DYAIfzn8r6k+Io6ho1FVwOoqmPYKoSPkmPYUHRl8VV1DJsmzKL0t2zxmRyjdZQCoHH+GS3+2jnSzWvC/ProOaYCaIkfJUcpAL7fUNgSP0qOcgC8+LDoy99nVfwoOcoAUHJNmMa0lXik+JEco3VMBcCC3um7IsdUAKMr+DVy0O/TAbC4LJ7el8mB8VU5wgBoUUFhFNW2oPw+/l3G93LI+KocKQDsUphe81MjWSAWj/EyB8VrV1gCyOYIGQqjSwCe5tFl8d7moznKATAEKkIKewAgxFZ8VY6Q8ZRqiWvk5QKYia/KkQKgQbDIeyF646typAFIECg+8vmtxfd2bRU5SgDwN0Qkrn1j5M0h40efA0RylALIFr8iRwkA2nk9wuOsSPGYg+Ijj8IiOUoASOfVN5oDV+/ZOTaAKAB0Pmfz7g+Pnl6X8TNzlADwkI94Nt6TIw1hFgC5emureoWnIVQAwGLkGD7EmAEg/elgAeDiPY7N4tiN8ijbG485rPenZ4HVPIvIb3ct50JwTDaPEDzxPK7pSQjhWdCa/lqhXgBW8/go++H+23/neByznJstmQUIgHdeWQBW8wxAg0CxNBZtPjwLepsghIDP4i0AreYRgISATWDDqNkCMOUWkABwU1IBgItu3QKoeQgAvRnQu/+15nsAejOAxyjvMIBRCJlF0Gp+ZBG0AHDuEIAehAgADYLVvBdAr3n0aRBwSspD0xkOLXh4wS8z5WGrF6/ls+791AzwQhjdybG3doGeeGsHWA6gByFyFjhPOgxd7f8FK06DM3wqAITQuy9X+dTmEcJRfXrz27Zt27btE9k/nR7YRVmC0aQAAAAASUVORK5CYII=","legend1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACWElEQVR4nO2asVEEMQxFtwt6ICMgog6ogIweSIgpgIgSKIQCiIiIIaCBY7QzmhFC1tperS1j/RnN3dzu+fTf2rLXe8sS6qOz86sTRO88ugiMP729rzEdBDR/8/yyxlQQ6JVHAFNBSAG4uL33CeDj9cEsKWoe4vN0WsNtLwDzVgC4eQmAKwhonkZtW5L5FABXEBajIVAKwFU92AsgZV4D4K4X1EozvwVgeAi4zN0DAGLY5TIkDebwdQsAjHvJPLbR20+RMHEsZmAW3tcCGAoCJv349f0LwJ4eMAwEav4IAK4hcPNHAegKIaei55rPASBBgLZd9QQpwaMBuIJAK34pAPxuCQA4D8MFgIUseqQEt8zDaw4A2mbu4qg5IJocmtPM06KmASg1zXNo415IIsc8haD1AM0IN919tig1T4ta7mowZZrWny7mNQgaAEw6ZzWYmhm4eTjmBgAtYCnzfLs8BUwy7ubKU9EbIV7M6LTGj2FPKAHQ3LyUtBbaNJiqF9LUmorm5rUrI43ZlElp85UaygXc1Twfi7xbaguiLQDuNDUAbRqbHgAtSBQCLXQ5xczdjQ5KMs8T1m6KSqO33z/aMsbP1W5IaPW/vL5bw6VpFDVfepWk8+AzNG7x7LGJLLsmBTBED7BWAAgAgxVBaw1ZBC1lOQS0XWca9i52KGpAABisCFpvLkYRjCEQAJoCgH2Jo9quUssiiBszR7RdrVZFUNqms/6NKsUQCAAxC4y1ErTUcLvBlsp5pvivIUgAhngiZKUAMDuARfhjJRqfwjyKP0OcYgaQ5MX4D1znrRyVQmM+AAAAAElFTkSuQmCC","legend2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADXklEQVR4nO2aQW4UQQxF6zrZsOAgLNlxCHbcAVbsuAZ7NsApRuIMyQ0S1QhLX1+2y66ednV6YsmK0plu+b9y2a6etPZmb7bEHt69f+6+Oo5SE9HdH5/+Xh2vrY5vN2PR3S+/vlwdr50KhLbaKFzzw2VFDyp7jyY6CgBByDOWgZBgop/XhGczQBzFL9keWlCeaG3FteARgFxj4fg5uXfZ9hgJt9Lc+hsG//vPj6trELXtsKRoIgBvtSPiOehv3z9f3RLuQSgpmviwkaioeKs+jGrCx08fVABWVmga0uKtInYL8dmi6GWB9TnUMA0gKmxGfFR4FoJki5UVYfFf//1UH1a98lkIHLP8vguAzBa5FYARBI656whnAd+IN1srvwKAiOw/IwDCWaABsLJAAqgGgB0hCiCUBSzk6AD6Tw2ApWMIIXIjA8BpLgsg0tIs8X2AsmYDT8dwK2ipY2XBFgBYP6oAhOpABQDsMriVIo4j9C4AGrXBUQ1gABEBGBg+K+Ii3gOwqQvMAuBTneW8MpwJKHDkGgC5tmkQYghRAJ5r9yOAGQi7AkAIXquLQLDuZQAZCKP059jT4lvwRBjZBlYx1AAgBK8OjABw/FMAGpynIwA0GF43sAAgBCujIgDalvcBVjZEAUTaogfAa5EZADezDIDoTDACYEG4KwA8978KANEDkifcEn9oAFoXmAWA7Wy2C5QCwBWKdoKR+C1zwFIADMIbhKLiRaCIPwwA3gYWCGsUzojn53rH5ZsD8CBwHeBgrUyIpr0mvnT1RwAYggWAIWgFT9vrEfElADwInAWYptbhiFsdA2DhS4rfXgDwoKK97UEAWPyWrn4UglaoGAAPTgwAxS1rfVsBSD2wAHC2aACW9v4sAE5pBIAQRgAyq78EgAdBrntZEAUg4vF5hxDvAZBgJTjrhcZoC3DqXwZfg5UD8CBYM4B2auT+PpoDlojvojIAtLZotUI+5WlF79H4HnHp6m+FkH3ru2z1twDwIMwcdQ8JoE1CqBTfR+59CUxAqBRfAqAlIVSKR9+XQAJC5Z4vywCxDISKglcOoA0gXP7/E4PMA6+m2mfNgiDiTi1eTIPgiT6VeDGGcFfixfCY7Ak/pXgxfBdorfppxaMxhFOvumW4Je5OvNjdpPzR7QVvaRDJNIzJpQAAAABJRU5ErkJggg==","legend3":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC0klEQVR4nO2aMW7DMAxFfZMCXTt1a+fOBTr3Bj1DD9Cta+6QC/Qk7dCpSxdfIoUCsCA+KIqyZZG2Q4AIHDgK/wtFWVSGwdGur+5PyT1jcLMk/Pj2efbdQSDxL0/vZ98NBEp5+uUJAIewWRBcuASAIGwyGyTxEoBwU+Lr43VWEJjy6A+3z2fXICCIbmCS+DkANOEWANKUSK/jz2n57CDx3Gs+bxFvAYDZkMSTd8mEKRlgFV8DIDkH8Hv47pcJNfeT+NYZIAHoBsEqfGBFjwJrBQDTnwCEgICFiQerQeBCSuI1AK4QKDAeBF2nX5auSwA0ECUA9D2u4nkgeE2pLgFI75cgoHjpO93EWwHkMoDXgNUAsBSkWgClKSABCCE+Nx8RiAaAhEt7A15gVwlAywKcAhoAhEDjus9/bUmyAOCpXwLAIaRXtwKIEHIZYKkBpRWAL6V0v7t4hDB3FdAgSABCiCej4HigPMhWAKSxvbX/Gy9GCKQ1gHDiJUMgFgC5IsgFr7JhWgJAaW0BUGtp7PaKKq1mN9gaQAhrtQx665hsrYqgt47JNnc3uBsAu58Cuy2Cpd3gBUBkAJbAagBIbgXg1hgpPZ6WANDWdioAPIdYTLD0xdiokALQAPDAawFgqzxMewxB0DX3Y+agE88BpMYHCk9HdyFa4zkQOUjaZ3LjoHDykAA0MNL7vJfIxeF90rF9mN7gVPGjcNorCQ0nvgZA6T6pq7xbACRqFQBaQFi1+AEaodytEKzicfwwAIbMei9BwT7/KLTRtc+hdxE3TmwuSgFj+3wUzvkkkGF+6VaG4u5uHlWRCVLfCBc2Ljq9lgBszrjwpQGkGrPEuLOMV/slAdAK03rc2cYzYOrfcUuG7fZQIC5T4AKgH4CQ1qsIhrPc02H3x1sPq9k1ese6iOUA4K5vsxCsADYLwQIg3D6/peFeHwG4/v21l2kNk00LlyzK8vcH5q34O9un3EgAAAAASUVORK5CYII=","legend4":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADZklEQVR4nO2azY0UMRCFJ49Jghi4EQgJcCeFzYATJ+5kg5A4I3HZBBoZVNLjUb92u38kWyrtzk5P2e9zVbm6Zx+PNdZYY401/o7nm3fb2WuYPUyN7Y3Xbdvwgl/fP5eBzIDYfI76FR+s8Z8L2ptyQRNfASATfP32Y3ix7Lf5RL9V/6zNBCAXini0zATaYkeG+Pvw6csfE7/mLjqaXn5u29v3H3MAxJpwbzL8jDgXAKMQWLxYZjdZSxM/BECbjCfQAPRCsMQzAFybtS4WLz9TADTjsPLEI4SKWeIjCLyuEoAIgjjy6FoAquaJtwBo69LW6EZkBkDknEG0z1bEZawKILX7ewDAcJTQbz/b+70Amg9+PRWACOgB0IomRgPmZhUA+7gsABQvpvnAFIlE42fFv3YEZgBgdJYA8AQVAJwSVsX2dpXrCF+TAcC1yetp/qsD2HU1R3sC0I4uFo3GaZUBgJGDR7ErHiHwGR7lVw+ASDgDYHiar3Ytim8Whr4lnpsZL8f43sFb5CwAWgHm+4ghAJwSlvhqFPQAYAi8lq4o8Lo5rUAeBQDn1wB4aYinTBgFUfhrk1sAMmkg7/WIz6yB0yB1DHoLkAKDhYb/pl0TLT4LwPIfzZ8CEC0Ez9OKeeLxdQZCdV6t6XLT4Kn07lWL8t6DkimEvTdQGBFhIczsyJ7i5TY7mtfa1azwdC/QGw2ZgmcBQAjWCVGNgi7hVjRkQWDBqgLQiqbMXRGfDvceEFkIUeNiibdyvyJ+aNcjED01AaOBIVjiq7te7vmPAMDRICC0FlYT3lPwLgfASgutEeoVfgsAWlpwhzdyzh8CYA8I2hOgkV0/VHwEIHNa4KIFQFakB+p0AE/lKZIGJAtA6+/R/6UBWJGBxgA8aAjPqhWXA9DO96gYYvHzUqX5YqG3B4BnPgtmuy0AMS+cm0XFT3sIewsAXjRUAeDvlwTAEKJnfRUAUihP3/0Igvwdb3JGjX1dHoDsfFQEMxEgOy8pcAqAtogKgOwpkE0BiYBbpcCeAE6PgF4AkVUA4LWXBoAQsMnpBcBfcPTcCLXomQ5A6/VnWwaANE9TAezxkKTHEIIGQPtfhikQegFYX6hmDGtBlP9TImABuBGAaYMB7NH2VoyfJxwO4AHfGJ1tp4hfY4011lhjjfuP34wmlnU4DdzBAAAAAElFTkSuQmCC","legend5":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACd0lEQVR4nO2Zy00EMQyGpxluHJC4gUQD3PbMiSrogA6oY2/0QA9IiEYWBckrj9dOnMR5zI4tWazYWcf/l9iZySyLm1vSbm/uTsFH56Ex81xDsNP38d9nBgG54VxNgkLA38832+CGRvOEXKvyxEFxYBx8NAg661KeRYHprOPAM6wGKjyWZ1aOWHwMQPDXh8fzSujtnHgpTzUEKj7mIP7n/aBy62u1KyALAldPXOBc8TFREtjwN+UchNSEVQMoEd8KAAfBFAAXuKbuAUTLntANgHSd5LkAcmMPBfBxeBY9fI/LxgIAHaMbAGn2YwCCawCcvl6KAWAImwQQxJcCwL/tAgAGjHkzAIqxNw0AQ5gWwPmahGgOQKz+VQAYEN16gLj9KUDg36YA4HrWitdAaAdAAYECWM00s4w14+TuBE0B0I6cKoGV0PCZiEutNKnUhgMACKkmeDHrSKTYA9C10wJI9QAWABGZbIIjVgAVLz2ZheTo/6RtMAeAZhz6dNgUALcCYjNTC6BkFVAI8wPIuA+IjTdkBWhvhFgAaBfIfRbIuRcwAaA9pZFqk7sV5u4CIY/ScUwBWJ78tjwRugBr1QNKzwClM0GtgNrV5gBqANBgkLxFD7A+FebGiWlRAcAzgb+z6AFaEaVO9eCekAQAP0peVGglIizHbhG3yEIyh/unlU+VYGsLYqHmdwsAhOMGODqvbuYl4AAcgDdBb4J7LwEHsBUA4SHCOqY3QW+CGyqBFtYTQDhsbRG3ynoBgNNm67jV1qMJcq/dLeNXWc8mOJVwMO8Be90FRh6KDjfupYvkVwlBAlD0EnOL5gAcgP6d/1UCWPa+C7hNan9D2ZkDvZr+HQAAAABJRU5ErkJggg==","legend6":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACe0lEQVR4nOWbMU4EMQxFcxO0NS1wBcQBOAxXoaSn5QzU3ICChpILLDKS0ceyPclMQhLnSxELuxrlv3jyM9mQ0iQ6Xdycrda7b81FJr/ez2YLDUEz//H0+aeFhWCNvASAEMKA8MqeDNP79PP2+v63haoEDwC/502MVarh9fmhC80c8/g79ZOb9v4uIHzBpk4NWQC8v1sAdiUGEu0BogQA3fseAJ4k+XNFHRmtAiSELfPTAkgFk6B3/zOAXeZ7KycGQwNIGQshrAI2ac0Rvb0UC6PLWwnKFSB/nhdGUwJA8y+Pb+bMjhAw4hDc9Oa5IQQJgJfC0ux05hMAQPNXl3c/jSFoxqc0K6WNPpuXEEIZT4p5GmENAEMIYzwZ5inaNPOhAXDZMwANwh7zdM12vT8obfTJqHwYO2J+WABb972EsNc8tnZudih30jv6WD6c8eSUvjXphQLwH5FHa4U2vT+oEvMMoHefqwrNU0lvlX4oANaCp1beDy2r9LW8D1/6OXkfCkBu5PXahm8qzTy2mnk/nKz7Ho3j61Bln5z7nhYpS836mPe8pbWMecx7HnkNQO8+V5W2sYkzvLzvpwdAhvi1t7GJAMLkPcdZcvb0w+a9dlhpy7yE0NtDFeG3tTnmQ5Q+SgOwjHmZ99SW2eCQk572WLvE6Ft5L5/vpzRvbS7m5P0yz/fh816qJPLCAfBKf8RJD5fph5Vb+iOZrwZgtrzXlumHLjhr3lepAK30Z8n7KiOvnb3X8n6E0q+uk3N0XQOxBADe32MQIfM+OaOPIy7P6oZSDoApDyPnKgcAVkHv/jaRNQfw6IeuANZJnMHH0g9vnsVmp/0nhFqKNurfN5/lwH05jB4AAAAASUVORK5CYII=","legend7":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACh0lEQVR4nO2Zy0kFQRBFXzrixhQMQDCAtzABwaWRiEtTcCm4FXFtHK4MQGnxwqVeVU9/Zvo3faFAnOmZvqeqf/MOh6mpzXR2fvGTG7U9JMt1/vvrIzu6hBBq/vP5djG6hLAmgKoQ3Mtj28SUfiiAKhDw4th2WwE43lyVA6B1ILStBSB29q8KAFqzAiaAf2PH60tvNAUgRRPABDABnJhH53cLoNtVIEUTwAg7wRxtAaAb89Cap8HuzEMhEIY1DwGCM5ISXZuHdvk9cEm8IUo5cncvbUc4dMalSgBwc8+az1tVswJoqzsMgJzZvvvVIWb7u0Y0BSHVfMxBqPpvBGubzwXQBITcss8FUB1CCwCqQmgFQLVD0wSQAADHXAuAu9YFAGxIYs1zO8tIbHXwc4uZd528e3k9gcAZ1sy/vz39hTSK6w+P914IskLQzvWlyGTIhiUAmWGAkOYlBDaP0ABpFcIANocgs80AtAzjms887+8ZAENgsBKOBFAUAgPQTMKoZV6GBSEEDswXmRB5DvBBQJmGmOfMSbN4jgYGbYqZtyBo41wC8K0asnxDAOBeroQi5mMBAIIGAKblc6R5C0AV8xoEa6ZfqgKevLTVQDNfHMC35+OitQowAGfOgsAAtPGPCuH/8XLYxI8nSyuBBMAQOPPub5l9tHX3aACqm4fQEQ2CBkDuBWTmGYCWfX5nUwodBi64AqylT0JIKXnXfjvHikKqAON6CQDuyTHfJAAXWwPgCbY4CGtCDAUgI2e2L14BhwgAOOUNB+AQACEUQBNrfap8EEIAdG0esiAsARjCPKRB8GV9KPMQIDhzFoDiHzhLC+Y0AENm3ZKEsCvzEA+J3ZmHhh7vvegXRiinBuhVu2wAAAAASUVORK5CYII=","legend8":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADR0lEQVR4nO2bO24bQQyGdRT3aQy4CtIEvoWDIH3qXCdFDpHKZ/AtXKTyGRRQMAOK5msocma1MQECQryz5P8tZ4azUg6Hd3u3Ifvz+P1YcZ/bmw9H8Ip7TTeAgJ4ZD8KPz79O3gGh6iG5QbhHxlHxMKYaQjavkkCRoFj61KsgZPJxb5gNKI2lgqlTGKlEu8RHBnuBpadteQZCthqHbpgN/vLz28kt8fT6UQhwbTkAKi56nea/v967T56P8SDQimoTPwLAghABcHx6CEHg08gTP2U7xKSw1EHwKAQteQqBj4+IbwfAhXuuQbAE0F1iZNxU8RYASBQ///j08Z8Q+GwJgb/j9SOL6BQAXLxXASCEAqBPFIVKwnkccy0R1pGWs4YkPjIFqCiaIIchCY8CQD9NHfjccdaoAMDH0r/Rss8COPNKCFpikSlAV3MuCsuez/sSAJUQIgAwaAQAPQhdBMAS//RwFr9FPDgPKomn9+FiKIRqABdXwah4CkECoAnx1oBlVUATwoDWU/cAqAJI07MZADwZLeBZ86MEDi1irxCqAaSngQdA2wWyALqmQLoKNADeNqgFFQWwazcLgAaMAgCXjrU8eUwu3Q0K5V4yDbQFMNIIWQCoECq+DEBFFUTLPwPAa4R2AQAdE5fuK7XC+O8vr+eEEISONaAKgNYNonMA/NjMr1kGwPIOAPR67lMaoa0AkPJa1glqU2G3AKSEefAsAEm4ByCzC7Qch6UkogAOyryW/BIAkWq6CEIURKSkv9x9fuNuB6kA4DtJiXgLQgQE7wW6ALQJ9yDQ7wEkCN68BsH4tlgCYIonr9dbhVsQ3rTBgwBoFUhfbvCzg9Y4TRHPIeAXH56PTgP+HkHqEpcI54lL21p0N6D3sdaATYi1jD+R0QbHA3B1JpUpPc1J11uL4C7MKmFtEdwdBM2ivcBubbMAYPuZEUcDMCv+csP1QVoIYfdYnd8U87rB3VtHLwAHpLoMm60aAJ4Qa7NsNA1ABoL0gqQn60KTFsGKKqjNstE6usGrBbCpZmiWjb4g3ZV5r7yGv9a+NpMA8N8O7xaA9vRH/yPF1VoUwH9XBdIvyFfn2Wr07S8CWPbKe5WhWPrbodU5LbFZT/0v/GuowY7+G2EAAAAASUVORK5CYII=","legend9":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADRUlEQVR4nO2bzYkcQQyFJxMfHMcefHAsTsGwSTgQgy97cAjOoU8+OgDfGtbUgkDI+nmqknq62SkQM+z2tPS+lqpUNczt9hiPcbfx4ePT67COe0qr9FEyRlD739c3qwqQ31Pa6SBQsJ8+fykJju735/v/VuWjdFwCwPbrWws1nqojwNUUbRNfAcCalBBD72+JnwZA4rnNircmJcSQwFsAcBDcUYV4Da5lBMHyHYkvA0CO0NT0nnwGAEGwsqEdgOYMqV0vrbMAtGzgfjzx5QBWa3oFgMyGQ8VzCPcEQHYpAOMzFMiMWeIvAWBc//Lz95JJCJcCMAIYpgmj/0XGIUj/h4rPAKC0H0GvAuAQUABtmx8EAKW9FGABIEiRab5PB8Cq+WiS0/4eibcAnFK8N8kNANbnsgAuIZ5m8/H+6/OPt/fjVZpV94cDqH7yHACVgAaAQ0AA8Ewpg9CR9nI9H68WgMi/FC/3Da3iLQBIzfNW1oKA+LcAlECYAYB0frKT4/eaAaCJj7bRdwOgNTJaJqANlyWebGlSrAZgNTI8lXe25780AG8H5wHIQOA7zFMDiJYxCQCBQMLQDIAhyHZ0tQSQZUwDEEHIAtjFcRr0xFcBZLbO1qZGg8DFowD4arNbKwM5ifpvDwCa+igIT2AWgNxctZVAJgu8EqBAZW+g7RQjAPJIrnQS1LIGhWAB0MQPk+lfPgnOAKBDDbp+E2f4HgT0ya8CSIvPAuBPX2tFvUYIFX9aAFycFoQHISP+sgA8CKviWwEgEPhqEQVhbYdXxEfL5JJ4BMIsgA08ELm7+AhCVnz2SOwU4j0IqwC8Q9FTidcg8PdRE/LifBO0GV+MnE58BoB88rLF5rYBX4wcMuNnAMhyQFJfWpQBw2SbbYlvBTCCyABAxHslYUHwxB+aAdpkOFP7WbsEAL4n2MUpzKxFwu82CSIAvGurzQIwus1DACDiVwAgZUJZw8WXAfDEdQPg4jzj54jaWUMbAJ5+1SWA1jb5ldeXZAAqHrm+Qzz3y5fqMgCeKCvIaMLsnNXbVgMpKgqSp2XW2pe02cEhIIHOrv/HKZoYss5mP7+LU6H6SBvHasDWrP1uxgPAewdwa/rp7GM8Rm78A1IiZQ72OjnFAAAAAElFTkSuQmCC"};
/* UNITY_ART_END */
const C=['#c8773a','#7c8aa0','#4f7cc0','#d9a81e','#9a5bd6'];
const NM=['銅','鐵','鋼','金','秘銀'];
const TY=['刃','柄','盾'];
const PR=[30,55,90,140,210],OP=[60,110,180,280,420],DP=[25,50,90,150,240];
let MPR=200,FIREP=500,UPGP=500,BLIZZP=750,LIFEP=3000,gw=null;
const DEF={PR:PR.slice(),OP:OP.slice(),DP:DP.slice(),MPR:200,FIREP:500,UPGP:500,BLIZZP:750,LIFEP:3000};

const COMBO=["000","001","002","011","012","022","111","112","122","222"];
const WN=['利爪','大劍','盾刃','長矛','盔甲','大錘','長棍','鏟子','大斧','大盾'];
const MUL=[1,1,1,1,1,1,1,1,1,1];

/* Gemini 武器圖示 */
const WP_PAL=[
  {m:"#e8a87c",dk:"#6b3a1e",hi:"#ffd1b3",gem:"#d9663b",fl:"#ff9d66"},
  {m:"#cbd5e1",dk:"#334155",hi:"#f8fafc",gem:"#94a3b8",fl:"#64748b"},
  {m:"#93c5fd",dk:"#1e3a8a",hi:"#eff6ff",gem:"#38bdf8",fl:"#2563eb"},
  {m:"#fde047",dk:"#713f12",hi:"#fef9c3",gem:"#ef4444",fl:"#eab308"},
  {m:"#e9d5ff",dk:"#4c1d95",hi:"#faf5ff",gem:"#c084fc",fl:"#a855f7"}
];
function getWeaponSVG(c,t){
  t=Math.max(0,Math.min(4,t||0));
  const p=WP_PAL[t];
  const gl=t===4?`filter="drop-shadow(0 0 2px ${p.gem})"`:"";
  const deco=t>=3?`<polygon points="12,12 13.5,14 12,16 10.5,14" fill="${p.gem}" stroke="${p.hi}" stroke-width="0.3"/>`:"";
  switch(c){
    case 0:
      return `<g ${gl}>
      <path d="M5,18 C4,13 5,6 9,2 C10,7 9.5,13 9,18 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.8"/>
      <path d="M10.5,18 C10,12 11,5 15,1 C16,6.5 14.8,12 13.8,18 Z" fill="${p.hi}" stroke="${p.dk}" stroke-width="0.8"/>
      <path d="M15,18 C15.5,12 17,7 21,3 C21,8.5 19.5,13 17.5,18 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.8"/>
      <path d="M4,17.5 L20,17.5 C21,17.5 21,22 20,22 L4,22 C3,22 3,17.5 4,17.5 Z" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.6"/>
      <line x1="6.5" y1="18" x2="6.5" y2="21.5" stroke="${p.gem}" stroke-width="0.8"/>
      <line x1="12" y1="18" x2="12" y2="21.5" stroke="${p.gem}" stroke-width="0.8"/>
      <line x1="17.5" y1="18" x2="17.5" y2="21.5" stroke="${p.gem}" stroke-width="0.8"/>
      ${t>=2?`<polygon points="12,8 13.5,11 12,13 10.5,11" fill="${p.gem}"/>`:''}
      </g>`;
    case 1:
      return `<g ${gl}>
      <path d="M12,1.5 L15,5 L14.2,15.5 L9.8,15.5 L9,5 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.8"/>
      <path d="M12,1.5 L14.2,5 L13.6,15.5 L12,15.5 Z" fill="${p.hi}" opacity="0.65"/>
      <line x1="12" y1="2" x2="12" y2="15.5" stroke="${p.dk}" stroke-width="0.6"/>
      <path d="${t>=3?'M6,14.5 L12,16 L18,14.5 L17,17.5 L12,16.8 L7,17.5 Z':'M6.5,15.5 L17.5,15.5 L16.5,17.5 L7.5,17.5 Z'}" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.5"/>
      <rect x="11" y="17.5" width="2" height="4" fill="${p.dk}" rx="0.5"/>
      <circle cx="12" cy="22" r="1.3" fill="${p.m}" stroke="${p.dk}" stroke-width="0.5"/>
      ${deco}</g>`;
    case 2:
      return `<g ${gl}>
      <circle cx="12" cy="12" r="9.5" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.5"/>
      <polygon points="12,2 14,5 12,6" fill="${p.hi}"/>
      <polygon points="19,5 19,8 17,7" fill="${p.m}"/>
      <polygon points="22,12 19,14 18,12" fill="${p.hi}"/>
      <polygon points="19,19 16,19 17,17" fill="${p.m}"/>
      <polygon points="12,22 10,19 12,18" fill="${p.hi}"/>
      <polygon points="5,19 5,16 7,17" fill="${p.m}"/>
      <polygon points="2,12 5,10 6,12" fill="${p.hi}"/>
      <polygon points="5,5 8,5 7,7" fill="${p.m}"/>
      <circle cx="12" cy="12" r="6.2" fill="${p.m}" stroke="${p.dk}" stroke-width="0.8"/>
      <circle cx="12" cy="12" r="3.2" fill="${p.gem}" stroke="${p.hi}" stroke-width="0.6"/>
      <circle cx="12" cy="12" r="1.2" fill="${p.hi}"/>
      </g>`;
    case 3:
      return `<g ${gl}>
      <line x1="12" y1="7" x2="12" y2="23" stroke="${p.dk}" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="12" y1="7" x2="12" y2="23" stroke="${p.m}" stroke-width="1"/>
      <path d="M12,1.2 L15.5,7.5 L12,9 L8.5,7.5 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.7"/>
      <path d="M12,1.2 L15.5,7.5 L12,8.5 Z" fill="${p.hi}" opacity="0.6"/>
      <rect x="10.2" y="8.5" width="3.6" height="2" fill="${p.gem}" rx="0.5"/>
      <path d="M9.5,12.5 L12,14.5 L14.5,12.5" fill="none" stroke="${p.dk}" stroke-width="0.9"/>
      ${t>=2?`<polygon points="12,4.5 13.5,6.5 12,7.5 10.5,6.5" fill="${p.gem}"/>`:''}
      </g>`;
    case 4:
      return `<g ${gl}>
      <path d="M6,3.5 Q12,7 18,3.5 L20,11 L18.5,21.5 L5.5,21.5 L4,11 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.9"/>
      <path d="M8,4.5 Q12,7.5 16,4.5 L17.5,11 L12,15 L6.5,11 Z" fill="${p.hi}" opacity="0.45"/>
      <circle cx="4.5" cy="6.5" r="2.8" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.6"/>
      <circle cx="19.5" cy="6.5" r="2.8" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.6"/>
      <path d="M7,16 Q12,18.5 17,16" fill="none" stroke="${p.dk}" stroke-width="1.1"/>
      <path d="M8,19 Q12,21.5 16,19" fill="none" stroke="${p.dk}" stroke-width="1.1"/>
      ${t>=2?`<polygon points="12,8.5 13.8,11 12,13 10.2,11" fill="${p.gem}" stroke="${p.hi}" stroke-width="0.4"/>`:''}
      </g>`;
    case 5:
      return `<g ${gl}>
      <line x1="12" y1="10" x2="12" y2="23" stroke="${p.dk}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="12" y1="11" x2="12" y2="23" stroke="${p.m}" stroke-width="1.2"/>
      <rect x="3.5" y="3.5" width="17" height="8" rx="1.8" fill="${p.m}" stroke="${p.dk}" stroke-width="0.9"/>
      <rect x="5" y="4.5" width="14" height="3" fill="${p.hi}" opacity="0.5"/>
      <rect x="10.2" y="3.2" width="3.6" height="8.6" fill="${p.dk}" rx="0.5"/>
      <line x1="4.5" y1="7.5" x2="19.5" y2="7.5" stroke="${p.dk}" stroke-width="0.6"/>
      ${t>=2?`<polygon points="12,5.5 13.5,7.5 12,9.5 10.5,7.5" fill="${p.gem}"/>`:''}
      </g>`;
    case 6:
      return `<g ${gl}>
      <line x1="19.5" y1="3" x2="4.5" y2="21" stroke="${p.dk}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="19.5" y1="3" x2="4.5" y2="21" stroke="${p.m}" stroke-width="1.4"/>
      <circle cx="19.5" cy="3" r="2.2" fill="${p.hi}" stroke="${p.dk}" stroke-width="0.7"/>
      <circle cx="4.5" cy="21" r="1.6" fill="${p.dk}"/>
      <line x1="14.5" y1="8" x2="17.5" y2="10" stroke="${p.gem}" stroke-width="1.2"/>
      <line x1="11" y1="12" x2="14" y2="14" stroke="${p.gem}" stroke-width="1.2"/>
      <line x1="7.5" y1="16" x2="10.5" y2="18" stroke="${p.gem}" stroke-width="1.2"/>
      ${t>=3?`<circle cx="19.5" cy="3" r="3.8" fill="none" stroke="${p.gem}" stroke-width="0.8" opacity="0.8"/>`:''}
      </g>`;
    case 7:
      return `<g ${gl}>
      <line x1="12" y1="3" x2="12" y2="14" stroke="${p.dk}" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="12" y1="3" x2="12" y2="14" stroke="${p.m}" stroke-width="1"/>
      <rect x="9" y="1.8" width="6" height="1.8" rx="0.5" fill="${p.dk}"/>
      <path d="M7,13 L17,13 L16,18 L12,23 L8,18 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.9"/>
      <path d="M8,13.8 L12,13.8 L12,21.5 L9,17.5 Z" fill="${p.hi}" opacity="0.5"/>
      <line x1="12" y1="14" x2="12" y2="21.5" stroke="${p.dk}" stroke-width="0.6"/>
      ${t>=2?`<polygon points="12,15 13.5,17 12,19 10.5,17" fill="${p.gem}"/>`:''}
      </g>`;
    case 8:
      return `<g ${gl}>
      <line x1="13.2" y1="5.5" x2="16.5" y2="22.5" stroke="${p.dk}" stroke-width="2" stroke-linecap="round"/>
      <line x1="13.2" y1="5.5" x2="16.5" y2="22.5" stroke="${p.m}" stroke-width="1.1"/>
      <circle cx="16.5" cy="22.5" r="1.3" fill="${p.dk}"/>
      <polygon points="12.5,0.8 14,4 11,4" fill="${p.hi}" stroke="${p.dk}" stroke-width="0.6"/>
      <path d="M12,4.5 C7.5,5 3.5,7.8 3,12 C4,16.5 8,18.8 12.5,19 C11,16.5 11,8 12,4.5 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.8"/>
      <path d="M11,5.5 C8,6.5 5,8.8 4.2,12 C5.2,15.5 8.5,17.2 11.5,17.8 C10.8,15.5 10.8,9 11,5.5 Z" fill="${p.hi}" opacity="0.6"/>
      <path d="M14,6.5 C16.5,7 19.5,8 20.5,10 C19,11.5 17,11.5 14.5,11 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.7"/>
      <rect x="11.5" y="4.5" width="3" height="7.5" fill="${p.dk}" rx="0.4"/>
      <line x1="11.5" y1="6.8" x2="14.5" y2="6.8" stroke="${p.hi}" stroke-width="0.6"/>
      <line x1="11.5" y1="9.8" x2="14.5" y2="9.8" stroke="${p.hi}" stroke-width="0.6"/>
      ${t>=2?`<polygon points="13,7.5 14,8.5 13,9.5 12,8.5" fill="${p.gem}"/>`:''}
      </g>`;
    case 9:
      return `<g ${gl}>
      <path d="M12,1.8 L20.5,4.5 L19,14 C18.5,19 15,22.2 12,23.5 C9,22.2 5.5,19 5,14 L3.5,4.5 Z" fill="${p.m}" stroke="${p.dk}" stroke-width="0.9"/>
      <path d="M12,3.5 L18.5,5.5 L17.5,13.5 C17,17.5 14.5,19.8 12,21.5 Z" fill="${p.hi}" opacity="0.45"/>
      <circle cx="12" cy="11.5" r="3.2" fill="${p.dk}" stroke="${p.hi}" stroke-width="0.6"/>
      <circle cx="12" cy="11.5" r="1.3" fill="${p.gem}"/>
      <line x1="12" y1="4" x2="12" y2="20.5" stroke="${p.dk}" stroke-width="0.7"/>
      </g>`;
  }
  return '';
}

const MP=[
  '<polygon points="12,1 16,7 15,23 9,23 8,7"/>',
  '<rect x="7" y="3" width="10" height="18" rx="1"/>',
  '<polygon points="12,2 20.7,7 20.7,17 12,22 3.3,17 3.3,7"/>',
  '<polygon points="6,3 18,3 23,9 12,22 1,9"/>'
];
const mold=(s,f,x="")=>{const cuts=['M12 3L15 7V20H9V7Z','M8 4h8v16H8z','M11 3h2v1h3v2h3v2h1v8h-1v2h-3v2h-3v1h-2v-1H8v-2H5v-2H4V8h1V6h3V4h3z','M7 4h10v2h3v3h1v3h-3v3h-3v3h-2v3h-2v-3H9v-3H6v-3H3V9h1V6h3z'];const cut=cuts[s];return `<svg class="mo ${x}" viewBox="0 0 24 24" shape-rendering="crispEdges"><path fill="#5a452e" d="M2 0h20v2h2v20h-2v2H2v-2H0V2h2z"/><path fill="#cdb27a" d="M2 2h20v20H2z"/><path fill="#f3dfaa" d="M2 2h20v2H4v16H2z"/><path fill="#967442" d="M4 20h16V4h2v18H4z"/><path fill="#e4cb92" d="M4 4h16v16H4z"/><path d="${cut}" fill="#f6e3b1" transform="translate(0 1)"/><path d="${cut}" fill="#806340"/><path d="${cut}" fill="${f||'#352a20'}" stroke="#4d3827" stroke-width="1"/><path fill="#fff1c9" opacity=".6" d="M3 3h2v1H3zM19 3h2v1h-2zM3 19h1v2H3zM20 19h1v2h-1z"/>${f?'<path fill="#ffffff" opacity=".35" d="M10 7h1v10h-1z"/>':'<path fill="#1d1815" opacity=".65" d="M10 7h1v10h-1z"/>'}</svg>`;};
const magicOrbHTML=()=>'<svg class="magic-orb" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="#392858" d="M5 1h6v1h2v2h1v7h-2v2H4v-1H2V4h1V2h2z"/><path fill="#9973e5" d="M5 3h6v1h1v6h-2v2H5v-1H4V5h1z"/><path fill="#ded7ff" d="M5 4h4v2H6v3H4V5h1z"/><path fill="#624bb2" d="M10 7h2v3h-2v2H6v-2h4z"/><path fill="#ffe7a1" d="M7 0h2v3H7zM0 7h3v2H0zM13 12h3v2h-3z"/></svg>';
const mb=c=>c.m?'<span class="mb" aria-label="附魔 '+Math.floor(c.m/5)+' 層">+'+Math.floor(c.m/5)+magicOrbHTML()+'</span>':'';
const oreH=(t,x="",m=0)=>workshopOreHTML(t,x,m);
const bands=w=>w.cs&&new Set(w.cs).size>1
  ?`linear-gradient(to bottom,${C[w.cs[0]]} 0 33.33%,${C[w.cs[1]]} 33.33% 66.66%,${C[w.cs[2]]} 66.66% 100%)`
  :C[w.t];


let muted=false;
try{muted=gameStorage.getItem("forgeMute")==="1"}catch(e){}
const enter=new Map();
let exitMs=0,ac=null;

const SEASON_MUSIC_DATA={"home":"assets/music/home.eb2413bfbaed.mp3","spring":"assets/music/spring.0b5a6ee3a097.mp3","summer":"assets/music/summer.21c0e5ecb503.mp3","autumn":"assets/music/autumn.410f304ae451.mp3","winter":"assets/music/winter.e3da5cc9a782.mp3"};
/* Decode only the current season. Normalize its faded PCM peak without re-encoding MP3. */
const seasonMusic={wanted:null,pending:null,version:0,voice:null,master:null,cached:null,failed:null};
function seasonMusicRamp(param,value,seconds){
 const t=ac.currentTime;
 if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(t);
 else{const held=param.value;param.cancelScheduledValues(t);param.setValueAtTime(held,t);}
 param.linearRampToValueAtTime(value,t+seconds);
}
function retireSeasonMusic(seconds=1.2){
 const voice=seasonMusic.voice;if(!voice)return;
 seasonMusic.voice=null;seasonMusicRamp(voice.gain.gain,0,seconds);
 voice.source.stop(ac.currentTime+seconds+.02);
}
async function decodeSeasonMusic(id,a){
 if(seasonMusic.cached?.id===id)return seasonMusic.cached.buffer;
 const response=await fetch(SEASON_MUSIC_DATA[id]);
 const buffer=await a.decodeAudioData(await response.arrayBuffer());
 // Detect leading silence so Home BGM starts immediately on the first audible note.
 let startSample=0;
 if(buffer.numberOfChannels>0){
  const ch0=buffer.getChannelData(0),limit=Math.min(ch0.length,Math.floor(buffer.sampleRate*8));
  for(let i=0;i<limit;i++){if(Math.abs(ch0[i])>0.014){startSample=Math.max(0,i-Math.floor(buffer.sampleRate*0.03));break;}}
 }
 buffer.trimStart=startSample/buffer.sampleRate;
 const fadeSec=id==='home'?0.18:Math.min(2,buffer.duration/4);
 const fade=Math.max(1,fadeSec*buffer.sampleRate);
 let peak=0;
 // Bake both fades into the loop so they still work in background tabs.
 for(let channel=0;channel<buffer.numberOfChannels;channel++){
  const pcm=buffer.getChannelData(channel);
  for(let i=0;i<pcm.length;i++){
   const rel=Math.max(0,i-startSample);
   pcm[i]*=Math.min(1,rel/fade,(pcm.length-1-i)/fade);
   peak=Math.max(peak,Math.abs(pcm[i]));
  }
 }
 const scale=peak>0?.32/peak:1;
 for(let channel=0;channel<buffer.numberOfChannels;channel++){
  const pcm=buffer.getChannelData(channel);for(let i=0;i<pcm.length;i++)pcm[i]*=scale;
 }
 return buffer;
}
function syncSeasonMusic(){
 if(typeof syncAmbientSound==='function')syncAmbientSound();
 const id=$('title').style.display==='none'?SEASONS[seasonIndex()].id:'home';
 if(id!==seasonMusic.wanted){seasonMusic.wanted=id;seasonMusic.version++;seasonMusic.pending=null;seasonMusic.failed=null;}
 if(seasonMusic.master)seasonMusicRamp(seasonMusic.master.gain,muted?0:1,.08);
 if(!id){retireSeasonMusic();return;}
 if(seasonMusic.voice?.id===id||seasonMusic.pending===id||seasonMusic.failed===id)return;
 const a=actx();if(!a)return;
 if(!seasonMusic.master){seasonMusic.master=a.createGain();seasonMusic.master.gain.value=muted?0:1;seasonMusic.master.connect(a.destination);}
 const version=seasonMusic.version;seasonMusic.pending=id;
 decodeSeasonMusic(id,a).then(buffer=>{
  if(version!==seasonMusic.version||seasonMusic.wanted!==id)return;
  seasonMusic.cached={id,buffer};
  const source=a.createBufferSource(),gain=a.createGain();
  const offset=buffer.trimStart||0;
  source.buffer=buffer;source.loop=true;if(offset>0)source.loopStart=offset;
  gain.gain.value=0;
  source.connect(gain);gain.connect(seasonMusic.master);
  source.onended=()=>{source.disconnect();gain.disconnect();};
  retireSeasonMusic();
  seasonMusic.voice={id,source,gain};source.start(0,offset);seasonMusicRamp(gain.gain,1,id==='home'?.15:1.2);
 }).catch(error=>{
  if(version===seasonMusic.version){seasonMusic.failed=id;retireSeasonMusic();console.warn('Season music could not load; will retry on the next interaction.',error);}
 }).finally(()=>{
  // An older request must not clear a newer request for the same season.
  if(version===seasonMusic.version&&seasonMusic.pending===id)seasonMusic.pending=null;
 });
}
function installSeasonMusic(){
 if(typeof MutationObserver!=='undefined')new MutationObserver(syncSeasonMusic).observe($('title'),{attributes:true,attributeFilter:['style']});
 const unlock=()=>{
  seasonMusic.failed=null;const a=actx();if(a?.state==='suspended')a.resume().catch(()=>{});syncSeasonMusic();
 };
 document.addEventListener('pointerdown',unlock);document.addEventListener('keydown',unlock);
 syncSeasonMusic();
}

function actx(){
  if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  if(ac&&ac.state==="suspended")ac.resume();
  return ac;
}
document.addEventListener("pointerdown",()=>actx());
function steps(){
  if(muted)return;
  const a=actx();if(!a||a.state!=="running")return;
  const t0=a.currentTime;
  for(let k=0;k<6;k++){
    const t=t0+k*.2,v=.22*Math.pow(.6,k);
    const o=a.createOscillator(),g1=a.createGain();
    o.type="sine";o.frequency.setValueAtTime(120-k*6,t);
    o.frequency.exponentialRampToValueAtTime(50,t+.09);
    g1.gain.setValueAtTime(v,t);
    g1.gain.exponentialRampToValueAtTime(.0001,t+.12);
    o.connect(g1);g1.connect(a.destination);o.start(t);o.stop(t+.14);
    const buf=a.createBuffer(1,Math.floor(a.sampleRate*.05),a.sampleRate);
    const d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
    const n=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();
    n.buffer=buf;f.type="lowpass";f.frequency.value=900;g2.gain.value=v*1.5;
    n.connect(f);f.connect(g2);g2.connect(a.destination);n.start(t);
  }
}
function thud(dl=.09){
  if(muted)return;
  const a=actx();if(!a||a.state!=="running")return;
  const t=a.currentTime+dl,o=a.createOscillator(),g1=a.createGain();
  o.type="sine";o.frequency.setValueAtTime(150,t);
  o.frequency.exponentialRampToValueAtTime(46,t+.12);
  g1.gain.setValueAtTime(.5,t);
  g1.gain.exponentialRampToValueAtTime(.0001,t+.2);
  o.connect(g1);g1.connect(a.destination);o.start(t);o.stop(t+.22);
  const buf=a.createBuffer(1,Math.floor(a.sampleRate*.05),a.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
  const n=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();
  n.buffer=buf;f.type="lowpass";f.frequency.value=520;g2.gain.value=.3;
  n.connect(f);f.connect(g2);g2.connect(a.destination);n.start(t);
}
function flyIn(i,t){
  const src=document.querySelector("#q .q.first"),dst=$("grid").children[i];
  if(!src||!dst)return;
  const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect(),pr=$("play").getBoundingClientRect();
  const el=document.createElement("div");el.className="gh";
  el.innerHTML=expandedGameEnabled()?cozyOreMarkup(t,0,true):`<div class="q" style="width:100%;height:100%;font-size:13px;background-color:${C[t]}">${NM[t]}</div>`;
  el.style.cssText=`left:${a.left-pr.left}px;top:${a.top-pr.top}px;width:${a.width}px;height:${a.height}px`;
  $("fx").appendChild(el);
  /* 只改圓球大小，不用 scale，文字大小全程不變 */
  const tw=b.width*.72,th=b.height*.72;
  const dx=b.left+b.width/2-a.left-tw/2,dy=b.top+b.height/2-a.top-th/2;
  el.animate([
    {width:a.width+"px",height:a.height+"px",transform:"translate(0,0)"},
    {width:tw+"px",height:th+"px",transform:`translate(${dx}px,${dy}px)`}
  ],{duration:150,easing:"cubic-bezier(.4,0,.6,1)"}).onfinish=()=>el.remove();
}
function bell(){} // Customer entrance is silent.
let combatNoiseBuffer=null,combatNoiseContext=null;
function combatSound(actor){
 if(muted)return;const a=actx();if(!a||a.state!=='running')return;const hero=actor==='hero',t=a.currentTime;
 if(combatNoiseContext!==a){combatNoiseContext=a;combatNoiseBuffer=a.createBuffer(1,Math.floor(a.sampleRate*.18),a.sampleRate);const data=combatNoiseBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length);}
 const noise=a.createBufferSource(),filter=a.createBiquadFilter(),gain=a.createGain();noise.buffer=combatNoiseBuffer;filter.type=hero?'bandpass':'lowpass';filter.Q.value=hero?.8:.6;
 filter.frequency.setValueAtTime(hero?2300:500,t);filter.frequency.exponentialRampToValueAtTime(hero?650:170,t+.13);
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(hero?.38:.5,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.17);
 noise.connect(filter);filter.connect(gain);gain.connect(a.destination);noise.start(t);noise.stop(t+.18);
 const tone=a.createOscillator(),toneGain=a.createGain();tone.type=hero?'triangle':'sine';tone.frequency.setValueAtTime(hero?820:155,t);tone.frequency.exponentialRampToValueAtTime(hero?310:48,t+(hero?.1:.16));toneGain.gain.setValueAtTime(hero?.075:.34,t);toneGain.gain.exponentialRampToValueAtTime(.0001,t+.19);tone.connect(toneGain);toneGain.connect(a.destination);tone.start(t);tone.stop(t+.2);
}

function leave(gh,r){
  gh.classList.remove("hl","in");
  gh.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:40;pointer-events:none`;
  document.body.appendChild(gh);steps();
  gh.animate([
    {transform:"scale(1)",opacity:1},
    {transform:"scale(.05)",opacity:0}
  ],{duration:600,easing:"ease-in"}).onfinish=()=>gh.remove();
}
const gem=(t,x="")=>`<svg class="gm ${x}" viewBox="0 0 24 24" shape-rendering="crispEdges"><path fill="#10202c" d="M6 1h12v3h3v3h2v6h-3v3h-3v3h-3v3h-4v-3H7v-3H4v-3H1V7h2V4h3z"/><path fill="${C[t]}" d="M6 3h12v3h3v6h-3v3h-3v3h-3v3h-1v-3H8v-3H5v-3H3V7h3z"/><path fill="#fff" opacity=".6" d="M7 4h10v3H7zM4 8h5v4H4z"/><path fill="#fff" opacity=".3" d="M10 8h4v8h-4z"/><path fill="#000" opacity=".2" d="M17 7h3v5h-3v3h-3v3h-2v-3h2v-3h3z"/><path class="sp" fill="#fff5d7" d="M6 5h2v2h2v2H8v2H6V9H4V7h2z"/></svg>`;

/* ==========================================================================
   Procedural WebAudio Ambient Soundscape Engine (Independently Toggleable):
   - West Wing: Flowing waterfall & babbling creek + water droplets
   - Forge Workshop: Roaring blacksmith coal furnace + bellows & ember crackles
   - Tavern / Kitchen: Crackling hearth fireplace & simmering pot
   - East Wing / Central Town: Harbor river breeze / Starlight fountain trickle
   ========================================================================== */
let ambientEnabled=true;
try{ambientEnabled=localStorage.getItem('forgeAmbientV1')!=='0';}catch(e){}
const ambientState={scene:'none',ctx:null,noiseBuf:null,nodes:null,crackleTimer:0};

function updateAmbientUI(){
 const btn=$('townAmbient'),chk=$('ambientToggle');
 if(btn){
  btn.innerHTML=pxIcon(ambientEnabled?'ambient':'sound_off');
  btn.setAttribute('aria-pressed',String(ambientEnabled));
  btn.style.opacity=ambientEnabled?'1':'.52';
 }
 if(chk)chk.checked=ambientEnabled;
}

function setAmbientSound(on,silent=false){
 ambientEnabled=!!on;
 try{localStorage.setItem('forgeAmbientV1',ambientEnabled?'1':'0');}catch(e){}
 updateAmbientUI();
 syncAmbientSound();
 if(!silent&&typeof toast==='function'){
  toast(ambientEnabled?'🎧 已開啟環境音場（西側瀑布水聲／冶煉爐火／酒館壁爐）':'🔇 已關閉環境音場');
 }
}

function toggleAmbientSound(){setAmbientSound(!ambientEnabled,false);}

function detectAmbientScene(){
 if(!ambientEnabled||muted||document.hidden)return 'none';
 const titleEl=$('title');
 if(!titleEl||titleEl.style.display!=='none')return 'none';
 const wingModal=$('townWingP');
 if(wingModal&&wingModal.style.display==='flex'){
  const m=typeof townWingModalMode!=='undefined'?townWingModalMode:'';
  if(m==='tavern')return 'tavern';
  if(m==='fishing'||m==='excavate')return 'west';
  if(m==='depot'||m==='caravan')return 'east';
 }
 const kEl=$('kitchenP');
 if(kEl&&!kEl.hidden)return 'kitchen';
 const townEl=$('townP');
 if(townEl&&townEl.style.display==='flex'){
  const z=typeof townZone!=='undefined'?townZone:'center';
  if(z==='west')return 'west';
  if(z==='east')return 'east';
  return 'center';
 }
 return 'forge';
}

function ensureAmbientPinkNoise(a){
 if(ambientState.ctx===a&&ambientState.noiseBuf)return ambientState.noiseBuf;
 ambientState.ctx=a;
 const len=a.sampleRate*4,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
 let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
 for(let i=0;i<len;i++){
  const w=Math.random()*2-1;
  b0=0.99886*b0+w*0.0555179;b1=0.99332*b1+w*0.0750759;b2=0.96900*b2+w*0.1538520;
  b3=0.86650*b3+w*0.3104856;b4=0.55000*b4+w*0.5329522;b5=-0.7616*b5-w*0.0168980;
  d[i]=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.04;
  b6=w*0.115926;
 }
 ambientState.noiseBuf=buf;
 return buf;
}

function playAmbientMicroEvent(scene){
 if(!ambientEnabled||muted||document.hidden)return;
 const a=actx();if(!a||a.state!=='running'||!ambientState.noiseBuf)return;
 const t=a.currentTime;
 if(scene==='forge'||scene==='tavern'||scene==='kitchen'){
  // Warm ember/hearth wood crackle pop
  const src=a.createBufferSource(),flt=a.createBiquadFilter(),gn=a.createGain();
  src.buffer=ambientState.noiseBuf;
  flt.type='bandpass';flt.frequency.value=scene==='forge'?1800+Math.random()*1400:2200+Math.random()*1600;flt.Q.value=3.2;
  const peak=scene==='tavern'?0.075:0.055;
  gn.gain.setValueAtTime(0.0001,t);
  gn.gain.linearRampToValueAtTime(peak,t+0.006);
  gn.gain.exponentialRampToValueAtTime(0.0001,t+0.045+Math.random()*0.035);
  src.connect(flt);flt.connect(gn);gn.connect(a.destination);
  src.start(t,Math.random()*3.5,0.09);
 }else if(scene==='west'){
  // Soft crystal water droplet plink
  const osc=a.createOscillator(),gn=a.createGain();
  osc.type='sine';
  const f0=1100+Math.random()*650;
  osc.frequency.setValueAtTime(f0,t);
  osc.frequency.exponentialRampToValueAtTime(f0*1.32,t+0.065);
  gn.gain.setValueAtTime(0.0001,t);
  gn.gain.linearRampToValueAtTime(0.016,t+0.008);
  gn.gain.exponentialRampToValueAtTime(0.0001,t+0.075);
  osc.connect(gn);gn.connect(a.destination);
  osc.start(t);osc.stop(t+0.08);
 }
}

function stopAmbientNodes(){
 clearInterval(ambientState.crackleTimer);ambientState.crackleTimer=0;
 const cur=ambientState.nodes;if(!cur)return;
 ambientState.nodes=null;
 try{
  const a=ambientState.ctx;
  if(a&&cur.gain){
   const t=a.currentTime;
   cur.gain.gain.cancelScheduledValues(t);
   cur.gain.gain.setValueAtTime(cur.gain.gain.value,t);
   cur.gain.gain.linearRampToValueAtTime(0.0001,t+0.25);
   setTimeout(()=>{try{cur.src1?.stop();cur.src2?.stop();cur.lfo?.stop();cur.gain?.disconnect();}catch(e){}},280);
   return;
  }
 }catch(e){}
 try{cur.src1?.stop();cur.src2?.stop();cur.lfo?.stop();cur.gain?.disconnect();}catch(e){}
}

function syncAmbientSound(){
 updateAmbientUI();
 const target=detectAmbientScene();
 if(target===ambientState.scene&&ambientState.nodes)return;
 const a=actx();
 if(!a||a.state!=='running'||target==='none'){
  ambientState.scene='none';
  stopAmbientNodes();
  return;
 }
 stopAmbientNodes();
 ambientState.scene=target;
 const buf=ensureAmbientPinkNoise(a),t=a.currentTime;
 const master=a.createGain();master.gain.setValueAtTime(0.0001,t);master.connect(a.destination);
 const src1=a.createBufferSource(),flt1=a.createBiquadFilter();
 src1.buffer=buf;src1.loop=true;
 const lfo=a.createOscillator(),lfoGain=a.createGain();
 let src2=null,targetVol=0.08;

 if(target==='west'){
  // Waterfall cascade + babbling creek stream
  flt1.type='bandpass';flt1.frequency.value=620;flt1.Q.value=0.75;
  lfo.frequency.value=0.32;lfoGain.gain.value=180;
  lfo.connect(lfoGain);lfoGain.connect(flt1.frequency);
  src2=a.createBufferSource();src2.buffer=buf;src2.loop=true;
  const flt2=a.createBiquadFilter(),g2=a.createGain();
  flt2.type='highpass';flt2.frequency.value=1450;g2.gain.value=0.28;
  src2.connect(flt2);flt2.connect(g2);g2.connect(master);
  targetVol=0.115;
 }else if(target==='forge'){
  // Deep blacksmith coal furnace draft + bellows breathing LFO
  flt1.type='lowpass';flt1.frequency.value=175;flt1.Q.value=1.4;
  lfo.frequency.value=0.24;lfoGain.gain.value=55;
  lfo.connect(lfoGain);lfoGain.connect(flt1.frequency);
  targetVol=0.13;
 }else if(target==='tavern'||target==='kitchen'){
  // Cozy hearth fireplace rumble
  flt1.type='lowpass';flt1.frequency.value=240;flt1.Q.value=0.9;
  lfo.frequency.value=0.45;lfoGain.gain.value=60;
  lfo.connect(lfoGain);lfoGain.connect(flt1.frequency);
  targetVol=0.095;
 }else if(target==='east'){
  // Harbor river lapping & warm breeze
  flt1.type='bandpass';flt1.frequency.value=420;flt1.Q.value=1.1;
  lfo.frequency.value=0.19;lfoGain.gain.value=130;
  lfo.connect(lfoGain);lfoGain.connect(flt1.frequency);
  targetVol=0.07;
 }else{
  // Central town fountain gentle trickle
  flt1.type='bandpass';flt1.frequency.value=880;flt1.Q.value=1.2;
  lfo.frequency.value=0.38;lfoGain.gain.value=140;
  lfo.connect(lfoGain);lfoGain.connect(flt1.frequency);
  targetVol=0.055;
 }

 src1.connect(flt1);flt1.connect(master);
 src1.start(t,Math.random()*2);if(src2)src2.start(t,Math.random()*2);lfo.start(t);
 master.gain.linearRampToValueAtTime(targetVol,t+0.45);
 ambientState.nodes={src1,src2,lfo,gain:master};

 if(['west','forge','tavern','kitchen'].includes(target)){
  ambientState.crackleTimer=setInterval(()=>{
   if(Math.random()<0.68)playAmbientMicroEvent(target);
  },target==='tavern'||target==='forge'?680:1150);
 }
}
document.addEventListener('pointerdown',()=>setTimeout(syncAmbientSound,40));
document.addEventListener('visibilitychange',syncAmbientSound);let workshopMergeSoundStep=0;
const WORKSHOP_SCALE_RATIOS=[1,1.12246,1.25992,1.33484,1.49831,1.68179,1.88775,2];
function setWorkshopMergeSoundStep(step=0){workshopMergeSoundStep=Math.max(0,Math.min(7,step|0));}
function hapticPulse(pattern){
 if(muted||typeof navigator==='undefined'||typeof navigator.vibrate!=='function')return;
 try{navigator.vibrate(pattern);}catch{}
}
function workshopSoundProfile(kind,phase,step=workshopMergeSoundStep){
 const base=kind==='kitchen'
  ?(phase==='gather'?[{type:'sine',hz:240,end:130,delay:0,time:.07,volume:.04},{type:'triangle',hz:320,end:190,delay:.055,time:.055,volume:.025}]:[{type:'triangle',hz:330,end:250,delay:0,time:.09,volume:.035},{type:'sine',hz:720,end:920,delay:.04,time:.16,volume:.025},{type:'sine',hz:1080,end:1080,delay:.07,time:.12,volume:.012}])
  :(phase==='gather'?[{type:'triangle',hz:1050,end:820,delay:0,time:.09,volume:.027},{type:'sine',hz:1480,end:1220,delay:.045,time:.1,volume:.02}]:[{type:'sine',hz:155,end:62,delay:0,time:.09,volume:.055},{type:'triangle',hz:1850,end:1720,delay:.015,time:.2,volume:.027},{type:'sine',hz:2620,end:2490,delay:.025,time:.17,volume:.013}]);
 const mult=WORKSHOP_SCALE_RATIOS[Math.max(0,Math.min(7,step|0))]||1;
 if(mult===1)return base;
 return base.map(v=>({...v,hz:Math.round(v.hz*mult),end:Math.round(v.end*mult)}));
}
function workshopMergeSound(kind,phase='complete'){
 if(muted)return;const a=actx();if(!a||a.state!=='running')return;
 for(const voice of workshopSoundProfile(kind,phase)){const oscillator=a.createOscillator(),gain=a.createGain(),at=a.currentTime+voice.delay;oscillator.type=voice.type;oscillator.frequency.setValueAtTime(voice.hz,at);oscillator.frequency.exponentialRampToValueAtTime(voice.end,at+voice.time);gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(voice.volume,at+.006);gain.gain.exponentialRampToValueAtTime(.0001,at+voice.time);oscillator.connect(gain);gain.connect(a.destination);oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};oscillator.start(at);oscillator.stop(at+voice.time+.015);}
}
function workshopToolSound(kind){
 if(muted)return;const a=actx();if(!a||a.state!=='running')return;
 const profiles={
  blizzard:[{type:'sawtooth',hz:460,end:150,delay:0,time:.45,volume:.022},{type:'sine',hz:1480,end:2200,delay:.06,time:.24,volume:.02},{type:'triangle',hz:1960,end:1280,delay:.18,time:.32,volume:.018},{type:'sine',hz:2640,end:1760,delay:.32,time:.26,volume:.014}],
  icebucket:[{type:'triangle',hz:620,end:220,delay:0,time:.22,volume:.032},{type:'sine',hz:1180,end:1760,delay:.05,time:.18,volume:.024},{type:'sine',hz:1760,end:1320,delay:.14,time:.2,volume:.018}],
  burn:[{type:'sawtooth',hz:180,end:52,delay:0,time:.26,volume:.048},{type:'triangle',hz:420,end:110,delay:.03,time:.22,volume:.032},{type:'sawtooth',hz:740,end:260,delay:.07,time:.15,volume:.018}],
  clean:[{type:'sine',hz:660,end:1180,delay:0,time:.12,volume:.028},{type:'triangle',hz:980,end:1560,delay:.06,time:.14,volume:.024},{type:'sine',hz:1480,end:1980,delay:.12,time:.16,volume:.018}],
  upgrade:[{type:'triangle',hz:523,end:523,delay:0,time:.1,volume:.03},{type:'triangle',hz:659,end:659,delay:.065,time:.1,volume:.032},{type:'triangle',hz:784,end:784,delay:.13,time:.12,volume:.034},{type:'sine',hz:1046,end:1318,delay:.195,time:.24,volume:.036}],
  heal:[{type:'sine',hz:440,end:440,delay:0,time:.18,volume:.028},{type:'sine',hz:554,end:554,delay:.07,time:.2,volume:.03},{type:'sine',hz:659,end:659,delay:.14,time:.22,volume:.032},{type:'triangle',hz:880,end:1108,delay:.21,time:.3,volume:.026}],
  essence:[{type:'sine',hz:620,end:930,delay:0,time:.18,volume:.028},{type:'triangle',hz:930,end:1395,delay:.06,time:.22,volume:.024},{type:'sine',hz:1395,end:1860,delay:.13,time:.22,volume:.018}],
  spice:[{type:'triangle',hz:580,end:880,delay:0,time:.14,volume:.026},{type:'sine',hz:880,end:1320,delay:.06,time:.18,volume:.022},{type:'sine',hz:1174,end:1568,delay:.12,time:.18,volume:.016}],
  combo:[{type:'triangle',hz:587,end:587,delay:0,time:.08,volume:.03},{type:'triangle',hz:880,end:880,delay:.055,time:.1,volume:.034},{type:'sine',hz:1174,end:1480,delay:.11,time:.18,volume:.032}],
  fever:[{type:'sawtooth',hz:261,end:523,delay:0,time:.16,volume:.025},{type:'triangle',hz:523,end:784,delay:.07,time:.18,volume:.032},{type:'triangle',hz:784,end:1046,delay:.14,time:.22,volume:.036},{type:'sine',hz:1046,end:1568,delay:.21,time:.32,volume:.034}]
 };
 for(const v of (profiles[kind]||[])){const osc=a.createOscillator(),g=a.createGain(),at=a.currentTime+v.delay;osc.type=v.type;osc.frequency.setValueAtTime(v.hz,at);osc.frequency.exponentialRampToValueAtTime(v.end,at+v.time);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(v.volume,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+v.time);osc.connect(g);g.connect(a.destination);osc.onended=()=>{osc.disconnect();g.disconnect();};osc.start(at);osc.stop(at+v.time+.02);}
}


let hi=0;
try{hi=+gameStorage.getItem("forgeHi")||0}catch(e){}
const score=()=>earned*10+magic;
let recs=[],runId=0,runDate="",runTime="",playerName="",saves=[];
let active=false,booting=true,testRun=false,phase="play";
const cheat={m:false,s:false};
try{saves=JSON.parse(gameStorage.getItem("forgeSaves")||"[]")||[]}catch(e){}
try{
  recs=JSON.parse(gameStorage.getItem("forgeRecs")||"[]")||[];
  playerName=gameStorage.getItem("forgeName")||"";
}catch(e){}
const timeStr=()=>{
  const d=new Date();
  return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
};
const todayStr=()=>{
  const d=new Date();
  return d.getFullYear()+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+String(d.getDate()).padStart(2,"0");
};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
const rankOf=w=>w?(isUltimate(w)?2e12:isLegend(w)?1e12:0)+(w.cs||[w.t,w.t,w.t]).reduce((a,x)=>a+x,0)*1e6+Math.round((w.b||0)*100)*1e3+(w.m||0)+(validElement(w.element)?500:0)+weaponStarLevel(w)*100000:-1;
const saveHi=()=>{
  if(day===0||testRun)return;
  const sc=score();
  if(sc>hi){
    hi=sc;
    try{gameStorage.setItem("forgeHi",hi)}catch(e){}
  }
  if(sc<=0)return;
  const e={
    id:runId,name:playerName||"玩家",date:runDate,
    score:sc,served:all,quests:qDone,best:JSON.parse(JSON.stringify(best)),day,earned,magic,expedition:expeditionState.cleared.length,avatar:normalizeAvatar(playerAvatar),skills:{...skills}
  };
  const i=recs.findIndex(r=>r.id===runId);
  if(i>=0)recs[i]=e;else recs.push(e);
  recs.sort((a,b)=>b.score-a.score);recs=recs.slice(0,5);
  try{gameStorage.setItem("forgeRecs",JSON.stringify(recs))}catch(e){}
  try{queueOnlineRecord();}catch(e){}
};


function colHTML(B){
  return WN.map((n,c)=>{
    const r=B&&B[c],w=r?{...r,c}:null;
    const gems=r&&(r.dts||[]).length?r.dts.length:r&&r.b?1:0;
    const badges=r?(r.m?'<span class="best-magic">✨+'+r.m+'</span>':'')
      +(gems?'<span class="best-gems">💎'+gems+' · +'+Math.round((r.b||0)*100)+'%</span>':''):'';
    const amount=w?wp(w)+(w.m||0):0;
    return '<div class="sl"'+(r?' data-record-weapon="'+c+'" role="button" tabindex="0" aria-label="查看'+n+'的能力"':'')+'><div class="best-art">'+hex(c,r?bands(r):'var(--line)',r?'':'dim',r?r.t:0,w)+badges+'</div><b>'+(isLegend(w)?LEGENDS[w.legendId].name:n)+'</b>'+(isLegend(w)?'<span class="best-legend">傳說</span>':recipe(c))
      +(r?'<small class="best-price" title="含鑽石與魔法，未含訂單與商人加成">'+amount+' 金幣</small>':'')+'</div>';
  }).join('');
}
const rec=()=>earned>0&&score()>=hi?"🎉 新紀錄！":"";

const W=5,H=6;
let g,coins,earned,all,day,dTot,dServed,dEarn,dLeft,orders,tool,fresh,best,Q,MQ,heat,hand,shopD;
let fx=[],hold=new Set(),pop=new Set(),shown=new Map(),busy=false;
let magic=0,magicSet=new Set(),dMagic=0,dSold=0,lives=3;
let skills={mm:0,gc:0,mg:0,wb:0,mc:0,mn:0,cd:0};
let pack=[],sp=0,dq=[],lead=0,flyI=-1,bag=[],gachaUsed=false,gcItems=[];
let pendingChests=0,lastCompletedDay=0,chestOpening=false;
let quests=[],qDone=0,stepSales=0,dLv=3,qFlip=null;
let shopBought={m:0,tool:0,o:0};
let leaves=new Set(),frozen=new Set(),seasonEffects=new Map(),seasonNoticePending=false;
let autumnForgeCharges=0;
function seasonBenefitText(){
 if(day<1)return '教學中維持原本規則';
 return ['春日豐收：成熟花朵每盆收成 2 份精華。','烈陽需求：火屬性武器成交價 +25%。','落葉餘燼：每燒掉 1 格落葉，下一把武器鍛造獎金 +100 金幣；最多儲存 3 次，當天有效。','冬日需求：水屬性武器成交價 +25%。'][seasonIndex()];
}
function seasonSaleBonus(w){return day>0&&((seasonIndex()===1&&w?.element==='fire')||(seasonIndex()===3&&w?.element==='water'))?.25:0;}
function seasonSaleNote(w){const bonus=seasonSaleBonus(w);return bonus?' · '+SEASONS[seasonIndex()].name+'需求 +25%':'';}
function harvestYield(){return day>0&&seasonIndex()===0?2:1;}
function restoreSeasonBenefits(raw){autumnForgeCharges=day>0&&seasonIndex()===2&&raw?.day===day?Math.max(0,Math.min(3,Math.floor(Number(raw.charges)||0))):0;}
function consumeAutumnForgeReward(){
 if(day<1||seasonIndex()!==2||autumnForgeCharges<=0)return 0;
 autumnForgeCharges--;coins+=100;return 100;
}function workshopChain(cells){
 const set=new Set(cells),adj=i=>nb(i).filter(j=>set.has(j)),ends=cells.filter(i=>adj(i).length===1).sort((a,b)=>a-b);
 if(cells.length<3||ends.length!==2||cells.some(i=>adj(i).length>2))return null;
 const path=[ends[0]];while(path.length<cells.length){const next=adj(path.at(-1)).find(i=>!path.includes(i));if(next===undefined)return null;path.push(next);}return path;
}
function workshopRecipeWindows(path,last){return Array.from({length:path.length-2},(_,k)=>({cells:path.slice(k,k+3),target:path.length===3?last:path[k+1]}));}
function workshopFour(cells,last){
 const line=workshopChain(cells);if(line)return line;if(cells.length!==4)return null;
 const connected=trio=>{const seen=[trio[0]];for(let k=0;k<seen.length;k++)for(const n of nb(seen[k]))if(trio.includes(n)&&!seen.includes(n))seen.push(n);return seen.length===3;};
 for(const b of nb(last).filter(i=>cells.includes(i)).sort((a,b)=>a-b)){const rest=cells.filter(i=>i!==last&&i!==b).sort((a,b)=>a-b),path=[rest[0],b,last,rest[1]];if(connected(path.slice(0,3))&&connected(path.slice(1)))return path;}return null;
}
function workshopMaterialPlan(at,board){
 const w=board[at];if(w?.k!=='o'||w.t>=4)return null;const connected=group(at,board);if(connected.length<3)return null;
 if(connected.length>=5){const cells=connected.slice(0,5);return {cells,groups:[{cells,target:at,tier:Math.min(4,w.t+2)}]};}
 const line=connected.length===4?workshopFour(connected,at):workshopChain(connected),cells=line||connected.slice(0,3),groups=workshopRecipeWindows(cells,at).map(g=>({...g,tier:w.t+1}));return {cells,groups};
}
function workshopItemKey(w){return w?[w.k,w.t,w.s,w.c,w.m||0,w.b||0,w.element||'',w.spice||'',w.legendId??''].join(':'):'';}
function workshopItemHTML(w){return w.k==='o'?oreH(w.t,'',w.m||0):w.k==='p'||w.k==='d'?workshopPieceHTML(w):'<div class="t2">'+hex(w.c,bands(w),'',w.t,w)+mb(w)+'</div>';}
const workshopMergeJobs=new Set(),WORKSHOP_MERGE_TIME={gather:260,drop:210,pause:40};
function syncWorkshopMergeMasks(kind){
 const grid=$(kind==='forge'?'grid':'kitchenGrid');for(let i=0;i<grid.children.length;i++)grid.children[i].classList.toggle('workshop-merge-masked',[...workshopMergeJobs].some(j=>j.kind===kind&&j.mask.has(i)));
}
function cancelWorkshopMerges(kind){for(const job of [...workshopMergeJobs])if(!kind||job.kind===kind){job.cancel();if(job.kind==='forge')busy=false;}}
function fastForwardWorkshopMerges(kind){
 const jobs=[...workshopMergeJobs].filter(j=>!kind||j.kind===kind);
 if(!jobs.length)return false;
 for(const job of jobs){
  if(job.fastForwarded)continue;
  job.fastForwarded=true;
  for(const wait of [...job.waits]){clearTimeout(wait.timer);job.waits.delete(wait);wait.resolve();}
  for(const a of [...job.animations])a.cancel();
  job.animations.clear();
 }
 return true;
}
function workshopAnimationNode(html,rect,job,role){
 const node=document.createElement('div');node.className='workshop-merge-node '+role;node.setAttribute('aria-hidden','true');node.innerHTML=html;node.style.cssText='left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px;';document.body.appendChild(node);job.nodes.add(node);return node;
}
function workshopAnimate(node,frames,duration,job){return new Promise(resolve=>{
 if(job.cancelled){resolve();return;}const animation=node.animate(frames,{duration,easing:'cubic-bezier(.25,.65,.35,1)',fill:'forwards'});job.animations.add(animation);animation.onfinish=()=>{job.animations.delete(animation);resolve();};animation.oncancel=()=>{job.animations.delete(animation);resolve();};
});}
function workshopAnimationWait(ms,job){return new Promise(resolve=>{const wait={resolve,timer:null};wait.timer=setTimeout(()=>{job.waits.delete(wait);resolve();},ms);job.waits.add(wait);});}
function startWorkshopMerge(kind,events,delay=0,onLand=null){
 const grid=$(kind==='forge'?'grid':'kitchenGrid');if(!events.length||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||typeof grid.getAnimations!=='function'||typeof document.createElement('div').animate!=='function')return null;
 const touched=new Set(events.flatMap(e=>[...e.from.map(f=>f.i),...e.to])),rects=new Map([...touched].map(i=>[i,grid.children[i]?.getBoundingClientRect()]));if([...rects.values()].some(r=>!r?.width))return null;
 const job={kind,mask:touched,nodes:new Set(),animations:new Set(),waits:new Set(),cancelled:false,fastForwarded:false,promise:null};workshopMergeJobs.add(job);grid.dataset.merging='true';grid.dataset.mergeCount=String(events.length);syncWorkshopMergeMasks(kind);
 const previews=new Map(),results=new Map(),lastUse=new Map(),firstOutput=new Map();events.forEach((e,k)=>{e.to.forEach(i=>{if(!firstOutput.has(i))firstOutput.set(i,k)});e.from.forEach(f=>lastUse.set(f.i+'|'+(f.key||''),k));});
 events.forEach((e,k)=>e.from.forEach(f=>{if(!previews.has(f.i)&&(!firstOutput.has(f.i)||k<=firstOutput.get(f.i))){previews.set(f.i,workshopAnimationNode(f.h,rects.get(f.i),job,'merge-preview'));}}));
 const cleanup=()=>{if(typeof setWorkshopMergeSoundStep==='function')setWorkshopMergeSoundStep(0);for(const wait of job.waits){clearTimeout(wait.timer);wait.resolve();}job.waits.clear();for(const a of [...job.animations])a.cancel();job.animations.clear();for(const n of job.nodes)n.remove();job.nodes.clear();workshopMergeJobs.delete(job);syncWorkshopMergeMasks(kind);if(![...workshopMergeJobs].some(j=>j.kind===kind)){delete grid.dataset.merging;delete grid.dataset.mergeStep;delete grid.dataset.mergePhase;}};
 job.cancel=()=>{job.cancelled=true;cleanup();};
 job.promise=(async()=>{try{
  if(delay&&!job.fastForwarded)await workshopAnimationWait(delay,job);
  for(let k=0;k<events.length&&!job.cancelled;k++){
   const e=events[k];
   if(job.fastForwarded){onLand?.(e);continue;}
   const pace=Math.max(.55,Math.pow(.82,k)),gatherMs=Math.round(WORKSHOP_MERGE_TIME.gather*pace),dropMs=Math.round(WORKSHOP_MERGE_TIME.drop*pace),pauseMs=Math.round(WORKSHOP_MERGE_TIME.pause*pace);
   const center=rects.get(e.tg),cx=center.left+center.width/2,cy=center.top+center.height/2;grid.dataset.mergeStep=String(k+1);grid.dataset.mergePhase='gather';if(typeof setWorkshopMergeSoundStep==='function')setWorkshopMergeSoundStep(k);workshopMergeSound(kind,'gather');
   const inputs=e.from.map(f=>{const old=results.get(f.i);if(old&&f.key&&old.key===f.key){old.node.remove();results.delete(f.i);if(!previews.has(f.i))previews.set(f.i,workshopAnimationNode(f.h,rects.get(f.i),job,'merge-preview'));}const rect=rects.get(f.i),node=workshopAnimationNode(f.h,rect,job,'merge-input');return {node,dx:cx-rect.left-rect.width/2,dy:cy-rect.top-rect.height/2};});
   await Promise.all(inputs.map(({node,dx,dy})=>workshopAnimate(node,[{transform:'translate(0,0) scale(1)',opacity:.38},{transform:'translate(0,-14px) scale(1.06)',opacity:.9,offset:.32},{transform:'translate('+dx+'px,'+(dy-12)+'px) scale(.8)',opacity:.9,offset:.82},{transform:'translate('+dx+'px,'+(dy-8)+'px) scale(.18)',opacity:0}],gatherMs,job)));inputs.forEach(({node})=>node.remove());
   if(job.cancelled)break;
   if(job.fastForwarded){onLand?.(e);continue;}
   e.from.forEach(f=>{if(lastUse.get(f.i+'|'+(f.key||''))===k){previews.get(f.i)?.remove();previews.delete(f.i);}});grid.dataset.mergePhase='drop';
   await Promise.all(e.to.filter(i=>e.res[i]).map(i=>{results.get(i)?.node.remove();const node=workshopAnimationNode(e.res[i],rects.get(i),job,'merge-result');results.set(i,{node,key:e.keys?.[i]});return workshopAnimate(node,[{transform:'translateY(-12px) scale(.22)',opacity:0,filter:'brightness(1.8)'},{transform:'translateY(-15px) scale(1.1)',opacity:1,filter:'brightness(1.18)',offset:.5},{transform:'translateY(0) scale(1)',opacity:1,filter:'brightness(1)'}],dropMs,job);}));
   if(job.cancelled)break;if(typeof setWorkshopMergeSoundStep==='function')setWorkshopMergeSoundStep(k);workshopMergeSound(kind,'complete');if(typeof hapticPulse==='function')hapticPulse(events.length>=2||e.from.length>=4?[18,35,24]:20);onLand?.(e);if(!job.fastForwarded)await workshopAnimationWait(pauseMs,job);
  }
  if(job.fastForwarded&&!job.cancelled)workshopMergeSound(kind,'complete');
 }finally{cleanup();}})();return job;
}
window.addEventListener('resize',()=>cancelWorkshopMerges('forge'));
function playWorkshopToolFX(boardId,kind,opts={}){
 workshopToolSound(kind);
 const board=$(boardId);
 if(!board||typeof board.getBoundingClientRect!=='function')return;
 const rect=board.getBoundingClientRect();
 if(!rect||rect.width<=0||rect.height<=0)return;
 const reduced=!!lowEffects||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const layer=document.createElement('div');
 layer.className='wfx-layer is-'+kind+(reduced?' is-reduced':'');
 layer.setAttribute('aria-hidden','true');
 layer.style.left=rect.left+'px';layer.style.top=rect.top+'px';
 layer.style.width=rect.width+'px';layer.style.height=rect.height+'px';
 if(opts.color)layer.style.setProperty('--wfx-color',opts.color);
 const cellPos=idx=>({x:((idx%5)+.5)*20,y:(Math.floor(idx/5)+.5)*(100/6)});
 let html='',dur=reduced?280:760;
 if(kind==='blizzard'||kind==='icebucket'){
  dur=reduced?280:kind==='blizzard'?960:860;
  const flakes=Array.from({length:reduced?6:18},(_,k)=>{
   const x=(7+(k*29)%86).toFixed(1),y=(5+(k*19)%86).toFixed(1),d=(k%6*55)+'ms',sz=(12+(k%3)*5)+'px';
   return '<span class="wfx-flake" style="left:'+x+'%;top:'+y+'%;font-size:'+sz+';animation-delay:'+d+'">'+(kind==='blizzard'?(k%3?'❄':'✦'):(k%2?'💧':'❄'))+'</span>';
  }).join('');
  const streaks=reduced?'':Array.from({length:8},(_,k)=>'<i class="wfx-gust" style="top:'+(8+k*11.5)+'%;animation-delay:'+(k*48)+'ms"></i>').join('');
  const quenches=(opts.cells||[]).slice(0,30).map((idx,k)=>{
   const p=cellPos(idx);
   return '<span class="wfx-quench" style="left:'+p.x.toFixed(2)+'%;top:'+p.y.toFixed(2)+'%;animation-delay:'+(90+(k%6)*38)+'ms"><i></i><b>❄</b></span>';
  }).join('');
  html='<div class="wfx-frost-veil"></div><div class="wfx-gusts">'+streaks+'</div>'+flakes+quenches;
  if(!reduced){board.classList.remove('wfx-chill');void board.offsetWidth;board.classList.add('wfx-chill');setTimeout(()=>board.classList.remove('wfx-chill'),480);}
 }else if(kind==='burn'){
  dur=reduced?280:720;
  const p=cellPos(opts.cell||0);
  const sparks=Array.from({length:reduced?4:12},(_,k)=>{
   const a=(k/12)*Math.PI*2+.2,dist=28+(k%3)*18,dx=(Math.cos(a)*dist).toFixed(1),dy=(Math.sin(a)*dist-18).toFixed(1);
   return '<i class="wfx-spark" style="--dx:'+dx+'px;--dy:'+dy+'px;animation-delay:'+(k%4*28)+'ms"></i>';
  }).join('');
  const flame='<svg class="wfx-flame-svg" viewBox="0 0 48 56" shape-rendering="crispEdges"><path fill="#d9381e" d="M22 4h5v8h5v6h6v12h4v12h-4v8H10v-8H6V30h4V18h6v-6h6z"/><path fill="#ff8d2b" d="M22 12h4v8h6v8h4v12h-4v6H16v-6h-4V28h4v-8h6z"/><path fill="#fff3ad" d="M21 24h6v6h4v10h-4v4h-6v-4h-4V30h4z"/></svg>';
  html='<div class="wfx-anchor" style="left:'+p.x.toFixed(2)+'%;top:'+p.y.toFixed(2)+'%">'
   +'<span class="wfx-ring is-burn"></span><span class="wfx-ring is-burn-outer"></span>'
   +flame+sparks+'</div>';
  if(!reduced){board.classList.remove('wfx-shake');void board.offsetWidth;board.classList.add('wfx-shake');setTimeout(()=>board.classList.remove('wfx-shake'),280);}
 }else if(kind==='clean'){
  dur=reduced?260:660;
  const p=cellPos(opts.cell||0);
  const bubbles=Array.from({length:reduced?4:10},(_,k)=>{
   const a=(k/10)*Math.PI*2,dist=24+(k%3)*14,dx=(Math.cos(a)*dist).toFixed(1),dy=(Math.sin(a)*dist-14).toFixed(1);
   return '<span class="wfx-bubble" style="--dx:'+dx+'px;--dy:'+dy+'px;animation-delay:'+(k%4*32)+'ms">'+(k%2?'✦':'○')+'</span>';
  }).join('');
  html='<div class="wfx-anchor" style="left:'+p.x.toFixed(2)+'%;top:'+p.y.toFixed(2)+'%">'
   +'<span class="wfx-ring is-clean"></span><span class="wfx-sweep"></span>'+bubbles+'</div>';
 }else if(kind==='upgrade'){
  dur=reduced?280:780;
  const p=cellPos(opts.cell||0);
  const arrows=Array.from({length:reduced?3:8},(_,k)=>{
   const dx=((k-3.5)*11).toFixed(1),d=(k%4*45)+'ms';
   return '<span class="wfx-rise" style="--dx:'+dx+'px;animation-delay:'+d+'">'+(k%2?'▲':'✦')+'</span>';
  }).join('');
  html='<div class="wfx-anchor" style="left:'+p.x.toFixed(2)+'%;top:'+p.y.toFixed(2)+'%">'
   +'<span class="wfx-pillar"></span><span class="wfx-ring is-upgrade"></span><span class="wfx-ring is-upgrade-2"></span>'+arrows+'</div>';
 }else if(kind==='heal'){
  dur=reduced?280:860;
  const hearts=Array.from({length:reduced?4:10},(_,k)=>{
   const x=(12+(k*19)%76).toFixed(1),y=(24+(k*23)%56).toFixed(1),d=(k%5*55)+'ms';
   return '<span class="wfx-heart" style="left:'+x+'%;top:'+y+'%;animation-delay:'+d+'">'+(k%3?'♥':'✦')+'</span>';
  }).join('');
  html='<div class="wfx-heal-veil"></div>'+hearts;
  const lv=$('lv');
  if(!reduced&&lv){lv.classList.remove('wfx-heart-pop');void lv.offsetWidth;lv.classList.add('wfx-heart-pop');setTimeout(()=>lv.classList.remove('wfx-heart-pop'),620);}
 }else if(kind==='essence'||kind==='spice'){
  dur=reduced?260:720;
  const p=cellPos(opts.cell||0);
  const motes=Array.from({length:reduced?4:10},(_,k)=>{
   const a=(k/10)*Math.PI*2,dist=26+(k%3)*13,dx=(Math.cos(a)*dist).toFixed(1),dy=(Math.sin(a)*dist-10).toFixed(1);
   return '<span class="wfx-mote" style="--dx:'+dx+'px;--dy:'+dy+'px;animation-delay:'+(k%4*32)+'ms">✦</span>';
  }).join('');
  html='<div class="wfx-anchor" style="left:'+p.x.toFixed(2)+'%;top:'+p.y.toFixed(2)+'%">'
   +'<span class="wfx-ring is-sigil"></span><span class="wfx-core-flash"></span>'+motes+'</div>';
 }
 layer.innerHTML=html;
 document.body.appendChild(layer);
 setTimeout(()=>layer.remove(),dur);
}
let workshopFinishTimer=null,workshopMicroTimer=null;const kitchenLevelUps=new WeakSet();
function clearWorkshopMilestone(){if(workshopFinishTimer!==null)clearTimeout(workshopFinishTimer);workshopFinishTimer=null;$('workshopFinish').hidden=true;$('workshopFinish').innerHTML='';}
function showMicroMilestoneBanner(text){
 const box=$('workshopMicroBanner');if(!box||!text)return;
 if(workshopMicroTimer!==null)clearTimeout(workshopMicroTimer);
 box.textContent=text;box.hidden=false;
 if(!lowEffects)box.animate?.([{opacity:0,transform:'translate(-50%,-8px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:180,easing:'ease-out'});
 workshopMicroTimer=gameTimeout(()=>{box.hidden=true;box.textContent='';workshopMicroTimer=null;},1500);
}
function showWorkshopMilestone(kind,w,count=1,leveled=false){
 if(kind==='kitchen'?$('kitchenP').hidden:$('title').style.display!=='none'||$('townP').style.display==='flex')return;
 clearWorkshopMilestone();const box=$('workshopFinish'),food=kind==='kitchen',values=food?kitchenDishStats(w):weaponStats(w),price=food?kitchenPrice(w):wp(w)+(w.m||0),name=food?kitchenItemName(w):itemName(w);
 box.dataset.kind=kind;box.dataset.raised=String(leveled);box.innerHTML='<span class="finish-art">'+(food?kitchenArt(w):hex(w.c,bands(w),'',w.t,w))+'</span><span><small>'+(leveled?'工藝升星':count>1?'連作完成 ×'+count:'製作完成')+'</small><b>'+esc(name)+'</b><small>'+(food?'滋味 '+values.taste+' · 飽足 '+values.fullness+' · 香氣 '+values.aroma:'攻 '+values.atk+' · 防 '+values.def+' · 速 '+values.spd)+' · '+price+' 金幣</small></span>';box.hidden=false;
 if(!lowEffects)box.animate?.([{opacity:0,transform:'translate(-50%,8px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:180,easing:'ease-out'});
 workshopFinishTimer=gameTimeout(clearWorkshopMilestone,leveled?1800:1100);
}
function presentKitchenResults(outputs){
 const live=outputs.filter(x=>x.item?.k==='w'&&kitchen.g[x.index]===x.item);if(!live.length)return;const chosen=live.find(x=>kitchenLevelUps.has(x.item))||live.reduce((a,b)=>a.item.t>=b.item.t?a:b),raised=kitchenLevelUps.has(chosen.item);
 for(const {item,index}of live){const cell=$('kitchenGrid').children[index];cell?.classList.add('kitchen-complete');if(raised)cell?.classList.add('kitchen-star-complete');gameTimeout(()=>{const current=$('kitchenGrid').children[index];if(kitchen.g[index]===item)current?.classList.remove('kitchen-complete','kitchen-star-complete');},700);kitchenLevelUps.delete(item);}
 showWorkshopMilestone('kitchen',chosen.item,live.length,raised);
}


let forgeFeedbackTimer=null,forgeFeedbackEpoch=0;
const forgeFlashes=new Map();
function clearForgeFeedback(){
 clearWorkshopMilestone();cancelForgeBlizzard();
 cancelWorkshopMerges('forge');
 forgeFeedbackEpoch++;if(forgeFeedbackTimer!==null)clearTimeout(forgeFeedbackTimer);forgeFeedbackTimer=null;
 forgeFlashes.clear();$('forgeCelebration').hidden=true;$('forgeCelebration').innerHTML='';
}
function weaponKindLabel(w){return w?.c!=null?WN[w.c]:'';}
function weaponTierLabel(w){return isLegend(w)?legendKind(w.legendId):NM[w.t]+'級';}
function forgeCellLabel(w){return w?.k==='w'?'<span class="weapon-kind-label">'+esc(weaponKindLabel(w))+'</span><span class="weapon-tier-label">'+esc(weaponTierLabel(w))+'</span>':'';}
function forgeSound(rank){
 if(muted)return;const a=actx();if(!a||a.state!=='running')return;const now=a.currentTime;
 const notes=rank===2?[523.25,659.25,783.99,1046.5,1567.98]:rank===1?[659.25,880,1318.5]:[880];
 notes.forEach((hz,i)=>{const t=now+i*.085,o=a.createOscillator(),gain=a.createGain();o.type='triangle';o.frequency.setValueAtTime(hz,t);gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(rank?.065:.035,t+.009);gain.gain.exponentialRampToValueAtTime(.0001,t+(rank?.46:.16));o.connect(gain);gain.connect(a.destination);o.start(t);o.stop(t+(rank?.5:.2));});
 const hammer=a.createOscillator(),hit=a.createGain();hammer.type='sine';hammer.frequency.setValueAtTime(1900,now);hammer.frequency.exponentialRampToValueAtTime(230,now+.065);hit.gain.setValueAtTime(.06,now);hit.gain.exponentialRampToValueAtTime(.0001,now+.11);hammer.connect(hit);hit.connect(a.destination);hammer.start(now);hammer.stop(now+.12);
}
function presentForgeResults(results,playSound=true){
 const live=(results||[]).filter(x=>x.w&&g[x.i]===x.w);
 if(!live.length||$('title').style.display!=='none'||$('townP').style.display==='flex')return;
 const epoch=forgeFeedbackEpoch;live.forEach(({w,i})=>{
  forgeFlashes.set(i,w);const cell=$('grid').children[i];if(!cell)return;
  cell.classList.add('forge-complete');const spark=document.createElement('span');spark.className='forge-sparks';spark.setAttribute('aria-hidden','true');cell.appendChild(spark);
  gameTimeout(()=>{if(epoch!==forgeFeedbackEpoch||forgeFlashes.get(i)!==w)return;forgeFlashes.delete(i);const current=$('grid').children[i];current?.classList.remove('forge-complete');current?.querySelector('.forge-sparks')?.remove();},700);
 });
 const chosen=live.find(x=>forgeLevelUps.has(x.w))||live.reduce((best,x)=>rankOf(x.w)>rankOf(best.w)?x:best,live[0]),w=chosen.w,rank=isUltimate(w)?2:isLegend(w)?1:0;
 const leveled=forgeLevelUps.has(w);if(playSound||rank||leveled)forgeSound(rank||(leveled?1:0));if(!rank&&!leveled){showWorkshopMilestone('forge',w,live.length);return;}forgeLevelUps.delete(w);
 const color=isLegend(w)?LEGENDS[w.legendId].color:C[w.t],stats=weaponStats(w),box=$('forgeCelebration');
 if(forgeFeedbackTimer!==null)clearTimeout(forgeFeedbackTimer);
 box.dataset.rank=String(rank);box.style.setProperty('--forge-color',color);
 const crestHtml=rank>=1&&typeof WORKSHOP_FAMILIAR_ART!=='undefined'?'<img class="forge-crest-img" src="'+WORKSHOP_FAMILIAR_ART.crest+'" alt="" decoding="async">':'';
 box.innerHTML='<div class="forge-reveal">'+crestHtml+'<span class="forge-rarity">'+(rank===2?'終極鍛造':rank===1?'傳說鍛造':'工藝升星')+' · 完成</span><div class="forge-trophy">'+hex(w.c,bands(w),'',w.t,w)+'</div><strong>'+esc(itemName(w))+'</strong><span class="forge-kind">'+esc(weaponKindLabel(w))+(validElement(w.element)?' · '+esc(elementName(w.element))+'屬性':'')+'</span>'+weaponStarsHTML(w,true)+'<span class="forge-values">⚔ '+stats.atk+'　🛡 '+stats.def+'　💨 '+stats.spd+'</span><small>已加入本局收藏</small></div>';
 if(typeof cheerWorkshopFamiliar==='function')cheerWorkshopFamiliar('forge',rank>=1?'神兵降臨！🔥':'鍛造漂亮！✨');
 box.hidden=false;forgeFeedbackTimer=gameTimeout(()=>{if(epoch===forgeFeedbackEpoch){box.hidden=true;forgeFeedbackTimer=null;}},lowEffects?1200:rank===2?1800:1450);
}


const WEAPON_STAR_THRESHOLDS=[0,3,6,9],WEAPON_STAR_BONUSES=[0,.05,.1,.2];
let weaponMastery=new Map();
const forgeLevelUps=new WeakSet();
function weaponMasteryKey(w){
 if(isLegend(w))return 'l:'+w.legendId;
 return w&&Number.isInteger(w.c)&&w.c>=0&&w.c<10&&Number.isInteger(w.t)&&w.t>=0&&w.t<5?'n:'+w.c+':'+w.t:null;
}
function validMasteryKey(key){return typeof key==='string'&&(/^(?:n:[0-9]:[0-4]|l:(?:[0-9]|1[0-9]))$/).test(key);}
function weaponStarLevel(w){return Number.isInteger(w?.stars)?Math.max(0,Math.min(3,w.stars)):0;}
function weaponStarBonus(w){return WEAPON_STAR_BONUSES[weaponStarLevel(w)];}
function weaponStarXp(w){return Math.max(WEAPON_STAR_THRESHOLDS[weaponStarLevel(w)],Math.min(1000000,Math.floor(Number(w?.starXp)||0)));}
function weaponStarsHTML(w,large=false){
 if(!weaponMasteryKey(w))return '';const level=weaponStarLevel(w);
 return '<span class="weapon-stars'+(large?' stars-large':'')+'" role="img" aria-label="'+level+' 星"><span>'+('★'.repeat(level))+'</span><i>'+('☆'.repeat(3-level))+'</i></span>';
}
function weaponMasteryHTML(w){
 if(!weaponMasteryKey(w))return '';const level=weaponStarLevel(w),xp=weaponStarXp(w),next=WEAPON_STAR_THRESHOLDS[level+1];
 return '<div class="weapon-mastery">'+weaponStarsHTML(w,true)+'<b>'+level+' 星 · 鍛造經驗 '+xp+' 把</b><small>'+(level===3?'已達三星':('累計 '+next+' 把升到 '+(level+1)+' 星，還差 '+Math.max(0,next-xp)+' 把'))+'</small><small>基礎售價、攻擊、防禦、速度 +'+Math.round(weaponStarBonus(w)*100)+'% · 附魔效果另計</small><span>同名稱、同階級獨立累計；每局重新成長。</span></div>';
}
function masterySample(w){const count=weaponMastery.get(weaponMasteryKey(w))||0;return {...w,stars:Math.min(3,Math.floor(count/3)),starXp:count};}
function galleryWeapon(c,t){const w=baseAlbumWeapon(c,t);return albumFromHome?w:masterySample(w);}
function syncMasteryWeapons(key){
 const count=weaponMastery.get(key)||0,level=Math.min(3,Math.floor(count/3));
 [...g,...pack,...bag,hand].forEach(w=>{if(w?.k==='w'&&weaponMasteryKey(w)===key){w.stars=level;w.starXp=count;}});
 best.forEach((w,c)=>{if(w&&weaponMasteryKey({...w,c})===key){w.stars=level;w.starXp=count;}});
}
function recordWeaponCraft(w){
 const key=weaponMasteryKey(w);if(day<1||!key)return 0;
 const previous=weaponMastery.get(key)||0,count=Math.min(1000000,previous+1),level=Math.min(3,Math.floor(count/3));weaponMastery.set(key,count);syncMasteryWeapons(key);syncAchievementMedals();w.stars=level;w.starXp=count;
 if(level>Math.min(3,Math.floor(previous/3))){forgeLevelUps.add(w);toast(itemName(w)+' 升至 '+('★'.repeat(level))+'！售價與攻防速 +'+Math.round(weaponStarBonus(w)*100)+'%');}
 return level;
}
function snapshotWeaponMastery(){return {version:1,counts:[...weaponMastery]};}
function restoreWeaponMastery(raw){
 weaponMastery=new Map();if(raw?.version===1&&Array.isArray(raw.counts))for(const row of raw.counts.slice(0,70))if(Array.isArray(row)&&validMasteryKey(row[0])&&Number.isSafeInteger(row[1])&&row[1]>=0&&row[1]<=1000000)weaponMastery.set(row[0],Math.max(weaponMastery.get(row[0])||0,row[1]));
 // Legacy weapons keep their existing snapshots. Loading never awards craft XP.
 for(const key of weaponMastery.keys())syncMasteryWeapons(key);syncAchievementMedals(false);
}

const KITCHEN_NAMES=['鹽味飯糰','肉醬燴飯','蔬菜炊飯','豪華肉丼','主廚套餐','田園拌飯','香煎肉排','蔬菜燉肉','鄉村濃湯','田園沙拉'];
const KITCHEN_GRADES=['家常','新鮮','精選','特級','頂級'],KITCHEN_TYPES=['主食','主菜','配菜'],KITCHEN_PROCESS=['炊煮卡','煎烤卡','切拌卡'];
const KITCHEN_SKILLS={merge:{name:'料理大師',icon:'🥣',desc:['解鎖食材合成升階','合成料理後返還的食材，有 25% 是原材料食材之一，其餘為一階','返還原材料食材的機率提高至 50%']},purchase:{name:'採買大師',icon:'🧺',desc:['推出食材有 2% 為二階，其餘一階','推出食材有 4% 為二階、2% 為三階','推出食材有 6% 為二階、4% 為三階、2% 為四階']},cool:{name:'火候掌控',icon:'🔥',desc:['爐火餘熱減少 2 步','減少 4 步','減少 6 步']},fresh:{name:'保鮮專家',icon:'🧊',desc:['料理保鮮多 6 步','多 12 步','多 18 步']},spice:{name:'調味學',icon:'🌿',desc:['調味售價加成提高至 15%','提高至 20%','提高至 25%']},pack:{name:'冰箱管理',icon:'🧊',desc:['冰箱開啟 2 格','開啟 4 格','開啟 6 格']},patience:{name:'主廚口碑',icon:'👨‍🍳',desc:['客人耐心多 8 步','多 16 步','多 24 步']}};
const KITCHEN_CHALLENGES=[{name:'晚餐尖峰',icon:'⏱',goal:6,text:'服務本晚全部客人，且沒有任何超時訂單。',kind:'rush'},{name:'蔬食餐會',icon:'🥬',goal:3,text:'售出三道含兩份以上配菜的料理。',kind:'vegetable'},{name:'嚴格食評',icon:'⭐',goal:3,text:'售出三道精選級以上，或至少一星的料理。',kind:'critic'}];
const KITCHEN_SPICES={herb:{name:'香草',icon:'葉',color:'#8fd5a0',stat:'aroma',effect:'香氣 +20%'},spicy:{name:'辛香',icon:'辣',color:'#f49b6e',stat:'taste',effect:'滋味 +20%'},milk:{name:'奶香',icon:'乳',color:'#ffe6ab',stat:'fullness',effect:'飽足 +20%'}};
let sandboxNight=false,kitchen=null,kitchenDrag=null,kitchenSuppressClick=0;
function freshKitchen(){return {achievements:{harvests:0,stars:{}},day:0,g:Array(30).fill(null),heat:Array(30).fill(0),tiles:{},q:Array(5).fill(0),mq:[0,1,2],hand:null,useHeld:false,bag:[],pack:[],skills:{merge:0,purchase:0,cool:0,fresh:0,spice:0,pack:0,patience:0},sp:0,xp:{},orders:[],queue:[],served:0,missed:0,cancelled:0,earned:0,crafted:0,turn:0,challenge:0,progress:0,mode:'ore',done:false,lastRewarded:0,forgeSettlement:null,stock:{m:0,tool:0,o:0},message:'先放食材，再把第一張工序卡拖到附近的空格。',justHeated:new Set()};}
function kitchenLevel(key){return kitchen?.skills[key]||0;}
function kitchenFood(t=0){return {k:'o',t};}
function kitchenOrder(generic=false){const mx=Math.max(0,Math.min(4,Math.floor((day-1)/3))),t=mx>0?(Math.random()<.4?mx:rnd(mx)):0,wait=kitchenOrderPatience(t);return {guest:guestForOrder22(kitchenGuestSerial22++,true),c:generic?null:rnd(10),t,max:wait,wait,uid:++kitchenGuestSerial};}
function startKitchenNight(force=false){
 if(!expandedGameEnabled())return;if(!kitchen)kitchen=freshKitchen();if(kitchen.day===day&&!force)return;
 clearKitchenIngredientFlights();clearKitchenMerges();clearKitchenDepartures();kitchen.day=day;kitchen.special={day,recipe:null,locked:false,sold:0};kitchen.heat.fill(0);kitchen.tiles={};kitchen.q=Array.from({length:5},()=>kitchenRollFood());kitchen.mq=[0,1,2];kitchen.served=0;kitchen.missed=0;kitchen.cancelled=0;kitchen.earned=0;kitchen.progress=0;kitchen.done=false;kitchen.settlement=null;kitchen.stock={m:0,tool:0,o:0};kitchen.challenge=day<=3?0:day<=6?rnd(2):rnd(3);kitchen.mode='ore';kitchen.useHeld=false;
 kitchenCreateOrders();kitchen.message='晚餐營業開始！點空格放食材，拖曳工序卡備料，第三份工序相連就會自動完成料理。';
}
function kitchenRollFood(){const table=[[],[[1,2]],[[1,4],[2,2]],[[1,6],[2,4],[3,2]]][kitchenLevel('purchase')],roll=Math.random()*100;let cumulative=0;for(const [tier,chance]of table){cumulative+=chance;if(roll<cumulative)return tier;}return 0;}
function openKitchen(){if(day<1)return;if(typeof isKitchenEnabled==='function'&&!isKitchenEnabled()){toast('冶煉廠模式未開放餐廳。');return;}if(!sandboxNight){toast('現在是白天；冶煉廠營業結束後，會開啟同一天的晚餐時段。');return;}if(!kitchen?.done&&requireWorkshopTraining('kitchen'))return;return performSceneTransition('餐廳',()=>{if(!kitchen?.done&&requireWorkshopTraining('kitchen'))return;$('sk').style.display='none';startKitchenNight();if(typeof checkNightlyFishKitchenSupply==='function')checkNightlyFishKitchenSupply();$('kitchenP').hidden=false;renderKitchen();saveNow();if(kitchen.done){renderKitchenSettlement();return;}});}
function closeKitchen(){return performSceneTransition('城鎮',()=>{cancelKitchenDrag();clearKitchenIngredientFlights();clearKitchenDepartures();$('kitchenP').hidden=true;$('kitchenModal').hidden=true;showTown();});}
function kitchenNeighbors(i){return nb(i);}
function kitchenGroup(i){const item=kitchen.g[i];if(!item)return [];const out=[i];for(let k=0;k<out.length;k++)for(const n of nb(out[k]))if(!out.includes(n)&&kitchen.g[n]?.k===item.k&&(item.k==='p'||kitchen.g[n].t===item.t))out.push(n);return out;}
function kitchenAuto(i){
 if(!kitchenLevel('merge'))return false;let changed=false,queue=[i],guard=0;
 while(queue.length&&guard++<30){const at=queue.shift(),plan=workshopMaterialPlan(at,kitchen.g);if(!plan)continue;
  const source=new Map(plan.cells.map(j=>[j,{...kitchen.g[j]}]));plan.cells.forEach(j=>kitchen.g[j]=null);
  for(const batch of plan.groups){kitchen.g[batch.target]=kitchenFood(batch.tier);queue.push(batch.target);kitchenRecordMerge(batch.cells,batch.cells.map(j=>source.get(j)),[batch.target],batch.target);}
  changed=true;kitchen.message=plan.cells.length===5?'五包相連！在落點升兩階。':'食材合成升階！';
 }return changed;
}
function kitchenPrepare(i,source='auto'){
 if(kitchen.g[i]||kitchen.heat[i]>0){kitchen.message='工序卡要放在可用的空格。';return false;}
 const mat=moldMaterials(i,kitchen.g);if(!mat){kitchen.message='空格附近需要至少兩包相連的同階食材。';return false;}
 const held=source!=='queue'&&kitchen.hand?.k==='m',s=held?kitchen.hand.s:kitchen.mq[0];const ingredientParts=mat.cells.map(j=>({...kitchen.g[j]}));mat.cells.forEach(j=>kitchen.g[j]=null);kitchen.g[i]=kitchenFreshen({k:'p',s,t:mat.t});
 kitchenRecordMerge(mat.cells,ingredientParts,[i],i);if(held){kitchen.hand=null;kitchen.useHeld=false;}else{kitchen.mq.shift();kitchen.mq.push(kitchenRollProcess());}kitchen.mode='ore';
 kitchen.message='已備好'+KITCHEN_GRADES[mat.t]+KITCHEN_TYPES[s]+'。連成三份工序時會自動完成料理。';kitchenCraft(i,true);return true;
}
function kitchenStars(w){return sandboxSession&&Number.isInteger(w.testStars)?Math.max(0,Math.min(3,w.testStars)):Math.min(3,Math.floor((kitchen?.xp?.[w.c+':'+w.t]||0)/3));}
function kitchenPrice(w,baseOnly=false){const quality=Array.isArray(w.cs)?w.cs.reduce((sum,t)=>sum+[35,65,105,160,235][t],0)/3:[35,65,105,160,235][w.t];return baseOnly?Math.round(quality):Math.round(quality*(1+[0,.05,.1,.2][kitchenStars(w)])*(w.spice?1.1+.05*kitchenLevel('spice'):1));}
function kitchenCraft(at,silent=false){
 const triples=kitchenTriples(at);if(!triples.length){if(!silent)kitchen.message='三份備料需要排成直線或彎線。';return false;}
 const old=kitchen.crafted,batches=triples.map(t=>({...t,parts:t.cells.map(i=>({...kitchen.g[i]}))})),made=[],paths=new Map();
 for(const batch of batches){const key=batch.path.join(',');if(!paths.has(key))paths.set(key,{cells:batch.path,parts:batch.path.map(i=>({...kitchen.g[i]}))});}
 const cb=typeof contractBonuses==='function'?contractBonuses():{};
 const consumed=new Set(batches.flatMap(batch=>batch.cells));
 const hadHotBatch=batches.map(batch=>batch.cells.some(i=>nb(i).some(n=>!consumed.has(n)&&kitchen.heat[n]>0)));
 const baseHeat=Math.max(2,baseWorkshopHeatSteps()-2*kitchenLevel('cool')-(cb.kitchenHeatDelta||0));
 const stoveHeat=typeof isWorkshopFever==='function'&&isWorkshopFever('kitchen')?Math.max(1,Math.ceil(baseHeat/2)):baseHeat;
 for(const i of consumed){kitchen.g[i]=null;kitchen.heat[i]=stoveHeat;kitchen.justHeated.add(i);}
 for(let bi=0;bi<batches.length;bi++){const batch=batches[bi],trio=batch.parts,c=COMBO.indexOf(trio.map(p=>p.s).sort().join('')),t=Math.floor(trio.reduce((sum,p)=>sum+p.t,0)/3);if(c<0)continue;
  const target=batch.target,w=kitchenFreshen({k:'w',c,t,cs:trio.map(p=>p.t),spice:kitchen.tiles[target]||null,...(batches.length>=2?{chainBonus:true}:{}),...(cb.emberTemper&&hadHotBatch[bi]?{emberDish:true}:{})});kitchen.g[target]=w;
  const key=c+':'+t,prev=kitchen.xp[key]||0;kitchen.xp[key]=prev+1;kitchen.crafted++;rememberDish(w);(kitchen.forgedAt||(kitchen.forgedAt={}))[target]=Date.now();made.push(KITCHEN_NAMES[c]);
  if(Math.floor((prev+1)/3)>Math.floor(prev/3)&&prev<9){kitchenLevelUps.add(w);toast(KITCHEN_NAMES[c]+' 升星！');}kitchenRecordMerge(batch.cells,trio,[target],target);
 }
 if(typeof addWorkshopFever==='function'&&made.length){
  addWorkshopFever('kitchen',16*made.length+(made.length>=2&&cb.twinCraft?20:0));
  if(made.length>=2)triggerChainComboFX('kitchenGrid',made.length,'🔥 CHAIN ×'+made.length+' 連續上菜！');
 }
 // Return one ingredient per consumed chain, as in embryo forging; never overwrite a dish.
 for(const path of paths.values()){const free=path.cells.filter(i=>!kitchen.g[i]);if(!free.length)continue;const target=free[rnd(free.length)],chance=[0,0,.25,.5][kitchenLevel('merge')],tier=Math.random()<chance?path.parts[rnd(path.parts.length)].t:0;kitchen.g[target]=kitchenFood(tier);kitchenAuto(target);}
 syncAchievementMedals();reviewMetrics.crafted+=kitchen.crafted-old;kitchen.message='料理完成：'+made.join('、')+'！拖曳到客人即可出餐。';return true;
}
function kitchenStep(){
 const feverOn=typeof isWorkshopFever==='function'&&isWorkshopFever('kitchen');
 kitchenSpecial().locked=true;kitchen.turn++;kitchen.heat=kitchen.heat.map((h,i)=>h>0&&!kitchen.justHeated.has(i)?h-1:h);kitchen.justHeated.clear();
 if(!feverOn)kitchenTickFreshness();
 const expired=[];if(!feverOn)kitchen.orders.forEach((o,i)=>{if(--o.wait<=0)expired.push(i);});kitchen.missed+=expired.length;
 if(typeof tickWorkshopFever==='function')tickWorkshopFever('kitchen');
 for(let k=expired.length-1;k>=0;k--)kitchenRemoveOrder(expired[k]);
 if(expired.length){lives=Math.max(sandboxSession?1:0,lives-expired.length);kitchen.message+=' 訂單超時，生命 -'+expired.length+'。';if(lives<=0){saveHi();gameOver('晚餐訂單超時，最後一顆愛心已用完。');return;}}
 if(!kitchen.orders.length&&!kitchen.queue.length)completeKitchenNight();
}
function kitchenUseHand(i){
 const item=kitchen.hand;if(!item)return false;if(item.k==='m')return kitchenPrepare(i,'hand');
 if(item.k==='z'){const hotCells=kitchen.heat.map((h,idx)=>h>0?idx:-1).filter(idx=>idx>=0);kitchen.heat.fill(0);kitchen.hand=null;kitchen.useHeld=false;kitchen.message='冰水桶：全盤餘熱歸零。';playWorkshopToolFX('kitchenGrid','icebucket',{cells:hotCells});return true;}
 if(item.k==='f'){if(kitchen.g[i]?.k==='waste'){kitchen.message='廚餘需要支付清理費，不能用清潔工具清除。';kitchenWastePrompt(i);return false;}if(!kitchen.g[i]||kitchen.g[i].k==='w'){kitchen.message='清潔工具只清除食材或備料，不能丟掉料理。';return false;}kitchen.message='已清除'+kitchenItemName(kitchen.g[i])+'，完成料理不受影響。';kitchen.g[i]=null;kitchen.hand=null;kitchen.useHeld=false;playWorkshopToolFX('kitchenGrid','clean',{cell:i});return true;}
 if(item.k==='u'){const cell=kitchen.g[i];if(cell?.k!=='o'||cell.t>=4){kitchen.message='請選一包可升階的食材。';return false;}cell.t++;kitchenEnsureFresh(cell);kitchen.message='食材升為'+kitchenGradeName(cell.t)+'。';kitchen.hand=null;kitchen.useHeld=false;playWorkshopToolFX('kitchenGrid','upgrade',{cell:i});kitchenAuto(i);return true;}
 if(kitchen.g[i]||kitchen.heat[i]>0){kitchen.message='這格正在使用或仍有餘熱。';return false;}
 if(item.k==='spice'){kitchen.tiles[i]=item.spice;kitchen.message=KITCHEN_SPICES[item.spice].name+'調味格：'+KITCHEN_SPICES[item.spice].effect+'，售價 +'+kitchenSpiceBonus()+'%，本晚有效。';playWorkshopToolFX('kitchenGrid','spice',{cell:i,color:KITCHEN_SPICES[item.spice].color});}else kitchen.g[i]=item.k==='o'?kitchenEnsureFresh({...item}):item;
 kitchen.hand=null;kitchen.useHeld=false;if(item.k==='o')kitchenAuto(i);return true;
}
function kitchenClick(i){
 if(!expandedGameEnabled()||!kitchen||Date.now()<kitchenSuppressClick)return;
 if(kitchenMergeJobs.size){
  if(sandboxSession&&typeof fastForwardWorkshopMerges==='function')fastForwardWorkshopMerges('kitchen');
  return;
 }
 if(kitchen.done){if(kitchen.g[i]?.k==='w')inspectKitchenDish(kitchen.g[i]);else if(kitchen.g[i]?.k==='waste')kitchenWastePrompt(i);else if(!kitchen.g[i]&&kitchen.hand?.k==='w'){kitchen.g[i]=kitchen.hand;kitchen.hand=null;kitchen.useHeld=false;renderKitchen();}return;}
 clearKitchenMerges();if(kitchen.g[i]?.k==='waste'){kitchenWastePrompt(i);return;}const usingHand=!!(kitchen.useHeld&&kitchen.hand),launch=kitchenIngredientLaunch(i),organizing=usingHand&&kitchen.hand.k==='w';let used=false;
 if(usingHand)used=kitchenUseHand(i);else if(kitchen.mode==='prep')used=kitchenPrepare(i,'queue');else if(kitchen.g[i]?.k==='w'){inspectKitchenDish(kitchen.g[i]);return;}else if(kitchen.g[i]?.k==='p')used=kitchenCraft(i);else if(kitchen.g[i]?.k==='o'){used=kitchenAuto(i);if(!used)kitchen.message=kitchenLevel('merge')?'相連同階食材達三包可合成，五包可在落點升兩階。':'到訓練所學習「料理大師」後，就能合成食材升階。';}else if(kitchen.heat[i]>0)kitchen.message='餘熱還有 '+kitchen.heat[i]+' 步。';else{kitchen.g[i]=kitchenFood(kitchen.q.shift());kitchen.q.push(kitchenRollFood());kitchenAuto(i);used=true;if(typeof hapticPulse==='function')hapticPulse(10);}
 if(used&&!organizing)kitchenStep();if(sandboxSession&&typeof triggerPetAssist==='function')triggerPetAssist('kitchen');renderKitchen();if(!playKitchenMerges(launch,i)&&used&&launch)flyKitchenIngredient(i,launch);
}
function kitchenSell(w,index,clear){
 if(!expandedGameEnabled()||!kitchen||kitchen.done)return false;const order=kitchen.orders[index];if(!order||w?.k!=='w')return false;if(order.c!==null&&order.c!==w.c){kitchen.message='這位客人需要'+KITCHEN_NAMES[order.c]+'。';return false;}if(w.t<order.t){kitchen.message='品質需要'+KITCHEN_GRADES[order.t]+'級以上。';return false;}
 const failed=kitchenRequirementFailure(w,order);if(failed){kitchen.message=failed;return false;}const menuBonus=kitchenMenuBonus(w),statBonus=order.need?.1:0,like=guestPreferenceBonus(w,order,true),medalBonus=medalBonuses().dishSale,momBonus=typeof kitchenSaleMomentumBonus==='function'?kitchenSaleMomentumBonus(w,order):0,price=Math.round(kitchenPrice(w)*(1+like)*(1+menuBonus)*(1+statBonus)*(1+medalBonus)*(1+momBonus));if(menuBonus)kitchenSpecial().sold++;coins+=price;earned+=price;dEarn+=price;all++;kitchen.earned+=price;kitchen.served++;reviewMetrics.served++;if(kitchen.challenge===1&&COMBO[w.c].split('').filter(s=>s==='2').length>=2)kitchen.progress++;if(kitchen.challenge===2&&(w.t>=2||kitchenStars(w)>=1))kitchen.progress++;
 if(typeof addWorkshopFever==='function')addWorkshopFever('kitchen',18+(contractBonuses().saleFever||0));
 recordFestival('food',w);clear();kitchenRemoveOrder(index);kitchen.message='出餐成功！'+KITCHEN_NAMES[w.c]+' +'+price+' 金幣'+(like?' · 喜好 +10%':'')+(menuBonus?' · 主打 +20%':'')+(statBonus?' · 狀態訂單 +10%':'')+(medalBonus?' · 紀念章 +'+Math.round(medalBonus*100)+'%':'')+(momBonus?' · 契約／狂熱 +'+Math.round(momBonus*100)+'%':'');if(!kitchen.orders.length&&!kitchen.queue.length)completeKitchenNight();else kitchenStep();saveHi();renderKitchen();saveNow();return true;
}
function completeKitchenNight(){
 if(!kitchen||kitchen.done)return;kitchen.done=true;const c=KITCHEN_CHALLENGES[kitchen.challenge],passed=c.kind==='rush'?kitchen.served>=kitchen.total&&kitchen.missed===0:kitchen.progress>=c.goal,paid=kitchen.lastRewarded!==day;
 const bonus=paid?120+kitchen.served*20+(passed?150:0):0;let pointReward={points:0,gold:0};if(paid){kitchen.lastRewarded=day;coins+=bonus;earned+=bonus;dEarn+=bonus;pointReward=grantDailyWorkshopSkill('kitchen');pendingChests++;kitchen.bag.push({k:'spice',spice:passed?'milk':'herb'});}
 kitchen.settlement={served:kitchen.served,missed:kitchen.missed,cancelled:kitchen.cancelled||0,earned:kitchen.earned,challenge:kitchen.challenge,passed,bonus,points:pointReward.points,skillGold:pointReward.gold,spice:paid?1:0};renderKitchenSettlement();
 reviewMetrics.nights++;reviewMetrics.nightTurns+=kitchen.turn;saveReviewProgress();
}
function renderKitchenSettlement(){const r=kitchen?.settlement;if(!r)return;const c=KITCHEN_CHALLENGES[r.challenge],organize=kitchenLevel('pack')>0&&day>1,isSprintEnd=typeof activeRunMode==='function'&&activeRunMode()==='sprint9'&&day>=9&&!ensureWorkshopMomentum().sprintDone; kitchenModal('晚餐營業完成','<p>出餐 '+r.served+' 位 · 超時 '+r.missed+' 位 · 取消 '+(r.cancelled||0)+' 位</p><p>料理收入 '+r.earned+' 金幣</p><p>'+c.icon+c.name+'：'+(r.passed?'挑戰成功':'下次再挑戰')+'</p><p>營業獎勵 '+r.bonus+' 金幣 · '+(r.skillGold?'技能已滿轉換 '+r.skillGold+' 金幣':'廚房技能點 '+r.points)+' · 調味包 '+r.spice+'</p>'+(typeof settlementNextHookHTML==='function'?settlementNextHookHTML('kitchen'):'')+(organize?'<button class="kitchen-wide" onclick="openKitchenOrganize()">先整理料理進冰箱</button>':'')+'<button class="pri kitchen-wide" onclick="finishKitchenNight()">'+(isSprintEnd?'🏆 查看 9 天衝分總結算':'結束夜晚，進入隔天')+'</button>');}
function finishKitchenNight(){if(day<1||!sandboxNight||!kitchen?.done||kitchen.day!==day||lives<=0)return;if(typeof activeRunMode==='function'&&activeRunMode()==='sprint9'&&day>=9&&!ensureWorkshopMomentum().sprintDone){ensureWorkshopMomentum().sprintDone=true;$('kitchenModal').hidden=true;saveHi();saveNow();ov('🏆 9 天極速衝分完成！','最終總分：⭐ '+score()+' · 總金幣：💰 '+coins+' · 累計服務 '+all+' 位客人 · 遠征勝利 '+expeditionState.victories+' 場！可繼續無盡經營或回首頁再挑戰新高分！','繼續經營第 10 天',()=>{performSceneTransition('城鎮',()=>{$('kitchenP').hidden=true;setSandboxNight(false);newDay();saveNow();});});return;}return performSceneTransition('城鎮',()=>{if(!sandboxNight||!kitchen?.done||kitchen.day!==day||lives<=0)return;$('kitchenModal').hidden=true;$('kitchenP').hidden=true;setSandboxNight(false);newDay();saveNow();});}
const KITCHEN_STAT_NAMES={taste:'滋味',fullness:'飽足',aroma:'香氣'};
function kitchenSpecial(){if(!kitchen.special||kitchen.special.day!==day)kitchen.special={day,recipe:null,locked:kitchen.turn>0,sold:0};return kitchen.special;}
function openKitchenSpecial(){
 const special=kitchenSpecial(),editable=!kitchen.done&&!special.locked&&kitchen.turn===0;
 kitchenModal('今晚主打菜','<p>主打菜成交價額外 +20%；選擇後會有一張指定主打訂單。第一步前可更換，開始營業後固定。'+(editable?'':'本晚已開始，明晚可重新選擇。')+'</p><div class="kitchen-recipe-list">'+KITCHEN_NAMES.map((name,c)=>'<button '+(!editable?'disabled':'')+' aria-pressed="'+(special.recipe===c)+'" onclick="chooseKitchenSpecial('+c+')">'+kitchenArt({k:'w',c,t:0})+'<b>'+name+'</b>'+kitchenRecipeStrip(c)+'</button>').join('')+'</div>');
}
function chooseKitchenSpecial(recipe){
 const special=kitchenSpecial();if(!Number.isInteger(recipe)||recipe<0||recipe>9||special.locked||kitchen.turn>0||kitchen.done)return false;
 special.recipe=recipe;const list=[...kitchen.orders,...kitchen.queue],o=list.find(x=>x.specialOrder)||list.find(x=>x.c!==null&&!x.need);
 if(o){o.c=recipe;o.specialOrder=true;}
 $('kitchenModal').hidden=true;kitchen.message='今晚主打：'+KITCHEN_NAMES[recipe]+'，成交額外 +20%。開始第一步後固定。';renderKitchen();saveNow();return true;
}
function kitchenSpecialLabel(){const s=kitchenSpecial();return s.recipe===null?'主打未選':('主打 '+KITCHEN_NAMES[s.recipe]);}
function assignKitchenStatOrder(list){
 if(day<4)return;const o=list.find(x=>x.c===null);if(!o)return;const key=['taste','fullness','aroma'][(day-4)%3];o.need={key,value:{taste:15+8*o.t,fullness:20+6*o.t,aroma:18+7*o.t}[key]};
}
function kitchenNeedText(o){return o?.need?KITCHEN_STAT_NAMES[o.need.key]+' ≥'+o.need.value:'';}
function kitchenRequirementFailure(w,o){if(!o?.need)return '';const value=kitchenDishStats(w)[o.need.key];return value<o.need.value?'這位客人需要'+kitchenNeedText(o)+'，目前為 '+value+'。':'';}
function kitchenOrderRecipeHTML(o){
 if(o.need)return `<small class="kitchen-stat-need"><span>${kitchenNeedText(o)}</span><span>成交 +10%</span></small>`;
 return o.c===null?'<small>配方不限</small>':kitchenRecipeStrip(o.c);
}
function kitchenMenuBonus(w){return kitchenSpecial().recipe===w.c ? .2 : 0;}
function validateKitchenMenu(k){
 const s=k.special;k.special=s&&s.day===k.day&&(s.recipe===null||Number.isInteger(s.recipe)&&s.recipe>=0&&s.recipe<10)?{day:s.day,recipe:s.recipe,locked:!!s.locked||k.turn>0,sold:Number.isSafeInteger(s.sold)&&s.sold>=0?s.sold:0}:{day:k.day,recipe:null,locked:k.turn>0,sold:0};
 for(const o of [...k.orders,...k.queue])if(o.need&&(!Object.hasOwn(KITCHEN_STAT_NAMES,o.need.key)||!Number.isSafeInteger(o.need.value)||o.need.value<1||o.need.value>300))throw new Error('餐廳狀態需求錯誤');return k;
}

function kitchenProcessWeights(){const weights=[1,1,1];for(const o of kitchen?.orders||[]){if(o.c!==null)for(const s of COMBO[o.c])weights[+s]++;else if(o.need)weights[{fullness:0,taste:1,aroma:2}[o.need.key]]+=2;}return weights;}
function kitchenRollProcess(){const weights=kitchenProcessWeights();let value=Math.random()*weights.reduce((a,b)=>a+b,0);for(let s=0;s<3;s++){value-=weights[s];if(value<0)return s;}return 2;}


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

function kitchenStow(){if(!kitchen.hand)return;if(kitchen.hand.k==='w'){if(kitchen.pack.length>=2*kitchenLevel('pack')){toast('冰箱已滿，請先把料理放回棋盤。');return;}kitchen.pack.push(kitchen.hand);}else kitchen.bag.push(kitchen.hand);kitchen.hand=null;kitchen.useHeld=false;kitchen.mode='ore';renderKitchen();saveNow();}
function kitchenBagGroups(){
 const groups=new Map();kitchen.bag.forEach((w,i)=>{const key=JSON.stringify(w,Object.keys(w).sort()),row=groups.get(key);if(row)row.count++;else groups.set(key,{w,index:i,count:1});});return [...groups.values()];
}
function openKitchenBag(){kitchenModal('🎒 廚房道具箱','<div class="kitchen-tool-list">'+kitchenBagGroups().map(({w,index,count})=>'<button onclick="takeKitchenBag('+index+')"><span class="kitchen-bag-art">'+kitchenArt(w)+(count>1?'<b class="kitchen-bag-count" aria-label="數量 '+count+'">×'+count+'</b>':'')+'</span><span><b>'+kitchenItemName(w)+'</b><small>'+kitchenItemEffect(w)+'</small><strong>點擊拿到手持欄</strong></span></button>').join('')+'</div>'+(kitchen.bag.length?'':'<p>道具箱是空的。可到菜市場購買。</p>'));}
function takeKitchenBag(index){
 if(!kitchen.bag[index])return;if(kitchen.hand?.k==='w'){if(kitchen.pack.length>=2*kitchenLevel('pack')){toast('冰箱已滿，請先把手持料理放回棋盤。');return;}kitchen.pack.push(kitchen.hand);}else if(kitchen.hand)kitchen.bag.push(kitchen.hand);
 kitchen.hand=kitchen.bag.splice(index,1)[0];kitchen.useHeld=false;kitchen.mode='ore';$('kitchenModal').hidden=true;kitchen.message='已取出'+kitchenItemName(kitchen.hand)+'。可繼續放食材，拖曳手持物品才使用。';renderKitchen();saveNow();
}
function openKitchenFridge(){
 const rows=sortedFoods(kitchen.pack.map((w,index)=>({w:kitchenEnsureFresh(w),index})),fridgeFilter,fridgeSort);kitchenModal('🧊 冰箱','<p>容量 '+kitchen.pack.length+'/'+2*kitchenLevel('pack')+' · 顯示 '+rows.length+' 份。冰箱暫停保鮮倒數，取出後接續。</p>'+foodViewControls('fridge',fridgeFilter,fridgeSort)+'<div class="kitchen-item-list">'+rows.map(({w,index})=>'<button onclick="takeKitchenFridge('+index+')">'+kitchenArt(w)+'<small>'+kitchenItemName(w)+'</small>'+foodTags(w)+'<small>保鮮 '+w.fresh+' 步</small></button>').join('')+'</div>'+(rows.length?'':'<p>這個分類沒有料理。</p>'));
}
function takeKitchenFridge(i){if(!kitchen.pack[i])return;const take=kitchen.pack[i];if(kitchen.hand?.k==='w')kitchen.pack[i]=kitchen.hand;else{if(kitchen.hand)kitchen.bag.push(kitchen.hand);kitchen.pack.splice(i,1);}kitchen.hand=take;$('kitchenModal').hidden=true;kitchen.useHeld=false;kitchen.mode='ore';renderKitchen();saveNow();}
function openKitchenMarket(){
 const button=(kind,value,group,price,body)=>'<button '+(!kitchenStockRemaining(group)||!sandboxSession&&coins<price?'disabled':'')+' onclick="buyKitchen(\''+kind+'\','+value+')">'+body+'</button>';
 let h='<p>買入後放進道具箱，再拿到手持欄使用。'+(sandboxSession?'後台無限金錢、不限購。':'今晚剩餘：工序卡 '+kitchenStockRemaining('m')+'/3、食材 '+kitchenStockRemaining('o')+'/3、工具／調味 '+kitchenStockRemaining('tool')+'/1。')+'</p><h3>料理工序卡</h3><div class="kitchen-item-list">';
 for(let s=0;s<3;s++)h+=button('m',s,'m',200,kitchenProcessArt(s)+'<b>'+KITCHEN_PROCESS[s]+'</b><small>至少兩包同階 → '+KITCHEN_TYPES[s]+'</small><strong>💰200</strong>');
 h+='</div><h3>食材 · 五階外形各不相同</h3><div class="kitchen-item-list">';for(let t=0;t<5;t++){const price=[50,90,145,220,330][t];h+=button('o',t,'o',price,kitchenArt({k:'o',t})+'<b>'+kitchenGradeName(t)+'</b><small>'+['日常布袋','新鮮菜籃','精選木箱','特級保冷箱','頂級山珍禮盒'][t]+'</small><strong>💰'+price+'</strong>');}
 h+='</div><h3>工具與調味</h3><p>工具使用一次消耗；調味格可在本晚反覆製作帶風味的料理。工具與調味共用每日庫存。</p><div class="kitchen-tool-list">';for(const key of ['z','f','u','herb','spicy','milk']){const item=KITCHEN_SPICES[key]?{k:'spice',spice:key}:{k:key},price=KITCHEN_TOOL_INFO[key]?.price||200;h+=button(key,0,'tool',price,kitchenArt(item)+'<span><b>'+kitchenItemName(item)+'</b><small>'+kitchenItemEffect(item)+'</small><strong>💰'+price+'</strong></span>');}kitchenModal('🥕 菜市場',h+'</div>');
}
function buyKitchen(kind,value){if(!kitchen||day<1||!sandboxNight)return false;let item,price,group;if(kind==='m'&&Number.isInteger(value)&&value>=0&&value<3){item={k:'m',s:value};price=200;group='m';}else if(kind==='o'&&Number.isInteger(value)&&value>=0&&value<5){item=kitchenFood(value);price=[50,90,145,220,330][value];group='o';}else if(Object.hasOwn(KITCHEN_SPICES,kind)){item={k:'spice',spice:kind};price=200;group='tool';}else if(['z','f','u'].includes(kind)){item={k:kind};price=kind==='f'?200:500;group='tool';}else return false;if(!kitchenStockRemaining(group)){toast('這類商品今晚已售完。');return false;}if(!sandboxSession&&coins<price){toast('金幣不足。');return false;}if(!sandboxSession)coins-=price;kitchen.stock[group]++;kitchen.bag.push(item);saveNow();renderKitchen();openKitchenMarket();toast('已放入廚房道具箱：'+kitchenItemName(item));return true;}
function openKitchenSkills(){renderLearnedKitchenSkills();}
function upgradeKitchenSkill(key){
 if(!expandedGameEnabled()||trainingReadOnly||!$('kitchenP').hidden||trainingBranch!=='kitchen'||$('townP').style.display!=='flex'||$('sk').style.display!=='flex'||!Object.hasOwn(KITCHEN_SKILLS,key)||kitchenLevel(key)>=3||kitchen.sp<1||Object.values(kitchen.skills).every(n=>!n)&&key!=='merge')return false;
 kitchen.skills[key]++;kitchen.sp--;const surplus=convertWorkshopSurplus('kitchen');if(surplus)toast('餐廳技能已滿，多餘技能點轉換 '+surplus+' 金幣。');if(key==='cool')kitchen.heat=kitchen.heat.map(h=>Math.max(0,h-2));if(key==='fresh')kitchen.g.forEach(w=>{if(w?.k==='w'&&w.fresh>0)w.fresh+=6;});if(key==='patience')[...kitchen.orders,...kitchen.queue].forEach(o=>{o.max+=8;o.wait+=8;});renderSk();if(!$('kitchenP').hidden)renderKitchen();if($('townP').style.display==='flex')renderTown();saveNow();return true;
}
function openKitchenRecipes(t=0){
 t=Math.max(0,Math.min(4,Math.trunc(+t)||0));const tabs='<div class="kitchen-grade-tabs" role="group" aria-label="選擇食譜階級">'+KITCHEN_GRADES.map((name,i)=>'<button aria-pressed="'+(i===t)+'" onclick="openKitchenRecipes('+i+')">'+(i+1)+'階<br>'+name+'</button>').join('')+'</div>';
 kitchenModal('📖 料理食譜','<button class="exp-wide" onclick="openKitchenSpecial()">'+kitchenSpecialLabel()+' · 設定今晚主打</button>'+tabs+'<p>圖示依階級改變餐具、配料與擺盤。點料理可欣賞五階造型與查看狀態；同款同階累計製作 3／6／9 次升星。</p><div class="kitchen-recipe-list">'+KITCHEN_NAMES.map((name,c)=>'<button onclick="inspectKitchenDish({k:\'w\',c:'+c+',t:'+t+'})">'+kitchenArt({k:'w',c,t})+'<b>'+name+'</b>'+kitchenRecipeStrip(c,true)+'</button>').join('')+'</div>');
}
function inspectKitchenDish(w){
 const star=kitchenStars(w),stats=kitchenDishStats(w),spice=KITCHEN_SPICES[w.spice];
 kitchenModal(kitchenGradeName(w.t)+' '+KITCHEN_NAMES[w.c],'<div class="kitchen-dish-preview">'+kitchenArt(w)+'</div><p class="kitchen-star-summary">'+('★'.repeat(star))+('☆'.repeat(3-star))+' · 同款同階製作 '+(kitchen?.xp?.[w.c+':'+w.t]||0)+' 次</p><div class="kitchen-stat-row"><span>滋味<b>'+stats.taste+'</b></span><span>飽足<b>'+stats.fullness+'</b></span><span>香氣<b>'+stats.aroma+'</b></span></div><p>'+(spice?spice.icon+' '+spice.name+'風味：'+spice.effect+' · 售價 +'+kitchenSpiceBonus()+'%<br>':'')+'目前售價 '+kitchenPrice(w)+' 金幣</p>'+kitchenRecipeStrip(w.c,true)+'<p class="food-effect-note">冰箱解鎖後可作遠征補給：'+dishSupplyDescription(w)+'。恢復的是本場戰鬥生命，不是經營愛心；戰前選定一份，每場最多使用一份，發動後消耗。</p><h3>五階料理造型</h3><div class="kitchen-tier-gallery">'+KITCHEN_GRADES.map((name,t)=>'<button aria-pressed="'+(t===w.t)+'" onclick="inspectKitchenDish({k:\'w\',c:'+w.c+',t:'+t+'})">'+kitchenArt({k:'w',c:w.c,t})+'<small>'+(t+1)+'階<br>'+name+'</small></button>').join('')+'</div><p>升階增加滋味、飽足、香氣與基礎售價；升星額外提升 5%／10%／20%。棋盤上的料理可拖到客人出餐，或拖到冰箱收納。</p>');
}
function openKitchenChallenge(){if(kitchen.done){renderKitchenSettlement();return;}const c=KITCHEN_CHALLENGES[kitchen.challenge];kitchenModal('今晚營業目標','<button class="exp-wide" onclick="openKitchenSpecial()">'+kitchenSpecialLabel()+' · 主打菜設定</button><h3>'+c.icon+c.name+'</h3><p>'+(c.kind==='rush'?'服務本晚 '+kitchen.total+' 位客人，且沒有任何超時訂單。':c.text)+'</p><p>完成營業：餐廳技能點1、寶箱1；技能已滿改1000金幣。主打料理成交另加20%，狀態需求訂單另加10%。</p>'+(sandboxSession?'<h3>後台切換挑戰</h3>'+KITCHEN_CHALLENGES.map((ch,i)=>'<button class="kitchen-wide" onclick="setKitchenChallenge('+i+')">'+ch.icon+ch.name+'</button>').join(''):''));}
function setKitchenChallenge(index){if(!sandboxSession||!KITCHEN_CHALLENGES[index])return;startKitchenNight(true);kitchen.challenge=index;kitchenCreateOrders();$('kitchenModal').hidden=true;renderKitchen();}
function kitchenHelp(){kitchenModal('廚房操作','<p>① 點空格或拖第一包食材到棋盤。初始只推出一階食材，第一點技能只能學料理大師。學習後三包相連升一階，四包得到兩包高一階，五包相連（包含交叉形）在最後落點升兩階；料理大師二／三級增加返還原階食材的機率，高階食材的推出機率另由「採買大師」提升。</p><p>② 拖第一張工序卡到至少兩包同階食材附近（相連的同階食材會一起消耗）的空格，做出主食、主菜或配菜。也可以點工序卡，再點空格。</p><p>③ 像冶煉廠一樣，第三份工序連成直線或彎線就會自動完成料理；三份備料合成到最後放置的位置；全盤每條不分岔的連線都會檢查，沿線每相鄰三份可重疊判定：ABC、BCD、CDE。四連線做兩道，五連線做三道，成品出現在各組中間格；交叉形不當成一條五連線。</p><p>④ 拖料理到上方客人出餐。冰箱可收納，點道具箱可拿出買來的食材、工序卡或工具；拿出後仍可點空格放食材，要用手持物品時再點選或拖曳。</p><p>⑤ 放食材、備料、料理、使用工具及出餐會推進一步；看食譜、逛市場、整理道具不消耗步數。食材與備料沒有保鮮倒數；只有完成料理有 32 步保鮮，保鮮專家每級增加 6 步。超時變成佔格廚餘，第1–3天每格15金幣、第4–6天30金幣，之後50金幣清理並推進一步，請愛護食物；冰箱會暫停料理保鮮倒數。</p><p>⑥ 客人數由 3／4／5 位逐日增加，第四天起為 5–8 位；料理品質要求也會逐步提升。完成本晚訂單後結算，再進入隔天白天。回城鎮不會結束營業。點客人可保留或取消訂單；取消扣一顆愛心。</p>');}

let kitchenDeliverPick=null;
function cancelKitchenDrag(){clearKitchenPreview();kitchenDrag?.ghost?.remove();kitchenDrag=null;}
function startKitchenDrag(e){
 if(!expandedGameEnabled()||kitchenMergeJobs.size||e.button>0)return;const target=e.target.closest('[data-kdrag]');if(!target)return;const kind=target.dataset.kdrag,index=+(target.dataset.ki||0),w=kind==='dish'?kitchen.g[index]:kind==='hand'?kitchen.hand:kind==='process'?{k:'m',s:kitchen.mq[0]}:kitchenFood(kitchen.q[0]);if(!w||kitchen.done&&!(kind==='dish'||kind==='hand'&&w.k==='w'))return;
 e.preventDefault();const isTouch=e.pointerType==='touch',offsetY=isTouch?46:0,ghost=document.createElement('div');ghost.className='kitchen-drag-ghost'+(isTouch?' is-touch-drag':'');ghost.innerHTML=kitchenArt(w);ghost.style.left=(isTouch?e.clientX:e.clientX-30)+'px';ghost.style.top=(isTouch?e.clientY:e.clientY-30)+'px';document.body.appendChild(ghost);kitchenDrag={kind,index,w,ghost,x:e.clientX,y:e.clientY,moved:false,pointer:e.pointerId,isTouch,offsetY};
}
function moveKitchenDrag(e){const d=kitchenDrag;if(!d||d.pointer!==e.pointerId)return;d.moved=d.moved||Math.hypot(e.clientX-d.x,e.clientY-d.y)>5;d.ghost.style.left=(d.isTouch?e.clientX:e.clientX-30)+'px';d.ghost.style.top=(d.isTouch?e.clientY:e.clientY-30)+'px';updateKitchenDragPreview(e);}
function finishKitchenDrag(e){
 const d=kitchenDrag;if(!d||d.pointer!==e.pointerId)return;clearKitchenMerges();const launch=kitchenDraggedIngredientLaunch(d,e),dropX=e.clientX,dropY=e.clientY-(d.offsetY||0);kitchenSuppressClick=Date.now()+250;cancelKitchenDrag();if(kitchen.done&&d.moved){finishKitchenOrganizingDrag(d,{clientX:dropX,clientY:dropY});return;}if(!d.moved){if(d.kind==='process'){kitchenDeliverPick=null;selectKitchenProcess();}else if(d.kind==='ore'){kitchenDeliverPick=null;selectKitchenIngredients();}else if(d.kind==='hand'){if(d.w?.k==='w'&&kitchenDishMatchesAnyOrder(d.w)){kitchenDeliverPick=kitchenDeliverPick?.kind==='hand'?null:{kind:'hand'};if(kitchenDeliverPick)kitchen.message='已選取手持料理：點擊上方亮起訂單即可快速出餐';renderKitchen();}else{kitchenDeliverPick=null;selectKitchenHeld();}}else if(d.kind==='dish'){if(kitchenDishMatchesAnyOrder(d.w)&&!(kitchenDeliverPick?.kind==='dish'&&kitchenDeliverPick.index===d.index)){kitchenDeliverPick={kind:'dish',index:d.index};kitchen.message='已選取 '+kitchenItemName(d.w)+'：點擊上方亮起訂單即可快速出餐（再點一次看詳情）';renderKitchen();}else{kitchenDeliverPick=null;inspectKitchenDish(d.w);}}return;}
 kitchenDeliverPick=null;
 const hit=document.elementFromPoint(dropX,dropY),cell=hit?.closest('.kc'),order=hit?.closest('[data-ko]'),fridge=hit?.closest('#kitchenFridge'),clear=()=>{if(d.kind==='dish')kitchen.g[d.index]=null;else if(d.kind==='hand')kitchen.hand=null;};
 if(d.w.k==='w'&&order){if(kitchenSell(d.w,+order.dataset.ko,clear)&&typeof hapticPulse==='function')hapticPulse(20);return;}if(d.w.k==='w'&&fridge){if(kitchen.pack.length>=2*kitchenLevel('pack'))kitchen.message='冰箱已滿或尚未解鎖，請提升冰箱管理。';else{clear();kitchen.pack.push(d.w);kitchen.message='料理已放入冰箱。';if(typeof hapticPulse==='function')hapticPulse(10);}renderKitchen();return;}
 if(!cell){renderKitchen();return;}const i=+cell.dataset.ki;let used=false;
 if(d.kind==='process'){kitchen.useHeld=false;used=kitchenPrepare(i,'queue');}else if(d.kind==='ore'){kitchen.useHeld=false;kitchen.mode='ore';if(!kitchen.g[i]&&!kitchen.heat[i]){kitchen.g[i]=kitchenFood(kitchen.q.shift());kitchen.q.push(kitchenRollFood());kitchenAuto(i);used=true;if(typeof hapticPulse==='function')hapticPulse(10);}}
 else if(d.kind==='hand')used=kitchenUseHand(i);else if(d.kind==='dish'&&!kitchen.g[i]&&!kitchen.heat[i]){clear();kitchen.g[i]=d.w;kitchen.message='已移動料理。';}
 if(used&&!(d.kind==='hand'&&d.w.k==='w'))kitchenStep();renderKitchen();if(!playKitchenMerges(launch,i)&&used&&launch)flyKitchenIngredient(i,launch);
}
function installKitchenControls(){const p=$('kitchenP');$('kitchenGrid').addEventListener('pointerover',kitchenHoverPreview);$('kitchenGrid').addEventListener('pointerleave',()=>{if(!kitchenDrag)clearKitchenPreview();});p.addEventListener('pointerdown',startKitchenDrag);document.addEventListener('pointermove',moveKitchenDrag,{passive:true});document.addEventListener('pointerup',finishKitchenDrag);document.addEventListener('pointercancel',cancelKitchenDrag);document.addEventListener('keydown',e=>{if(e.key==='Escape'){cancelKitchenDrag();$('kitchenModal').hidden=true;}});}

const NIGHT_DECOR_ROWS=[
 ['night-sp-jar','螢火蟲玻璃燈',420,'spring','night-jar',38,54],['night-sp-petal','櫻花夜燈',460,'spring','night-flower',40,64],['night-sp-moon','月見花圃',380,'spring','night-garden',54,34],
 ['night-su-jelly','水母浮光燈',500,'summer','night-jelly',38,61],['night-su-shell','貝殼燈串',460,'summer','night-garland',67,47],['night-su-star','星沙路標',400,'summer','night-star',42,59],
 ['night-au-pumpkin','南瓜燈',420,'autumn','night-pumpkin',43,44],['night-au-maple','楓葉燈籠',460,'autumn','night-lantern',37,62],['night-au-harvest','豐收燭台',480,'autumn','night-candle',47,53],
 ['night-wi-ice','冰晶提燈',480,'winter','night-crystal',38,58],['night-wi-snow','雪花燈串',460,'winter','night-garland',67,47],['night-wi-aurora','極光晶簇',560,'winter','night-aurora',53,54]
];
function isSandboxNight(){return day>0&&sandboxNight;}
function setSandboxNight(value){
 if(!expandedGameEnabled())return;discardCityEdit();cancelCityPresetSave();sandboxNight=!!value;if(sandboxNight)startKitchenNight();$('townScenery').dataset.season='';$('townWeather').dataset.season='';$('townDecorFront').dataset.key='';$('townQueue').dataset.visitors='';cityRevision++;clearForgeFeedback();
}
function toggleSandboxNight(){if(!sandboxSession)return;cancelKitchenDrag();$('kitchenP').hidden=true;$('kitchenModal').hidden=true;setSandboxNight(!sandboxNight);render();showTown();}
function sandboxEndForgeDay(){
 if(lastCompletedDay>=day||orders.length||dq.length)return;lastCompletedDay=day;grantDailyWorkshopSkill('forge');pendingChests++;gachaUsed=false;skillDone=false;spentToday=0;setSandboxNight(true);showTown();toast('白天營業結束！同一天的晚餐時段開始，前往廚房餐廳。');
}
function nightTownPalette(p){if(!isSandboxNight())return p;const colors=[['#182944','#354c43','#817c68'],['#122d46','#777267','#99917b'],['#25253e','#534735','#988574'],['#152641','#718694','#8298ae']][townVisualSeason()];return {...p,sky:colors[0],ground:colors[1],road:colors[2],tree:'#314a4c',light:'#617b6f'};}
function nightSkyArt(si){
 const moon=['#fff0bf','#d3eef1','#f8d5a1','#d8edff'][si];let stars='';for(let i=0;i<18;i++){const x=12+(i*67)%339,y=8+(i*17)%93;if(x>90&&x<260)continue;stars+='<path fill="'+(i%3?moon:'#90b6cd')+'" opacity="'+(.4+(i%3)*.2)+'" d="M'+x+' '+y+'h2v2h-2z"/>';}
 return '<svg viewBox="0 0 360 620" preserveAspectRatio="none" aria-hidden="true"><g shape-rendering="crispEdges">'+stars+'<path fill="'+moon+'" d="M306 11h15v4h5v7h4v14h-4v6h-6v4h-15v-4h-6v-7h-4V22h4v-6h7z"/><path fill="'+(si===1?'#7199ad':'#c5b68b')+'" opacity=".4" d="M310 18h5v5h-5zM319 30h6v6h-6zM303 33h4v4h-4z"/></g></svg>';
}
function renderTownNight(){
 
 const strip=$('townSandboxStrip');if(strip)strip.hidden=!sandboxSession;
 $('townReviewSave22').hidden=!sandboxSession&&day<1;$('townReviewSave22').setAttribute('aria-label',sandboxSession?'後台測試進度':'遊戲進度與備份');$('townReviewSave22').innerHTML=sandboxSession?pxIcon('test')+' 進度':pxIcon('save');const night=isSandboxNight(),si=townVisualSeason();$('townP').dataset.time=night?'night':'day';$('sandboxNightToggle').hidden=!sandboxSession;$('sandboxNightToggle').innerHTML=night?pxIcon('sun')+' 切白天':pxIcon('moon')+' 切夜晚';
 if($('townAmbient'))$('townAmbient').innerHTML=sandboxSession?pxIcon('ambient')+' 音場':pxIcon('ambient');
 if($('townHomeBtn'))$('townHomeBtn').innerHTML=sandboxSession?pxIcon('home')+' 首頁':pxIcon('home');const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();$('townKitchen').hidden=false;$('townKitchen').classList.toggle('is-mode-disabled',!kitchenOn);$('townKitchen').disabled=!kitchenOn;$('townKitchen').setAttribute('aria-disabled',String(!kitchenOn));if($('townKitchen').dataset.built!==String(si)){$('townKitchen').innerHTML=kitchenHouseArt();$('townKitchen').dataset.built=String(si);}$('townKitchen').setAttribute('aria-label',night?'廚房餐廳，開始晚餐營業':'廚房餐廳，晚間營業');
 const key=si+':'+night;if($('townNightSky').dataset.key!==key){$('townNightSky').innerHTML=night?nightSkyArt(si):'';$('townNightSky').dataset.key=key;}$('townSeason').innerHTML=pxSeasonIcon(si)+' '+SEASONS[si].name+' · 第'+day+'天'+(night?'黑夜 · 餐廳營業':'白天 · 冶煉廠營業');
 for(const id of ['townArchive','townForge','townShop','townTraining','townDecorShop','townGreenhouse']){const el=$(id),existing=el.querySelector('.night-house-glow');if(!night)existing?.remove();else if(!existing){const glow=document.createElement('span');glow.className='night-house-glow';el.appendChild(glow);}}
}
function ensureNightCityLayout(si){if(!cityState)cityState=freshCity();const key=DECOR_SEASONS[si];if(!cityState.nightLayouts)cityState.nightLayouts={};if(!cityState.nightLayouts[key])cityState.nightLayouts[key]=[];return cityState.nightLayouts[key];}
function cityLayoutStore(){if(isSandboxNight()){ensureNightCityLayout(townVisualSeason());return cityState.nightLayouts;}return cityState.layouts;}
function nightDecorationSVG(d,si,uid){
 const color=['#d6b7e6','#8ee2e7','#ffbc68','#b0deff'][si],wood='#4b4140',edge='#283541';let shape='';
 if(d.art==='night-garland')shape='<path fill="none" stroke="'+wood+'" stroke-width="3" d="M4 28q28 24 56 0"/>'+[12,25,39,52].map((x,i)=>'<path fill="'+color+'" d="M'+x+' '+(32+(i===1||i===2?8:0))+'h7v10h-7z"/>').join('');
 else if(d.art==='night-garden')shape='<path fill="'+wood+'" d="M4 60h56v12H4z"/>'+[12,28,45].map(x=>'<path stroke="#6e9c80" stroke-width="3" d="M'+x+' 64V38"/><path fill="'+color+'" d="M'+(x-5)+' 34h4v-5h4v5h5v6h-5v5h-4v-5h-4z"/>').join('');
 else if(d.art==='night-pumpkin')shape='<path fill="#744c32" d="M29 22h7v12h-7z"/><path fill="#cc843c" d="M12 38h7v-6h28v6h7v24h-7v6H18v-6h-6z"/><path fill="'+color+'" d="M21 43h7v8h-7zM38 43h7v8h-7zM24 57h18v5H24z"/>';
 else if(d.art==='night-crystal'||d.art==='night-aurora')shape='<path fill="'+edge+'" d="M8 67h48v8H8z"/><path fill="'+color+'" d="M12 63V35l8-12 9 15v27zM28 64V14l9-11 10 14v47zM45 64V41l7-9 7 12v20z"/><path fill="#f0f4e0" d="M32 22h4v32h-4zM15 40h3v17h-3z"/>';
 else if(d.art==='night-jelly')shape='<path fill="'+color+'" d="M14 35v-9h7v-7h22v7h7v17H14z"/><path fill="none" stroke="'+color+'" stroke-width="3" d="M20 43v15l-4 7M32 43v22M43 43v15l4 7"/><path fill="#e4f7ec" d="M21 29h5v6h-5z"/>';
 else if(d.art==='night-star')shape='<path fill="'+wood+'" d="M29 35h6v39h-6z"/><path fill="'+color+'" d="M28 7h8v10h12v8H39v10H24V25H14v-8h14z"/>';
 else if(d.art==='night-flower')shape='<path fill="'+wood+'" d="M29 26h6v48h-6z"/><path fill="'+color+'" d="M25 12h14v9h9v12h-9v10H25V33H16V21h9z"/><path fill="#f8eec0" d="M27 22h10v10H27z"/>';
 else if(d.art==='night-candle')shape='<path fill="'+wood+'" d="M10 64h45v9H10zM29 34h7v34h-7zM15 29h5v35h-5zM46 29h5v35h-5z"/>'+[17,32,48].map((x,i)=>'<path fill="'+color+'" d="M'+(x-3)+' '+(i===1?15:10)+'h6v12h-6z"/>').join('');
 else shape='<path fill="'+wood+'" d="M28 14h8v14h-8zM13 30h38v37H13zM10 68h44v6H10z"/><path fill="'+color+'" d="M19 35h26v26H19z"/><path fill="#f3edd2" d="M23 37h4v15h-4z"/><path fill="'+wood+'" d="M29 31h5v34h-5z"/>';
 const filter='night-glow-'+String(uid).replace(/[^a-zA-Z0-9_-]/g,'');return '<svg viewBox="0 0 64 80" shape-rendering="crispEdges" aria-hidden="true"><defs><filter id="'+filter+'" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g class="night-decor-halo" filter="url(#'+filter+')" style="--night-color:'+color+'"><path fill="'+color+'" opacity=".12" d="M8 20h48v48H8z"/>'+shape+'</g></svg>';
}

function kitchenTierPalette(t){return [{rim:'#b58b60',light:'#e4c398',dark:'#79583f',plate:'#e4d8bb'},{rim:'#619f8f',light:'#c0ddbb',dark:'#386960',plate:'#e7eee0'},{rim:'#73a9d0',light:'#d2e9f0',dark:'#3f637f',plate:'#eef3e6'},{rim:'#d4ab4f',light:'#ffedb0',dark:'#8b6634',plate:'#fff2d6'},{rim:'#b493d3',light:'#f6dfef',dark:'#5c4a83',plate:'#f3e9f6'}][t];}
function kitchenTierMark(t){const p=kitchenTierPalette(t);return '<g class="kitchen-tier-mark" data-grade="'+t+'"><path fill="#202d35" d="M2 2h14v14H2z"/><path fill="'+p.rim+'" d="M3 3h12v12H3z"/><path fill="'+p.light+'" d="M4 4h10v2H4z"/><text x="9" y="13" fill="#172a32" font-size="10" font-family="monospace" font-weight="bold" text-anchor="middle">'+(t+1)+'</text></g>';}
function kitchenIngredientArt(t){return cozySpriteSVG('ingredient-'+t,64,kitchenTierMark(t),'data-ingredient-grade="'+t+'"',9);}
function kitchenDishArt(c,t){return cozySpriteSVG('dish-'+c+'-'+t,64,kitchenTierMark(t),'data-dish="'+c+'" data-grade="'+t+'"');}
const KITCHEN_TOOL_INFO={
 z:{name:'冰水桶',price:500,text:'放到棋盤任意格，全盤爐火餘熱立即歸零；不會清除物品。'},
 f:{name:'清潔工具',price:200,text:'清除指定格的一包食材或一份備料；不能清除完成料理。'},
 u:{name:'精選食材券',price:500,text:'指定一包食材升一階，並觸發相連合成；頂級食材不能再升。'}
};
function kitchenGradeName(t){return (t+1)+'階・'+KITCHEN_GRADES[t];}
function kitchenSpiceBonus(){return 10+5*kitchenLevel('spice');}
function kitchenItemEffect(w){
 if(KITCHEN_TOOL_INFO[w.k])return KITCHEN_TOOL_INFO[w.k].text;
 if(w.k==='spice'){const spice=KITCHEN_SPICES[w.spice];return '在空白且無餘熱的格子建立'+spice.name+'調味格；本晚有效。在這格完成的料理'+spice.effect+'，售價 +'+kitchenSpiceBonus()+'%。每格保留最後使用的一種調味。';}
 if(w.k==='o')return kitchenGradeName(w.t)+'食材；不會腐壞，可保留到需要備料時使用。';
 if(w.k==='m')return '搭配空格附近至少兩包同階食材（相連同階會一起消耗），製作一份'+KITCHEN_TYPES[w.s]+'備料。';
 return '';
}
function kitchenDishStats(w,baseOnly=false){
 const trio=COMBO[w.c].split(''),mult=baseOnly?1:1+[0,.05,.1,.2][kitchenStars(w)],raw={taste:10+8*w.t+trio.filter(s=>s==='1').length*5,fullness:8+6*w.t+trio.filter(s=>s==='0').length*6,aroma:8+7*w.t+trio.filter(s=>s==='2').length*5};
 const boost=baseOnly?undefined:KITCHEN_SPICES[w.spice]?.stat;return Object.fromEntries(Object.entries(raw).map(([key,value])=>[key,Math.round(value*mult*(boost===key?1.2:1))]));
}
function kitchenRecipeStrip(c,labels=false){if(c===null)return '<small class="kitchen-any-recipe">任意三份備料</small>';return '<span class="kitchen-recipe-strip" aria-label="配方：'+COMBO[c].split('').map(s=>KITCHEN_TYPES[+s]).join('＋')+'">'+COMBO[c].split('').map((s,i)=>(i?'<em>＋</em>':'')+'<span>'+kitchenProcessArt(+s)+(labels?'<small>'+KITCHEN_TYPES[+s]+'</small>':'')+'</span>').join('')+'</span>';}

const kitchenDepartures=new Set();
function clearKitchenDepartures(){clearWorkshopMilestone();for(const d of kitchenDepartures){d.animation?.cancel?.();d.node.remove();}kitchenDepartures.clear();}
function kitchenGuestExit(index){
 const card=$('kitchenOrders').querySelector('[data-ko="'+index+'"]'),ghost=card?.cloneNode?.(true);if(!ghost)return;
 const rect=card.getBoundingClientRect();if(!rect.width||!rect.height)return;
 ghost.removeAttribute?.('onclick');ghost.removeAttribute?.('data-ko');ghost.onclick=null;ghost.tabIndex=-1;ghost.inert=true;ghost.classList.add('kitchen-customer-exit');ghost.setAttribute('aria-hidden','true');
 ghost.style.cssText='position:fixed;left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px;margin:0;z-index:90;pointer-events:none;transform-origin:center center;';document.body.appendChild(ghost);
 const reduced=lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,entry={node:ghost,animation:null};kitchenDepartures.add(entry);
 const finish=()=>{ghost.remove();kitchenDepartures.delete(entry);};
 if(ghost.animate){entry.animation=ghost.animate(reduced?[{opacity:1},{opacity:0}]:[{transform:'scale(1)',opacity:1},{transform:'scale(.65)',opacity:.8,offset:.45},{transform:'scale(.05)',opacity:0}],{duration:reduced?100:600,easing:'ease-in',fill:'forwards'});entry.animation.onfinish=finish;entry.animation.oncancel=finish;}else gameTimeout(finish,600);
 steps();
}
function kitchenRemoveOrder(index){
 if(!kitchen.orders[index])return;kitchenGuestExit(index);
 if(kitchen.queue.length){const slot=kitchen.orders[index].slot??index;kitchen.orders[index]=kitchen.queue.shift();kitchen.orders[index].slot=slot;kitchen.orders[index].enteredAt=Date.now()+420;}else kitchen.orders.splice(index,1);
}
function kitchenTownRoads(){return [
 {id:'north',w:22,p:[[188,355],[188,232],[105,162],[105,143]]},
 {id:'south',w:23,p:[[188,451],[188,620]]},
 {id:'archive',w:15,p:[[152,365],townMasterDoor('townArchive')]},
 {id:'kitchen',w:16,p:[[188,252],[224,228],townMasterDoor('townKitchen')]},
 {id:'forge',w:17,p:[[236,405],townMasterDoor('townForge')]},
 {id:'greenhouse',w:14,p:[[142,429],townMasterDoor('townGreenhouse')]},
 {id:'decor',w:15,p:[[188,574],[152,601],townMasterDoor('townDecorShop')]},
 {id:'training',w:15,p:[[188,574],[225,604],townMasterDoor('townTraining')]}
];}
function kitchenTownGuestPoint(i,night=isSandboxNight()){
 if(expandedGameEnabled())return geminiTownGuestPoint(i,night);const line=night?[[264,224],[246,229],[228,234],[208,246],[188,264],[188,286],[188,308],[188,330]]:[[264,440],[246,450],[226,462],[205,475],[188,493],[188,514],[188,535],[188,556]];
 return i<line.length?line[i]:[174+(i%2)*22,500+Math.floor((i-8)/2)*20];
}
function kitchenSnapshotPlazaSVG(svg){return isSandboxNight()?svg.replace('<svg ','<svg style="filter:brightness(.66) saturate(.76)" '):svg;}
function kitchenSnapshotDecorSVG(svg,d){return isSandboxNight()&&d.art==='fountain'&&!svg.includes('data-night-palette="3"')?svg.replace('<svg ','<svg style="filter:brightness(.58) saturate(.8)" '):svg;}
const TOWN_MASTER_BUILDINGS=[['townArchive','archive',0,.26,.37,.27],['townKitchen','kitchen',.58,.11,.42,.25],['townForge','forge',.59,.43,.41,.27],['townTraining','training',.57,.79,.43,.21],['townGreenhouse','greenhouse',0,.54,.3,.18],['townDecorShop','decor',-.03,.76,.44,.23]];
function townMasterDoor(id){
 const row=TOWN_MASTER_BUILDINGS.find(r=>r[0]===id),points={townArchive:[98,160],townKitchen:[94,154],townForge:[66,147],townGreenhouse:[103,160],townShop:[105,160],townTraining:[94,160],townDecorShop:[98,160]},anchor=points[id],map=$('townMap').getBoundingClientRect(),el=$(id).getBoundingClientRect();
 if(!row)return null;const live=map.width>100&&map.height>200&&el.width>0,worldWidth=live?map.width:360,worldHeight=live?map.height:620,box=live?el:{left:row[2]*360,top:row[3]*620,width:row[4]*360,height:row[5]*620},scale=Math.min(box.width/192,box.height/212);
 return [Math.round((box.left-(live?map.left:0)+(box.width-192*scale)/2+anchor[0]*scale)/worldWidth*360),Math.round((box.top-(live?map.top:0)+(box.height-212*scale)/2+(anchor[1]+28)*scale)/worldHeight*620)];
}
function townPavingPalette(p){return isSandboxNight()?{base:p.road,edge:'#3b4543',kerb:'#96927e',seam:'#65685e',tile:'#a09a80',glint:'#c6bc99'}:p.snow?{base:'#c7d6d8',edge:'#6d8997',kerb:'#e7eff0',seam:'#9db5bc',tile:'#d7e1df',glint:'#f5f7ec'}:{base:p.road,edge:'#938570',kerb:'#e5d5b3',seam:'#b3a181',tile:'#e0cba5',glint:'#f1dfb9'};}
function townPavingDefs(p,id){const c=townPavingPalette(p);return '<defs><pattern id="'+id+'" width="18" height="14" patternUnits="userSpaceOnUse"><rect width="18" height="14" fill="'+c.base+'"/><path fill="'+c.seam+'" opacity=".65" d="M0 0h18v1H0zM0 7h18v1H0zM8 1h1v6H8zM0 8h1v6H0zM17 8h1v6h-1z"/><path fill="'+c.tile+'" opacity=".65" d="M1 2h6v3H1zM10 2h6v3h-6zM2 9h13v3H2z"/><path fill="'+c.glint+'" opacity=".6" d="M1 1h6v1H1zM10 1h6v1h-6zM2 8h13v1H2z"/></pattern></defs>';}
function townMasterRoadArt(p){
 const roads=kitchenTownRoads(),c=townPavingPalette(p),d=r=>r.p.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(''),layer=(stroke,extra)=>roads.map(r=>'<path data-town-road="'+r.id+'" d="'+d(r)+'" stroke="'+stroke+'" stroke-width="'+(r.w+extra)+'"/>').join('');
 return '<g data-town-network="unified-paving">'+townPavingDefs(p,'town-road-stone')+'<g fill="none" stroke-linejoin="round" stroke-linecap="round">'+layer(c.edge,6)+layer(c.kerb,3)+layer('url(#town-road-stone)',0)+'</g></g>';
}
function townMasterLandscape(p){
 const si=townVisualSeason();if(si===1)return summerTownScene(p,'','').replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(townCastle(p),'');
 const distant=p.snow?'#91aab9':'#8faeb2',near=p.snow?'#78969f':'#77988c';let grain='';
 for(let i=0;i<65;i++){const x=7+(i*83)%348,y=175+(i*47)%435;if(x>135&&x<239)continue;grain+='<path fill="'+(p.snow?'#d7e5e4':si===2?'#c59e65':'#a7ba78')+'" opacity=".35" d="M'+x+' '+y+'h3v1h-3z"/>';}
 return '<rect width="360" height="620" fill="'+p.ground+'"/><rect width="360" height="148" fill="'+p.sky+'"/>'+townClouds()+'<path fill="'+distant+'" d="M0 143V95l28-30 18-13 25 27 26-20 30 29 31-32 16-9 31 35 47-45 38 38 27-32 43 47v53z"/><path fill="'+(p.snow?'#c3d4d7':'#b6c9bf')+'" d="M28 65l18-13 25 27-24-12-8 8zM158 56l16-9 31 35-29-19-10 8zM234 54l18-17 24 26-24-13-8 12z"/><path fill="'+near+'" d="M0 123h31v-6h25v8h27v-9h44v7h34v-6h40v7h38v-8h34v9h30v-6h32v7h25v35H0z"/><path fill="'+p.ground+'" d="M0 157h34v-8h42v7h36v-5h37v6h44v-6h49v7h38v-5h43v4h37v463H0z"/>'+grain;
}
function townMasterScene(p){return '<svg viewBox="0 0 360 620" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges" data-town-masterplan="stone-streets-v2">'+townMasterLandscape(p)+townGroundTexture(p)+townMasterRoadArt(p)+townCastle(p)+'</svg>';}
function townMasterPlazaArt(p){
 const c=townPavingPalette(p);let joints='';for(let i=0;i<28;i++){const a=i*Math.PI/14,x1=80+57*Math.cos(a),y1=80+57*Math.sin(a),x2=80+76*Math.cos(a),y2=80+76*Math.sin(a);joints+='<path stroke="'+c.seam+'" opacity=".8" d="M'+Math.round(x1)+' '+Math.round(y1)+'L'+Math.round(x2)+' '+Math.round(y2)+'"/>';}
 return '<svg viewBox="0 0 160 160" shape-rendering="crispEdges" preserveAspectRatio="none" data-town-plaza="masonry-ring"><circle cx="80" cy="80" r="79" fill="'+c.edge+'"/><circle cx="80" cy="80" r="76" fill="'+c.kerb+'"/><circle cx="80" cy="80" r="73" fill="'+c.base+'"/>'+joints+'<circle cx="80" cy="80" r="65" fill="none" stroke="'+c.seam+'" opacity=".35"/><circle cx="80" cy="80" r="57" fill="'+c.kerb+'"/><circle cx="80" cy="80" r="54" fill="'+p.ground+'"/><path fill="'+c.glint+'" opacity=".6" d="M76 3h8v2h-8zM3 76h2v8H3z"/>'+townPlazaLawn(p)+'</svg>';
}
function townGuestRoute(i,night=isSandboxNight()){
 if(expandedGameEnabled())return geminiTownGuestRoute(i,night);const [x,y]=kitchenTownGuestPoint(i,night);return night?[[188,650],[188,495],[188,472],[150,452],[128,432],[124,403],[132,375],[159,345],[188,334],[188,252],[224,228],[x,y]]:[[188,650],[188,536],[188,495],[188,472],[224,452],[x,y]];
}
function townMasterBlocks(){return expandedGameEnabled()?[[0,5,153,155],[0,165,133,279],[229,53,360,194],[3,296,128,402],[220,297,360,419],[3,430,132,558],[222,447,360,581]]:[[0,174,139,324],[210,89,360,216],[211,282,360,429],[0,337,112,442],[0,481,151,620],[205,492,360,620]];}
function townMasterBuildingArt(kind,p){return kind==='kitchen'?kitchenHouseArt(p):kind==='forge'?townForgeWorkshopArt(p):kind==='greenhouse'?townGreenhouseArt(p):townHouse(kind,p);}
let townMasterResizeFrame=0;
window.addEventListener('resize',()=>{if($('townP').style.display!=='flex'||townMasterResizeFrame)return;townMasterResizeFrame=requestAnimationFrame(()=>{townMasterResizeFrame=0;renderTown();});});
function townWorkshopRoof(id,colors,industrial=false){
 const A=[12,76],B=[63,25],C=[173,52],D=[122,103],at=(u,v)=>[A[0]*(1-u)*(1-v)+B[0]*u*(1-v)+C[0]*u*v+D[0]*(1-u)*v,A[1]*(1-u)*(1-v)+B[1]*u*(1-v)+C[1]*u*v+D[1]*(1-u)*v],pts=a=>a.map(([x,y])=>Math.round(x)+','+Math.round(y)).join(' ');let tiles='';
 for(let r=0;r<(industrial?6:10);r++)for(let k=-1;k<12;k++){const rows=industrial?6:10,u=r/rows,v=(k+(r%2)*.5)/11;tiles+='<polygon points="'+pts([at(u,v),at(u+1/rows,v),at(u+1/rows,v+1/11),at(u,v+1/11)])+'" fill="'+colors[1+(r+k+30)%2]+'" stroke="'+colors[0]+'" stroke-width="'+(industrial?1.1:.7)+'"/>';if(industrial&&(r+k)%3===0){const [x,y]=at(u+.04,v+.04);tiles+='<rect x="'+Math.round(x)+'" y="'+Math.round(y)+'" width="2" height="2" fill="'+colors[3]+'"/>';}}
 return '<defs><clipPath id="'+id+'"><polygon points="'+pts([A,B,C,D])+'"/></clipPath></defs><polygon points="'+pts([A,B,C,D])+'" fill="'+colors[0]+'" stroke="#29363b" stroke-width="5"/><g clip-path="url(#'+id+')">'+tiles+'</g><path fill="'+colors[3]+'" d="M60 24l4-3 110 28v5L64 27z"/><path fill="'+colors[0]+'" d="M9 75l113 28v7L9 82zM122 103l51-52 4 3-53 56z"/><path fill="'+colors[3]+'" opacity=".7" d="M13 77l106 26v2L13 79z"/>';
}
function townForgeWorkshopArt(p){
 const stone=p.snow?'#a9b9bd':'#adb1a4',warm=p.snow?'#c8d2cf':'#d0c9ac';let blocks='';for(let r=0;r<4;r++)for(let k=0;k<7;k++){const x=26+k*13+(r%2)*6,y=103+r*11;blocks+='<path fill="'+((r+k)%3?'#7b8a83':warm)+'" opacity=".6" d="M'+x+' '+y+'h9v2h-9z"/>';}
 const smoke=Array.from({length:4},(_,i)=>'<g class="forge-smoke" style="--smoke-delay:-'+i*1.3+'s"><path fill="#b9c6be" d="M141-3v-5h-4v-7h4v-4h11v4h5v8h-5v4z"/><path fill="#edf0dc" opacity=".55" d="M141-15h7v3h4v4h-7v-3h-4z"/></g>').join('');
 return '<svg viewBox="0 -28 192 212" shape-rendering="crispEdges" aria-hidden="true" data-workshop="iron-forge"><path fill="#172e2c" opacity=".3" d="M7 149l115 30 66-23v8l-66 23L7 158z"/><path fill="#535e5e" d="M14 143l108 29 63-21v11l-63 22-108-29z"/><path fill="#919689" d="M14 143l108 29 63-21-8-5-55 18-100-25z"/><path fill="#3a494c" stroke="#26383a" stroke-width="3" d="M21 80l101 25 58-16v64l-58 20-101-25z"/><path fill="'+stone+'" d="M25 88l92 23v54l-92-23z"/><path fill="#7a8a82" d="M126 110l50-14v54l-50 17z"/>'+blocks+'<path fill="#4e5b58" d="M25 91l92 23v7L25 98zM25 132l92 24v6l-92-24zM26 89h7v56h-7zM110 111h8v57h-8zM125 111l50-14v6l-50 14zM172 96h7v56h-7z"/><path fill="#242f32" d="M39 112l55 14v32l-55-14z"/><path fill="#574d3b" d="M44 116l45 12v25l-45-12z"/><path fill="#f1c16e" opacity=".25" d="M45 124l37 9v18l-37-9z"/><path fill="#5b6d70" d="M50 125l35 9-6 7-20-5v12l-7-2v-12l-7-3z"/><path fill="#bbba9f" d="M49 125l36 9-3 3-36-9z"/><path fill="#293b40" d="M57 136l15 4v12l-15-4z"/><path fill="#98a5a0" d="M58 136l12 3v3l-12-3z"/><path fill="#845b37" d="M91 122l11 3v34l-11-3z"/><path fill="#d6a55d" d="M96 129h2v24h-2z"/><path fill="#27383a" d="M134 116l29-8v34l-29 9z"/><path fill="#7a4131" d="M138 118l21-6v29l-21 6z"/><g class="workshop-ember"><path fill="#d97532" d="M140 124l17-5v20l-17 5z"/><path fill="#ffb34d" d="M141 134v-7l4-6 2 8 4-8 4 6v11l-14 4z"/><path fill="#ffe09b" d="M145 137v-6l3-6 2 8 3-3v7l-8 3z"/></g><path fill="#3a484a" d="M132 144l32-9v7l-32 10z"/><path fill="#a5a78d" d="M132 144l32-9v2l-32 9z"/><path fill="#d1c69e" stroke="#41504d" stroke-width="3" d="M126 101l46-49 15 37z"/><path fill="#586764" d="M168 58h4v31h-4zM149 81l29 7v4l-32-8z"/>'+townWorkshopRoof('iron-forge-roof',['#2c414a','#49626c','#5e7980','#a0b1a6'],true)+'<path fill="#435158" d="M139 2h20v62l-20-4z"/><path fill="#7b8b89" d="M141 3h6v54l-6-2z"/><path fill="#b5b79f" d="M136-1h27v8h-27z"/><path fill="#26383d" d="M139-3h21v4h-21z"/><path stroke="#364a51" stroke-width="2" d="M141 16h17M141 29h17M141 42h17M149 7v9M149 29v13"/>'+smoke+'<path fill="#384d56" stroke="#b4a46c" stroke-width="2" d="M74 44l21 6v22l-21 9-20-16V43z"/><path fill="#d2c8a2" d="M68 49l17 4v7l-17-4zM74 57l5 1v15l-5-2z"/><path fill="#7f9293" d="M63 46l22 6v4l-22-6z"/><path fill="#3a4849" d="M25 95l82 20v17l-82-20z"/><g class="town-house-sign" data-sign-plane="front-wall" transform="matrix(1 .245 0 1 0 0)"><path fill="#776b4c" d="M30 91h73v20H30z"/><path fill="#354a50" d="M33 93h67v16H33z"/><path stroke="#cbbf87" d="M35 95h63M35 107h63"/><text x="67" y="106" font-size="15" font-family="serif" font-weight="bold" text-anchor="middle" fill="#f6df9e">冶煉廠</text></g><path fill="#7e8b80" d="M39 145l54 14 5 4-57-14z"/><path fill="#c3c2a5" d="M43 145l47 12v3l-47-12z"/>'+(p.snow?'<path fill="#edf6ee" d="M13 75l50-50 110 27-4 4L64 31 19 77zM122 101l10-10 8 2-14 15z"/>':'')+'</svg>';
}
function townMeadowPalette(p){const si=townVisualSeason(),night=isSandboxNight();return night?[['#3c5545','#30483e','#4a604b','#6b8160','#293e37'],['#7e7c68','#686c61','#95917a','#b1ac89','#596558'],['#62573f','#494637','#746448','#97825b','#3c4435'],['#8198a4','#637f91','#98acb4','#c1d0cf','#526d79']][si]:[['#82a356','#638548','#79964e','#b2c77b','#4e7442'],['#ead9aa','#d4be88','#f2e1b8','#b6b87b','#a2a16a'],['#ad9254','#82713f','#bea16b','#d7b776','#746940'],['#d8e5e3','#b5cbd3','#e6eeea','#f4f5df','#97b1b5']][si];}
function townGroundTexture(p){
 const si=townVisualSeason(),c=townMeadowPalette(p);let patches='',grass='';const noise=(n,s)=>((n*73+s*41+n*n*17)%997)/997;
 for(let i=0;i<46;i++){const x=Math.floor(noise(i+1,2)*360)-14,y=169+Math.floor(noise(i+8,9)*445),w=16+Math.floor(noise(i+3,8)*42),h=6+Math.floor(noise(i+12,4)*15);patches+='<path fill="'+c[i%3]+'" opacity="'+(.22+(i%4)*.07)+'" d="M'+x+' '+y+'h'+Math.round(w*.3)+'v-3h'+Math.round(w*.4)+'v3h'+Math.round(w*.3)+'v'+Math.round(h*.55)+'h-5v'+Math.round(h*.45)+'h-'+Math.round(w*.65)+'v-2h-'+Math.round(w*.35-5)+'z"/>';}
 for(let i=0;i<124;i++){const x=3+Math.floor(noise(i+16,6)*350),y=178+Math.floor(noise(i+2,13)*434),h=2+i%4;if(si===1&&i%3!==0){grass+='<path fill="'+c[i%3]+'" opacity=".55" d="M'+x+' '+y+'h'+(3+i%5)+'v1h-'+(3+i%5)+'z"/>';continue;}
  grass+='<path fill="'+c[i%4===0?3:4]+'" opacity="'+(si===3?.35:.5)+'" d="M'+x+' '+y+'v-'+h+'h1v'+(h-1)+'h2v-'+(h+1)+'h1v'+(h+1)+'h2v-'+(h-1)+'h1v'+h+'z"/>';if(i%4===0)grass+='<path fill="'+c[3]+'" opacity=".45" d="M'+(x+9)+' '+(y-1)+'h2v1h-2z"/>';
 }
 return '<g data-town-terrain="seasonal-meadow" aria-hidden="true">'+patches+grass+'</g>';
}
function townPlazaLawn(p){const c=townMeadowPalette(p);return '<defs><clipPath id="plaza-lawn"><circle cx="80" cy="80" r="54"/></clipPath></defs><g clip-path="url(#plaza-lawn)" data-plaza-lawn="textured"><path fill="'+c[0]+'" opacity=".35" d="M29 64h24v-5h28v9h16v11H72v6H34zM93 93h27v-6h20v25h-34v-6H93z"/><path fill="'+c[1]+'" opacity=".3" d="M49 109h22v-5h16v14h13v9H52zM101 43h24v15h-18v5H91V52h10z"/><g fill="'+c[4]+'" opacity=".45"><path d="M48 89v-4h1v3h2v-5h1v5h2v-3h1v4zM103 74v-4h1v3h2v-5h1v5h2v-3h1v4zM77 112v-3h1v2h2v-4h1v5z"/></g></g>';}
function townCivicBuildingArt(kind,p){
 const archive=kind==='archive',training=kind==='training',decor=kind==='decor',flip=archive||decor,wood=training?'#4c5962':'#6b513c',light=p.snow?'#d8dfd4':archive?'#e2d5b7':training?'#c5c9bc':'#e9d4ad',shade=training?'#82939a':'#baa981',roof=archive?['#453e5a','#796b94','#9684ac','#c5b5ca']:training?['#293f54','#46657d','#65859b','#a3b6b9']:['#305f58','#4f8a7c','#71ac8e','#b4cba1'];let face='',badge='',extra='';
 if(archive){
  face='<path fill="#665847" d="M34 107l35 9v30l-35-9z"/><path fill="#d3b075" d="M37 110l29 7v25l-29-7z"/><path fill="#364f60" d="M40 113l23 6v19l-23-6z"/>'+Array.from({length:6},(_,i)=>'<path fill="'+['#a76d69','#d5bd76','#729897'][i%3]+'" d="M'+(41+i*3.6)+' '+(117+i*.9)+'h2v12h-2z"/>').join('')+'<path fill="#c4a06c" d="M36 125l31 8v3l-31-8z"/><path fill="#445268" d="M137 116l28-8v29l-28 9z"/><path fill="#c8b681" d="M140 117l21-6v23l-21 6z"/><path fill="#668c9e" d="M143 120l15-4v15l-15 5z"/><path stroke="#e6ce90" stroke-width="2" d="M151 118v16M142 126l17-5"/>';
  badge='<path fill="#38384c" stroke="#dec58b" stroke-width="2" d="M68 51l20-5 20 9v21l-20 8-20-12z"/><path fill="#efdfb6" d="M73 55l13 3v19l-13-4zM89 58l13-3v19l-13 4z"/><path stroke="#a18759" d="M76 61l8 2M76 66l8 2M91 62l8-2M91 67l8-2"/>';
  extra='<path fill="#574a63" d="M84 31l17 4v30l-17-5z"/><path fill="#d2c4ab" d="M87 35l11 3v22l-11-3z"/><path fill="#55738b" d="M90 39l6 1v13l-6-1z"/><path fill="#aca3bc" d="M78 34l15-17 15 22z"/><path fill="#605575" d="M93 17l15 22-15-4z"/><path fill="#d4c8cf" d="M79 33l14-16 3 2-13 15z"/>';
 }else if(training){
  face='<path fill="#3e4e59" d="M31 109l41 10v29l-41-10z"/><path fill="#7d8b8b" d="M35 113l33 8v21l-33-8z"/><path fill="#394954" d="M38 118l27 7v15l-27-7z"/><path stroke="#d3d8c7" stroke-width="2" d="M44 117l15 20M59 122l-15 11"/><path fill="#cbb57a" d="M40 125l8-3M56 130l8 5"/><path fill="#5c717a" d="M135 113l31-9v37l-31 9z"/><path fill="#9c674e" d="M138 120l25-7v23l-25 7z"/><path fill="#d9c28b" d="M142 122l17-5v15l-17 5z"/><path fill="#677e87" d="M146 123l9-3v11l-9 3z"/><path fill="#d9b279" d="M149 124h3v6h-3z"/>';
  badge='<path fill="#31485e" stroke="#cdb77d" stroke-width="2" d="M68 49l21 2 19 10v17L89 90 68 70z"/><path stroke="#e3e6d0" stroke-width="3" d="M76 57l24 23M99 60L77 74"/><path stroke="#d5ac63" stroke-width="3" d="M73 67l9-7M94 72l9 8"/>';
  extra='<path fill="#354957" d="M30 92l9 2v49l-9-2zM106 111l9 2v52l-9-2zM173 94h7v57h-7z"/><path fill="#a7b2a5" d="M31 93h3v47h-3zM107 114h3v46h-3z"/><path fill="#5f778b" d="M34 101l17 4v29l-8-7-9 1zM156 94l13-4v29l-7-5-6 5z"/><path fill="#dcc58a" d="M40 110l5 1v10l-5-1zM160 99h4v10h-4z"/>';
 }else{
  face='<path fill="#81684a" d="M32 108l41 10v31l-41-10z"/><path fill="#8eb8b1" d="M35 112l35 9v24l-35-9z"/><path fill="#d6e1bd" d="M37 114l9 2v11l-9-2z"/><path fill="#bf9763" d="M39 127l9 2v9l-9-2zM39 124l9 2v3l-9-2z"/><path fill="#4f685c" d="M52 127l10 2v12l-10-2z"/><path fill="#e5cb82" d="M55 127h4v9h-4z"/><path fill="#886f4e" d="M34 136l38 10v4l-38-10z"/><path fill="#b891aa" d="M136 112l29-8v34l-29 9z"/><path fill="#e7c5a6" d="M139 116l10-3v27l-10 3z"/><path fill="#64899a" d="M151 112l10-3v27l-10 3z"/><path fill="#d6b470" d="M137 135l27-8v5l-27 8z"/>';
  badge='<path fill="#b79a68" stroke="#66523c" stroke-width="2" d="M66 55l17-10 20 8 5 15-13 13-20-5z"/><path fill="#f0d9a1" d="M72 56l13-7 14 6 4 11-9 10-17-6z"/><path fill="#b96b64" d="M78 53h6v6h-6z"/><path fill="#61938e" d="M90 54h6v6h-6z"/><path fill="#d4a34e" d="M91 65h6v5h-6z"/><path fill="#6e9e62" d="M79 64h6v5h-6z"/><path stroke="#704d3d" stroke-width="3" d="M91 42l-8 18"/><path fill="#d6c4a0" d="M89 44l4 2 3-9-4-1z"/>';
  extra='<path fill="#477a6e" d="M29 106l48 12-5 11-48-12z"/><path fill="#f0cc9f" d="M29 107l7 2-5 10-7-2zM44 111l7 2-5 10-7-2zM59 115l7 2-5 10-7-2z"/>';
 }
 const label=archive?'圖鑑館':training?'訓練所':'裝飾行',signColor=archive?'#4b506d':training?'#3c546d':'#6c557a',textTransform=flip?'translate(132 0) scale(-1 1)':'';
 return '<svg viewBox="0 -28 192 212" shape-rendering="crispEdges" aria-hidden="true" data-building-identity="'+(archive?'library':training?'academy':'artisan')+'"><g'+(flip?' transform="translate(192 0) scale(-1 1)"':'')+'><path fill="#25392f" opacity=".3" d="M8 148l114 31 65-23v9l-65 22L8 157z"/><path fill="#667064" d="M16 145l106 28 62-21v11l-62 22-106-29z"/><path fill="#b9b18f" d="M16 145l106 28 62-21-7-5-55 18-99-25z"/><path fill="'+wood+'" stroke="#344236" stroke-width="3" d="M22 79l101 26 57-17v65l-57 20-101-26z"/><path fill="'+light+'" d="M26 87l92 24v54l-92-23z"/><path fill="'+shade+'" d="M127 110l49-15v56l-49 16z"/><path fill="'+wood+'" d="M26 91l91 23v6L26 97zM26 133l91 24v6l-91-24zM27 87h6v58h-6zM112 109h7v59h-7zM125 111l50-15v6l-50 14zM173 95h6v58h-6z"/>'+face+'<path fill="#3c3831" d="M81 121l24 6v36l-24-6z"/><path fill="'+(training?'#687d84':'#9c764a')+'" d="M84 124l18 5v31l-18-5z"/><path fill="#ddc18c" d="M88 128l10 3v14l-10-3z"/><path fill="#f3dda1" d="M98 149h2v3h-2z"/><path fill="'+light+'" stroke="'+wood+'" stroke-width="3" d="M126 102l46-50 17 37z"/><path fill="'+wood+'" d="M168 58h4v31h-4zM149 82l30 8v4l-32-8z"/>'+townWorkshopRoof('civic-roof-'+kind,roof,training)+(archive?extra:'')+badge+'<g class="town-house-sign" data-sign-plane="front-wall" transform="matrix(1 .245 0 1 0 0)"><path fill="#cab07a" d="M28 86h79v23H28z"/><path fill="'+signColor+'" d="M31 89h73v17H31z"/><path stroke="#e7cb8c" d="M33 91h69M33 104h69"/><text'+(textTransform?' transform="'+textTransform+'"':'')+' x="66" y="102" font-size="15" font-family="serif" font-weight="bold" text-anchor="middle" fill="#fff0bd">'+label+'</text></g>'+(!archive?extra:'')+'<path fill="#a59b7c" d="M79 158l29 8 5 5-32-8z"/><path fill="#e2c78d" d="M84 158l20 5v3l-20-5z"/>'+(p.snow?'<path fill="#edf5ed" d="M13 75l50-50 110 27-4 4L63 31 19 77zM124 101l10-10 9 2-16 15z"/>':'')+'</g></svg>';
}
const GEMINI_TOWN_ART=["assets/town/0.a20b5ac9ee46.jpg","assets/town/1.ada009ad48ab.jpg","assets/town/2.5cd7840d6b3e.jpg","assets/town/3.5c7363e81561.jpg","assets/town/4.fbb597b8d879.jpg","assets/town/5.3d4a1bbfd1fe.jpg","assets/town/6.71b68468ba4f.jpg","assets/town/7.c957c51c346a.jpg"];
const GEMINI_SANDBOX_TOWN_ART=["assets/town/0.d4efcad5bae4.jpg","assets/town/1.3290692d2270.jpg","assets/town/2.bcbd5d536dde.jpg","assets/town/3.c1e4a0dd122f.jpg","assets/town/4.63ed25ace9a8.jpg","assets/town/5.c46d938ab654.jpg","assets/town/6.cb13c4f13e6a.jpg","assets/town/7.d6991c6e048a.jpg"];
function activeTownArtList(){return sandboxSession?GEMINI_SANDBOX_TOWN_ART:GEMINI_TOWN_ART;}
const TOWN_BUILDING_ART={"expedition_0":"assets/town/b_expedition_0.0506bf97d57f.png","expedition_1":"assets/town/b_expedition_1.1d76412b13af.png","expedition_2":"assets/town/b_expedition_2.619f50daa4a4.png","expedition_3":"assets/town/b_expedition_3.833260a81b16.png","archive_0":"assets/town/b_archive_0.ced4022f3724.png","archive_1":"assets/town/b_archive_1.f004bf8faca1.png","archive_2":"assets/town/b_archive_2.e56de9a4ddd8.png","archive_3":"assets/town/b_archive_3.bb2941135828.png","kitchen_0":"assets/town/b_kitchen_0.efae53c5535b.png","kitchen_1":"assets/town/b_kitchen_1.a048ca744953.png","kitchen_2":"assets/town/b_kitchen_2.1a3bb640f7fc.png","kitchen_3":"assets/town/b_kitchen_3.7a4593f6f93b.png","greenhouse_0":"assets/town/b_greenhouse_0.d71ef7739fc4.png","greenhouse_1":"assets/town/b_greenhouse_1.a6ccdd27c41e.png","greenhouse_2":"assets/town/b_greenhouse_2.4a0b5cdf802a.png","greenhouse_3":"assets/town/b_greenhouse_3.4e8b3aa5c536.png","forge_0":"assets/town/b_forge_0.17c93ade9991.png","forge_1":"assets/town/b_forge_1.51dbc438b671.png","forge_2":"assets/town/b_forge_2.28077a8ef05c.png","forge_3":"assets/town/b_forge_3.2bd2399c49ab.png","decor_0":"assets/town/b_decor_0.ebe59411ec00.png","decor_1":"assets/town/b_decor_1.52b36564d6b8.png","decor_2":"assets/town/b_decor_2.ee1f9262d133.png","decor_3":"assets/town/b_decor_3.c83e66da4d68.png","training_0":"assets/town/b_training_0.2fe7302370ca.png","training_1":"assets/town/b_training_1.0be1ae0010fb.png","training_2":"assets/town/b_training_2.271911a3e6e4.png","training_3":"assets/town/b_training_3.99c236c2a24b.png","fountain_0":"assets/town/b_fountain_0.e421f94af38d.png","fountain_1":"assets/town/b_fountain_1.a5d7f2dc4044.png","fountain_2":"assets/town/b_fountain_2.cab35cd29645.png","fountain_3":"assets/town/b_fountain_3.e299c7e0b49a.png"};
const GEMINI_TOWN_BUILDINGS=[
 {id:'townExpedition',kind:'expedition',name:'遠征城堡',label:'遠征城堡，挑戰怪物',box:[.005,.02,.455,.238],sign:[.13,.66,.70,.17],angle:-2},
 {id:'townArchive',kind:'archive',name:'星頁圖鑑館',label:'星頁圖鑑館，查看武器收藏',box:[0,.246,.415,.214],sign:[.14,.64,.78,.19],angle:-5},
 {id:'townKitchen',kind:'kitchen',name:'暖爐餐廳',label:'暖爐餐廳，晚間料理營業',box:[.58,.09,.42,.248],sign:[.07,.65,.82,.16],angle:5},
 {id:'townGreenhouse',kind:'greenhouse',name:'晨露溫室',label:'晨露溫室，種植與收成',box:[.005,.464,.398,.20],sign:[.08,.62,.84,.20],angle:5},
 {id:'townForge',kind:'forge',name:'鐵火冶煉廠',label:'鐵火冶煉廠，進入鍛造棋盤',box:[.58,.466,.42,.218],sign:[.16,.58,.80,.19],angle:-5},
 {id:'townDecorShop',kind:'decor',name:'彩匠裝飾行',label:'彩匠裝飾行，購買城鎮裝飾',box:[0,.68,.412,.226],sign:[.06,.62,.88,.18],angle:-5},
 {id:'townTraining',kind:'training',name:'星盾訓練所',label:'星盾訓練所，提升技能',box:[.582,.69,.418,.226],sign:[.12,.64,.82,.17],angle:5}
];
const GEMINI_FOUNTAIN_BOX=[.386,.390,.228,.124];
const TOWN_BUILDING_SANDBOX_ART={"forge":"assets/town/b_forge_sb.7455f4c80f7e.webp","kitchen":"assets/town/b_kitchen_sb.8197722f57c0.webp","greenhouse":"assets/town/b_greenhouse_sb.72c036d3bd4d.webp","archive":"assets/town/b_archive_sb.085f2a01835b.webp","decor":"assets/town/b_decor_sb.4de1e973f02f.webp","training":"assets/town/b_training_sb.0f0656e2158b.webp","expedition":"assets/town/b_expedition_sb.8f702e0de99d.webp","fountain":"assets/town/b_fountain_sb.7b7819cf28e4.webp"};
function townBuildingSpriteUrl(kind,tier=0){
 if(sandboxSession&&TOWN_BUILDING_SANDBOX_ART[kind])return TOWN_BUILDING_SANDBOX_ART[kind];
 const lv=Math.max(0,Math.min(3,Math.floor(Number(tier)||0)));
 return TOWN_BUILDING_ART[kind+'_'+lv]||TOWN_BUILDING_ART[kind+'_0']||'';
}
function geminiTownSignArt(kind,name,tier=0){
 const colors={expedition:['#343e53','#8297ae','#d7c68c'],archive:['#42384e','#967d9f','#ead8a4'],kitchen:['#734332','#c48b55','#ffe0a0'],greenhouse:['#28564b','#6b9b73','#e8dd9c'],forge:['#333e45','#899ca0','#e9bd72'],decor:['#5b425e','#aa87a3','#f4dba4'],training:['#2e4b63','#799fb8','#edd080']};
 let [wood,rim,gold]=colors[kind];
 if(tier===1){rim='#b9c9d4';gold='#ffe49c';}
 else if(tier===2){rim='#deb34e';gold='#fff0b5';}
 else if(tier>=3){rim='#f2c757';gold='#fff7cf';}
 const icons={expedition:'<path stroke="#e8e5ce" stroke-width="3" d="M20 14l19 21M38 14L20 35"/><path stroke="#e0ad56" stroke-width="3" d="M17 28l9-7M32 29l9-7"/>',archive:'<path fill="#f1e3b5" d="M17 15l11 3v20l-11-4zM30 18l12-3v19l-12 4z"/><path stroke="#9c8153" d="M20 20l6 2M20 25l6 2M32 22l7-2M32 27l7-2"/>',kitchen:'<path stroke="#f4dfad" stroke-width="3" d="M21 13v25M17 13v10h8V13M36 26v12"/><ellipse fill="#f4dfad" cx="36" cy="19" rx="5" ry="8"/>',greenhouse:'<path stroke="#d8d799" stroke-width="3" d="M29 38V21l-8-5M29 28l9-9"/><path fill="#98be79" d="M15 13h9v10h-9zM32 13h12v10H32z"/><path fill="#d4df96" d="M18 14h3v7h-3zM35 14h4v7h-4z"/>',forge:'<path fill="#b3c2bd" d="M16 17h26v8H16zM23 25h12v6H23zM20 31h18v6H20z"/><path fill="#f2c982" d="M16 17h26v3H16z"/>',decor:'<path fill="#e9c590" d="M16 14h25v22H16z"/><path fill="#b26878" d="M19 17h8v7h-8z"/><path fill="#71a58c" d="M30 17h8v7h-8z"/><path fill="#7c9cc1" d="M19 27h8v6h-8z"/><path fill="#e0b557" d="M30 27h8v6h-8z"/>',training:'<path fill="#7796af" stroke="#e8cd83" stroke-width="2" d="M17 13h24v18l-12 9-12-9z"/><path fill="#f5d978" d="M27 17h4v5h6l-4 5 2 6-6-4-5 4 1-6-4-5h6z"/>'};
 const innerTrim=tier>=3?'<path fill="#9c2934" d="M12 12h156v3H12zM12 36h156v3H12z"/><path fill="'+gold+'" d="M12 15h156v1H12zM12 35h156v1H12z"/>':tier===2?'<path fill="'+gold+'" opacity=".65" d="M12 12h156v2H12zM12 37h156v2H12z"/>':'';
 const stars=tier>0?'<rect x="'+(169-tier*11)+'" y="2" width="'+(tier*11+4)+'" height="12" fill="#222a2e" rx="2"/><text x="169" y="11.5" text-anchor="end" font-size="10" font-weight="900" fill="'+gold+'">'+('★'.repeat(Math.min(3,tier)))+'</text>':'';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 50" aria-hidden="true" shape-rendering="crispEdges" data-sign-kind="'+kind+'" data-sign-tier="'+tier+'"><path fill="#20292b" d="M8 2h164v5h6v36h-6v5H8v-5H2V7h6z"/><path fill="'+rim+'" d="M9 5h162v5h4v30h-4v5H9v-5H5V10h4z"/><path fill="'+gold+'" d="M11 7h158v3H11zM8 11h3v27H8z"/><path fill="'+wood+'" d="M12 12h156v27H12z"/>'+innerTrim+'<path stroke="'+rim+'" opacity=".4" d="M51 17h110M51 34h110"/><path fill="#1d303b" d="M15 11h29v29H15z"/>'+icons[kind]+'<path fill="'+gold+'" d="M9 10h3v3H9zM168 10h3v3h-3zM9 37h3v3H9zM168 37h3v3h-3z"/><text x="106" y="33" text-anchor="middle" font-size="'+(name.length>4?20:22)+'" font-weight="900" font-family="Noto Sans TC,Microsoft JhengHei,sans-serif" fill="#fff0c8" stroke="#20282a" stroke-width="1.5" paint-order="stroke">'+name+'</text>'+stars+'</svg>';
}
function geminiTownNightArt(){
 const lamps=[[.711,.31],[.581,.868],[.425,.919]];
 return '<svg viewBox="0 0 572 1024" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="geminiTownNightFilter" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+TOWN_NIGHT_COLOR_MATRIX+'"/></filter><radialGradient id="gemini-lamp"><stop stop-color="#ffdf9a" stop-opacity=".68"/><stop offset=".3" stop-color="#ffbe60" stop-opacity=".24"/><stop offset="1" stop-color="#f6af53" stop-opacity="0"/></radialGradient></defs>'+lamps.map(([x,y],i)=>'<ellipse class="gemini-lamp-light" style="animation-delay:-'+i+'s" fill="url(#gemini-lamp)" cx="'+x*572+'" cy="'+y*1024+'" rx="22" ry="34"/>').join('')+'</svg>';
}
function geminiFountainFXHTML(tier){
 const spr='<img class="gemini-fountain-sprite" data-fountain-lv="'+tier+'" src="'+townBuildingSpriteUrl('fountain',tier)+'" alt="" decoding="async">';
 const ripples=tier>=1?'<span class="f-ripple"></span><span class="f-ripple f-ripple-2"></span>':'';
 const jets=tier>=2?'<span class="f-jet f-jet-l"></span><span class="f-jet f-jet-r"></span>':'';
 const stars=tier>=3?'<span class="f-halo"></span><span class="f-star f-s1">✦</span><span class="f-star f-s2">✦</span><span class="f-star f-s3">✦</span><span class="f-star f-s4">✦</span>':'';
 return spr+'<div class="gemini-fountain-water" data-fountain-tier="'+tier+'" aria-hidden="true">'+ripples+jets+'<i></i><i></i><i></i>'+(tier>=1?'<i></i><i></i>':'')+stars+'</div>';
}
function geminiTownEffects(){
 return '<div class="gemini-sea-shimmer" aria-hidden="true"></div><div class="gemini-fountain-stage" data-fountain-tier="0" aria-hidden="true">'+geminiFountainFXHTML(0)+'</div><div class="gemini-chimney-smoke" aria-hidden="true"><i></i><i></i><i></i></div><div class="gemini-kitchen-smoke" aria-hidden="true"><i></i><i></i><i></i></div><div class="gemini-forge-sparks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="gemini-day-motes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="gemini-town-banners" aria-hidden="true"><span class="tb b1"></span><span class="tb b2"></span></div><div class="gemini-sun-dapples" aria-hidden="true"><span></span><span></span></div><div class="gemini-cloud-shadow" aria-hidden="true"></div><div class="gemini-night-skyfx" aria-hidden="true"><span class="town-aurora"></span><i class="town-shooting-star"></i></div><i class="gemini-forge-fire" aria-hidden="true"></i>';
}
function renderGeminiTown(){
 if(!expandedGameEnabled())return;const si=townVisualSeason(),night=isSandboxNight(),p=$('townP'),image=$('geminiTownImage');p.dataset.geminiTown='true';
 const mapIdx=si+(night?4:0),key=(sandboxSession?'sb_':'')+mapIdx,artList=activeTownArtList();
 if(image.dataset.art!==key){image.src=artList[mapIdx]||artList[si];image.dataset.art=key;image.alt=SEASONS[si].name+(night?'夜晚':'白天')+'鍛造小鎮';}
 $('geminiTownScene').dataset.season=SEASONS[si].id;$('geminiTownScene').dataset.time=night?'night':'day';
 const rear=$('townDecorBack');if(rear.dataset.geminiMask){rear.style.maskImage='';rear.dataset.geminiMask='';}
 if(!$('geminiTownEffects').dataset.built){$('geminiTownEffects').innerHTML=geminiTownEffects();$('geminiTownEffects').dataset.built='1';}
 const frontLights=$('townNightLightsFront');
 if(frontLights){
  if(night&&!frontLights.dataset.built){frontLights.innerHTML=geminiTownNightArt();frontLights.dataset.built='1';}
  frontLights.hidden=!night;
 }
 const fTier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier('fountain'):0,fKey=(sandboxSession?'sb_':'')+fTier,fStage=$('geminiTownEffects').querySelector?.('.gemini-fountain-stage');
 if(fStage&&fStage.dataset.fountainTier!==fKey){fStage.dataset.fountainTier=fKey;fStage.innerHTML=geminiFountainFXHTML(fTier);}
 GEMINI_TOWN_BUILDINGS.forEach(b=>{const el=$(b.id),[x,y,w,h]=b.box,tier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier(b.kind):0,isPetShop=b.id==='townDecorShop'&&sandboxSession,bName=isPetShop?'裝飾寵物店':b.name,bLabel=isPetShop?'裝飾寵物店，購買裝飾與領養寵物':b.label,tierKey=tier+(isPetShop?'_pets':''),sprUrl=townBuildingSpriteUrl(b.kind,tier);
  el.style.left=x*100+'%';el.style.top=y*100+'%';el.style.width=w*100+'%';el.style.height=h*100+'%';el.setAttribute('aria-label',bLabel+(tier?'（建築階級 Lv '+tier+'）':''));el.title=bName+(tier?' · Lv '+tier:'');el.dataset.landmarkTier=String(tier);
  let sprEl=el.querySelector?.('.gemini-building-sprite');
  if(!sprEl&&typeof document.createElement==='function'){sprEl=document.createElement('img');sprEl.className='gemini-building-sprite';sprEl.alt='';sprEl.setAttribute('aria-hidden','true');sprEl.decoding='async';el.prepend?el.prepend(sprEl):el.appendChild(sprEl);}
  const sprKey=(sandboxSession?'sb_':'')+b.kind+'_'+tier;
  if(sprEl&&sprEl.dataset.spriteKey!==sprKey){sprEl.dataset.spriteKey=sprKey;sprEl.src=sprUrl;}
  const [sx,sy,sw,sh]=b.sign,signEl=el.querySelector?.('.gemini-building-sign');
  if(!signEl){el.innerHTML+='<span class="gemini-building-sign" data-gemini-sign="true" data-sign-tier="'+tierKey+'" style="left:'+sx*100+'%;top:'+sy*100+'%;width:'+sw*100+'%;height:'+sh*100+'%;--sign-angle:'+b.angle+'deg">'+geminiTownSignArt(b.kind,bName,tier)+'</span>';}
  else if(signEl.dataset.signTier!==tierKey){signEl.dataset.signTier=tierKey;signEl.innerHTML=geminiTownSignArt(b.kind,bName,tier);}
 });
}
function clearGeminiTown(){
 $('townP').dataset.geminiTown='false';geminiSnapshotAssets.clear();const rear=$('townDecorBack');rear.style.maskImage='';rear.dataset.geminiMask='';GEMINI_TOWN_BUILDINGS.forEach(b=>{const el=$(b.id);for(const key of ['left','top','width','height'])el.style[key]='';el.title='';el.dataset.landmarkTier='0';el.querySelector?.('.gemini-building-sprite')?.remove();});
}
function geminiTownGuestPoint(i,night){
 // Coordinates mark the visitor's feet along stone paths, clear of grass and fountain.
 const line=night
  ?[[254,202],[242,217],[232,234],[226,253],[236,274],[238,296],[232,318],[216,338]]
  :[[254,398],[236,403],[218,407],[198,410],[182,424],[180,446],[180,468],[180,490]];
 return line[i]||[180,Math.min(600,514+(i-line.length)*18)];
}
function geminiTownGuestRoute(i,night){
 const line=Array.from({length:Math.max(8,i+1)},(_,j)=>geminiTownGuestPoint(j,night));
 if(night)return [[180,625],[180,540],[180,440],[180,355],...line.slice(i).reverse()];
 if(i<=3)return [[180,625],[180,560],[180,485],[180,412],...line.slice(i,4).reverse()];
 return [[180,625],[180,560],...line.slice(i).reverse()];
}
function townBackgroundFountainBlocked(x,y){return expandedGameEnabled()&&((x-180)/44)**2+((y-293)/36)**2<=1;}
function geminiTownSnapshot(items,si,savedHeight){
 const rect=$('townMap').getBoundingClientRect(),H=Number.isFinite(savedHeight)&&savedHeight>=360&&savedHeight<=1000?savedHeight:rect.width>100&&rect.height>200?Math.max(360,Math.min(1000,360*rect.height/rect.width)):620,night=isSandboxNight(),mapIdx=si+(night?4:0),artList=activeTownArtList();
 let out='<image href="'+(geminiSnapshotAssets.get('map_'+mapIdx)||artList[mapIdx]||artList[si])+'" width="360" height="'+H+'" preserveAspectRatio="none"/>';
 const decor=z=>items.filter(i=>i.z===z).slice().sort((a,b)=>a.y-b.y).map((i,k)=>{const d=DECOR_BY_ID.get(i.id);return !d?'':'<g transform="translate('+i.x*3.6+' '+i.y*H/100+') rotate('+i.r+') scale('+(i.fx?-i.s:i.s)+' '+(i.fy?-i.s:i.s)+')">'+snapshotNestedSVG(kitchenSnapshotDecorSVG(decorSVG(i.id,si,'gemini-snapshot-'+z+'-'+k),d),-d.w/2,-d.h,d.w,d.h)+'</g>';}).join('');
 out+='<g>'+decor(0)+'</g>';
 const fTier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier('fountain'):0;
 {const [fx,fy,fw,fh]=GEMINI_FOUNTAIN_BOX,fHref=geminiSnapshotAssets.get('b_fountain_'+fTier)||townBuildingSpriteUrl('fountain',fTier);if(fHref)out+='<image href="'+fHref+'" x="'+fx*360+'" y="'+fy*H+'" width="'+fw*360+'" height="'+fh*H+'" preserveAspectRatio="'+(fTier===0?'xMidYMid meet':'xMidYMax meet')+'"'+(night?' filter="url(#gemini-snapshot-building-night)"':'')+'/>';}
 for(const b of GEMINI_TOWN_BUILDINGS){
  const [x,y,w,h]=b.box,[sx,sy,sw,sh]=b.sign,tier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier(b.kind):0,sKey=b.kind+'_'+tier,href=geminiSnapshotAssets.get('b_'+sKey)||townBuildingSpriteUrl(b.kind,tier);
  if(href)out+='<image href="'+href+'" x="'+x*360+'" y="'+y*H+'" width="'+w*360+'" height="'+h*H+'" preserveAspectRatio="xMidYMax meet"'+(night?' filter="url(#gemini-snapshot-building-night)"':'')+'/>';
  out+=snapshotNestedSVG(geminiTownSignArt(b.kind,b.name,tier),(x+w*sx)*360,(y+h*sy)*H,w*sw*360,h*sh*H);
 }
 out+=decor(1);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 '+H+'" width="360" height="'+H+'"><defs><filter id="gemini-snapshot-building-night" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.78 0 0 0 0 0 0.80 0 0 0 0 0 0.88 0 0.03 0 0 0 1 0"/></filter></defs>'+out+'</svg>';
}
const geminiSnapshotAssets=new Map(),geminiSnapshotRequests=new Map();
async function cacheSnapshotUrl(cacheKey,url){
 if(!url||url.startsWith('data:')||geminiSnapshotAssets.has(cacheKey))return;
 if(geminiSnapshotRequests.has(cacheKey))return geminiSnapshotRequests.get(cacheKey);
 const epoch=sandboxEpoch,job=(async()=>{const response=await fetch(url);if(!response.ok)throw new Error('Town asset unavailable');const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Town asset unreadable'));reader.readAsDataURL(blob);});if(expandedGameEnabled()&&epoch===sandboxEpoch)geminiSnapshotAssets.set(cacheKey,data);})();
 geminiSnapshotRequests.set(cacheKey,job);try{await job;}finally{geminiSnapshotRequests.delete(cacheKey);}
}
async function prepareGeminiSnapshot(si){
 const night=isSandboxNight(),mapIdx=si+(night?4:0),jobs=[cacheSnapshotUrl('map_'+mapIdx,GEMINI_TOWN_ART[mapIdx]||GEMINI_TOWN_ART[si])];
 const fTier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier('fountain'):0;
 jobs.push(cacheSnapshotUrl('b_fountain_'+fTier,townBuildingSpriteUrl('fountain',fTier)));
 for(const b of GEMINI_TOWN_BUILDINGS){const tier=typeof buildingLandmarkTier==='function'?buildingLandmarkTier(b.kind):0;jobs.push(cacheSnapshotUrl('b_'+b.kind+'_'+tier,townBuildingSpriteUrl(b.kind,tier)));}
 await Promise.all(jobs);
}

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
const kitchenIngredientFlights=new Set();
let kitchenIngredientFlightEpoch=0;
function clearKitchenIngredientFlights(){
 clearKitchenMerges();kitchenIngredientFlightEpoch++;for(const entry of [...kitchenIngredientFlights]){entry.animation?.cancel?.();entry.node.remove();}kitchenIngredientFlights.clear();syncKitchenFlightTargets();
}
function syncKitchenFlightTargets(){
 const cells=$('kitchenGrid').children;for(let i=0;i<cells.length;i++){const hidden=[...kitchenIngredientFlights].some(f=>f.index===i&&f.item&&kitchen?.g[i]===f.item)||[...kitchenMergeJobs].some(j=>j.outputs.some(d=>d.index===i&&kitchen?.g[i]===d.item));cells[i].classList.toggle('kitchen-flight-target',hidden);}syncWorkshopMergeMasks('kitchen');
}
function kitchenIngredientLaunch(i){
 if(!expandedGameEnabled()||!kitchen||kitchen.done||kitchen.g[i]||kitchen.heat[i])return null;const held=kitchen.useHeld?kitchen.hand:null;if(held&&held.k!=='o'||!held&&kitchen.mode==='prep')return null;const source=held?$('kitchenHand').querySelector('[data-kdrag="hand"]'):$('kitchenQueue').querySelector('.kitchen-next');return source?{item:held?{...held}:{k:'o',t:kitchen.q[0]},rect:source.getBoundingClientRect()}:null;
}
function kitchenDraggedIngredientLaunch(d,e){
 if(!d?.moved||!(d.kind==='ore'||d.kind==='hand'&&d.w.k==='o'))return null;
 return {item:{...d.w},rect:{left:e.clientX-30,top:e.clientY-30,width:60,height:60}};
}
function flyKitchenIngredient(i,launch){
 if(!expandedGameEnabled()||!kitchen||$('kitchenP').hidden||!launch||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return false;
 const dst=$('kitchenGrid').children[i],a=launch.rect,b=dst?.getBoundingClientRect();if(!b||a.width<=0||b.width<=0||!Number.isFinite(a.left+b.left))return false;
 while(kitchenIngredientFlights.size>=8){const oldest=kitchenIngredientFlights.values().next().value;oldest.animation?.cancel?.();oldest.node.remove();kitchenIngredientFlights.delete(oldest);}
 const size=Math.min(b.width,b.height)*.94,x=b.left+(b.width-size)/2,y=b.top+(b.height-size)/2,dx=x-a.left,dy=y-a.top,lift=Math.min(80,18+Math.hypot(dx,dy)*.2),node=document.createElement('div');
 node.className='kitchen-ingredient-flight';node.setAttribute('aria-hidden','true');node.innerHTML=kitchenArt(launch.item);node.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px;';document.body.appendChild(node);
 const epoch=kitchenIngredientFlightEpoch,entry={node,index:i,item:kitchen.g[i],animation:null};kitchenIngredientFlights.add(entry);syncKitchenFlightTargets();
 const finish=(land=false)=>{node.remove();kitchenIngredientFlights.delete(entry);if(epoch!==kitchenIngredientFlightEpoch)return;syncKitchenFlightTargets();const cell=$('kitchenGrid').children[i];if(land&&kitchen?.g[i]===entry.item&&cell){cell.classList.remove('kitchen-ingredient-land');cell.classList.add('kitchen-ingredient-land');}};
 if(!node.animate){finish();return false;}
 entry.animation=node.animate([{width:a.width+'px',height:a.height+'px',transform:'translate(0,0) rotate(-6deg)',opacity:.9},{width:Math.max(size,a.width)*1.08+'px',height:Math.max(size,a.height)*1.08+'px',transform:'translate('+dx*.5+'px,'+(dy*.5-lift)+'px) rotate(5deg)',opacity:1,offset:.5},{width:size+'px',height:size+'px',transform:'translate('+dx+'px,'+dy+'px) rotate(0deg)',opacity:1}],{duration:Math.min(270,180+Math.hypot(dx,dy)*.12),easing:'cubic-bezier(.22,.65,.38,1)',fill:'forwards'});
 entry.animation.onfinish=()=>finish(true);entry.animation.oncancel=()=>finish();return true;
}
const COZY_ITEM_ART={"ore-0":"assets/items/ore-0.cca4c91fe673.webp","ore-1":"assets/items/ore-1.5edbbcf9003b.webp","ore-2":"assets/items/ore-2.92997a428a49.webp","ore-3":"assets/items/ore-3.7415628f0a64.webp","ore-4":"assets/items/ore-4.4a50f81b96a1.webp","ingredient-0":"assets/items/ingredient-0.10dcd7936bb9.webp","ingredient-1":"assets/items/ingredient-1.b772f4bd2b1f.webp","ingredient-2":"assets/items/ingredient-2.96fa05ced1ba.webp","ingredient-3":"assets/items/ingredient-3.542ceba53b97.webp","ingredient-4":"assets/items/ingredient-4.b2524b412a65.webp","weapon-0-0":"assets/items/weapon-0-0.7ddb98af2e8f.webp","weapon-1-0":"assets/items/weapon-1-0.182baed499ca.webp","weapon-2-0":"assets/items/weapon-2-0.4305d94b8fa0.webp","weapon-3-0":"assets/items/weapon-3-0.d9eb3fee6652.webp","weapon-4-0":"assets/items/weapon-4-0.a8d9f2e8dde0.webp","weapon-0-1":"assets/items/weapon-0-1.94d74b6a137b.webp","weapon-1-1":"assets/items/weapon-1-1.c43ffab2e361.webp","weapon-2-1":"assets/items/weapon-2-1.8f5c3fccc7d2.webp","weapon-3-1":"assets/items/weapon-3-1.d7be690a9732.webp","weapon-4-1":"assets/items/weapon-4-1.712686279290.webp","weapon-0-2":"assets/items/weapon-0-2.19de4b67ee08.webp","weapon-1-2":"assets/items/weapon-1-2.fcf0bf5c0044.webp","weapon-2-2":"assets/items/weapon-2-2.b44c13d2e868.webp","weapon-3-2":"assets/items/weapon-3-2.4626e70712d5.webp","weapon-4-2":"assets/items/weapon-4-2.3fa44438e12e.webp","weapon-0-3":"assets/items/weapon-0-3.fd556bea4ef0.webp","weapon-1-3":"assets/items/weapon-1-3.6b459013dd3e.webp","weapon-2-3":"assets/items/weapon-2-3.ba2004e17850.webp","weapon-3-3":"assets/items/weapon-3-3.e03005c7a59c.webp","weapon-4-3":"assets/items/weapon-4-3.8c11f042118d.webp","weapon-0-4":"assets/items/weapon-0-4.4759ae1b713c.webp","weapon-1-4":"assets/items/weapon-1-4.2e9b2ddb9c9a.webp","weapon-2-4":"assets/items/weapon-2-4.f3b6b693ca3e.webp","weapon-3-4":"assets/items/weapon-3-4.09e33682c81d.webp","weapon-4-4":"assets/items/weapon-4-4.22786aa00616.webp","weapon-5-0":"assets/items/weapon-5-0.0ee357e9ba26.webp","weapon-6-0":"assets/items/weapon-6-0.312504d74730.webp","weapon-7-0":"assets/items/weapon-7-0.9c6e8b8d05bf.webp","weapon-8-0":"assets/items/weapon-8-0.56a1af24081b.webp","weapon-9-0":"assets/items/weapon-9-0.06f693fd259a.webp","weapon-5-1":"assets/items/weapon-5-1.a4d13eadc07e.webp","weapon-6-1":"assets/items/weapon-6-1.0bf12e113188.webp","weapon-7-1":"assets/items/weapon-7-1.76115b660619.webp","weapon-8-1":"assets/items/weapon-8-1.56606796056a.webp","weapon-9-1":"assets/items/weapon-9-1.1c3a00516de8.webp","weapon-5-2":"assets/items/weapon-5-2.bbcffc441eb7.webp","weapon-6-2":"assets/items/weapon-6-2.53ea761b82cb.webp","weapon-7-2":"assets/items/weapon-7-2.e18dd2220ddd.webp","weapon-8-2":"assets/items/weapon-8-2.7cf41e15dc3e.webp","weapon-9-2":"assets/items/weapon-9-2.b50921962091.webp","weapon-5-3":"assets/items/weapon-5-3.813635e3dff3.webp","weapon-6-3":"assets/items/weapon-6-3.2354444bf4dc.webp","weapon-7-3":"assets/items/weapon-7-3.599e4c5ce1fd.webp","weapon-8-3":"assets/items/weapon-8-3.5255b5cf776e.webp","weapon-9-3":"assets/items/weapon-9-3.c5602bd7764d.webp","weapon-5-4":"assets/items/weapon-5-4.12b09c6e0584.webp","weapon-6-4":"assets/items/weapon-6-4.70ff82c0e244.webp","weapon-7-4":"assets/items/weapon-7-4.93238073256d.webp","weapon-8-4":"assets/items/weapon-8-4.56f754dd3ff1.webp","weapon-9-4":"assets/items/weapon-9-4.402e9ac401f2.webp","legend-0":"assets/items/legend-0.cbf4e7f6f846.webp","legend-1":"assets/items/legend-1.c1d54f24582f.webp","legend-2":"assets/items/legend-2.d091f0c4442e.webp","legend-3":"assets/items/legend-3.c454b9e82671.webp","legend-4":"assets/items/legend-4.8f826278775f.webp","legend-5":"assets/items/legend-5.245802160b40.webp","legend-6":"assets/items/legend-6.8a4bf13b6192.webp","legend-7":"assets/items/legend-7.833367f9ddf2.webp","legend-8":"assets/items/legend-8.3a2f650ccc2c.webp","legend-9":"assets/items/legend-9.c50d1d416921.webp","legend-10":"assets/items/legend-10.d0819761da3d.webp","legend-11":"assets/items/legend-11.6b7763a52148.webp","legend-12":"assets/items/legend-12.677cbd9ed760.webp","legend-13":"assets/items/legend-13.76befd9e52e7.webp","legend-14":"assets/items/legend-14.e3841ef2573e.webp","legend-15":"assets/items/legend-15.c5cdb7fbf832.webp","legend-16":"assets/items/legend-16.9610f0cd656e.webp","legend-17":"assets/items/legend-17.9847939ae6e6.webp","legend-18":"assets/items/legend-18.143154426d44.webp","legend-19":"assets/items/legend-19.bdde58b9d027.webp","dish-0-0":"assets/items/dish-0-0.67ce14c2672f.webp","dish-1-0":"assets/items/dish-1-0.790ed5ea4837.webp","dish-2-0":"assets/items/dish-2-0.8d552e6690fa.webp","dish-3-0":"assets/items/dish-3-0.2a948891736c.webp","dish-4-0":"assets/items/dish-4-0.8d7b2a883af0.webp","dish-0-1":"assets/items/dish-0-1.dd9f9c6d893c.webp","dish-1-1":"assets/items/dish-1-1.41618d9ea795.webp","dish-2-1":"assets/items/dish-2-1.a7952feffa82.webp","dish-3-1":"assets/items/dish-3-1.ebbc51b97619.webp","dish-4-1":"assets/items/dish-4-1.326c1bf5003a.webp","dish-0-2":"assets/items/dish-0-2.a27c10753153.webp","dish-1-2":"assets/items/dish-1-2.f2251dbc8256.webp","dish-2-2":"assets/items/dish-2-2.a63ea058df09.webp","dish-3-2":"assets/items/dish-3-2.9ff9a69a3f02.webp","dish-4-2":"assets/items/dish-4-2.00ed022f293a.webp","dish-0-3":"assets/items/dish-0-3.7e07e64f200f.webp","dish-1-3":"assets/items/dish-1-3.534ceba65490.webp","dish-2-3":"assets/items/dish-2-3.2f54e8d69920.webp","dish-3-3":"assets/items/dish-3-3.8daa3043442f.webp","dish-4-3":"assets/items/dish-4-3.715d75a596cb.webp","dish-0-4":"assets/items/dish-0-4.ed8a175eed0b.webp","dish-1-4":"assets/items/dish-1-4.664dbbe88faf.webp","dish-2-4":"assets/items/dish-2-4.a6215ddb7b89.webp","dish-3-4":"assets/items/dish-3-4.cb69b3b60875.webp","dish-4-4":"assets/items/dish-4-4.35df5ef986e8.webp","dish-5-0":"assets/items/dish-5-0.c08213559958.webp","dish-6-0":"assets/items/dish-6-0.1d755e192355.webp","dish-7-0":"assets/items/dish-7-0.dde539f84101.webp","dish-8-0":"assets/items/dish-8-0.d868a5cb3821.webp","dish-9-0":"assets/items/dish-9-0.d4953b6e3bf7.webp","dish-5-1":"assets/items/dish-5-1.bc8170bddd5d.webp","dish-6-1":"assets/items/dish-6-1.d190b84e5c47.webp","dish-7-1":"assets/items/dish-7-1.0b6abce76bc2.webp","dish-8-1":"assets/items/dish-8-1.9772ea8a9c6c.webp","dish-9-1":"assets/items/dish-9-1.5efff2e9ea87.webp","dish-5-2":"assets/items/dish-5-2.bdae9d1b8b34.webp","dish-6-2":"assets/items/dish-6-2.95317360d249.webp","dish-7-2":"assets/items/dish-7-2.226cb4378d9e.webp","dish-8-2":"assets/items/dish-8-2.aed3e77a6ead.webp","dish-9-2":"assets/items/dish-9-2.c86a42a07e48.webp","dish-5-3":"assets/items/dish-5-3.40e5467d790b.webp","dish-6-3":"assets/items/dish-6-3.e65d15e77309.webp","dish-7-3":"assets/items/dish-7-3.6ffccc30fb42.webp","dish-8-3":"assets/items/dish-8-3.ca702ff54615.webp","dish-9-3":"assets/items/dish-9-3.54919e15dd8d.webp","dish-5-4":"assets/items/dish-5-4.bb8f0a2f9bd3.webp","dish-6-4":"assets/items/dish-6-4.c6b34c0a2446.webp","dish-7-4":"assets/items/dish-7-4.dada1d5b0b1e.webp","dish-8-4":"assets/items/dish-8-4.406fb51811e9.webp","dish-9-4":"assets/items/dish-9-4.5af75c7c01ec.webp","decor-tree-0":"assets/items/decor-tree-0.c8d4217dbedd.webp","decor-tree-1":"assets/items/decor-tree-1.28f612fd9189.webp","decor-tree-2":"assets/items/decor-tree-2.d61296767243.webp","decor-tree-3":"assets/items/decor-tree-3.3c165af605a6.webp","decor-lamp-0":"assets/items/decor-lamp-0.734ff56cd510.webp","decor-lamp-1":"assets/items/decor-lamp-1.aadae233b9fd.webp","decor-lamp-2":"assets/items/decor-lamp-2.3b1caeb2df17.webp","decor-lamp-3":"assets/items/decor-lamp-3.893e5215fdaa.webp","decor-bench":"assets/items/decor-bench.54c348f9e7f1.webp","decor-fountain":"assets/items/decor-fountain.572e29608da4.webp","decor-flowers":"assets/items/decor-flowers.66884c2da27b.webp","decor-fence":"assets/items/decor-fence.4ece39e794e1.webp","decor-cat":"assets/items/decor-cat.3d86ef46865d.webp","decor-dog":"assets/items/decor-dog.cffae892b9c6.webp","decor-flowers-2":"assets/items/decor-flowers-2.dc6ad6fb3258.webp","decor-flowers-3":"assets/items/decor-flowers-3.2cae9a009c2d.webp","decor-sp-cherry":"assets/items/decor-sp-cherry.924ac04311ba.webp","decor-sp-tulips":"assets/items/decor-sp-tulips.8a479ed2f15b.webp","decor-sp-daisy":"assets/items/decor-sp-daisy.3c44c93146bb.webp","decor-sp-arch":"assets/items/decor-sp-arch.bfc984d29f50.webp","decor-sp-rabbit":"assets/items/decor-sp-rabbit.0dda61f53dab.webp","decor-sp-picnic":"assets/items/decor-sp-picnic.27c8038078ef.webp","decor-sp-windmill":"assets/items/decor-sp-windmill.f78ebaf5545d.webp","decor-sp-birdhouse":"assets/items/decor-sp-birdhouse.88844c0d89e1.webp","decor-sp-clover":"assets/items/decor-sp-clover.f122916ac4c5.webp","decor-sp-lantern":"assets/items/decor-sp-lantern.967f0d7193fd.webp","decor-night-sp-jar":"assets/items/decor-night-sp-jar.8cb4719d70a9.webp","decor-night-sp-petal":"assets/items/decor-night-sp-petal.53e3ab868f63.webp","decor-night-sp-moon":"assets/items/decor-night-sp-moon.2bfd81ee36fc.webp","decor-su-palm":"assets/items/decor-su-palm.965368d52d34.webp","decor-su-chair":"assets/items/decor-su-chair.3f6deac2d080.webp","decor-su-parasol":"assets/items/decor-su-parasol.811686dde146.webp","decor-su-watermelon":"assets/items/decor-su-watermelon.04d1a2fb1560.webp","decor-su-surf":"assets/items/decor-su-surf.9fa50a3f7b46.webp","decor-su-castle":"assets/items/decor-su-castle.f3a1b1e308d9.webp","decor-su-sunlamp":"assets/items/decor-su-sunlamp.cddd5db048c0.webp","decor-su-pond":"assets/items/decor-su-pond.29184bf5b145.webp","decor-su-sunflowers":"assets/items/decor-su-sunflowers.cdf73f2c52c2.webp","decor-su-tiki":"assets/items/decor-su-tiki.c317db1a7061.webp","decor-night-su-jelly":"assets/items/decor-night-su-jelly.35ea346610c5.webp","decor-night-su-shell":"assets/items/decor-night-su-shell.44cbee2fb57a.webp","decor-night-su-star":"assets/items/decor-night-su-star.26cfe7c7f81e.webp","decor-au-maple":"assets/items/decor-au-maple.8f78f8aa9124.webp","decor-au-pumpkin":"assets/items/decor-au-pumpkin.414dcd0adb1e.webp","decor-au-scarecrow":"assets/items/decor-au-scarecrow.096607415a89.webp","decor-au-cart":"assets/items/decor-au-cart.11a5467118e6.webp","decor-au-mushrooms":"assets/items/decor-au-mushrooms.8d56ceff39b5.webp","decor-au-basket":"assets/items/decor-au-basket.3e1f4cbf1f9a.webp","decor-au-leaves":"assets/items/decor-au-leaves.59804a5d7f58.webp","decor-au-acornbench":"assets/items/decor-au-acornbench.3b2a53886d75.webp","decor-au-owl":"assets/items/decor-au-owl.c45afb04b128.webp","decor-au-lantern":"assets/items/decor-au-lantern.d6de56440406.webp","decor-night-au-pumpkin":"assets/items/decor-night-au-pumpkin.eca5b9c57f1c.webp","decor-night-au-maple":"assets/items/decor-night-au-maple.84cf6d824907.webp","decor-night-au-harvest":"assets/items/decor-night-au-harvest.4665c73487b4.webp","decor-wi-pine":"assets/items/decor-wi-pine.b341d989f77b.webp","decor-wi-snowman":"assets/items/decor-wi-snowman.d5f6b461fa6d.webp","decor-wi-crystal":"assets/items/decor-wi-crystal.4d76f7e45167.webp","decor-wi-gifts":"assets/items/decor-wi-gifts.b9ceaefe3ce3.webp","decor-wi-sleigh":"assets/items/decor-wi-sleigh.7da32c9307d0.webp","decor-wi-reindeer":"assets/items/decor-wi-reindeer.2fd26a7f6eab.webp","decor-wi-cocoa":"assets/items/decor-wi-cocoa.c9bd3da9e099.webp","decor-wi-arch":"assets/items/decor-wi-arch.2747828a7f9e.webp","decor-wi-banner":"assets/items/decor-wi-banner.6cc77b6918de.webp","decor-wi-starlamp":"assets/items/decor-wi-starlamp.8d12baad33f9.webp","decor-night-wi-ice":"assets/items/decor-night-wi-ice.90480287c3f7.webp","decor-night-wi-snow":"assets/items/decor-night-wi-snow.d6d2f1d384d4.webp","decor-night-wi-aurora":"assets/items/decor-night-wi-aurora.401bf33a0dea.webp"};
function cozySpriteSVG(key,size=64,extra='',attributes='',inset=0){
 const src=cozyItemURL(key);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges" data-cozy-item="'+key+'" '+attributes+'><image href="'+src+'" x="'+inset+'" y="'+inset+'" width="'+(size-2*inset)+'" height="'+(size-2*inset)+'" preserveAspectRatio="xMidYMid meet" style="image-rendering:pixelated"/>'+extra+'</svg>';
}
function cozyItemURL(key){return cozyItemSnapshotAssets.get(key)||COZY_ITEM_ART[key]||'';}
function syncCozyItemLook(){document.body.classList.toggle('cozy-items',expandedGameEnabled());}
function cozyOreClass(){return expandedGameEnabled()?' cozy-ore':'';}
function cozyOreAttributes(t){return expandedGameEnabled()?' data-cozy-ore="'+t+'" data-ore-name="'+NM[t]+'"':'';}
function cozyOreStyle(t){return expandedGameEnabled()?"--cozy-ore-art:url('"+cozyItemURL('ore-'+t)+"');":'';}
function cozyOreMarkup(t,b=0,fill=false){return '<div class="'+(b?'t o':'q')+' cozy-ore"'+cozyOreAttributes(t)+' style="background-color:'+C[t]+';'+cozyOreStyle(t)+(fill?'width:100%;height:100%;':'')+'">'+NM[t]+'</div>';}
function cozyPreparedSVG(item){
 const badge=kitchenProcessArt(item.s).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,''),palette=kitchenTierPalette(item.t),detail=item.t>0?'<path fill="'+palette.rim+'" d="M8 39h5v2H8z"/>'+(item.t>=2?'<path fill="'+palette.light+'" d="M51 11h2v5h-2zM49 13h6v1h-6z"/>':''):'';
 return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" role="img" aria-label="'+kitchenItemName(item)+'，砧板上的'+KITCHEN_PROCESS[item.s]+'備料" data-cozy-prepared="'+item.s+'" data-prep-board="true" data-prepared-grade="'+item.t+'"><image href="'+PREP_BOARD_ART[item.s]+'" x="1" y="10" width="62" height="44" preserveAspectRatio="xMidYMid meet" style="image-rendering:pixelated"/>'+detail+kitchenTierMark(item.t)+'<g data-prep-badge="'+item.s+'" transform="translate(43 43) scale(.3125)">'+badge+'</g></svg>';
}
function cozyDecorKey(id,si){id=DECOR_BY_ID.get(id)?.sourceId||id;if(id==='tree'||id==='lamp')return 'decor-'+id+'-'+si;if(id==='flowers'&&si>=2)return 'decor-flowers-'+si;return 'decor-'+id;}
function decorIsLighted(d){return !!d&&(!!d.lighted||/lamp|lantern|candle|garland/.test(d.art));}
function decorGlowSpec(d,season){
 const map={
  'night-jar':{c:'#d6f078',core:'#fffbd6',cx:.5,cy:.45,rx:.82,ry:.66,g:.92},
  'night-flower':{c:'#f5a6c8',core:'#ffedf5',cx:.5,cy:.34,rx:.84,ry:.62,g:.92},
  'night-garden':{c:'#cbbaf5',core:'#f5efff',cx:.5,cy:.48,rx:.9,ry:.68,g:.86},
  'night-jelly':{c:'#68dff0',core:'#e2fbff',cx:.5,cy:.38,rx:.86,ry:.66,g:.92},
  'night-garland':{c:season===3?'#a8dcfa':'#8ae8e0',core:'#edfaff',cx:.5,cy:.48,rx:.94,ry:.62,g:.88},
  'night-star':{c:'#f7d872',core:'#fff8d6',cx:.5,cy:.3,rx:.84,ry:.6,g:.92},
  'night-pumpkin':{c:'#f28c32',core:'#ffe699',cx:.5,cy:.56,rx:.88,ry:.68,g:.88},
  'night-lantern':{c:'#f5a242',core:'#ffecc0',cx:.5,cy:.38,rx:.86,ry:.64,g:.92},
  'night-candle':{c:'#f5c25b',core:'#fff3c9',cx:.5,cy:.36,rx:.86,ry:.64,g:.9},
  'night-crystal':{c:'#82d9f7',core:'#e8faff',cx:.5,cy:.44,rx:.86,ry:.66,g:.9},
  'night-aurora':{c:'#76ebd2',core:'#e2fff8',cx:.5,cy:.44,rx:.92,ry:.68,g:.88},
  lamp:{c:'#f5be60',core:'#fff0bd',cx:.5,cy:.27,rx:.88,ry:.58,g:.93},
  blossomlamp:{c:'#f5aec8',core:'#ffecf3',cx:.5,cy:.27,rx:.88,ry:.58,g:.93},
  sunlamp:{c:'#f5be52',core:'#fff2be',cx:.5,cy:.25,rx:.88,ry:.58,g:.93},
  amberlamp:{c:'#f29c3d',core:'#ffe9b3',cx:.5,cy:.27,rx:.88,ry:.58,g:.93},
  starlamp:{c:'#f5db82',core:'#eef8ff',cx:.5,cy:.25,rx:.88,ry:.58,g:.93}
 };
 return map[d.art]||{c:season===3?'#a8dcfa':season===0?'#f0c99e':'#f5c072',core:'#fff2c8',cx:.5,cy:.36,rx:.84,ry:.6,g:.92};
}
function cozyDecorSVG(id,season=seasonIndex(),uid='preview'){
 const d=DECOR_BY_ID.get(id),key=cozyDecorKey(id,season);if(!d||!COZY_ITEM_ART[key])return fallbackDecorSVG(id,season,uid);
 const lamp=decorIsLighted(d),nightGlow=!!d.night&&lamp,fountain=d.art==='fountain',w=d.w,h=d.h;
 const spec=lamp?decorGlowSpec(d,season):null,name='cozy-glow-'+String(id+'-'+uid).replace(/[^a-zA-Z0-9_-]/g,'');
 let defs='',halo='',bloom='',bodyFilter='';
 if(lamp){
  const cx=(w*spec.cx).toFixed(1),cy=(h*spec.cy).toFixed(1);
  if(nightGlow){
   const shade=d.lighted?'.84 0 0 0 .01 0 .85 0 0 .015 0 0 .93 0 .03 0 0 0 1 0':'.64 0 0 0 .015 0 .68 0 0 .02 0 0 .82 0 .045 0 0 0 1 0';
   defs='<defs>'
    +'<radialGradient id="'+name+'"><stop offset="0%" stop-color="'+spec.core+'" stop-opacity=".42"/><stop offset="22%" stop-color="'+spec.c+'" stop-opacity=".25"/><stop offset="48%" stop-color="'+spec.c+'" stop-opacity=".11"/><stop offset="74%" stop-color="'+spec.c+'" stop-opacity=".03"/><stop offset="100%" stop-color="'+spec.c+'" stop-opacity="0"/></radialGradient>'
    +'<radialGradient id="'+name+'-g"><stop offset="0%" stop-color="'+spec.c+'" stop-opacity=".24"/><stop offset="45%" stop-color="'+spec.c+'" stop-opacity=".09"/><stop offset="100%" stop-color="'+spec.c+'" stop-opacity="0"/></radialGradient>'
    +'<radialGradient id="'+name+'-b"><stop offset="0%" stop-color="'+spec.core+'" stop-opacity=".46"/><stop offset="42%" stop-color="'+spec.c+'" stop-opacity=".16"/><stop offset="100%" stop-color="'+spec.c+'" stop-opacity="0"/></radialGradient>'
    +'<filter id="'+name+'-t" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+shade+'"/></filter>'
    +'</defs>';
   halo='<ellipse class="cozy-decor-ground" cx="'+(w*.5).toFixed(1)+'" cy="'+(h*spec.g).toFixed(1)+'" rx="'+(w*1.02).toFixed(1)+'" ry="'+(h*.22).toFixed(1)+'" fill="url(#'+name+'-g)"/>'
    +'<ellipse class="cozy-decor-halo is-night" cx="'+cx+'" cy="'+cy+'" rx="'+(w*spec.rx).toFixed(1)+'" ry="'+(h*spec.ry).toFixed(1)+'" fill="url(#'+name+')"/>';
   bloom='<ellipse class="cozy-decor-bloom" cx="'+cx+'" cy="'+cy+'" rx="'+(w*.32).toFixed(1)+'" ry="'+(h*.24).toFixed(1)+'" fill="url(#'+name+'-b)"/>';
   bodyFilter=' filter="url(#'+name+'-t)"';
  }else{
   defs='<defs><radialGradient id="'+name+'"><stop stop-color="'+spec.c+'" stop-opacity=".32"/><stop offset="1" stop-color="'+spec.c+'" stop-opacity="0"/></radialGradient></defs>';
   halo='<ellipse class="cozy-decor-halo" cx="'+cx+'" cy="'+cy+'" rx="'+(w*.46).toFixed(1)+'" ry="'+(h*.3).toFixed(1)+'" fill="url(#'+name+')"/>';
  }
 }
 const water=fountain?'<g class="cozy-fountain-water"><ellipse cx="'+w*.5+'" cy="'+h*.7+'" rx="'+w*.23+'" ry="'+h*.055+'" fill="none" stroke="#bbf5ed" stroke-width=".9"/><path fill="#e4fffa" d="M'+w*.38+' '+h*.54+'h1v3h-1zM'+w*.64+' '+h*.53+'h1v3h-1z"/></g>':'';
 const pet=['cat','dog'].includes(d.art);
 const glowAttr=nightGlow?' data-night-glow="true" style="--decor-glow:'+spec.c+'"':'';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" data-cozy-decor="'+id+'"'+glowAttr+' aria-hidden="true">'+defs+halo+(pet?'<g class="pet-facing" data-facing="left">':'')+'<g'+(pet?' class="pet-body"':'')+bodyFilter+'><image href="'+cozyItemURL(key)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMax meet" style="image-rendering:pixelated;"/></g>'+(pet?'</g>':'')+bloom+water+'</svg>';
}
const cozyItemSnapshotAssets=new Map(),cozyItemSnapshotRequests=new Map();
async function prepareCozyItemSnapshot(items,si){
 const keys=[...new Set(items.map(i=>cozyDecorKey(i.id,si)).filter(k=>COZY_ITEM_ART[k]))],epoch=sandboxEpoch;
 await Promise.all(keys.map(async key=>{const src=COZY_ITEM_ART[key];if(src.startsWith('data:')||cozyItemSnapshotAssets.has(key))return;const token=epoch+':'+key;if(cozyItemSnapshotRequests.has(token))return cozyItemSnapshotRequests.get(token);
  const job=(async()=>{const response=await fetch(src);if(!response.ok)throw new Error('Decoration art unavailable');const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Decoration art unreadable'));reader.readAsDataURL(blob);});if(expandedGameEnabled()&&sandboxEpoch===epoch)cozyItemSnapshotAssets.set(key,data);})();
  cozyItemSnapshotRequests.set(token,job);try{await job;}finally{cozyItemSnapshotRequests.delete(token);}
 }));
}
const kitchenMergeQueue=[],kitchenMergeJobs=new Set();let kitchenMergeEpoch=0,kitchenGuestSerial=0;
const KITCHEN_WASTE_FEE=50;
const KITCHEN_FRESH_WARNING_STEPS=10;
function kitchenShelfLife(w){const extra=typeof contractBonuses==='function'?(contractBonuses().kitchenFreshBonus||0):0;return w?.k==='w'?32+6*kitchenLevel('fresh')+medalBonuses().dishFreshBonus+extra:0;}
function kitchenFreshen(w){if(!w)return w;if(w.k==='o'||w.k==='p'){delete w.fresh;delete w.born;}else if(w.k==='w'){w.fresh=kitchenShelfLife(w);w.born=kitchen.turn+1;}return w;}
function kitchenEnsureFresh(w){if(w?.k==='o'||w?.k==='p')return kitchenFreshen(w);if(w?.k==='w'&&!Number.isFinite(w.fresh))kitchenFreshen(w);return w;}
function kitchenWasteArt(){return gardenWasteSVG();}
function kitchenFridgeArt(){return '<svg viewBox="0 0 48 56" shape-rendering="crispEdges" aria-hidden="true"><path fill="#263f43" d="M7 3h34v48H7zM10 51h5v3h-5zM34 51h5v3h-5z"/><path fill="#a6c6c7" d="M9 5h30v43H9z"/><path fill="#e3efe3" d="M11 7h26v15H11zM11 25h26v20H11z"/><path fill="#c1dcda" d="M13 9h3v11h-3zM13 27h3v16h-3z"/><path fill="#718f92" d="M30 12h3v7h-3zM30 29h3v10h-3zM10 22h28v3H10z"/><path fill="#6faeb9" d="M21 11h2v8h-2zM18 14h8v2h-8zM19 12h2v2h-2zM23 16h2v2h-2z"/></svg>';}
function kitchenWastePrompt(i){if(kitchen.g[i]?.k!=='waste')return; kitchenModal('♻ 廚餘清理','<div class="kitchen-waste-preview">'+kitchenWasteArt()+'</div><p>食物已超過保鮮期，不能再使用或出餐。</p><p>每格清理費用為 <b>'+kitchenWasteFee()+' 金幣</b>，清理會推進一步。</p><p>前三天每格15金幣，第4–6天30金幣，之後50金幣。每天回收首份料理廚餘可得一包堆肥。請珍惜食物，適量備料，及時出餐；料理可放進冰箱暫停保鮮倒數。</p><button class="pri kitchen-wide" onclick="clearKitchenWaste('+i+')">花費 '+kitchenWasteFee()+' 金幣清理</button>');}
function kitchenPayWasteFee(){if(sandboxSession)return true;if(coins<kitchenWasteFee()){toast('金幣不足，清理一格廚餘需要 '+kitchenWasteFee()+' 金幣。');return false;}coins-=kitchenWasteFee();return true;}
function clearKitchenWaste(i){
 if(!expandedGameEnabled()||!kitchen||kitchen.g[i]?.k!=='waste')return false;
 if(!kitchenPayWasteFee())return false;
 const compost=earnKitchenCompost(kitchen.g[i]);clearKitchenMerges();kitchen.g[i]=null;$('kitchenModal').hidden=true;kitchen.message='廚餘已清理。請愛護食物，適量備料、及時出餐。';if(compost)kitchen.message+=' 已回收一包溫室堆肥。';if(!kitchen.done)kitchenStep();renderKitchen();return true;
}
function kitchenTickFreshness(){
 let expiring=0;
 const expired=[],tick=(w,replace)=>{
  if(!w)return;
  kitchenEnsureFresh(w);
  if(w.k!=='w')return;
  if(w.born<kitchen.turn&&w.fresh>0){
   w.fresh--;
   if(w.fresh===KITCHEN_FRESH_WARNING_STEPS)expiring++;
  }
  if(w.fresh<=0){expired.push(w);replace({k:'waste',fromKind:'w',fromName:kitchenItemName(w)});}
 };
 kitchen.g.forEach((w,i)=>tick(w,v=>kitchen.g[i]=v));tick(kitchen.hand,v=>kitchen.hand=v);
 if(expiring){
  const warning=expiring+' 份料理只剩 '+KITCHEN_FRESH_WARNING_STEPS+' 步保鮮，記得放進冰箱或趕快出餐。';
  kitchen.message+=' '+warning;
  toast('⏳ '+warning);
 }
 if(expired.length){reviewMetrics.spoiled+=expired.length;kitchen.message+=' '+expired.length+' 份食物腐壞成廚餘；請珍惜食物，清理每格需 '+kitchenWasteFee()+' 金幣。';toast('食物腐壞了！請愛護食物，適量備料並善用冰箱。');}
}
function kitchenCreateOrders(){
 kitchenGuestSerial22=0;const total=day<=3?day+2:5+rnd(4),candidates=Array.from({length:total},(_,i)=>i),generics=new Set();for(let i=0;i<Math.min(2,total);i++)generics.add(candidates.splice(rnd(candidates.length),1)[0]);
 const counts=[0,0,0,0,0],caps=[Infinity,Infinity,3,2,1],list=Array.from({length:total},(_,i)=>{const o=kitchenOrder(generics.has(i));while(o.t>0&&counts[o.t]>=caps[o.t])o.t--;counts[o.t]++;o.max=o.wait=kitchenOrderPatience(o.t);return o;});
 assignKitchenStatOrder(list);kitchen.total=total;kitchen.orders=list.splice(0,3);kitchen.queue=list;kitchen.orders.forEach((o,i)=>{o.slot=i;o.enteredAt=Date.now()+i*90;});
}
function kitchenOrderPatience(t){const fp=typeof landmarkBonuses==='function'?(landmarkBonuses().fountainPatience||0):0;return 100+60*t+8*kitchenLevel('patience')+medalBonuses().kitchenPatienceBonus+fp-(kitchen.challenge===0&&day>3?10:0);}
function kitchenEntryStyle(o){const elapsed=Date.now()-(o.enteredAt||0);return 'grid-column:'+((o.slot??0)+1)+';'+(elapsed<480&&!lowEffects?'animation:kitchen-guest-enter 480ms cubic-bezier(.2,.8,.3,1) both;animation-delay:'+(-elapsed)+'ms;':'');}
function kitchenRecordMerge(cells,parts,dest,target=dest[0]){
 if(!expandedGameEnabled()||$('kitchenP').hidden)return;
 const rects=cells.map(i=>$('kitchenGrid').children[i]?.getBoundingClientRect());if(rects.some(r=>!r?.width))return;
 kitchenMergeQueue.push({target,center:$('kitchenGrid').children[target]?.getBoundingClientRect(),cells:cells.slice(),parts:parts.map(w=>({...w})),rects:rects.map(r=>({left:r.left,top:r.top,width:r.width,height:r.height})),dest:dest.map(i=>({index:i,item:kitchen.g[i],rect:$('kitchenGrid').children[i].getBoundingClientRect()}))});
}
function clearKitchenMerges(){kitchenMergeEpoch++;kitchenMergeQueue.length=0;for(const job of [...kitchenMergeJobs]){job.cancel();}kitchenMergeJobs.clear();syncKitchenFlightTargets();}
function playKitchenMerges(launch=null,placed=-1){
 if(!kitchenMergeQueue.length)return false;const batches=kitchenMergeQueue.splice(0);if($('kitchenP').hidden)return false;
 clearKitchenIngredientFlights();const events=batches.map(b=>({tg:b.target,from:b.cells.map((i,k)=>({i,h:kitchenArt(b.parts[k]),key:workshopItemKey(b.parts[k])})),to:b.dest.map(d=>d.index),res:Object.fromEntries(b.dest.map(d=>[d.index,kitchenArt(d.item)])),keys:Object.fromEntries(b.dest.map(d=>[d.index,workshopItemKey(d.item)]))}));
 const delay=launch&&batches[0].cells.includes(placed)&&flyKitchenIngredient(placed,launch)?270:0;
 const job=startWorkshopMerge('kitchen',events,delay);if(!job){workshopMergeSound('kitchen','complete');presentKitchenResults(batches.flatMap(b=>b.dest));return false;}job.outputs=batches.flatMap(b=>b.dest);kitchenMergeJobs.add(job);syncKitchenFlightTargets();job.promise.finally(()=>{if(!job.cancelled)presentKitchenResults(batches.flatMap(b=>b.dest));kitchenMergeJobs.delete(job);syncKitchenFlightTargets();});return true;
}
function kitchenTriples(at,board=kitchen.g){
 const remaining=board.slice(),result=[],starts=[at,...board.map((_,i)=>i)];
 for(const start of starts){
  if(remaining[start]?.k!=='p')continue;const path=forgePath(start,remaining);if(!path)continue;
  // Match embryo forging: ABC, BCD, CDE are three recipes on a five-cell chain.
  // A fork is never treated as one chain. Claim each chain's inputs once, but
  // take every recipe from the original material snapshot before writing dishes.
  path.forEach(i=>remaining[i]=null);
  for(let k=0;k<path.length-2;k++){const cells=path.slice(k,k+3),middle=cells[1];result.push({cells,middle,path,target:path.length===3&&path.includes(at)?at:middle});}
 }return result;
}

let trainingBranch='forge',trainingReadOnly=false,trainingSelected={forge:'mm',kitchen:'merge'},trainingFlash=null;
const TRAINING_TREES={
 forge:{
  root:'mm',
  rootTag:'核心起點',
  rootName:'合成大師',
  branches:[
   {id:'mine',name:'採礦散熱',icon:'⛏️',accent:'amber',nodes:['mn','cd']},
   {id:'arcane',name:'寶石附魔',icon:'💎',accent:'violet',nodes:['gc','mg']},
   {id:'trade',name:'商貿倉儲',icon:'💰',accent:'emerald',nodes:['mc','wb']}
  ],
  tags:{mm:'升階＋返礦',mn:'高階礦機率',cd:'縮短過熱',gc:'鑽石鑲嵌',mg:'魔法格加價',mc:'售價加乘',wb:'擴充暫存格'}
 },
 kitchen:{
  root:'merge',
  rootTag:'核心起點',
  rootName:'料理大師',
  branches:[
   {id:'prep',name:'採買火候',icon:'🔥',accent:'coral',nodes:['purchase','cool']},
   {id:'cold',name:'保鮮儲藏',icon:'🧊',accent:'cyan',nodes:['fresh','pack']},
   {id:'fame',name:'風味口碑',icon:'🌿',accent:'emerald',nodes:['spice','patience']}
  ],
  tags:{merge:'升階＋返料',purchase:'高階食材率',cool:'縮短餘熱',fresh:'延長保鮮期',pack:'擴充冰箱格',spice:'調味加價',patience:'延長耐心'}
 }
};
function trainingSkillMeta(branch,key){
 if(branch==='kitchen'){
  const s=KITCHEN_SKILLS[key];
  return {key,name:s.name,icon:s.icon,tip:'',desc:s.desc,level:kitchenLevel(key),tag:TRAINING_TREES.kitchen.tags[key]||''};
 }
 const s=SK[key];
 return {key,name:s.n,icon:s.i,tip:s.tip||'',desc:s.d,level:skills[key]||0,tag:TRAINING_TREES.forge.tags[key]||''};
}
function trainingBranchOf(branch,key){
 const cfg=TRAINING_TREES[branch];
 if(key===cfg.root)return {name:'核心基礎',icon:branch==='kitchen'?'🥣':'⚒️',accent:'gold'};
 return cfg.branches.find(b=>b.nodes.includes(key))||{name:'專精流派',icon:'✦',accent:'gold'};
}
function trainingPipsHtml(level){
 let out='<span class="st-pips" aria-label="等級 '+level+' / 3">';
 for(let i=0;i<3;i++)out+='<i class="st-pip'+(i<level?' is-on':'')+'"></i>';
 return out+'</span>';
}
function ensureTrainingSelection(branch){
 const cfg=TRAINING_TREES[branch];
 const allKeys=[cfg.root,...cfg.branches.flatMap(b=>b.nodes)];
 if(!allKeys.includes(trainingSelected[branch]))trainingSelected[branch]=cfg.root;
 return trainingSelected[branch];
}
function renderTrainingNode(branch,key,opts){
 const m=trainingSkillMeta(branch,key),cfg=TRAINING_TREES[branch];
 const isRoot=key===cfg.root,locked=!isRoot&&!opts.rootUnlocked,maxed=m.level>=3;
 const canUp=!opts.readOnly&&!locked&&!maxed&&opts.points>=1;
 const selected=opts.selectedKey===key;
 const flashed=trainingFlash&&trainingFlash.branch===branch&&trainingFlash.key===key;
 const stateClass=maxed?'is-max':locked?'is-locked':canUp?'is-ready':m.level>0?'is-learned':'is-idle';
 const badgeHtml=maxed?'<span class="st-badge is-max">MAX</span>':locked?'<span class="st-badge is-lock">🔒</span>':canUp?'<span class="st-badge is-up">⭐</span>':'<span class="st-badge is-lv">Lv'+m.level+'</span>';
 const attr=branch==='kitchen'?'data-kitchen-skill="'+key+'"':'data-k="'+key+'"';
 const btnLabel=locked?'🔒 未解鎖':maxed?'✦ 已滿級':canUp?'＋ 升級':opts.points<1?'點數不足':'升級';
 const btnHtml=opts.readOnly
  ?'<div class="st-node-ro">'+(m.level>0?'已學 Lv'+m.level+'/3':'未修習')+'</div>'
  :'<button type="button" class="st-node-btn'+(canUp?' is-up':'')+(maxed?' is-max':'')+'" '+attr+(canUp?'':' disabled')+'>'+btnLabel+'</button>';
 return '<div class="st-node'+(isRoot?' is-root':'')+' '+stateClass+(selected?' is-selected':'')+(flashed?' is-flash':'')+'" data-accent="'+(opts.accent||'gold')+'">'
  +'<button type="button" class="st-node-hit" data-skill-select="'+key+'" aria-pressed="'+selected+'">'
  +(isRoot?'<span class="st-root-kicker">'+cfg.rootTag+'</span>':'')
  +badgeHtml
  +'<span class="st-node-head"><span class="st-icon">'+(typeof pixelSkillArt==='function'&&pixelSkillArt(key)?pixelSkillArt(key):m.icon)+'</span><b class="st-name">'+m.name+'</b></span>'
  +'<span class="st-tag">'+m.tag+'</span>'
  +trainingPipsHtml(m.level)
  +'</button>'
  +btnHtml
  +'</div>';
}
function renderTrainingInspector(branch,key,opts){
 const m=trainingSkillMeta(branch,key),cfg=TRAINING_TREES[branch],group=trainingBranchOf(branch,key);
 const isRoot=key===cfg.root,locked=!isRoot&&!opts.rootUnlocked,maxed=m.level>=3;
 const canUp=!opts.readOnly&&!locked&&!maxed&&opts.points>=1;
 const tiersHtml=m.desc.map((txt,i)=>{
  const cls=i<m.level?'is-done':i===m.level&&!locked?'is-next':'is-future';
  const mark=i<m.level?'✓ 已生效':i===m.level?(locked?'🔒 待解鎖':'▶ 下一級'):'未來階段';
  return '<div class="st-tier '+cls+'"><span class="st-tier-lv">Lv'+(i+1)+'</span><span class="st-tier-text">'+txt+'</span><span class="st-tier-tag">'+mark+'</span></div>';
 }).join('');
 let footerHtml='';
 if(opts.readOnly){
  footerHtml='<div class="st-ro-note">返回城鎮的「星盾訓練所」即可消耗技能點升級此技能。</div>';
 }else{
  const ctaText=locked?'🔒 請先學習「'+cfg.rootName+'」Lv 1 以解鎖'
   :maxed?'✦ 此技能已修煉至滿級（Lv 3/3）'
   :canUp?'⭐ 消耗 1 點 · 升級「'+m.name+'」至 Lv '+(m.level+1)
   :'⭐ 技能點不足（完成營業即可獲得）';
  footerHtml='<button type="button" class="st-cta'+(canUp?' is-up':'')+(maxed?' is-max':'')+'" data-tree-upgrade="'+key+'"'+(canUp?'':' disabled')+'>'+ctaText+'</button>';
 }
 return '<section class="st-inspector" data-accent="'+group.accent+'">'
  +'<div class="st-ins-head">'
  +'<span class="st-ins-crest">'+(typeof pixelSkillArt==='function'&&pixelSkillArt(key)?pixelSkillArt(key):m.icon)+'</span>'
  +'<div class="st-ins-title"><div class="st-ins-row"><b>'+m.name+'</b><span class="st-ins-branch">'+group.icon+' '+group.name+'</span></div><div class="st-ins-sub">'+trainingPipsHtml(m.level)+'<span>Lv '+m.level+' / 3 · '+m.tag+'</span></div></div>'
  +'</div>'
  +(m.tip?'<div class="st-tip">💡 '+m.tip+'</div>':'')
  +'<div class="st-tiers">'+tiersHtml+'</div>'
  +footerHtml
  +'</section>';
}
function renderSkillTree(branch,opts){
 const cfg=TRAINING_TREES[branch];
 const allKeys=[cfg.root,...cfg.branches.flatMap(b=>b.nodes)];
 const levels=Object.fromEntries(allKeys.map(k=>[k,trainingSkillMeta(branch,k).level]));
 const totalLv=allKeys.reduce((a,k)=>a+levels[k],0),maxLv=allKeys.length*3;
 const rootUnlocked=levels[cfg.root]>0;
 const selectedKey=ensureTrainingSelection(branch,rootUnlocked);
 const pct=Math.round((totalLv/maxLv)*100);
 const branchStates=cfg.branches.map(b=>b.nodes.some(k=>levels[k]>0)?'active':rootUnlocked?'open':'locked');
 const strokeFor=st=>st==='active'?'#ffe28a':st==='open'?'#b89152':'#4b5c54';
 const dashFor=st=>st==='locked'?' stroke-dasharray="4 4"':'';
 const trunkSvg='<div class="st-connectors'+(rootUnlocked?' is-open':' is-locked')+'">'
  +'<svg viewBox="0 0 360 36" preserveAspectRatio="none" aria-hidden="true">'
  +'<path d="M180 0 V15" stroke="'+(rootUnlocked?'#f0c971':'#4b5c54')+'" stroke-width="2.5" fill="none"'+dashFor(rootUnlocked?'open':'locked')+'/>'
  +'<path d="M58 15 H180" stroke="'+strokeFor(branchStates[0])+'" stroke-width="2.2" fill="none"'+dashFor(branchStates[0])+'/>'
  +'<path d="M180 15 H302" stroke="'+strokeFor(branchStates[2])+'" stroke-width="2.2" fill="none"'+dashFor(branchStates[2])+'/>'
  +'<path d="M58 15 V36" stroke="'+strokeFor(branchStates[0])+'" stroke-width="2.2" fill="none"'+dashFor(branchStates[0])+'/>'
  +'<path d="M180 15 V36" stroke="'+strokeFor(branchStates[1])+'" stroke-width="2.2" fill="none"'+dashFor(branchStates[1])+'/>'
  +'<path d="M302 15 V36" stroke="'+strokeFor(branchStates[2])+'" stroke-width="2.2" fill="none"'+dashFor(branchStates[2])+'/>'
  +'<circle cx="180" cy="15" r="3.2" fill="'+(rootUnlocked?'#ffe596':'#55685f')+'"/>'
  +'<circle cx="58" cy="15" r="2.6" fill="'+strokeFor(branchStates[0])+'"/>'
  +'<circle cx="302" cy="15" r="2.6" fill="'+strokeFor(branchStates[2])+'"/>'
  +'</svg>'
  +(rootUnlocked?'':'<span class="st-lock-pill">🔒 先學「'+cfg.rootName+'」解鎖三大流派</span>')
  +'</div>';
 const branchesHtml=cfg.branches.map((b,idx)=>{
  const st=branchStates[idx],n1=b.nodes[0],n2=b.nodes[1];
  const linkActive=levels[n1]>0&&levels[n2]>0;
  return '<div class="st-branch is-'+st+'" data-accent="'+b.accent+'">'
   +'<div class="st-branch-tag"><span>'+b.icon+'</span><b>'+b.name+'</b></div>'
   +renderTrainingNode(branch,n1,{...opts,rootUnlocked,selectedKey,accent:b.accent})
   +'<div class="st-branch-link'+(linkActive?' is-lit':rootUnlocked?' is-open':'')+'" aria-hidden="true"></div>'
   +renderTrainingNode(branch,n2,{...opts,rootUnlocked,selectedKey,accent:b.accent})
   +'</div>';
 }).join('');
 const pointsLabel=opts.readOnly?'唯讀檢視':(opts.infinite?'∞':opts.points);
 const summaryHtml='<div class="st-summary">'
  +'<div class="st-summary-row">'
  +'<span class="st-kpi is-sp"><em>'+(opts.readOnly?'修習狀態':'可用技能點')+'</em><strong>'+(opts.readOnly?'已學 '+totalLv+' 級':'⭐ '+pointsLabel)+'</strong></span>'
  +'<span class="st-kpi"><em>流派修煉度</em><strong>'+totalLv+'<small> / '+maxLv+'</small></strong></span>'
  +'</div>'
  +'<div class="st-prog-track"><i style="width:'+pct+'%"></i></div>'
  +'</div>';
 const html='<div class="st-wrap" data-branch="'+branch+'">'
  +summaryHtml
  +'<div class="st-canvas">'
  +'<div class="st-root-row">'+renderTrainingNode(branch,cfg.root,{...opts,rootUnlocked:true,selectedKey,accent:'gold'})+'</div>'
  +trunkSvg
  +'<div class="st-branches">'+branchesHtml+'</div>'
  +'</div>'
  +renderTrainingInspector(branch,selectedKey,{...opts,rootUnlocked})
  +'</div>';
 trainingFlash=null;
 return html;
}
function openLearnedForgeSkills(){trainingReadOnly=true;skMode='inspect';renderSk();$('sk').style.display='flex';}
function renderLearnedKitchenSkills(){
 const known=Object.entries(KITCHEN_SKILLS).filter(([k])=>kitchenLevel(k)>0);
 kitchenModal('👨‍🍳 已學餐廳技能',known.length?known.map(([k,s])=>'<div class="kitchen-skill"><span><b>'+s.icon+' '+s.name+' Lv'+kitchenLevel(k)+'/3</b><small>'+s.desc[kitchenLevel(k)-1]+'</small></span></div>').join(''):'<p>尚未學習餐廳技能。完成第一天晚餐後取得技能點，再到城鎮的訓練所提升。</p>');
}
function switchTrainingBranch(branch){if(!expandedGameEnabled()||trainingReadOnly||!$('kitchenP').hidden||$('townP').style.display!=='flex'||$('sk').style.display!=='flex'||!['forge','kitchen'].includes(branch))return;trainingBranch=branch;if(branch==='kitchen'&&!kitchenLevel('merge'))trainingSelected.kitchen='merge';if(branch==='forge'&&!skills.mm)trainingSelected.forge='mm';renderSk();}
function renderKitchenTraining(){
 const tot=Object.values(kitchen.skills).reduce((a,b)=>a+b,0);
 $('skp').textContent='餐廳技能點：⭐ '+kitchen.sp+' · 完成晚餐營業獲得，與冶煉廠分開計算。'+(tot===0?' 第一點只能學習「料理大師」。':' 點擊技能節點查看詳情，或直接升級。');
 $('skc').innerHTML=renderSkillTree('kitchen',{points:kitchen.sp,infinite:false,readOnly:false});
 $('skb').hidden=true;
}
function cityPlacementLimit(id){return ['cat','dog','rabbit','owl','reindeer'].includes(DECOR_BY_ID.get(id)?.art)?1:3;}
function capCityItems(items){const counts=new Map();return items.filter(i=>{const n=(counts.get(i.id)||0)+1;counts.set(i.id,n);return n<=cityPlacementLimit(i.id);});}
function cityItemsOverLimit(items){const counts=new Map();for(const i of items)counts.set(i.id,(counts.get(i.id)||0)+1);return [...counts].filter(([id,n])=>n>cityPlacementLimit(id)).map(([id])=>id);}
function enforceCityPlacementLimits(){if(!expandedGameEnabled()||!cityState)return;let returned=0;for(const store of [cityState.layouts,cityState.nightLayouts])if(store)for(const key of Object.keys(store)){const current=store[key],next=capCityItems(current);returned+=current.length-next.length;store[key]=next;}if(returned){cityRevision++;toast('超出放置上限的 '+returned+' 件裝飾已收回收藏。');}}
const petVoiceLast=new Map();
function playPetVoice(kind){
 if(muted||!['cat','dog'].includes(kind))return false;const now=Date.now();if(now-(petVoiceLast.get(kind)||0)<700)return false;const a=actx();if(!a||a.state!=='running')return false;petVoiceLast.set(kind,now);const start=a.currentTime;
 if(kind==='cat'){
  const voice=a.createOscillator(),filter=a.createBiquadFilter(),gain=a.createGain();voice.type='sawtooth';voice.frequency.setValueAtTime(470,start);voice.frequency.exponentialRampToValueAtTime(820,start+.16);voice.frequency.exponentialRampToValueAtTime(340,start+.63);filter.type='bandpass';filter.Q.value=1.7;filter.frequency.setValueAtTime(1100,start);filter.frequency.linearRampToValueAtTime(1700,start+.19);filter.frequency.linearRampToValueAtTime(700,start+.65);gain.gain.setValueAtTime(.0001,start);gain.gain.linearRampToValueAtTime(.075,start+.06);gain.gain.exponentialRampToValueAtTime(.0001,start+.68);voice.connect(filter);filter.connect(gain);gain.connect(a.destination);voice.start(start);voice.stop(start+.7);
 }else for(let i=0;i<2;i++){
  const t=start+i*.25,voice=a.createOscillator(),filter=a.createBiquadFilter(),gain=a.createGain();voice.type='sawtooth';voice.frequency.setValueAtTime(165,t);voice.frequency.exponentialRampToValueAtTime(85,t+.17);filter.type='lowpass';filter.frequency.setValueAtTime(1550,t);filter.frequency.exponentialRampToValueAtTime(380,t+.18);gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.11,t+.018);gain.gain.exponentialRampToValueAtTime(.0001,t+.19);voice.connect(filter);filter.connect(gain);gain.connect(a.destination);voice.start(t);voice.stop(t+.2);
 }return true;
}
function cityPetAnimation(node,frames,options,w){return new Promise(resolve=>{if(!node?.animate){resolve(true);return;}const a=node.animate(frames,options);w.anim=a;townDecorAnimations.add(a);const finish=ok=>{townDecorAnimations.delete(a);if(w.anim===a)w.anim=null;resolve(ok);};a.onfinish=()=>finish(true);a.oncancel=()=>finish(false);});}
async function turnCityPet(w,dx){
 if(Math.abs(dx)<.5)return true;const node=w.el.querySelector('.pet-facing');if(!node)return true;const sign=(dx<0?1:-1)*(w.item.fx?-1:1),before=w.facing??1;w.facing=sign;node.dataset.facing=dx<0?'left':'right';node.style.transform='scaleX('+sign+')';if(sign===before||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return true;
 return cityPetAnimation(node,[{transform:'scaleX('+before+')'},{transform:'scaleX(0)',offset:.5},{transform:'scaleX('+sign+')'}],{duration:220,easing:'ease-in-out'},w);
}
const TOWN_GUEST_ART={"0":"assets/guests/0.44c205fa7b0f.webp","1":"assets/guests/1.3b37ce4458e9.webp","2":"assets/guests/2.c7131275b75a.webp","3":"assets/guests/3.7c053df81670.webp","4":"assets/guests/4.60ef3cb0a499.webp","5":"assets/guests/5.94f981128059.webp","6":"assets/guests/6.34bfdbeeeb73.webp","7":"assets/guests/7.f6a92bfb84ea.webp","8":"assets/guests/8.c09128253563.webp","9":"assets/guests/9.178d64be4011.webp","10":"assets/guests/10.858dcc8aacff.webp","11":"assets/guests/11.51c47fd4e9f3.webp","12":"assets/guests/12.919873b5435c.webp","13":"assets/guests/13.b86e3bcee084.webp","14":"assets/guests/14.6227110c34fd.webp","15":"assets/guests/15.88c3d8837176.webp"};
function workshopOreHTML(t,extra='',magic=0){return '<div class="t o '+extra+' cozy-ore"'+cozyOreAttributes(t)+' style="background-color:'+C[t]+';'+cozyOreStyle(t)+'">'+NM[t]+mb({m:magic})+'</div>';}
function workshopPieceHTML(w){return '<div class="t2'+(w.k==='d'?' dg':'')+'">'+(w.k==='d'?gem(w.t):mold(w.s,C[w.t]))+mb(w)+'</div>';}

function renderKitchenMessage(text){
 renderWorkshopMessage($('kitchenMessage'),text,layoutKitchenMessage);
}
function renderForgeMessage(text){renderWorkshopMessage($('msg'),text,layoutForgeMessage);}
function forgeMessageText(){return $('msg').dataset.message??$('msg').textContent;}
function renderWorkshopMessage(el,text,layout){
 text=String(text||'');el.setAttribute('aria-label',text);el.title=text;
 if(el.dataset.message!==text){el.dataset.message=text;el.innerHTML='<span class="kitchen-message-track"><span class="kitchen-message-copy">'+esc(text)+'</span></span>';el.dataset.measured='';}
 requestAnimationFrame(layout);
}
function layoutKitchenMessage(){layoutWorkshopMessage($('kitchenMessage'));}
function layoutForgeMessage(){layoutWorkshopMessage($('msg'));}
function layoutWorkshopMessage(el){
 const track=el.querySelector('.kitchen-message-track'),copy=track?.querySelector('.kitchen-message-copy');if(!copy||!el.clientWidth)return;
 const width=copy.scrollWidth||copy.getBoundingClientRect().width,available=el.clientWidth-16,overflow=width>available+1,key=width+':'+available;
 if(el.dataset.measured===key)return;el.dataset.measured=key;el.classList.toggle('scrolling-message',overflow);track.querySelector('.kitchen-message-repeat')?.remove();
 if(overflow){const repeat=document.createElement('span');repeat.className='kitchen-message-repeat';repeat.setAttribute('aria-hidden','true');repeat.textContent=el.dataset.message;track.appendChild(repeat);track.style.setProperty('--message-distance',-(width+40)+'px');track.style.setProperty('--message-duration',Math.max(10,(width+40)/28)+'s');}
}
window.addEventListener('resize',()=>{requestAnimationFrame(layoutKitchenMessage);requestAnimationFrame(layoutForgeMessage);});

const TOWN_GUEST_ROLES=['劍士','法師','遊俠','僧侶','盜賊','吟遊詩人','商人','饕客'];
function townGuestIdentity(i){if(expandedGameEnabled()){const list=isSandboxNight()?[...(kitchen?.orders||[]),...(kitchen?.queue||[])]:orders.concat(dq);if(list[i]?.guest)return list[i].guest;}return guestForOrder22(i,isSandboxNight());}
function townGuestArt(id){return '<svg viewBox="0 0 32 52" shape-rendering="crispEdges" aria-hidden="true" data-town-guest-art="'+id+'"><image href="'+TOWN_GUEST_ART[id]+'" x="0" y="0" width="32" height="52" preserveAspectRatio="xMidYMax meet" style="image-rendering:pixelated"/></svg>';}
let expeditionFoodOpen=false,expeditionFoodSelected=null;
const DISH_SUPPLY_BASE=[[.30,0,0],[.23,.10,0],[.23,0,.08],[.18,.16,0],[.24,.08,.06],[.22,0,.12],[.14,.20,0],[.20,.12,.06],[.26,0,.08],[.18,0,.18]];
function dishSupplyEffect(w,baseOnly=false){
 const base=DISH_SUPPLY_BASE[w.c],stars=baseOnly?0:kitchenStars(w),tier=Math.max(0,Math.min(4,w.t||0)),spice=baseOnly?null:w.spice;if(!base)return null;
 const boost=baseOnly?1:1+medalBonuses().supplyBoost;
 const heal=Math.min(.5,base[0]+tier*.025+stars*.01+(spice==='milk'?.03:0));
 const attack=base[1]?Math.min(.35,base[1]+tier*.02+stars*.01+(spice==='spicy'?.03:0)):0;
 const shield=base[2]?Math.min(.3,base[2]+tier*.015+stars*.01+(spice==='herb'?.03:0)):0;
 return {heal:Math.min(.65,heal*boost),attack:attack?Math.min(.45,attack*boost):0,shield:shield?Math.min(.4,shield*boost):0};
}
function dishSupplyDescription(w){const e=dishSupplyEffect(w);if(!e)return '';return '恢復 '+Math.round(e.heal*100)+'% 本場生命'+(e.attack?' · 下兩次普通攻擊 +'+Math.round(e.attack*100)+'%':'')+(e.shield?' · 獲得 '+Math.round(e.shield*100)+'% 生命上限護盾':'');}
function expeditionFoodOptions(){const foods=expandedGameEnabled()&&kitchenLevel('pack')>0?kitchen.pack.map((w,index)=>({w,index})).filter(x=>x.w?.k==='w'&&Number.isFinite(x.w.fresh)&&x.w.fresh>0&&DISH_SUPPLY_BASE[x.w.c]):[];if(sandboxSession&&expeditionLabFood)foods.unshift({w:expeditionLabFood,index:-2,lab:true});return foods;}
function expeditionFoodReady(b){return !!(b&&b.foodChoice&&b.outcome==='ongoing'&&!b.resolved&&b.hp>0&&b.enemyHp>0&&(b.foodUsed||0)<1);}
function selectExpeditionFood(index){
 if($('expeditionSetup').hidden)return false;if(index===-1)expeditionFoodSelected=null;else{const option=expeditionFoodOptions().find(x=>x.index===index);if(!option)return false;expeditionFoodSelected=option.w;}
 renderExpeditionFoodSetup();return true;
}
function renderExpeditionFoodSetup(){
 const panel=$('expeditionFoodSetup');panel.hidden=!expandedGameEnabled();if(panel.hidden)return;const options=expeditionFoodOptions();if(!options.some(x=>x.w===expeditionFoodSelected))expeditionFoodSelected=null;
 panel.innerHTML='<h3>🍱 戰前料理 · 每場限一份</h3><p class="exp-note">進入戰鬥前選定一份，戰鬥中自行決定使用時機，不能更換或追加。使用才消耗，未使用會留在冰箱。</p><button class="exp-wide" data-exp-food-choice="-1" aria-pressed="'+(!expeditionFoodSelected)+'" onclick="selectExpeditionFood(-1)">不攜帶料理</button>'+(options.length?'<div class="exp-food-list food-loadout">'+options.map(({w,index})=>'<button data-exp-food-choice="'+index+'" aria-pressed="'+(w===expeditionFoodSelected)+'" onclick="selectExpeditionFood('+index+')">'+kitchenArt(w)+'<span><b>'+esc(kitchenItemName(w))+'</b>'+foodTags(w)+'<small>'+dishSupplyDescription(w)+'</small></span></button>').join('')+'</div>':'<p class="exp-note">'+(kitchenLevel('pack')?'冰箱沒有可用料理。':'在訓練所解鎖冰箱，將料理存入後即可攜帶。')+'</p>');
}
function renderExpeditionFood(){
 const panel=$('expeditionFood');panel.hidden=!expandedGameEnabled();if(panel.hidden)return;const b=expeditionState.lastBattle,w=b?.foodChoice,option=expeditionFoodOptions().find(x=>x.w===w);
 if(!w){panel.innerHTML='<p class="exp-note">🍱 本場未攜帶料理；戰鬥中不能追加。</p>';return;}
 if(b.foodUsed){panel.innerHTML='<p class="exp-note">🍱 本場料理已使用：'+esc(kitchenItemName(w))+' · 1/1</p>';return;}
 const effect=dishSupplyEffect(w),full=b.hp>=b.hpMax&&!effect.attack&&!effect.shield,ready=!!option&&expeditionFoodReady(b)&&!full;
 panel.innerHTML='<h3>🍱 本場攜帶料理 · 0/1</h3><div class="exp-food-list"><button data-exp-food="'+(option?.index??-1)+'" onclick="useExpeditionFood('+(option?.index??-1)+')" '+(!ready?'disabled':'')+'>'+kitchenArt(w)+'<span><b>使用 '+esc(kitchenItemName(w))+'</b>'+foodTags(w)+'<small>'+dishSupplyDescription(w)+'</small></span></button></div><p class="exp-note">'+(full?'目前生命全滿，受傷後才可使用這份回血料理。':!option?'這份料理已不在冰箱，無法使用。':'只能使用戰前選定的這一份；不恢復經營愛心。')+'</p>';
}
function toggleExpeditionFood(){expeditionFoodOpen=false;renderExpeditionFood();}
function useExpeditionFood(index){
 syncExpeditionEffects();
 const b=expeditionState.lastBattle;if(!expeditionFoodReady(b))return false;
 const option=expeditionFoodOptions().find(x=>x.index===index);if(!option||option.w!==b.foodChoice)return false;
 const w=option.w,e=dishSupplyEffect(w);
 if(b.hp>=b.hpMax&&!e.attack&&!e.shield){toast('生命已滿，這份回血料理先留在冰箱。');return false;}
 const restored=Math.min(b.hpMax-b.hp,Math.round(b.hpMax*e.heal)),shield=Math.round(b.hpMax*e.shield);
 if(!option.lab)kitchen.pack.splice(index,1);
 b.hp=Math.min(b.hpMax,b.hp+restored);b.foodRecovered=Math.min(b.hp,(b.foodRecovered||0)+restored);b.shield+=shield;
 if(e.attack){b.foodAttack=Math.max(b.foodAttack||0,e.attack);b.foodAttackTurns=2;}b.foodUsed=(b.foodUsed||0)+1;b.foodCooldown=0;
 b.log.push({actor:'hero',supply:true,healed:restored,addedShield:shield,hp:b.hp,shield:b.shield,enemyHp:b.enemyHp,text:'🍱 使用'+kitchenItemName(w)+'：恢復 '+restored+' 生命'+(shield?'、護盾 +'+shield:'')+(e.attack?'、下兩次普通攻擊 +'+Math.round(e.attack*100)+'%':'')+'（料理已消耗）'});
 reviewMetrics.supplies++;const key=w.c+':'+w.t;reviewMetrics.supplyTypes[key]=(reviewMetrics.supplyTypes[key]||0)+1;
 renderExpeditionBattle();saveNow();if(sandboxSession)saveReviewProgress();return true;
}

let archiveCategory='weapons';
function setArchiveCategory(category){if(!expandedGameEnabled()||!['weapons','dishes','badges','museum'].includes(category)||albumTier===-2)return;archiveCategory=category;albumTier=-1;renderWeaponAlbum();}
function renderMuseumAlbum(){
 const mus=typeof loadTownMuseum==='function'?loadTownMuseum():{fish:[],relics:[],fishCounts:{},relicShards:{},fishMax:{}};
 const fishList=typeof FISH_CATALOG!=='undefined'?FISH_CATALOG:[],relicList=typeof RELIC_CATALOG!=='undefined'?RELIC_CATALOG:[];
 const fishB=typeof museumFishKitchenBonus==='function'?museumFishKitchenBonus(mus):{stars:0,bonus:0};
 const relicB=typeof museumRelicForgeBonus==='function'?museumRelicForgeBonus(mus):{count:0,bonus:0};
 $('albumProgress').textContent='本局博物典藏 · 魚類 '+mus.fish.length+'/'+fishList.length+'（🍲+'+(fishB.bonus*100).toFixed(1)+'%）· 古物 '+mus.relics.length+'/'+relicList.length+'（⚒+'+(relicB.bonus*100).toFixed(1)+'%）';
 $('albumWeapons').innerHTML='<section class="album-section museum-album-section"><h3>🐟 星露魚類圖鑑（廚房加成） <small>'+fishB.stars+' ★</small></h3><div class="tw-grid">'
  +fishList.map(f=>museumFishCardHTML(f,mus)).join('')
  +'</div></section><section class="album-section museum-album-section"><h3>🏺 古代文物館藏（冶煉加成） <small>'+mus.relics.length+'/'+relicList.length+'</small></h3><div class="tw-list">'
  +relicList.map(r=>{const sh=Math.min(9,mus.relicShards?.[r.id]||0),done=mus.relics.includes(r.id),seen=done||sh>0,canPuz=!done&&sh>=9;return '<button type="button" class="tw-row is-click'+(done?' is-got-row':canPuz?' is-ready-row':'')+'" onclick="openMuseumInspect(\'relic\',\''+r.id+'\')"><div class="tw-px-badge">'+(typeof pixelRelicArt==='function'?pixelRelicArt(r.id,!seen):r.icon)+'</div><div class="tw-info"><b>'+(seen?r.name:'未出土古物')+' <small class="tw-role">'+(done?'✓ 已修復':canPuz?'🧩 可拼圖！':'碎片 '+sh+'/9')+'</small></b><small>'+(seen?r.desc:'在西側古物遺跡營地探勘收集 9 片碎片。')+'</small></div></button>';}).join('')
  +'</div></section>';
}
function renderDishAlbum(){
 $('albumProgress').textContent=(albumFromHome?'跨局料理收藏 · ':'本局料理收藏 · ')+KITCHEN_NAMES.reduce((n,_,c)=>n+KITCHEN_GRADES.filter((_,t)=>(albumFromHome?dishAlbum.has(c+':'+t):(kitchen?.xp[c+':'+t]||0)>0)).length,0)+'/50';
 $('albumWeapons').innerHTML=KITCHEN_GRADES.map((name,t)=>'<section class="album-section dish-album-section"><h3>'+kitchenGradeName(t)+' '+archiveTierPriceHTML('dishes',t)+' <small>'+KITCHEN_NAMES.filter((_,c)=>(albumFromHome?dishAlbum.has(c+':'+t):(kitchen?.xp[c+':'+t]||0)>0)).length+'/10</small></h3><div class="album-grid">'+archiveOrder('dishes',t).map(c=>{const name=KITCHEN_NAMES[c],found=(albumFromHome?dishAlbum.has(c+':'+t):(kitchen?.xp[c+':'+t]||0)>0);return '<button class="album-card '+(found?'collected':'uncollected')+'" data-album-dish="'+c+'" data-tier="'+t+'" aria-label="'+kitchenGradeName(t)+name+'，'+(found?'已製作':'未製作')+'">'+archiveSortValueHTML('dishes',c,t)+'<span class="album-art">'+kitchenArt({k:'w',c,t})+'</span><b>'+name+'</b><small>'+(found?'已製作':'未製作')+'</small></button>';}).join('')+'</div></section>').join('');
}
function inspectArchiveDish(c,t){if(!expandedGameEnabled()||!Number.isInteger(c)||!Number.isInteger(t)||c<0||c>=10||t<0||t>=5)return;inspectKitchenDish({k:'w',c,t});}

const REVIEW_MONSTER_ART={"0":"assets/monsters/0.58497d0b41cd.webp","1":"assets/monsters/1.ffccc9cc0e1e.webp","2":"assets/monsters/2.b39078888b50.webp","3":"assets/monsters/3.418f6068ce70.webp","4":"assets/monsters/4.17e079d9bcb0.webp","5":"assets/monsters/5.882215b65c91.webp","6":"assets/monsters/6.813a1bff14b2.webp","7":"assets/monsters/7.14988078e7e7.webp","8":"assets/monsters/8.b002150ac64d.webp","9":"assets/monsters/9.832b123dc8c3.webp","10":"assets/monsters/10.3f7f336d8b4c.webp","11":"assets/monsters/11.ab260a5ab655.webp","12":"assets/monsters/12.2c19bd176515.webp","13":"assets/monsters/13.87b38a1d9693.webp","14":"assets/monsters/14.b603fe489b73.webp","15":"assets/monsters/15.09685802dd0a.webp","16":"assets/monsters/16.277e04f5d27d.webp","17":"assets/monsters/17.89233aba09af.webp","18":"assets/monsters/18.fa712caae1dd.webp","19":"assets/monsters/19.c54ae8d898de.webp"};
let kitchenPreviewPlan=null;
function kitchenConnected(board,at,kind){if(board[at]?.k!==kind)return [];const cells=[at];for(let i=0;i<cells.length;i++)for(const j of nb(cells[i]))if(!cells.includes(j)&&board[j]?.k===kind&&(kind==='p'||board[j].t===board[at].t))cells.push(j);return cells;}
function kitchenPlanAt(at,item){
 const invalid=text=>({valid:false,at,consumed:[],groups:[],text});if(!kitchen||kitchen.done)return null;if(kitchen.g[at]||kitchen.heat[at])return invalid(kitchen.heat[at]?'這格仍有餘熱，不能放置。':'這格已有物品，不能放置。');
 const board=kitchen.g.map(w=>w?{...w}:null),groups=[];let consumed=[];
 if(item.k==='m'){
  const mat=moldMaterials(at,board);if(!mat)return invalid('這格附近需要至少兩包相連的同階食材。');consumed=mat.cells.slice();consumed.forEach(i=>board[i]=null);board[at]={k:'p',s:item.s,t:mat.t};
  for(const t of kitchenTriples(at,board)){const parts=t.cells.map(i=>board[i]),recipe=COMBO.indexOf(parts.map(w=>w.s).sort().join(''));groups.push({cells:t.cells,target:t.target,recipe,tier:Math.floor(parts.reduce((s,w)=>s+w.t,0)/3)});}
  const used=new Set(groups.flatMap(g=>g.cells));return {valid:true,at,consumed,groups,leftovers:board.flatMap((w,i)=>w?.k==='p'&&!used.has(i)?[i]:[]),text:'消耗 '+consumed.length+' 包食材 → '+KITCHEN_TYPES[item.s]+'備料'+(groups.length?'；全盤檢定：'+groups.map((g,i)=>(i+1)+'組 '+kitchenGradeName(g.tier)+KITCHEN_NAMES[g.recipe]+' → 第'+(g.target+1)+'格').join('、'):'；未達三份，先保留備料')+'。放開後確認。'};
 }
 if(item.k==='o'){if(!kitchenLevel('merge'))return {valid:true,at,consumed:[],groups:[],text:'放置'+KITCHEN_GRADES[item.t]+'食材；學習「料理大師」後才能合成升階。'};
  const forecast=forecastMaterials(board,at,{k:'o',t:item.t});if(!forecast.steps.length)return {valid:true,at,consumed:[],groups:[],text:'放置'+KITCHEN_GRADES[item.t]+'食材；尚未達升階條件。'};return {valid:true,at,consumed:forecast.consumed,groups:forecast.groups,has5:forecast.steps.some(s=>s.cells.length>=5),steps:forecast.steps.length,text:'連鎖 '+forecast.steps.length+' 次；最後 '+forecast.groups.length+' 包：'+forecast.groups.map(g=>kitchenGradeName(g.tier)+' → 第'+(g.target+1)+'格').join('、')+'。放開後確認。'};
 }return null;
}
function clearKitchenPreview(restore=true){kitchenPreviewPlan=null;for(const cell of $('kitchenGrid').children){cell.classList.remove('preview-source','preview-target','preview-leftover','preview-invalid','pv-crosshair','pv-can-place','pv-combo-5','pv-chain-multi');cell.querySelectorAll?.('.preview-label,.board-float-tag').forEach(n=>n.remove());cell.style?.removeProperty?.('--preview-color');}if(restore&&kitchen)renderKitchenMessage(kitchen.message);}
function showKitchenPreview(at,item){
 clearKitchenPreview(false);const cells=$('kitchenGrid').children;
 if(item?.k==='m')for(let idx=0;idx<30;idx++)if(!kitchen.g[idx]&&!kitchen.heat[idx]&&moldMaterials(idx,kitchen.g))cells[idx]?.classList.add('pv-can-place');
 if(kitchenDrag?.isTouch)cells[at]?.classList.add('pv-crosshair');
 const plan=kitchenPlanAt(at,item);kitchenPreviewPlan=plan;if(!plan)return;const target=cells[at];if(!target)return;if(!plan.valid){target.classList.add('preview-invalid');renderKitchenMessage(plan.text);return;}
 plan.consumed.forEach(i=>cells[i]?.classList.add('preview-source'));const label=(i,text,color)=>{const cell=cells[i];if(!cell)return;cell.style.setProperty('--preview-color',color);cell.classList.add('preview-target');const s=cell.querySelector('.preview-label')||document.createElement('span');s.className='preview-label';s.textContent=text;cell.appendChild(s);};
 label(at,'備料／落點','#e7cc77');plan.groups.forEach((g,i)=>{const color=['#83e4bd','#dab2ff','#f5b67a','#8ed5fa'][i%4];g.cells.forEach(j=>{cells[j]?.classList.add('preview-source');cells[j]?.style.setProperty('--preview-color',color);});label(g.target,(i+1)+' · '+(g.recipe===null?kitchenGradeName(g.tier):kitchenGradeName(g.tier)+KITCHEN_NAMES[g.recipe]),color);});(plan.leftovers||[]).filter(i=>i!==at).forEach(i=>cells[i]?.classList.add('preview-leftover'));
 if(plan.has5||(plan.steps||0)>=2){target.classList.add(plan.has5?'pv-combo-5':'pv-chain-multi');const tag=document.createElement('span');tag.className='board-float-tag';tag.textContent=plan.has5?'5連+2':'連鎖×'+plan.steps;target.appendChild(tag);}
 renderKitchenMessage(plan.text);
}
function updateKitchenDragPreview(e){const d=kitchenDrag;if(!d?.moved||kitchen.done)return;const cell=document.elementFromPoint(e.clientX,e.clientY-(d.offsetY||0))?.closest('.kc');if(!cell){clearKitchenPreview();if(d.w?.k==='m')for(let idx=0;idx<30;idx++)if(!kitchen.g[idx]&&!kitchen.heat[idx]&&moldMaterials(idx,kitchen.g))$('kitchenGrid').children[idx]?.classList.add('pv-can-place');return;}showKitchenPreview(+cell.dataset.ki,d.w);}
function kitchenHoverPreview(e){if(kitchenDrag||kitchen?.done)return;const hand=kitchen.useHeld&&kitchen.hand?.k==='m';if(!hand&&kitchen.mode!=='prep')return;const cell=e.target.closest('.kc');if(cell)showKitchenPreview(+cell.dataset.ki,hand?kitchen.hand:{k:'m',s:kitchen.mq[0]});}

let fridgeFilter='all',fridgeSort='quality',supplyFilter='all',supplySort='heal',battleUserPaused=false,battleLastAdvance=0;
const battleFeedbackNodes=new Set();
function foodMatches(w,filter){const e=dishSupplyEffect(w);return filter==='all'||filter==='healing'&&e.heal>=.25||filter==='attack'&&e.attack>0||filter==='shield'&&e.shield>0;}
function sortedFoods(rows,filter,sort){return rows.filter(x=>foodMatches(x.w,filter)).sort((a,b)=>{const x=dishSupplyEffect(a.w),y=dishSupplyEffect(b.w);return (sort==='quality'?b.w.t-a.w.t:sort==='freshness'?(a.w.fresh||0)-(b.w.fresh||0):(y[sort]||0)-(x[sort]||0))||a.index-b.index;});}
function foodTags(w){const e=dishSupplyEffect(w);return '<span class="food-tags"><i>♥ '+Math.round(e.heal*100)+'%</i>'+(e.shield?'<i>🛡 '+Math.round(e.shield*100)+'%</i>':'')+(e.attack?'<i>⚔ +'+Math.round(e.attack*100)+'%</i>':'')+'</span>';}
function foodViewControls(where,filter,sort){return '<div class="food-filter-row">'+[['all','全部'],['healing','回血主力'],['shield','護盾'],['attack','攻擊']].map(([id,name])=>'<button aria-pressed="'+(id===filter)+'" onclick="setFoodView(\''+where+'\',\''+id+'\',null)">'+name+'</button>').join('')+'</div><label class="food-sort">排序 <select aria-label="'+(where==='fridge'?'冰箱':'遠征補給')+'排序" onchange="setFoodView(\''+where+'\',null,this.value)">'+[['quality','品質'],['heal','回血效果'],['shield','護盾效果'],['attack','攻擊效果'],['freshness','保鮮剩餘']].map(([id,name])=>'<option value="'+id+'" '+(id===sort?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';}
function setFoodView(where,filter,sort){if(where==='fridge'){if(filter)fridgeFilter=filter;if(sort)fridgeSort=sort;openKitchenFridge();}else{if(filter)supplyFilter=filter;if(sort)supplySort=sort;$('expeditionFood').dataset.foodKey='';renderExpeditionFood();}}
function updateBattlePace(){const b=expeditionState.lastBattle,button=$('expeditionPause22');button.hidden=!expandedGameEnabled()||!b||b.resolved;button.textContent=battleUserPaused?'▶ 繼續戰鬥':'⏸ 暫停戰鬥';$('expeditionPace22').textContent=battleUserPaused?'已暫停；可查看能力或使用戰前攜帶的料理。':'戰鬥顯示正常速度。';$('expeditionPace22').hidden=!expandedGameEnabled()||!b||b.resolved;}
function toggleBattlePause(){const b=expeditionState.lastBattle;if(!expandedGameEnabled()||!b||b.resolved)return;syncExpeditionEffects();battleUserPaused=!battleUserPaused;battleLastAdvance=Date.now();renderExpeditionProgress();updateBattlePace();}
function clearBattleFeedback(){for(const n of battleFeedbackNodes)n.remove();battleFeedbackNodes.clear();}
function showBattleFeedback(row){
 if(!expandedGameEnabled()||!row||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;const arena=$('expeditionArena'),fighters=arena.querySelectorAll('.exp-fighter'),target=fighters[row.charge||row.actor==='hero'?1:0],source=fighters[row.actor==='hero'?0:1];if(!target)return;
 const heavy=!!(row.skill||row.damage>=35);
 const art=target.querySelector('div');art?.animate?.([{transform:'translateX(0) scale(1)',filter:'brightness(1)'},{transform:'translateX('+(heavy?8:5)+'px) scale('+(heavy?.93:.96)+')',filter:'brightness('+(heavy?2.1:1.75)+')',offset:.24},{transform:'translateX('+(heavy?-6:-3)+'px)',filter:'brightness(1.25)',offset:.56},{transform:'translateX(0) scale(1)',filter:'brightness(1)'}],{duration:heavy?320:260,easing:'ease-out'});
 source?.querySelector('div')?.animate?.([{transform:'translateX(0)'},{transform:'translateX('+(row.actor==='hero'?(heavy?12:8):(heavy?-12:-8))+'px) scale('+(heavy?1.12:1.06)+')',offset:.38},{transform:'translateX(0)'}],{duration:260});
 if(row.actor==='hero'&&row.damage>0){
  const slash=document.createElement('span');slash.className='exp-slash-arc'+(heavy?' is-heavy':'');slash.setAttribute('aria-hidden','true');
  target.appendChild(slash);battleFeedbackNodes.add(slash);
  gameTimeout(()=>{slash.remove();battleFeedbackNodes.delete(slash);},360);
 }
 if(row.charge){
  arena.classList.add('is-boss-charging');
  gameTimeout(()=>arena.classList.remove('is-boss-charging'),1550);
 }
 if(heavy&&arena?.animate)arena.animate([{transform:'translate(0,0)'},{transform:'translate(-4px,2px)',offset:.25},{transform:'translate(4px,-2px)',offset:.55},{transform:'translate(0,0)'}],{duration:220});
 const label=document.createElement('span');label.className='battle-damage22 '+(row.actor==='hero'?'enemy-hit':'hero-hit')+(heavy?' is-heavy':'')+(row.resonance?' is-resonance':'');label.setAttribute('aria-hidden','true');label.textContent=row.stunned?'💫 暈眩':row.interrupted?'⚡ 破招 -'+row.damage:row.resonance?'✨ 共鳴 -'+row.damage:row.charge?'⚡ 蓄力':row.damage?(row.skill?'✦ ':(row.effect?row.effect+' ':''))+'-'+row.damage:row.absorbed?'🛡 護盾':'🛡 抵擋';target.appendChild(label);battleFeedbackNodes.add(label);const done=()=>{label.remove();battleFeedbackNodes.delete(label);};if(label.animate){const a=label.animate([{transform:'translate(-50%,0) scale(.75)',opacity:0},{transform:'translate(-50%,-10px) scale('+(heavy?1.18:1.05)+')',opacity:1,offset:.22},{transform:'translate(-50%,-34px) scale(1)',opacity:0}],{duration:heavy?780:650,easing:'ease-out'});a.onfinish=done;a.oncancel=done;}else gameTimeout(done,650);
}
function triggerExpeditionCutIn(weapon){
 if(!expandedGameEnabled()||!weapon||lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const arena=$('expeditionArena'),sk=ultimateSkill(weapon);if(!arena||!sk)return;
 const banner=document.createElement('div');banner.className='exp-cutin-banner';banner.setAttribute('aria-hidden','true');
 banner.innerHTML='<span class="cutin-art">'+hex(weapon.c,bands(weapon),'',weapon.t,weapon)+'</span><div class="cutin-text"><small>終極奧義解放</small><b>'+esc(sk.name)+'</b></div>';
 arena.appendChild(banner);battleFeedbackNodes.add(banner);
 gameTimeout(()=>{banner.remove();battleFeedbackNodes.delete(banner);},920);
}
function monsterSpriteIndex(m){let index=EXPEDITIONS.findIndex(x=>x.name===m.name);if(index<0)index=m.endless?({dragon:18,golem:17,wolf:16,knight:19}[m.kind]??10):EXPEDITIONS.findIndex(x=>x.kind===m.kind);return Math.max(0,index);}

function kitchenWasteFee(){return day<=3?15:day<=6?30:KITCHEN_WASTE_FEE;}
function kitchenCompostEligible(w){return !!(w&&['p','w'].includes(w.fromKind)&&kitchen.compostEarnedDay!==day);}
function earnKitchenCompost(w){if(!kitchenCompostEligible(w))return false;kitchen.compost=Math.min(99,(kitchen.compost||0)+1);kitchen.compostEarnedDay=day;return true;}
function renderKitchenCompost(){const panel=$('kitchenCompost22');panel.hidden=!expandedGameEnabled();if(!expandedGameEnabled())return;const p=greenhouseBeds[selectedPlantBed],eligible=p&&plantAge(p)<3&&!p.growthBoost&&(kitchen?.compost||0)>0;panel.innerHTML='<p>♻ 堆肥 '+(kitchen?.compost||0)+' 包 · 每天回收首份料理廚餘可得一包。每盆可加速一天、使用一次。</p><button '+(!eligible?'disabled':'')+' onclick="applyKitchenCompost()">為選中盆栽施肥</button>';}
function applyKitchenCompost(){const p=greenhouseBeds[selectedPlantBed];if(!expandedGameEnabled()||!p||plantAge(p)>=3||p.growthBoost||!(kitchen.compost>0))return false;p.growthBoost=1;kitchen.compost--;renderGreenhousePanel();saveReviewProgress();return true;}
function openKitchenOrganize(){if(!kitchen?.done)return;$('kitchenModal').hidden=true;renderKitchen();toast('整理模式：可移動料理、收進冰箱；不推進步數。');}
function finishKitchenOrganizingDrag(d,e){const hit=document.elementFromPoint(e.clientX,e.clientY),cell=hit?.closest('.kc'),fridge=hit?.closest('#kitchenFridge');if(d.w?.k!=='w')return;const clear=()=>{if(d.kind==='dish')kitchen.g[d.index]=null;else kitchen.hand=null;};if(fridge){if(kitchen.pack.length>=2*kitchenLevel('pack'))kitchen.message='冰箱已滿或尚未解鎖。';else{clear();kitchen.pack.push(d.w);kitchen.message='料理已放入冰箱，保鮮倒數暫停。';}}else if(cell&&!kitchen.g[+cell.dataset.ki]){clear();kitchen.g[+cell.dataset.ki]=d.w;kitchen.message='整理完成，不消耗步數。';}renderKitchen();}
let forgeGuestSerial22=0,kitchenGuestSerial22=0;
function guestForOrder22(index,night){const id=((Math.floor(runId/1000)%16)+(day-1)*7+(night?3:0)+index)%16;return {id,role:TOWN_GUEST_ROLES[Math.floor(id/2)],gender:id%2?'女':'男'};}
function guestPreferenceText(o,food){
 const role=o?.guest?.role;if(!role)return '';const text=food?{劍士:'兩份以上主菜',法師:'有調味加成',遊俠:'兩份以上配菜',僧侶:'濃湯或兩份配菜',盜賊:'耐心剩一半以上',吟遊詩人:'香氣至少25',商人:'耐心剩一半以上',饕客:'高於需求一階或有星級'}:{劍士:'兩份以上刃胚',法師:'有魔法、屬性或寶石',遊俠:'兩份以上柄胚',僧侶:'兩份以上盾胚',盜賊:'利爪或盾刃',吟遊詩人:'有魔法或寶石',商人:'耐心剩一半以上',饕客:'高於需求一階'};return role+'喜好：'+text[role]+'；符合時成交價 +10%，其他合格商品仍可交付。';
}
function guestPreferenceBonus(w,o,food){
 if(!expandedGameEnabled()||!o?.guest||!w)return 0;const role=o.guest.role,parts=COMBO[w.c]?.split('')||[],count=s=>parts.filter(x=>x===s).length,fast=o.wait>=o.max*.5,enchanted=(w.m||0)>0||(w.b||0)>0||elementOf(w)!=='none';let yes=false;
 if(food){yes=({劍士:()=>count('1')>=2,法師:()=>!!w.spice,遊俠:()=>count('2')>=2,僧侶:()=>w.c===8||count('2')>=2,盜賊:()=>fast,吟遊詩人:()=>kitchenDishStats(w).aroma>=25,商人:()=>fast,饕客:()=>w.t>o.t||kitchenStars(w)>0}[role]||(()=>false))();}
 else yes=({劍士:()=>count('0')>=2,法師:()=>enchanted,遊俠:()=>count('1')>=2,僧侶:()=>count('2')>=2,盜賊:()=>[0,2].includes(w.c),吟遊詩人:()=>(w.m||0)>0||(w.b||0)>0,商人:()=>fast,饕客:()=>w.t>o.t}[role]||(()=>false))();return yes?.1:0;
}
function guestBadge22(o,food){return expandedGameEnabled()&&o?.guest?'<em class="guest-like22" title="'+esc(guestPreferenceText(o,food))+'">'+pxIcon('heart_sm')+'10%</em>':'';}
function orderGuestHTML(o){
 const guest=o?.guest,source=TOWN_GUEST_ART[guest?.id];
 if(!expandedGameEnabled()||!source)return '';
 return `<span class="order-guest" role="img" aria-label="${esc(guest.gender+guest.role)}"><img src="${source}" alt="" data-town-guest-art="${guest.id}"></span>`;
}
function workshopAnyOrderIcon(color){
 return `<span class="hxo" aria-hidden="true"><span class="hxi" style="background:${color}"><b>任意</b></span></span>`;
}
function workshopOrderContent(order,{food=false,wait=Math.max(0,order.wait),grade,item,icon,recipe}){
 const portrait=orderGuestHTML(order);
 const mood=order.wait<=order.max/4?pxIcon('mood_angry'):order.wait<=order.max/2?pxIcon('mood_warn'):'';
 return `<span class="workshop-order-status"><span class="wt">${pxIcon('hourglass')}${wait}</span><span class="workshop-order-bonus"><span class="em">${mood}</span>${guestBadge22(order,food)}</span></span>
 ${portrait?`<span class="workshop-order-window">${portrait}</span>`:''}
 <span class="workshop-order-details">
   <span class="workshop-order-icon">${icon}</span>
   <span class="workshop-order-copy"><span class="order-name"><span>${grade}</span><span>${item}</span></span><span class="workshop-order-recipe">${recipe}</span></span>
 </span>`;
}
function ensureOrderGuests22(){[orders.concat(dq),[...(kitchen?.orders||[]),...(kitchen?.queue||[])]].forEach((list,night)=>list.forEach((o,i)=>{if(!o.guest)o.guest=guestForOrder22(i,!!night);}));}

const REVIEW_SAVE_KEY='forgeBackendProgressV1',REVIEW_PREVIOUS_KEY='forgeBackendProgressPreviousV1';
let reviewRestoring=false,reviewSaveTimer=null,pendingReviewImport=null;
let reviewMetrics={activeMs:0,lastActive:Date.now(),crafted:0,served:0,spoiled:0,supplies:0,supplyTypes:{},battles:[],nights:0,nightTurns:0};
function snapshotKitchenProgress(){if(!kitchen)return null;return JSON.parse(JSON.stringify({...kitchen,justHeated:[...kitchen.justHeated],forgedAt:{}}));}
function validKitchenProgress(raw,forgeDay){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('缺少餐廳進度');const k={...freshKitchen(),...raw},integer=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const item=w=>{if(w===null)return true;if(!w||typeof w!=='object')return false;if(['o','p','w'].includes(w.k)&&(!integer(w.t,0,4)||w.fresh!==undefined&&!integer(w.fresh,0,10000)||w.born!==undefined&&!integer(w.born,0,10000001)))return false;if(w.k==='o')return true;if(w.k==='p'||w.k==='m')return integer(w.s,0,2);if(w.k==='w')return integer(w.c,0,9)&&(!w.spice||Object.hasOwn(KITCHEN_SPICES,w.spice))&&(!w.cs||Array.isArray(w.cs)&&w.cs.length===3&&w.cs.every(t=>integer(t,0,4)));if(w.k==='spice')return Object.hasOwn(KITCHEN_SPICES,w.spice);if(w.k==='waste')return (!w.fromKind||['o','p','w'].includes(w.fromKind))&&(!w.fromName||typeof w.fromName==='string'&&w.fromName.length<100);return ['z','f','u'].includes(w.k);};
 if(!integer(k.day,0,forgeDay)||!Array.isArray(k.g)||k.g.length!==30||!k.g.every(item)||!Array.isArray(k.heat)||k.heat.length!==30||!k.heat.every(n=>integer(n,0,10000)))throw new Error('餐廳棋盤內容錯誤');
 if(k.skills&&typeof k.skills==='object'&&!Object.hasOwn(k.skills,'purchase'))k.skills={...k.skills,purchase:0};
 if(!k.skills||Object.keys(KITCHEN_SKILLS).some(key=>!integer(k.skills[key],0,3))||!integer(k.sp,0,1000000))throw new Error('餐廳技能內容錯誤');
 if(!Array.isArray(k.pack)||k.pack.length>2*k.skills.pack||!k.pack.every(w=>item(w)&&w?.k==='w')||!Array.isArray(k.bag)||k.bag.length>2000||!k.bag.every(item)||!item(k.hand))throw new Error('冰箱或道具內容錯誤');
 if(!Array.isArray(k.q)||k.q.length!==5||!k.q.every(t=>integer(t,0,4))||!Array.isArray(k.mq)||k.mq.length!==3||!k.mq.every(s=>integer(s,0,2)))throw new Error('食材或工序佇列錯誤');
 for(const key of ['orders','queue'])if(!Array.isArray(k[key])||k[key].length>(key==='orders'?3:20)||!k[key].every(o=>o&&(o.c===null||integer(o.c,0,9))&&integer(o.t,0,4)&&Number.isFinite(o.max)&&o.max>0&&o.max<=1e9&&Number.isFinite(o.wait)&&o.wait>=0&&o.wait<=o.max&&(!o.guest||integer(o.guest.id,0,15)&&TOWN_GUEST_ROLES.includes(o.guest.role)&&['男','女'].includes(o.guest.gender))))throw new Error('餐廳訂單錯誤');
 for(const key of ['served','missed','earned','crafted','turn','progress','lastRewarded'])if(!Number.isFinite(k[key])||k[key]<0||k[key]>1e15)throw new Error('餐廳統計錯誤');
 if(!integer(k.turn,0,10000000)||!integer(k.challenge,0,2)||typeof k.done!=='boolean'||!['ore','prep'].includes(k.mode)||!k.xp||Object.entries(k.xp).some(([key,n])=>!/^\d:[0-4]$/.test(key)||!integer(n,0,1000000)))throw new Error('餐廳收藏或模式錯誤');
 if(!k.tiles||Object.entries(k.tiles).some(([i,s])=>!integer(+i,0,29)||!Object.hasOwn(KITCHEN_SPICES,s)))throw new Error('調味格錯誤');
 if(!Array.isArray(k.justHeated)||!k.justHeated.every(i=>integer(i,0,29)))throw new Error('餘熱紀錄錯誤');
 if(k.settlement&&(!['served','missed','earned','bonus','points','spice'].every(key=>integer(k.settlement[key],0,1e15))||!integer(k.settlement.challenge,0,2)||typeof k.settlement.passed!=='boolean'))throw new Error('餐廳結算內容錯誤');
 if(k.settlement?.skillGold!==undefined&&!integer(k.settlement.skillGold,0,1e15))throw new Error('技能轉換金額錯誤');
 if(k.forgeSettlement&&(!['day','total','served','unfulfilled','earned','points','skillGold','chests'].every(key=>integer(k.forgeSettlement[key],0,1e15))||k.forgeSettlement.day<1||k.forgeSettlement.day>forgeDay))throw new Error('白天結算內容錯誤');
 if(!k.stock||!['m','tool','o'].every(key=>integer(k.stock[key],0,1000000)))throw new Error('菜市場庫存錯誤');
 k.compost=Math.max(0,Math.min(99,Math.floor(+k.compost||0)));k.compostEarnedDay=Math.max(0,Math.min(forgeDay,Math.floor(+k.compostEarnedDay||0)));k.useHeld=!!(raw.useHeld===true&&k.hand);k.cancelled=raw.cancelled===undefined?0:raw.cancelled;if(!integer(k.cancelled,0,1000000)||k.settlement?.cancelled!==undefined&&!integer(k.settlement.cancelled,0,1000000))throw new Error('取消訂單紀錄錯誤');if(!k.skills.purchase)k.q=k.q.map(()=>0);k.forgedAt={};[...k.g,...k.bag,k.hand].forEach(w=>{if(w?.k==='o'||w?.k==='p'){delete w.fresh;delete w.born;}});k.achievements=cleanMedalAchievements(k.achievements);k.festivals=cleanFestivalState(k.festivals,forgeDay);return validateKitchenMenu(k);
}
function snapshotReviewProgress(){
 const now=Date.now();if(!document.hidden)reviewMetrics.activeMs+=Math.max(0,Math.min(30000,now-reviewMetrics.lastActive));reviewMetrics.lastActive=now;
 return {format:'ForgeMasterTestBackup',version:1,savedAt:new Date().toISOString(),entry:{id:runId,name:playerName||'後台玩家',date:runDate,time:runTime,state:snapshotForgeReview()},kitchen:snapshotKitchenProgress(),night:sandboxNight,metrics:JSON.parse(JSON.stringify(reviewMetrics)),views:{fridgeFilter,fridgeSort,supplyFilter,supplySort}};
}
function validateReviewProgress(text){
 if(typeof text!=='string'||text.length>8000000)throw new Error('測試備份過大');let raw;try{raw=JSON.parse(text);}catch{throw new Error('不是有效的 JSON 備份');}
 if(raw?.format!=='ForgeMasterTestBackup'||raw.version!==1||!raw.entry?.state||typeof raw.night!=='boolean')throw new Error('這不是後台測試備份');
 const data=Object.fromEntries(BACKUP_KEYS.map(k=>[k,null]));data.forgeSaves=JSON.stringify([raw.entry]);validateBackup(JSON.stringify({format:'ForgeMasterBackup',version:1,data}));raw.kitchen=validKitchenProgress(raw.kitchen,raw.entry.state.day);return raw;
}
function queueReviewSave(){if(!sandboxSession)return queueFormalSave();if(reviewRestoring)return;if(reviewSaveTimer!==null)clearTimeout(reviewSaveTimer);reviewSaveTimer=setTimeout(()=>{reviewSaveTimer=null;saveReviewProgress();},220);}
function saveReviewProgress(show=false){
 if(!sandboxSession){saveNow();return active&&day>0&&lives>0;}if(reviewRestoring||day<1)return false;if(reviewSaveTimer!==null){clearTimeout(reviewSaveTimer);reviewSaveTimer=null;}
 try{const text=JSON.stringify(snapshotReviewProgress());localStorage.setItem(REVIEW_SAVE_KEY,text);if(show)toast('後台測試進度已獨立保存');return true;}catch(e){if(show)toast('暫時無法保存，請匯出測試備份。');return false;}
}
function readReviewProgress(){try{const text=localStorage.getItem(REVIEW_SAVE_KEY);return text?validateReviewProgress(text):null;}catch{return null;}}
function restoreReviewProgress(raw,remember=true){
 const checked=validateReviewProgress(typeof raw==='string'?raw:JSON.stringify(raw));if(!sandboxSession)throw new Error('請先進入後台模式');const wasRestoring=reviewRestoring;reviewRestoring=true;
 try{if(remember){const old=localStorage.getItem(REVIEW_SAVE_KEY);if(old)localStorage.setItem(REVIEW_PREVIOUS_KEY,old);}stopExpeditionPlayback();clearKitchenIngredientFlights();clearKitchenDepartures();clearKitchenPreview(false);clearBattleFeedback();hydrateReviewForge(checked.entry);kitchen=validKitchenProgress(checked.kitchen,day);kitchen.justHeated=new Set(kitchen.justHeated);kitchen.forgedAt={};sandboxNight=checked.night;
  const metrics=checked.metrics||{},count=v=>Number.isFinite(+v)?Math.max(0,Math.min(1e15,+v)):0;reviewMetrics={activeMs:count(metrics.activeMs),lastActive:Date.now(),crafted:count(metrics.crafted),served:count(metrics.served),spoiled:count(metrics.spoiled),supplies:count(metrics.supplies),supplyTypes:Object.fromEntries(Object.entries(metrics.supplyTypes||{}).filter(([key,n])=>/^\d:[0-4]$/.test(key)&&Number.isSafeInteger(n)&&n>=0)),battles:Array.isArray(metrics.battles)?metrics.battles.slice(-50).filter(b=>b&&Number.isSafeInteger(b.stage)&&b.stage>=1&&b.stage<=1000000&&['勝利','生命歸零','回合上限或撤退'].includes(b.result)&&Number.isSafeInteger(b.supplies)&&b.supplies>=0&&b.supplies<=2):[],nights:count(metrics.nights),nightTurns:count(metrics.nightTurns)};
  const v=checked.views||{};for(const [key,value]of Object.entries(v))if(['all','healing','shield','attack'].includes(value)){if(key==='fridgeFilter')fridgeFilter=value;if(key==='supplyFilter')supplyFilter=value;}for(const [key,value]of Object.entries(v))if(['quality','heal','shield','attack','freshness'].includes(value)){if(key==='fridgeSort')fridgeSort=value;if(key==='supplySort')supplySort=value;}
  battleUserPaused=false;battleLastAdvance=0;expeditionFoodOpen=false;expeditionFoodSelected=null;ensureOrderGuests22();$('kitchenP').hidden=true;$('kitchenModal').hidden=true;$('reviewProgressP').style.display='none';render();showTown();toast('已恢復第 '+day+' 天'+(sandboxNight?'夜晚':'白天')+'的後台測試進度');
 }finally{reviewRestoring=wasRestoring;}if(!reviewRestoring)saveReviewProgress();return true;
}
function openReviewProgress(){if(!sandboxSession)return openFormalProgress();$("reviewProgressP").querySelector(".modal-x").setAttribute("aria-label","關閉測試進度");$("reviewProgressP").querySelector("h2").textContent="💾 後台測試進度";
 const saved=readReviewProgress(),minutes=Math.round(reviewMetrics.activeMs/60000),last=reviewMetrics.battles.at(-1);$('reviewProgressBody').innerHTML='<p>餐廳、冰箱、料理收藏與當前城鎮皆存入獨立測試紀錄，不影響正式存檔、首頁紀錄或排行榜。</p><p>最近保存：'+(saved?esc(saved.savedAt):'尚無')+'</p><button class="exp-wide" onclick="saveReviewProgress(true);openReviewProgress()">立即保存測試進度</button><button class="exp-wide" '+(!saved?'disabled':'')+' onclick="restoreReviewProgress(readReviewProgress())">載入已保存進度</button><button class="exp-wide" onclick="downloadReviewBackup()">匯出測試備份</button><label class="backup-file-label">選擇測試備份<input type="file" accept=".json,application/json" onchange="readReviewBackupFile(this)"></label><button id="reviewImportButton" class="exp-wide" disabled onclick="applyReviewImport()">載入選中的測試備份</button><p id="reviewImportStatus"></p><button class="exp-wide" onclick="startFreshReviewRun()">開始新的後台測試</button><hr><h3>本次試玩觀察</h3><p>活躍操作約 '+minutes+' 分鐘 · 製作 '+reviewMetrics.crafted+' 道 · 出餐 '+reviewMetrics.served+' 道 · 腐壞 '+reviewMetrics.spoiled+' 份 · 補給 '+reviewMetrics.supplies+' 份</p><p>完成晚餐 '+reviewMetrics.nights+' 次，平均 '+(reviewMetrics.nights?Math.round(reviewMetrics.nightTurns/reviewMetrics.nights):0)+' 步。</p><p>'+(last?'最近遠征：第 '+last.stage+' 關，'+esc(last.result)+'，使用 '+last.supplies+' 份料理。':'尚無遠征結算。')+'</p>';pendingReviewImport=null;$('reviewProgressP').style.display='flex';
}
function downloadReviewBackup(){saveReviewProgress();const blob=new Blob([JSON.stringify(snapshotReviewProgress(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Forge_Master_後台測試備份.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function readReviewBackupFile(input){pendingReviewImport=null;try{const file=input.files?.[0];if(!file||file.size>8000000)throw new Error('請選擇八 MB 以內的測試備份');pendingReviewImport=validateReviewProgress(await file.text());$('reviewImportStatus').textContent='已檢查：第 '+pendingReviewImport.entry.state.day+' 天，冰箱 '+pendingReviewImport.kitchen.pack.length+' 份料理。';$('reviewImportButton').disabled=false;}catch(e){$('reviewImportStatus').textContent=e.message;$('reviewImportButton').disabled=true;}}
function applyReviewImport(){if(!pendingReviewImport)return;const data=pendingReviewImport;confirmBox('載入後台測試備份','將取代目前測試進度，正式遊戲資料不受影響。','載入測試備份',()=>restoreReviewProgress(data));}
function startFreshReviewRun(){confirmBox('開始新的後台測試','目前測試進度會被新的一局取代，建議先匯出備份。正式遊戲資料不受影響。','開始新測試',()=>{saveReviewProgress();const old=localStorage.getItem(REVIEW_SAVE_KEY);if(old)localStorage.setItem(REVIEW_PREVIOUS_KEY,old);reviewRestoring=true;try{enterSandboxSession();if(sandboxSession){resetRunState('normal',{test:true});skills.mm=1;coins=1e12;sp=9999;reviewMetrics={activeMs:0,lastActive:Date.now(),crafted:0,served:0,spoiled:0,supplies:0,supplyTypes:{},battles:[],nights:0,nightTurns:0};showTown();}}finally{reviewRestoring=false;}saveReviewProgress();closeP('reviewProgressP');});}
window.addEventListener('pagehide',()=>saveReviewProgress());
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveReviewProgress();});

function snapshotForgeReview(){  const st={
    g,coins,earned,all,day,dTot,dServed,dEarn,dLeft,orders,dq,best,Q,MQ,
    heat,hand,shopD,magic,magicSet:[...magicSet],dMagic,dSold,lives,
    skills,pack,sp,bag,gachaUsed,skillDone,spentToday,phase,quests,qDone,dLv,pendingChests,lastCompletedDay,expedition:expeditionState,legendProjects,blueprintGoalId,collections:snapshotRunCollections(),ecology:snapshotEcology(),orderCapVersion:1,city:snapshotCity(),avatar:normalizeAvatar(playerAvatar),
    shopBought,leaves:[...leaves],frozen:[...frozen],seasonVersion:1,seasonNoticePending,seasonCraft:{day,charges:autumnForgeCharges},weaponMastery:snapshotWeaponMastery(),momentum:snapshotWorkshopMomentum()
  };return JSON.parse(JSON.stringify(st));}
function hydrateReviewForge(e){  clearForgeFeedback();
  const t=resizeSaveBoard(e.state);
  runId=e.id;playerName=e.name;runDate=e.date;runTime=e.time;
  playerAvatar=normalizeAvatar(t.avatar||e.avatar);pendingNewAvatar=null;avatarCreatorMode="";avatarComplete=null;
  testRun=true;cheat.m=true;cheat.s=true;
  restoreCity(t.city);
  g=t.g;coins=t.coins;earned=t.earned;all=t.all;day=t.day;
  dTot=t.dTot;dServed=t.dServed;dEarn=t.dEarn;dLeft=t.dLeft;
  orders=t.orders;dq=t.dq;if(!t.orderCapVersion)capDailyOrders([...orders,...dq]);best=t.best;Q=t.Q;MQ=t.MQ;
  heat=t.heat;hand=t.hand;shopD=t.shopD;magic=t.magic;
  magicSet=new Set(t.magicSet);dMagic=t.dMagic;dSold=t.dSold;
  lives=t.lives;skills={mm:0,gc:0,mg:0,wb:0,mc:0,mn:0,cd:0,...t.skills};pack=t.pack;sp=t.sp;bag=t.bag;
  blueprintGoalId=validLegendId(t.blueprintGoalId)?t.blueprintGoalId:null;inspectedLiveWeapon=null;restoreEcology(t.ecology);restoreBlueprintProjects(t.legendProjects);
  stopExpeditionPlayback();expeditionState=restoreExpeditionState(t.expedition);syncExpeditionDay();expeditionSelected="";expeditionStage=expeditionState.unlocked;restoreRunCollections(t);importLegendProgress();ensureBlueprintInventory();
  gachaUsed=t.gachaUsed;skillDone=t.skillDone;spentToday=t.spentToday;
  shopBought={m:0,tool:0,o:0,...t.shopBought};
  leaves=new Set((t.leaves||[]).filter(i=>i>=0&&i<W*H&&!g[i]));
  frozen=new Set((t.frozen||[]).filter(i=>i>=0&&i<W*H&&!g[i]));
  seasonEffects=new Map();seasonNoticePending=!!t.seasonNoticePending;
  legendProjects.forEach(p=>p.cells.forEach(i=>{leaves.delete(i);frozen.delete(i)}));
  if(!t.seasonVersion){
    if(seasonIndex()===2)addSeasonCells(leaves,3,'leaf',false);

    seasonNoticePending=day>0;
  }
  normalizeWinterCells(false);restoreSeasonBenefits(t.seasonCraft);
  phase=t.phase||"play";
  quests=t.quests||[];qDone=t.qDone||0;dLv=t.dLv!=null?t.dLv:lives;
  stepSales=0;justHeated.clear();ensureQuests();
  tool=-1;fresh=-1;fx=[];hold=new Set();pop=new Set();shown=new Map();
  enter.clear();busy=false;tutP2=false;lead=0;flyI=-1;exitMs=0;active=false;
  ["ov","cf","sk","rw","gcP","svP","recP","help","seasonP","townLootP","townSkillP","townContractP","expeditionP","weaponStatsP","legendBlueprintP","blueprintProjectP","avatarCreatorP","greenhouseP","seedP"].forEach(x=>$(x).style.display="none");
  $("title").style.display="none";clearPrediction();restoreWorkshopMomentum(t.momentum);render();
  restoreWeaponMastery(t.weaponMastery);render();
  restoreTownProgress(t);
  showPendingSeasonNotice();
}
let formalSaveTimer=null,formalRestoring=false;
function expandedGameEnabled(){return true;}
function freshPlayMetrics(){return {activeMs:0,lastActive:Date.now(),crafted:0,served:0,spoiled:0,supplies:0,supplyTypes:{},battles:[],nights:0,nightTurns:0};}
function readDishAlbum(){try{return new Set(JSON.parse(localStorage.getItem('forgeDishAlbumV1')||'[]').filter(validAlbumKey));}catch{return new Set();}}
let dishAlbum=readDishAlbum();
function rememberDish(w){if(sandboxSession||testRun||booting||!w||w.k!=='w')return;dishAlbum.add(w.c+':'+w.t);try{localStorage.setItem('forgeDishAlbumV1',JSON.stringify([...dishAlbum].sort()));}catch{}}
function restoreRestaurant(raw){
 kitchen=freshKitchen();sandboxNight=false;reviewMetrics=freshPlayMetrics();fridgeFilter='all';fridgeSort='quality';supplyFilter='all';supplySort='heal';battleUserPaused=false;battleLastAdvance=0;expeditionFoodOpen=false;expeditionFoodSelected=null;
 if(raw){kitchen=validKitchenProgress(raw.kitchen,day);kitchen.justHeated=new Set(kitchen.justHeated);sandboxNight=raw.night;const m=raw.metrics||{},number=v=>Number.isFinite(v)&&v>=0?Math.min(1e15,v):0;for(const key of ['activeMs','crafted','served','spoiled','supplies','nights','nightTurns'])reviewMetrics[key]=number(m[key]);reviewMetrics.supplyTypes=Object.fromEntries(Object.entries(m.supplyTypes||{}).filter(([k,n])=>validAlbumKey(k)&&Number.isSafeInteger(n)&&n>=0));reviewMetrics.battles=Array.isArray(m.battles)?m.battles.slice(-50).filter(b=>b&&Number.isSafeInteger(b.stage)&&b.stage>=1&&b.stage<=1000000&&['勝利','生命歸零','回合上限或撤退'].includes(b.result)&&Number.isSafeInteger(b.supplies)&&b.supplies>=0&&b.supplies<=2):[];}
 ensureOrderGuests22();if(!sandboxSession&&!testRun)persistFestivalBadges();for(const [key,n]of Object.entries(kitchen.xp))if(n>0&&!sandboxSession&&!testRun)dishAlbum.add(key);if(!sandboxSession&&!testRun)try{localStorage.setItem('forgeDishAlbumV1',JSON.stringify([...dishAlbum].sort()));}catch{}
}
function snapshotRestaurant(){const now=Date.now();if(!document.hidden)reviewMetrics.activeMs+=Math.max(0,Math.min(30000,now-reviewMetrics.lastActive));reviewMetrics.lastActive=now;return {version:1,night:sandboxNight,kitchen:snapshotKitchenProgress(),metrics:JSON.parse(JSON.stringify(reviewMetrics))};}
function validateRestaurant(raw,day){if(!raw||raw.version!==1||typeof raw.night!=='boolean')throw new Error('餐廳與日夜進度格式錯誤');validKitchenProgress(raw.kitchen,day);if(raw.night&&raw.kitchen.day!==day)throw new Error('餐廳日期與存檔不符');return true;}
function queueFormalSave(){if(sandboxSession||testRun||booting||formalRestoring||!active||day<1)return;if(formalSaveTimer!==null)clearTimeout(formalSaveTimer);formalSaveTimer=setTimeout(()=>{formalSaveTimer=null;saveNow();},220);}
function openFormalProgress(){
 $('reviewProgressP').querySelector('.modal-x').setAttribute('aria-label','關閉遊戲進度');
 if(sandboxSession){openReviewProgress();return;}saveNow();const m=reviewMetrics,last=m.battles.at(-1);$('reviewProgressBody').innerHTML='<p>遊戲會自動保存。備份包含冶煉廠、餐廳、冰箱、料理經驗、技能與日夜城鎮，可在其他裝置還原。</p><button class="exp-wide" onclick="saveNow();toast(\'遊戲進度已保存\')">立即保存</button><button class="exp-wide" onclick="closeP(\'reviewProgressP\');openBackup()">匯出／還原完整遊戲備份</button><hr><h3>本局遊玩紀錄</h3><p>製作 '+m.crafted+' 道 · 出餐 '+m.served+' 道 · 腐壞 '+m.spoiled+' 份 · 遠征補給 '+m.supplies+' 份</p><p>冰箱留存 '+(kitchen?.pack.length||0)+' 份 · 完成晚餐 '+m.nights+' 次，平均 '+(m.nights?Math.round(m.nightTurns/m.nights):0)+' 步。</p><p>'+(last?'最近遠征：第 '+last.stage+' 關，'+esc(last.result)+'，使用 '+last.supplies+' 份料理。':'尚無遠征結算。')+'</p><p>遊玩紀錄留在本機；排行榜沿用玩家的個人最高紀錄。</p>';$('reviewProgressP').querySelector('h2').textContent='💾 遊戲進度';$('reviewProgressP').style.display='flex';
}
function kitchenStockRemaining(kind){const extra=typeof contractBonuses==='function'?(contractBonuses().shopExtra||0):0;return sandboxSession?99:Math.max(0,({m:3,tool:1,o:3}[kind]||0)+extra-(kitchen.stock[kind]||0));}
function productionEndForgeDay(){
 if(day<1||sandboxNight||lives<=0||orders.length||dq.length)return;
 if(lastCompletedDay>=day){renderForgeSettlement();return;}
 qEach('safe',q=>{if(!q.failed&&lives>=dLv)qProg(q,q.n)});lastCompletedDay=day;const reward=grantDailyWorkshopSkill('forge'),tourismGold=typeof landmarkBonuses==='function'?(landmarkBonuses().tourismGold||0):0;if(tourismGold){coins+=tourismGold;earned+=tourismGold;dEarn+=tourismGold;}pendingChests++;gachaUsed=false;skillDone=false;spentToday=0;
 kitchen.forgeSettlement={day,total:dTot,served:dSold,unfulfilled:Math.max(0,dTot-dSold),earned:dEarn,tourismGold,points:reward.points,skillGold:reward.gold,chests:1};
 saveHi();saveNow();renderForgeSettlement();
}

let kitchenCancelTarget=null;
function selectKitchenIngredients(){if(!kitchen||kitchen.done)return;kitchen.useHeld=false;kitchen.mode='ore';kitchen.message=kitchen.hand?'放食材模式：手持物品保留，拖曳手持物品才使用。':'放食材模式：點空格或拖曳第一包食材。';renderKitchen();}
function selectKitchenProcess(){if(!kitchen||kitchen.done)return;kitchen.useHeld=false;kitchen.mode=kitchen.mode==='prep'?'ore':'prep';renderKitchen();}
function selectKitchenHeld(){if(!kitchen?.hand)return;kitchen.useHeld=true;kitchen.mode='ore';kitchen.message='已選取'+kitchenItemName(kitchen.hand)+'：點棋盤使用，或直接拖曳。點接下來的食材可繼續放食材。';renderKitchen();}
function cancelKitchenOrder(index){
 const order=kitchen?.orders[index];if(!order||order!==kitchenCancelTarget||kitchenMergeJobs.size||kitchen.done||lives<=0)return false;kitchenCancelTarget=null;lives=Math.max(0,lives-1);kitchen.cancelled=(kitchen.cancelled||0)+1;$('kitchenModal').hidden=true;kitchenRemoveOrder(index);kitchen.message='已取消訂單，生命 -1。';
 if(lives<=0){renderKitchen();gameOver('取消晚餐訂單，最後一顆愛心已用完。');return true;}if(!kitchen.orders.length&&!kitchen.queue.length)completeKitchenNight();renderKitchen();saveNow();return true;
}
const SEASONS=[
  {id:'spring',name:'春天',icon:'🌱',description:'春回大地！冶煉廠與餐廳的基礎過熱都是 50 步。春季持續 3 天。'},
  {id:'summer',name:'夏天',icon:'☀️',description:'盛夏高溫！冶煉廠與餐廳的基礎過熱由 50 步增加到 60 步。夏季持續 3 天。'},
  {id:'autumn',name:'秋天',icon:'🍂',description:'秋風吹落葉！每天隨機在 3 個空格落下落葉，落葉格無法放置物品。當上下左右相鄰的格子過熱時，落葉會燃燒消失。未燒掉的落葉保留到秋季結束。'},
  {id:'winter',name:'冬天',icon:'❄️',description:'寒冬結冰！整個冬季維持 1 格冰凍，不會逐日增加。冰凍格不能放置物品，相鄰的過熱格及暴風雪都不會使它融化，換季後解除。'}
];
function seasonIndex(d=day){if(d>0&&typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter')return 3;return d>0?Math.floor((d-1)/3)%4:0;}
function seasonDay(d=day){return d>0?(d-1)%3+1:1;}
function baseWorkshopHeatSteps(){return seasonIndex()===1?60:50;}
function hotSteps(){const cb=typeof contractBonuses==='function'?contractBonuses():{forgeHeatDelta:0};const base=Math.max(5,baseWorkshopHeatSteps()-10*Math.max(0,Math.min(3,sk('cd')))-medalBonuses().forgeHeatReduce-(cb.forgeHeatDelta||0));return typeof isWorkshopFever==='function'&&isWorkshopFever('forge')?Math.max(3,Math.ceil(base/2)):base;}
function workshopHeatStyle(remaining){return '--heat-opacity:'+Math.min(1,.24+.76*remaining/baseWorkshopHeatSteps()).toFixed(2)+';';}
function cellBlock(i){return blueprintSlotAt(i)?'這是傳說藍圖格，請放入指定武器':frozen.has(i)?'這格已冰凍，換季後才能放置物品':leaves.has(i)?'這格有落葉，需要相鄰過熱格將它燒掉':'';}
function seasonEffect(i,type){
  const effect={type,start:Date.now(),duration:type==='burning'?800:900};
  const current=seasonEffects;current.set(i,effect);
  gameTimeout(()=>{if(seasonEffects===current&&current.get(i)===effect){current.delete(i);render();}},effect.duration+30);
}
function seasonCellHTML(i){
  const effect=seasonEffects.get(i),elapsed=effect?Date.now()-effect.start:0;
  const valid=effect&&elapsed<effect.duration;
  if(valid&&effect.type==='burning')return '<span class="season-cell burning" style="animation-delay:-'+elapsed+'ms">'+autumnLeafArt()+'<img alt="" src="'+UNITY_ART.fire0+'"></span>';
  if(frozen.has(i))return '<span class="season-cell ice" aria-label="冰凍格">❄</span>';
  if(leaves.has(i))return '<span class="season-cell leaf'+(valid?' falling':'')+'"'+(valid?' style="animation-delay:-'+elapsed+'ms"':'')+' aria-label="落葉格">'+autumnLeafArt()+'</span>';
  return '';
}
function burnLeaves(){
 let burned=0;for(const i of [...leaves])if(nb(i).some(j=>heat[j]>0)){leaves.delete(i);seasonEffect(i,'burning');burned++;}
 if(burned)recordFestival('burn',null,burned);
 if(day>0&&seasonIndex()===2&&burned){autumnForgeCharges=Math.min(3,autumnForgeCharges+burned);toast('🍂 落葉餘燼 ×'+autumnForgeCharges+'：接下來每把鍛造 +100 金幣（當天有效）');}
}
function addSeasonCells(target,count,type,animate=true){
  const candidates=[];for(let i=0;i<W*H;i++)if(!g[i]&&!leaves.has(i)&&!frozen.has(i)&&!blueprintSlotAt(i))candidates.push(i);
  while(count>0&&candidates.length){const i=candidates.splice(rnd(candidates.length),1)[0];target.add(i);if(animate&&type==='leaf')seasonEffect(i,'falling');count--;}
}
function normalizeWinterCells(animate=true){
 if(seasonIndex()!==3)return;
 const cap=(typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter')?2:1;
 frozen=new Set([...frozen].filter(i=>Number.isInteger(i)&&i>=0&&i<W*H&&!g[i]&&!blueprintSlotAt(i)).slice(0,cap));
 addSeasonCells(frozen,Math.max(0,cap-frozen.size),'ice',animate);
}
function openHandBag(){if(hand!==null||busy||drag)return;openP('bagP');}
function prepareSeasonDay(previousDay){
  seasonEffects=new Map();autumnForgeCharges=0;
  if(day<1){leaves=new Set();frozen=new Set();seasonNoticePending=false;return;}
  const changed=previousDay<1||seasonIndex(previousDay)!==seasonIndex();
  if(changed){leaves=new Set();frozen=new Set();}
  if(seasonIndex()===2)addSeasonCells(leaves,3,'leaf');
  normalizeWinterCells();
  if(typeof syncWorkshopMomentumDay==='function')syncWorkshopMomentumDay(changed);
  seasonNoticePending=changed;
}
function showSeasonNotice(){
  if(day<1)return;const s=SEASONS[seasonIndex()];
  renderFestivalNotice();$('seasonTitle').textContent=s.icon+' '+s.name+'來了！';
  $('seasonDescription').textContent=s.description;
  $('seasonBenefit').textContent='季節好處 · '+seasonBenefitText()+(seasonIndex()===2?' 目前餘燼：'+autumnForgeCharges+' 次。':'');
  $('seasonP').querySelector('button:not(.modal-x)').textContent='知道了';
  $('seasonP').style.display='flex';seasonNoticePending=false;
}
function showPendingSeasonNotice(){if(seasonNoticePending&&$('title').style.display==='none')showSeasonNotice();}

const SHOP_LIMIT={m:3,tool:1,o:3};
function shopRemaining(type){const extra=typeof contractBonuses==='function'?(contractBonuses().shopExtra||0):0;return Math.max(0,(SHOP_LIMIT[type]||0)+extra-(shopBought[type]||0));}
function useLifePotion(){
  if(lives>=3){toast('❤️ 愛心已滿，不能使用生命藥水。');say('❤️ 愛心已滿，不能使用生命藥水，藥水未消耗。');render();return;}
  lives=Math.min(3,lives+1);hand=null;say('🧪 生命藥水！恢復一顆愛心。');render();playWorkshopToolFX('grid','heal');saveNow();
}const ARCHIVE_SORT_FIELDS={weapons:{atk:'攻擊力',def:'防禦力',spd:'速度',price:'基礎價錢'},dishes:{taste:'滋味',fullness:'飽足',aroma:'香氣',heal:'恢復生命',shield:'額外護盾',attack:'額外攻擊'}};
const archiveSortState={weapons:'default',dishes:'default'};
function setArchiveSort(category,value){
 if(albumTier===-2||!Object.hasOwn(ARCHIVE_SORT_FIELDS,category))return false;const [key,direction]=String(value).split(':');
 if(value!=='default'&&(!Object.hasOwn(ARCHIVE_SORT_FIELDS[category],key)||!['asc','desc'].includes(direction)||value!==key+':'+direction))return false;
 archiveSortState[category]=value;renderWeaponAlbum();return true;
}
function sortArchiveIds(category,ids,valueFor){
 const value=archiveSortState[category];if(value==='default')return ids.slice();const [key,direction]=value.split(':'),factor=direction==='asc'?1:-1,values=new Map(ids.map(id=>[id,valueFor(id,key)]));
 return ids.slice().sort((a,b)=>factor*(values.get(a)-values.get(b))||a-b);
}
function archiveWeaponSortValue(weapon,key){return key==='price'?wp(weapon):weaponStats(weapon)[key];}
function archiveDishSortValue(id,tier,key){const w={k:'w',c:id,t:tier};return ['heal','shield','attack'].includes(key)?Math.round(dishSupplyEffect(w,true)[key]*1000)/10:kitchenDishStats(w,true)[key];}
function archiveOrder(category,tier){
 return sortArchiveIds(category,Array.from({length:10},(_,i)=>i),(id,key)=>category==='weapons'?archiveWeaponSortValue(baseAlbumWeapon(id,tier),key):archiveDishSortValue(id,tier,key));
}
function archiveLegendOrder(start){const ids=Array.from({length:10},(_,i)=>start+i);return albumTier===-2?ids:sortArchiveIds('weapons',ids,(id,key)=>archiveWeaponSortValue(baseLegendWeapon(id),key));}
function archiveTierPriceHTML(category,tier){const amount=category==='weapons'?materialPrice(baseAlbumWeapon(0,tier)):kitchenPrice({k:'w',c:0,t:tier},true);return '<small class="album-tier-price" title="同階基礎售價">💰 '+amount+' 金幣</small>';}
function archiveSortValueHTML(category,id,tier,legend=false){
 const selection=archiveSortState[category];if(selection==='default'||albumTier===-2)return '';const key=selection.split(':')[0];if(category==='weapons'&&!legend&&key==='price')return '';
 const value=category==='weapons'?archiveWeaponSortValue(legend?baseLegendWeapon(id):baseAlbumWeapon(id,tier),key):archiveDishSortValue(id,tier,key),percent=['heal','shield','attack'].includes(key),short={atk:'攻',def:'防',spd:'速',price:'💰',taste:'滋',fullness:'飽',aroma:'香',heal:'♥',shield:'盾',attack:'攻+'}[key],text=short+' '+value+(percent?'%':'');
 return '<small class="album-sort-value" data-sort-field="'+key+'" data-sort-value="'+value+'" title="'+ARCHIVE_SORT_FIELDS[category][key]+' '+value+(percent?'%':'')+'">'+text+'</small>';
}
function renderArchiveSort(){
 const panel=$('archiveSort');panel.hidden=!expandedGameEnabled()||albumTier===-2||archiveCategory==='badges'||archiveCategory==='museum';if(panel.hidden)return;const category=archiveCategory,select=$('archiveSortSelect');
 $('archiveSortLabel').textContent=category==='weapons'?'武器排序':'料理排序';select.setAttribute('aria-label',category==='weapons'?'武器排序':'料理排序');
 select.innerHTML='<option value="default">原始順序</option>'+Object.entries(ARCHIVE_SORT_FIELDS[category]).flatMap(([key,label])=>[['desc','高到低'],['asc','低到高']].map(([direction,text])=>'<option value="'+key+':'+direction+'">'+label+' · '+text+'</option>')).join('');select.value=archiveSortState[category];
}

const justHeated=new Set();
const $=id=>document.getElementById(id),rnd=n=>Math.floor(Math.random()*n);
// Permanent collection records exact weapon/tier discoveries independently of runs.
const weaponAlbum=new Set();let albumTier=-1,inspectedWeapon=0,inspectedTier=0;
try{const stored=JSON.parse(gameStorage.getItem('forgeWeaponAlbumV1')||'[]');if(Array.isArray(stored))stored.forEach(k=>{if(typeof k==='string'&&/^[0-9]:[0-4]$/.test(k))weaponAlbum.add(k);});}catch(e){}
const runWeaponAlbum=new Set(),runLegendBlueprints=new Set(),runLegendCollection=new Set();
const validAlbumKey=k=>typeof k==='string'&&/^[0-9]:[0-4]$/.test(k);
function albumWeapons(){return albumFromHome?weaponAlbum:runWeaponAlbum;}
function albumHasBlueprint(id){return albumFromHome?legendBlueprints.has(id):hasLegendBlueprint(id);}
function albumHasLegend(id){return albumFromHome?legendCollection.has(id):hasLegendCollection(id);}
function resetRunCollections(){runWeaponAlbum.clear();runLegendBlueprints.clear();runLegendCollection.clear();}
function snapshotRunCollections(){return {version:1,weapons:[...runWeaponAlbum],blueprints:[...runLegendBlueprints],legends:[...runLegendCollection]};}
function restoreRunCollections(raw){
 resetRunCollections();const saved=raw.collections||{};
 (saved.weapons||[]).filter(validAlbumKey).forEach(k=>runWeaponAlbum.add(k));
 (saved.blueprints||[]).filter(validLegendId).forEach(id=>runLegendBlueprints.add(id));
 (saved.legends||[]).filter(validLegendId).forEach(id=>{runLegendCollection.add(id);runLegendBlueprints.add(id)});
 (raw.expedition?.cleared||[]).filter(validLegendId).forEach(id=>runLegendBlueprints.add(id));
 (raw.legendProjects||[]).forEach(p=>{if(validLegendId(p?.id))runLegendBlueprints.add(p.id)});
 const scan=w=>{if(w?.k!=='w')return;rememberWeapon(w,false);if(isLegend(w)){runLegendBlueprints.add(w.legendId);runLegendCollection.add(w.legendId)}};
 (raw.best||[]).forEach((w,c)=>{if(w)scan({...w,k:'w',c})});
 [...g,...pack,...bag,hand,...legendProjects.flatMap(p=>p.filled)].forEach(scan);
 runWeaponAlbum.forEach(k=>weaponAlbum.add(k));runLegendBlueprints.forEach(id=>legendBlueprints.add(id));runLegendCollection.forEach(id=>legendCollection.add(id));
 persistWeaponAlbum();persistLegendSets();ensureBlueprintInventory();
}
function recordLegendForge(id){
 unlockLegendBlueprint(id);if(testRun){legendDemoCollection.add(id);return;}
 runLegendCollection.add(id);legendCollection.add(id);persistLegendSets();
}
function baseAlbumWeapon(c,t){return {k:'w',c,t,parts:COMBO[c].split('').map(s=>({s:+s,t})),cs:[t,t,t],m:0,b:0,dts:[],statVersion:1};}
function baseLegendWeapon(id){return legendaryWeapon(id,LEGENDS[id].recipe.map((c,k)=>id>=10?baseLegendWeapon(c):baseAlbumWeapon(c,BLUEPRINT_TIERS[id][k])));}

function albumKey(c,t){return c+':'+t;}
function rememberWeapon(w,persist=true,collectRun=true){
 if(testRun){if(!w||!validAlbumKey(w.c+':'+w.t))return false;const k=w.c+':'+w.t,changed=!runWeaponAlbum.has(k);if(collectRun)runWeaponAlbum.add(k);return changed;}
 if(!w||!Number.isInteger(w.c)||w.c<0||w.c>=WN.length||!Number.isInteger(w.t)||w.t<0||w.t>=NM.length)return false;
 const key=albumKey(w.c,w.t),changed=!weaponAlbum.has(key);if(collectRun)runWeaponAlbum.add(key);weaponAlbum.add(key);if(changed&&persist&&!testRun)persistWeaponAlbum();return changed;
}
function persistWeaponAlbum(){if(testRun)return;try{gameStorage.setItem('forgeWeaponAlbumV1',JSON.stringify([...weaponAlbum].sort()));}catch(e){}}
function importWeaponAlbum(){if(sandboxSession)return;
  let changed=false;
  const scanBest=b=>{if(Array.isArray(b))b.forEach((w,c)=>{if(w)changed=rememberWeapon({...w,c},false,false)||changed;});};
  const scanState=s=>{if(!s)return;(s.collections?.weapons||[]).filter(validAlbumKey).forEach(k=>{if(!weaponAlbum.has(k)){weaponAlbum.add(k);changed=true}});scanBest(s.best);[...(s.g||[]),...(s.pack||[]),...(s.bag||[]),s.hand].forEach(w=>{if(w&&w.k==='w')changed=rememberWeapon(w,false,false)||changed;});};
  recs.forEach(r=>scanBest(r.best));saves.forEach(s=>scanState(s.state));
  if(!testRun&&day>0){scanBest(best);scanState({g,pack,bag,hand});}
  if(changed)persistWeaponAlbum();
}
function openWeaponAlbum(){if(!sandboxSession)dishAlbum=readDishAlbum();archiveCategory='weapons';albumFromHome=$("title").style.display!=="none";importLegendProgress();importWeaponAlbum();albumTier=-1;renderWeaponAlbum();$('weaponAlbumP').style.display='flex';}
function renderWeaponAlbumGrid(){
  const blueprintOnly=albumTier===-2;
  $('weaponAlbumP').querySelector('h2').textContent=blueprintOnly?'🌟 藍圖收藏':'📖 武器圖鑑';
  $('albumTabs').style.display=blueprintOnly?'none':'grid';
  if(blueprintOnly){$('albumProgress').textContent='藍圖 '+LEGENDS.filter((_,id)=>albumHasBlueprint(id)).length+'/20 · 珍藏 '+LEGENDS.filter((_,id)=>albumHasLegend(id)).length+'/20';renderLegendAlbum();return;}
  $('albumProgress').textContent=(albumFromHome?'跨局累計 · ':'本局收藏 · ')+'普通 '+albumWeapons().size+'/50 · 藍圖 '+LEGENDS.filter((_,id)=>albumHasBlueprint(id)).length+'/20 · 珍藏 '+LEGENDS.filter((_,id)=>albumHasLegend(id)).length+'/20';
  $('albumTabs').innerHTML=[-1,0,1,2,3,4].map(t=>'<button data-album-tier="'+t+'" aria-pressed="'+(t===albumTier)+'">'+(t===-2?'🌟 傳說藍圖':t<0?'全部':NM[t]+'級')+'</button>').join('');
  $('albumWeapons').innerHTML=NM.map((name,t)=>{
    if(albumTier!==-1&&albumTier!==t)return '';
    const total=WN.filter((_,c)=>albumWeapons().has(albumKey(c,t))).length;
    return '<section class="album-section"><h3 style="color:'+C[t]+'">'+name+'級 '+archiveTierPriceHTML('weapons',t)+' <small>'+total+'/10</small></h3><div class="album-grid">'+archiveOrder('weapons',t).map(c=>{const n=WN[c];
      const found=albumWeapons().has(albumKey(c,t));
      return '<button class="album-card '+(found?'collected':'uncollected')+'" data-album-weapon="'+c+'" data-tier="'+t+'" aria-label="'+name+'級'+n+'，'+(found?'已蒐集':'未蒐集')+'">'+archiveSortValueHTML('weapons',c,t)+'<span class="album-art">'+hex(c,C[t],'',t,galleryWeapon(c,t))+'</span><b>'+n+'</b><small>'+(found?'已蒐集':'未蒐集')+'</small></button>';
    }).join('')+'</div></section>';
  }).join('')+legendAlbumSection();
}
function renderWeaponAlbum(){renderArchiveSort();const albumEl=$('weaponAlbumP');if(albumEl?.dataset)albumEl.dataset.category=albumTier===-2?'blueprints':archiveCategory;const categories=$('archiveCategories');categories.hidden=albumTier===-2;if(albumTier===-2)return renderWeaponAlbumGrid();albumTier=-1;$('archiveWeapons').setAttribute('aria-pressed',String(archiveCategory==='weapons'));$('archiveDishes').setAttribute('aria-pressed',String(archiveCategory==='dishes'));$('archiveBadges').setAttribute('aria-pressed',String(archiveCategory==='badges'));$('archiveMuseum')?.setAttribute('aria-pressed',String(archiveCategory==='museum'));if(archiveCategory==='badges')renderFestivalBadgeAlbum();else if(archiveCategory==='museum')renderMuseumAlbum();else if(archiveCategory==='dishes')renderDishAlbum();else renderWeaponAlbumGrid();$('weaponAlbumP').querySelector('h2').textContent='📚 圖鑑館';$('albumTabs').style.display='none';}
$('albumTabs').onclick=e=>{const b=e.target.closest('[data-album-tier]');if(!b)return;albumTier=+b.dataset.albumTier;renderWeaponAlbum();};
$('albumWeapons').onclick=e=>{const medal=e.target.closest('[data-medal-id]');if(medal){inspectMedal(medal.dataset.medalId);return;}const dish=e.target.closest('[data-album-dish]');if(dish){inspectArchiveDish(+dish.dataset.albumDish,+dish.dataset.tier);return;}const legend=e.target.closest('[data-legend]');if(legend){openLegendBlueprint(+legend.dataset.legend,albumFromHome);return;}const b=e.target.closest('[data-album-weapon]');if(!b)return;showWeaponDetail(+b.dataset.albumWeapon,+b.dataset.tier);};
function showWeaponDetail(c,t){
  inspectedWeapon=c;inspectedTier=t;const found=albumWeapons().has(albumKey(c,t)),sample=galleryWeapon(c,t);
  $('inspectName').textContent=NM[t]+'級'+WN[c];$('inspectArt').className=found?'collected':'uncollected';$('inspectArt').innerHTML=hex(c,C[t],'',t,sample);
  $('inspectStats').innerHTML='<p class="exp-note">基礎能力 · 未附魔</p>'+statsHTML(sample);
  $('inspectState').textContent=found?'已蒐集 · '+NM[t]+'級工藝':'尚未蒐集 · 鍛造這個階級的武器即可點亮';
  $('inspectPrev').disabled=t===0;$('inspectNext').disabled=t===NM.length-1;$('weaponInspectP').style.display='flex';
}
$('inspectPrev').onclick=()=>{if(inspectedTier>0)showWeaponDetail(inspectedWeapon,inspectedTier-1);};
$('inspectNext').onclick=()=>{if(inspectedTier<NM.length-1)showWeaponDetail(inspectedWeapon,inspectedTier+1);};

const say=t=>renderForgeMessage(t);
const sk=id=>skills[id]||0;
const TG=[[11,12,13],[16,17,18],[21,22,23]];
let tutP2=false,tutStage=1;
const tutBase=new Set([11,12,13]),tutExt=new Set([16,17,18,21,22,23]);
const isOff=i=>day===0&&!(tutBase.has(i)||(tutP2&&tutExt.has(i)));

function tutSetup2(){
 tutStage=2;tutP2=true;g=Array(W*H).fill(null);heat=Array(W*H).fill(0);magicSet=new Set();hand=null;MQ=[3,2,0];Q=Array(5).fill(0);say('🎓 第二階段：合成中央鑽石！');
}
function tutSetup3(){
 if(tutStage!==2||g[17]?.k!=='d')return;
 // Preserve the exact diamond object at its original central cell.
 tutStage=3;g[13]={k:'p',t:0,s:0,m:0};g[18]={k:'p',t:0,s:1,m:0};
 magicSet=new Set([21]);hand=null;MQ=[2,0,1];Q=Array(5).fill(0);say('🎓 鑽石留在中央！接著學習魔法格並合成武器。');
}

function tutHints(){
  if(tutStage===2){
    const h={};[11,12].filter(i=>!g[i]).forEach(i=>h[i]=`<div class="gst">${oreH(0)}</div>`);
    if(g[11]&&g[12]&&!g[17])h[17]=`<div class="t2 gst">${mold(3,'')}</div>`;return h;
  }
  if(tutStage===3){
    const h={};if(g.some(x=>x?.k==='w'))return h;
    [21,22].forEach(i=>{if(!g[i])h[i]=`<div class="gst">${oreH(0)}</div>`});
    if(g[21]?.k==='o'&&g[22]?.k==='o'&&!g[23])h[23]=`<div class="t2 gst">${mold(MQ[0],'')}</div>`;
    return h;
  }

  const h={},np=g.filter(x=>x&&x.k==='p').length;
  if(np>=3||g.some(x=>x&&x.k==='w'))return h;
  const [a,b,m]=TG[np],miss=[a,b].filter(c=>!g[c]);
  if(miss.length)miss.forEach(c=>{h[c]=`<div class="gst">${oreH(0)}</div>`});
  else if(!g[m])h[m]=`<div class="t2 gst">${mold(MQ[0],"")}</div>`;
  return h;
}
const tutDone=()=>{try{return gameStorage.getItem("forgeTut")==="1"}catch(e){return false}};
const tutDoneSet=()=>{try{gameStorage.setItem("forgeTut","1")}catch(e){}};

function tutMsg(){
  const cnt=k=>g.filter(x=>x&&x.k===k).length;
  if(tutStage===2){
    if(!g[11]||!g[12])return '💎 先在提示格放兩顆銅礦，再用鑽石模具合成中央鑽石。';
    return '把鑽石模具拖到棋盤中央的提示格，合成鑽石！';
  }
  if(tutStage===3){
    if(cnt('w'))return '💎 鑽石強化能力與售價；✨ 魔法增加附魔。把武器拖給客人！';
    if(!g[21])return '💎 中央鑽石保留原位。點紫色格放銅礦，學習魔法附魔。';
    if(!g[22])return '✨ 紫色格讓材料帶有魔法。再在旁邊的提示格放一顆銅礦。';
    return '把模具拖到提示格，合成武器並吸收中央鑽石與魔法加成！';
  }

  if(cnt('w'))return "武器完成！🔥 格子過熱 50 步。把武器拖給上方客人出售！";
  const np=cnt('p');
  if(np>=3)return "讓三個胚緊貼在一起，就會自動合成武器。";
  const [a,b]=TG[np],miss=[a,b].filter(c=>!g[c]);
  const pre="第 "+(np+1)+"/3 個胚：";
  const intro=np===0?"先用 3 格學會基本流程。":np===1?"下方又亮起 6 格，繼續做第 2、3 個胚！":"";
  if(miss.length===2)return pre+"點兩個提示格放銅礦，再拖入模具。";
  if(miss.length===1)return pre+"再放一顆銅礦，放在半透明提示的格子。";
  return pre+"把框起來的模具拖到提示格。";
}
function skipTut(){tutDoneSet();goHome()}

const rollM=()=>{
  if(Math.random()<.12&&sk('gc')>0)return 3;
  const w=[1,1,1];
  (orders||[]).forEach(o=>{
    if(o.c!==null)COMBO[o.c].split("").forEach(d=>w[+d]+=1);
  });
  let r=Math.random()*(w[0]+w[1]+w[2]);
  for(let k=0;k<3;k++){r-=w[k];if(r<0)return k}
  return 2;
};
const packCap=()=>[0,2,4,6][sk('wb')];
const syncPack=()=>{while(pack.length<packCap())pack.push(null)};
function packHTML(){const cap=packCap();return Array.from({length:6},(_,k)=>{
  const locked=k>=cap,w=locked?null:pack[k];
  return `<button class="chest-slot${locked?' locked':''}" data-take="${k}" ${locked||!w?'disabled':''} aria-label="${locked?'尚未解鎖':w?'取出'+itemName(w):'空格'}">${locked?'🔒':w?'<div class="chest-weapon">'+hex(w.c,bands(w),'',w.t,w)+mb(w)+'</div><small>'+itemName(w)+'</small>':'<span>空</span>'}</button>`;
}).join('');}
function openChest(){render();$('chestP').style.display='flex';}
function storeWeapon(w,clear){
  syncPack();const cap=packCap(),slot=pack.findIndex((x,i)=>i<cap&&!x);
  if(slot<0){toast(cap?'📦 武器箱已滿':'🔒 請先升級武器箱技能');render();return false;}
  pack[slot]=w;clear();say('📦 武器已收納，點擊箱子可取到手持欄');settle();return true;
}
$('chestItems').onclick=e=>{
  const button=e.target.closest('[data-take]');if(!button||button.disabled||busy)return;
  const i=+button.dataset.take,w=pack[i];if(i>=packCap()||!w)return;
  if(hand!==null){toast('請先清空手持欄，再取出武器');return;}
  hand=w;pack[i]=null;closeP('chestP');say('已拿起'+itemName(w)+'，拖到棋盤空格或客人身上');render();saveNow();
};
const sellable=w=>orders.some(o=>(o.c===null||o.c===w.c)&&w.t>=o.t);
function rollOre(){
  const T=[[],[[1,2]],[[1,4],[2,2]],[[1,6],[2,4],[3,2]]][sk('mn')];
  const r=Math.random()*100;let a=0;
  for(const [t,pc] of T){a+=pc;if(r<a)return t}
  return 0;
}
const SK={
  mm:{
    n:"合成大師",i:"⚒️",
    d:["可以將礦石合成升階",
       "合成武器後掉落的礦石，有 25% 是材料礦石之一，其餘為銅礦",
       "掉落材料礦石的機率提高到 50%"]
  },
  cd:{n:"冷卻大師",i:"❄️",tip:"縮短所有鍛造過熱時間；升級時現有過熱也會減少 10 步。",d:["過熱減少 10 步：一般 40／夏天 50 步","過熱減少 20 步：一般 30／夏天 40 步","過熱減少 30 步：一般 20／夏天 30 步"]},
  gc:{
    n:"寶石匠",i:"💎",
    tip:"胚旁邊的鑽石最多鑲嵌三顆，每顆加價 30%×（階級＋1）。",
    d:["鑽石模具與鑽石商品開始出現",
       "賣出帶鑽石武器，25% 機率掉落銅鑽",
       "賣出帶鑽石武器，25% 機率掉落武器上最高階鑽石"]
  },
  mg:{
    n:"魔法師",i:"🔮",
    tip:"在魔法格放置物品累積 +5💰，隨合成保留，賣出時結算。",
    d:["解鎖 1 格魔法格","解鎖 2 格魔法格","解鎖 3 格魔法格"]
  },
  wb:{
    n:"武器箱",i:"🧰",
    d:["解鎖 2 格武器箱，可取到手持欄再放回棋盤","武器箱增加到 4 格","武器箱增加到 6 格（全部解鎖）"]
  },
  mc:{
    n:"大商人",i:"💰",
    d:["最終賣出價（含鑽石、魔法）+10%",
       "最終賣出價（含鑽石、魔法）+20%",
       "最終賣出價（含鑽石、魔法）+30%"]
  },
  mn:{
    n:"專業礦工",i:"⛏️",
    d:["推出的礦石有 2% 是鐵礦",
       "4% 是鐵礦、2% 是鋼礦",
       "6% 是鐵礦、4% 是鋼礦、2% 是金礦"]
  }
};

const cool=()=>{
  burnLeaves();
  /* 剛鍛造的格子，本步不扣；夏天 60 步，其餘季節 50 步。 */
  heat=heat.map((h,j)=>h>0&&!justHeated.has(j)?h-1:h);
  justHeated.clear();stepSales=0;
  quests.forEach(q=>{if(q&&q.s==='a'&&q.t==='multi')q.p=0});
  const feverOn=typeof isWorkshopFever==='function'&&isWorkshopFever('forge');
  if(!feverOn)orders.forEach(o=>o.wait--);
  if(typeof tickWorkshopFever==='function')tickWorkshopFever('forge');
};
const GREENHOUSE_ART={"interior":"assets/greenhouse/greenhouse.1631eba6d696.webp"};
const GREENHOUSE_SANDBOX_ART={"interior":"assets/greenhouse/greenhouse_sb.647ac1400279.jpg","transition":"assets/greenhouse/greenhouse_trans_sb.707c82f0fdf1.jpg"};
const PREP_BOARD_ART={"0":"assets/prepared/grain-board.8a96f7ccff88.webp","1":"assets/prepared/meat-board.65f743e73e52.webp","2":"assets/prepared/vegetable-board.d930a25bad04.webp"};
function gardenPlantSVG(element,age=0){
 const p=ELEMENTS[element],stage=Math.max(0,Math.min(3,Math.floor(age))),soil='<path fill="#26342b" d="M17 62h61v7H17z"/><path fill="#493626" d="M22 62h51v5H22z"/><path fill="#8a6440" d="M25 63h5v2h-5zM42 65h4v2h-4zM63 63h5v2h-5z"/>',pot='<path fill="#293d32" opacity=".3" d="M24 88h48v3H24zM18 85h59v3H18z"/><path fill="#71402c" d="M25 64h48l-6 21H31z"/><path fill="#bd7547" d="M28 67h40l-4 15H33z"/><path fill="#df9d60" d="M29 68h8v11h-4zM37 79h25v3H37z"/><path fill="#965331" d="M63 68h7l-5 15h-5zM43 71h2v7h-2zM53 72h2v6h-2z"/><path fill="#e6ad6c" d="M28 64h40v4H28z"/><path fill="#743e29" d="M17 58h61v8H17z"/><path fill="#d78c50" d="M19 59h57v4H19zM21 64h53v3H21z"/><path fill="#f0bd7b" d="M21 59h51v2H21zM20 61h4v3h-4z"/>'+soil;
 let growth='';
 if(!p)growth='<path fill="#b2ac7a" d="M37 60h5v2h-5zM52 62h4v2h-4z"/>';
 else if(stage===0)growth='<path fill="#322a22" d="M39 57h9v6h-9zM51 58h6v5h-6z"/><path fill="#bb8b51" d="M40 56h6v4h-6zM51 57h5v4h-5z"/><path fill="#eed195" d="M41 56h3v2h-3z"/><path fill="'+p.color+'" d="M44 59h2v2h-2z"/>';
 else{
  const stem='<path fill="#284936" d="M46 30h5v34h-5z"/><path fill="#7eac58" d="M47 31h2v31h-2z"/>',leaves='<path fill="#304e35" d="M26 43h12v4h10v13H36v-5H26zM51 45h9v-6h13v12H61v7H51z"/><path fill="#659951" d="M29 45h8v4h8v7h-8v-4h-8zM54 47h9v-5h7v6h-9v7h-7z"/><path fill="#a3c773" d="M30 46h5v3h-5zM64 43h5v2h-5z"/><path fill="'+p.color+'" d="M38 50h5v2h-5zM56 49h5v2h-5z"/>';
  if(stage===1)growth='<path fill="#315a39" d="M46 49h4v15h-4zM34 45h9v4h5v9h-9v-5h-5zM50 46h10v-5h7v10h-9v6h-8z"/><path fill="#88b95e" d="M36 46h6v5h-6zM54 47h7v-4h4v6H54z"/><path fill="'+p.color+'" d="M39 48h3v2h-3zM57 46h3v2h-3z"/>';
  else if(stage===2)growth=stem+leaves+'<path fill="#2e4935" d="M41 27h14v15H41z"/><path fill="'+p.dark+'" d="M43 26h10v13H43z"/><path fill="'+p.color+'" d="M44 27h5v8h-5z"/><path fill="#b5cf83" d="M40 37h5v6h-5zM51 37h5v6h-5z"/>';
  else{
   const flowers={
    wind:'<path fill="#35624d" d="M39 12h18v7h10v15H56v11H39V34H29V20h10z"/><path fill="#d5f1be" d="M42 11h11v13H42zM30 22h14v10H30zM52 21h14v11H52zM42 31h11v13H42z"/><path fill="#8fd7b2" d="M34 17h9v8h-9zM53 15h8v10h-8zM34 31h9v8h-9zM53 31h9v8h-9z"/><path fill="#fff2bb" d="M42 24h12v10H42z"/>',
    fire:'<path fill="#6f332d" d="M43 7h9v9h9v7h7v15H30V25h6v-9h7z"/><path fill="#d86438" d="M44 10h6v12h9v7h6v7H33V26h6v-8h5z"/><path fill="#f5a34e" d="M44 20h7v8h8v8H38v-8h6z"/><path fill="#ffe3a1" d="M45 29h7v8h-7z"/>',
    thunder:'<path fill="#68517a" d="M35 10h10v10h9V9h9v14h8v13H57v9H39v-9H26V23h9z"/><path fill="#b39ad6" d="M37 12h6v13h-9v7h11v9h9v-9h14v-7h-7V12h-5v13H45V20h-8z"/><path fill="#e8d985" d="M43 24h12v11H43zM34 17h4v3h-4zM60 33h5v3h-5z"/><path fill="#fff2be" d="M47 26h4v5h-4z"/>',
    water:'<path fill="#2c5a76" d="M35 14h25v7h8v17H28V22h7z"/><path fill="#72bddd" d="M37 14h9v8h-9zM48 17h12v10H48zM31 25h13v12H31zM48 29h17v9H48z"/><path fill="#c6eff1" d="M38 15h6v5h-6zM51 18h5v5h-5zM33 26h6v5h-6zM52 30h7v5h-7z"/><path fill="#4087b8" d="M40 29h7v10h-7zM55 24h8v5h-8z"/>',
    stone:'<path fill="#655541" d="M39 13h19v8h10v14H56v8H37v-9H28V21h11z"/><path fill="#bda179" d="M41 14h14v11H41zM30 23h13v10H30zM54 23h13v10H54zM40 32h14v10H40z"/><path fill="#e2cc9a" d="M43 16h9v4h-9zM32 24h7v4h-7zM57 24h7v4h-7z"/><path fill="#806c4c" d="M42 25h12v10H42z"/><path fill="#e4b76c" d="M45 27h6v5h-6z"/>',
    light:'<path fill="#9f8546" d="M43 7h10v12h12v8h8v6H58v12H38V34H24V24h15V14h4z"/><path fill="#fff3bf" d="M44 8h7v17h11v-5h4v11H54v12H41V31H27v-5h17z"/><path fill="#ffffe1" d="M45 11h4v12h-4zM30 27h12v3H30zM54 28h10v3H54z"/><path fill="#e5bc59" d="M43 25h11v10H43z"/><path fill="#fff7c9" d="M47 27h4v5h-4z"/>',
    dark:'<path fill="#362e4b" d="M36 10h23v8h10v21H57v8H36v-8H26V20h10z"/><path fill="#775084" d="M38 12h19v10h10v14H55v9H38V35H29V23h9z"/><path fill="#b68ac8" d="M39 15h15v6H39zM32 24h10v10H32zM53 23h10v10H53zM41 35h12v6H41z"/><path fill="#e1bce9" d="M43 23h12v12H43z"/><path fill="#775184" d="M46 26h6v6h-6z"/>'};
   growth=stem+leaves+'<g class="garden-blossom">'+flowers[element]+'</g>';
  }
 }
 return '<svg viewBox="0 0 96 96" shape-rendering="crispEdges" role="img" aria-label="'+(p?p.name+'之花 '+['種子','發芽','屬性葉','開花'][stage]:'空盆栽')+'" data-garden-plant="'+(p?element:'empty')+'" data-plant-stage="'+stage+'">'+pot+growth+'</svg>';
}
function gardenWasteSVG(){
 return '<svg viewBox="0 0 96 96" shape-rendering="crispEdges" role="img" aria-label="廚餘木桶" data-waste-art="wooden-compost-pail"><path fill="#182d2d" opacity=".4" d="M22 87h54v4H22zM18 84h62v4H18z"/><path fill="#3d3930" d="M21 45h56l-5 39H27z"/><path fill="#8d603b" d="M24 48h48l-5 34H29z"/><path fill="#c18a51" d="M27 49h6v29h-4zM38 48h6v33h-6zM51 48h5v33h-5z"/><path fill="#573d2b" d="M34 49h3v31h-3zM47 49h3v32h-3zM60 49h3v30h-3zM67 51h5l-4 30h-5z"/><path fill="#243c3b" d="M21 45h57v8H21zM26 73h47v8H26z"/><path fill="#739184" d="M23 46h53v4H23zM28 74h43v4H28z"/><path fill="#b5b89b" d="M26 47h42v2H26zM30 75h35v2H30z"/><path fill="#304944" d="M16 54h8v17h-8zM74 54h8v17h-8z"/><path fill="#a5ac90" d="M17 55h3v13h-3zM77 55h3v13h-3z"/><path fill="#302d24" d="M24 37h49v10H24z"/><path fill="#5b6f43" d="M25 32h14v6h7v10H31v-6h-6zM54 31h13v8h8v8H56z"/><path fill="#8b9b57" d="M28 34h9v5h-9zM59 33h6v6h-6z"/><path fill="#ab7040" d="M40 32h10v8h7v7H40z"/><path fill="#d39c52" d="M42 34h5v5h-5zM48 41h6v3h-6z"/><path fill="#c9b38a" d="M32 42h6v6h-6zM61 42h7v5h-7zM50 27h5v11h-5z"/><path fill="#e2cda4" d="M48 25h9v5h-9zM49 36h7v4h-7z"/><path fill="#6d4640" d="M37 25h10v9H37z"/><path fill="#b17b55" d="M39 25h5v4h-5z"/><path fill="#8a9c74" d="M37 16h3v5h-3zM52 10h3v7h-3zM64 20h3v4h-3z"/><path fill="#303b32" d="M22 22h3v3h-3zM69 11h3v3h-3z"/><path fill="#a8ad91" d="M19 20h3v2h-3zM25 20h3v2h-3zM66 9h3v2h-3zM72 9h3v2h-3z"/></svg>';
}

const ELEMENTS={
 wind:{name:'風',color:'#8fd7b2',dark:'#315d4d',price:350},fire:{name:'火',color:'#f19465',dark:'#773e32',price:350},thunder:{name:'雷',color:'#e2c96e',dark:'#6c566f',price:350},water:{name:'水',color:'#7cc9e8',dark:'#34566f',price:350},stone:{name:'石',color:'#c6b08a',dark:'#625b4c',price:350},light:{name:'光',color:'#fff0aa',dark:'#8a713f',price:350},dark:{name:'闇',color:'#c49ae4',dark:'#503763',price:350}
};
const ELEMENT_IDS=Object.keys(ELEMENTS),ELEMENT_CYCLE=['wind','thunder','stone','water','fire'];
let greenhouseBeds=Array(6).fill(null),seedStock={},elementTiles=new Map(),monsterElementDay=-1,monsterElements=[],selectedPlantBed=-1;
const validElement=e=>Object.hasOwn(ELEMENTS,e);
const elementOf=w=>validElement(w?.element)?w.element:'none';
const elementName=e=>validElement(e)?ELEMENTS[e].name:'無';
function elementMultiplier(attack,defend){
 const a=validElement(attack)?attack:'none',d=validElement(defend)?defend:'none';if(a==='none'&&d==='none')return 1;if(d==='none')return 1.5;if(a==='none')return .75;
 if((a==='light'&&d==='dark')||(a==='dark'&&d==='light'))return 2;
 if(ELEMENT_CYCLE.includes(a)&&ELEMENT_CYCLE[(ELEMENT_CYCLE.indexOf(a)+1)%5]===d)return 2;
 if(ELEMENT_CYCLE.includes(d)&&ELEMENT_CYCLE[(ELEMENT_CYCLE.indexOf(d)+1)%5]===a)return .5;return 1;
}
function resetEcology(){greenhouseBeds=Array(6).fill(null);seedStock={};elementTiles=new Map();monsterElementDay=-1;monsterElements=[];selectedPlantBed=-1;$('greenhouseP').style.display='none';$('seedP').style.display='none';}
function snapshotEcology(){return {version:1,beds:greenhouseBeds,seeds:seedStock,tiles:[...elementTiles],elementDay:day,monsterDay:monsterElementDay,monsters:monsterElements};}
function restoreEcology(raw){
 const r=raw&&typeof raw==='object'?raw:{};
 greenhouseBeds=Array.from({length:6},(_,i)=>{const p=r.beds?.[i];return p&&validElement(p.element)&&Number.isInteger(p.plantedDay)&&p.plantedDay>=1&&p.plantedDay<=day?{element:p.element,plantedDay:p.plantedDay,...(expandedGameEnabled()&&p.growthBoost===1?{growthBoost:1}:{})}:null});
 seedStock={};ELEMENT_IDS.forEach(e=>seedStock[e]=Math.max(0,Math.floor(Number(r.seeds?.[e])||0)));
 elementTiles=new Map((Array.isArray(r.tiles)&&r.elementDay===day?r.tiles:[]).filter(x=>Array.isArray(x)&&Number.isInteger(x[0])&&x[0]>=0&&x[0]<W*H&&validElement(x[1])));
 monsterElementDay=Number.isInteger(r.monsterDay)?r.monsterDay:-1;monsterElements=Array.isArray(r.monsters)?r.monsters.map(e=>validElement(e)?e:'none'):[];selectedPlantBed=-1;
 bag=bag.filter(it=>{if(it.k==='seed'&&validElement(it.element)){seedStock[it.element]++;return false;}return true;});
 syncMonsterElements();
}
function syncMonsterElements(){
 if(monsterElementDay===day&&monsterElements.length===EXPEDITIONS.length)return;
 const choices=['none',...ELEMENT_IDS];monsterElementDay=day;monsterElements=EXPEDITIONS.map(()=>day>0?choices[rnd(choices.length)]:'none');
}
function expeditionMonster(id){syncMonsterElements();const m=id>=20?endlessMonster(id):{...EXPEDITIONS[id],traitIndex:id%10,element:monsterElements[id]||'none'};if(typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter'){return {...m,atk:Math.round(m.atk*1.15),def:Math.round(m.def*1.15)};}return m;}
function applyWeaponElement(w,i){const e=elementTiles.get(i);if(validElement(e))w.element=e;return w;}
function elementBadge(e,cls=''){const color=validElement(e)?ELEMENTS[e].color:'#b8c3c9';return '<span class="element-badge '+cls+'" style="--element:'+color+'" aria-label="'+elementName(e)+'屬性">'+elementIcon(e)+'<b>'+elementName(e)+'</b></span>';}
function elementWeaponHTML(w){const e=elementOf(w);return e==='none'?'<p class="element-weapon-note">無屬性</p>':'<div class="element-weapon-note">'+elementBadge(e)+'<span>屬性附魔 · 武器售價 +20%</span></div>';}
function seedPrice(e){const lmDisc=typeof landmarkBonuses==='function'?(landmarkBonuses().seedDiscount||0):0;return Math.max(1,Math.round((ELEMENTS[e]?.price||350)*(1-medalBonuses().seedDiscount)*(1-lmDisc)));}
function plantAge(p){return Math.max(0,Math.min(3,day-p.plantedDay+(p.growthBoost||0)+medalBonuses().flowerSpeed));}
function plantReadyDay(p){return p.plantedDay+Math.max(1,3-(p.growthBoost||0)-medalBonuses().flowerSpeed);}
function renderGreenhousePanel(){
 $('greenhouseP').querySelector('.greenhouse-panel').style.setProperty('--greenhouse-art','url("'+(sandboxSession?GREENHOUSE_SANDBOX_ART:GREENHOUSE_ART).interior+'")');
 $('greenhouseSeeds').innerHTML='<h3>種子庫存</h3><div class="seed-stock">'+ELEMENT_IDS.map(e=>'<span style="--element:'+ELEMENTS[e].color+'">'+elementIcon(e)+'<b>'+ELEMENTS[e].name+'</b><small>×'+(seedStock[e]||0)+'</small></span>').join('')+'</div>';
 $('greenhouseBeds').innerHTML=greenhouseBeds.map((p,i)=>{const age=p?plantAge(p):0,left=Math.max(0,3-age),label=p?ELEMENTS[p.element].name+'之花':'種植區 '+(i+1),stage=p?(age>=3?'已開花 · 收成 ×'+harvestYield():['種子','發芽','屬性葉'][age]+' · 還有'+left+'天'):'點擊播種';return '<button data-plant-bed="'+i+'" class="'+(p&&age===3?'ripe':'')+'" aria-pressed="'+(selectedPlantBed===i)+'" onclick="selectGreenhouseBed('+i+')" aria-label="第'+(i+1)+'格，'+label+'，'+stage+'"><span class="plant-bed-art">'+plantArt(p?.element,age)+'</span><b>'+label+'</b><small>'+stage+'</small></button>'}).join('');
 renderKitchenCompost();renderHarvestAlert();const b=medalBonuses();$('greenhouseDetail').textContent='播種後經過'+(b.flowerSpeed?'兩':'三')+'天即可收成精華。精華可製作當天有效的屬性附魔格。'+(seasonIndex()===0?' 春日豐收：每盆成熟花朵收成 2 份精華。':'')+(b.seedReturnChance?' 春芽章：收成 '+Math.round(b.seedReturnChance*100)+'% 返還種子。':'')+(b.extraEssenceChance?' 花園章：收成 '+Math.round(b.extraEssenceChance*100)+'% 額外精華。':'');
}
function selectGreenhouseBed(i){
 if(!Number.isInteger(i)||i<0||i>=6||day<1)return;selectedPlantBed=i;const p=greenhouseBeds[i];
 if(!p){renderSeedPicker();$('seedP').style.display='flex';return;}
 if(plantAge(p)>=3){
  const e=p.element,b=medalBonuses(),lm=typeof landmarkBonuses==='function'?landmarkBonuses():{extraEssence:0,harvestGold:0},baseYield=harvestYield(),extraEss=(b.extraEssenceChance+lm.extraEssence)>0&&Math.random()<(b.extraEssenceChance+lm.extraEssence)?1:0,yieldCount=baseYield+extraEss,seedBack=b.seedReturnChance>0&&Math.random()<b.seedReturnChance?1:0;
  greenhouseBeds[i]=null;for(let n=0;n<yieldCount;n++)bag.push({k:'ess',element:e});if(seedBack)seedStock[e]=(seedStock[e]||0)+seedBack;if(lm.harvestGold){coins+=lm.harvestGold;earned+=lm.harvestGold;}
  recordMedalHarvest();selectedPlantBed=-1;renderGreenhousePanel();saveNow();
  $('greenhouseDetail').textContent='已收成 '+ELEMENTS[e].name+'之精華 ×'+yieldCount+(baseYield===2?'（春日豐收）':'')+(extraEss?'（花園章 +1）':'')+(seedBack?'，並返還 1 顆'+ELEMENTS[e].name+'之花種子':'')+'，放入道具箱。盆栽可重新播種。';return;
 }
 renderGreenhousePanel();$('greenhouseDetail').textContent='第 '+(i+1)+' 格 · '+ELEMENTS[p.element].name+'之花，將在第 '+plantReadyDay(p)+' 天開花。';
}
function renderSeedPicker(){
 $('seedTitle').textContent='第 '+(selectedPlantBed+1)+' 格 · 選擇花種';
 const disc=Math.round(medalBonuses().seedDiscount*100);
 $('seedChoices').innerHTML=ELEMENT_IDS.map(e=>{const n=seedStock[e]||0,p=ELEMENTS[e],cost=seedPrice(e);return '<button data-sow="'+e+'" onclick="sowSeed(\''+e+'\')" '+(!n&&coins<cost?'disabled':'')+'>'+seedPacketArt(e)+'<span><b>'+p.name+'之花</b><small>'+(n?'庫存 '+n+' 顆 · 免費播種':'購買並播種 · '+cost+' 金幣'+(disc?'（紀念章 -'+disc+'%）':''))+'</small></span></button>'}).join('');
 $('seedCoins').textContent='持有 '+coins+' 金幣 · 優先使用庫存種子';
}
function sowSeed(e){
 const i=selectedPlantBed;if(day<1||!validElement(e)||!Number.isInteger(i)||i<0||i>=6||greenhouseBeds[i])return false;
 const cost=(seedStock[e]||0)>0?0:seedPrice(e);if(coins<cost)return false;
 if(cost)coins-=cost;else seedStock[e]--;greenhouseBeds[i]={element:e,plantedDay:day};recordFestival('sow');selectedPlantBed=-1;closeP('seedP');render();renderGreenhousePanel();saveNow();$('greenhouseDetail').textContent='已播下'+ELEMENTS[e].name+'之花種子，第 '+plantReadyDay(greenhouseBeds[i])+' 天可收成。';return true;
}
function grantGardenLoot(it){if(it.k==='seed'&&validElement(it.element))seedStock[it.element]=(seedStock[it.element]||0)+1;else bag.push({...it});}
function useEssence(i){
 if(hand?.k!=='ess'||!validElement(hand.element)||!Number.isInteger(i)||i<0||i>=W*H)return false;
 if(isOff(i)||frozen.has(i)||leaves.has(i)){say('冰凍、落葉或尚未開放的格子無法附魔。');render();return false;}
 const e=hand.element;if(elementTiles.get(i)===e){say('這格已經是'+ELEMENTS[e].name+'屬性附魔格，精華保留。');render();return false;}
 elementTiles.set(i,e);hand=null;render();playWorkshopToolFX('grid','essence',{cell:i,color:ELEMENTS[e].color});saveNow();say('已設置'+ELEMENTS[e].name+'屬性附魔格，當天有效；在此生成的武器會取得屬性附魔。');return true;
}
function renderElementTiles(){
 elementTiles.forEach((e,i)=>{const el=$('grid').children[i];if(!el||!validElement(e))return;el.classList.add('element-cell');el.style.setProperty('--element',ELEMENTS[e].color);el.setAttribute('data-element',e);const badge=document.createElement('span');badge.className='element-cell-mark';badge.setAttribute('aria-label',ELEMENTS[e].name+'屬性附魔格');badge.innerHTML=elementIcon(e);el.appendChild(badge);});
}
function elementMatchupHTML(w,m){const e=elementOf(w),a=elementMultiplier(e,m.element),d=elementMultiplier(m.element,e);return '<div class="element-matchup"><span>我方 '+elementName(e)+' → '+elementName(m.element)+'：攻擊 ×'+a.toFixed(2)+'</span><span>怪物 '+elementName(m.element)+' → '+elementName(e)+'：攻擊 ×'+d.toFixed(2)+'</span></div>';}

function elementIcon(e){
 const p=ELEMENTS[e],c=p?.color||'#b8c3c9';
 const shapes={wind:'M4 8h13V5h4v7H4zM8 14h17v4H8zM4 21h13v-2h4v6H4z',fire:'M14 2h4v7h4v5h4v12h-4v4H8v-4H4V16h4v-5h4v8h4V9h-2z',thunder:'M17 1h10l-9 12h7L9 31l4-13H6z',water:'M14 2h4v5h4v5h4v14h-4v4H10v-4H6V14h4V8h4z',stone:'M8 5h13v4h6v17h-5v4H6v-5H2V12h6z',light:'M13 1h6v7h6v5h6v6h-6v5h-6v7h-6v-7H7v-5H1v-6h6V8h6z',dark:'M13 2h10v4h-7v5h-4v10h4v5h8v4H11v-4H6V10h4V5h3z'};
 return '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+(shapes[e]?'<path fill="'+c+'" stroke="#172c35" stroke-width="1" d="'+shapes[e]+'"/>':'<path fill="none" stroke="'+c+'" stroke-width="3" d="M9 5h14v4h4v14h-4v4H9v-4H5V9h4z"/>')+'</svg>';
}
function seedPacketArt(e){const p=ELEMENTS[e];return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true"><path fill="#26362f" d="M9 5h46v54H9z"/><path fill="#d8c291" d="M12 8h40v48H12z"/><path fill="#f0ddb0" d="M14 10h36v9H14z"/><path fill="'+p.dark+'" d="M16 23h32v24H16z"/><svg x="20" y="20" width="26" height="29" viewBox="0 0 32 32">'+elementIcon(e).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg><path fill="#a17d4d" d="M16 50h32v3H16z"/><path fill="'+p.color+'" d="M13 17h38v4H13z"/></svg>';}
function essenceArt(e){const p=ELEMENTS[e];return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1a2b39" d="M23 3h18v14h5v6h7v30h-6v6H17v-6h-6V23h7v-6h5z"/><path fill="#aecdce" d="M26 7h12v13h6v6h5v25h-5v4H20v-4h-5V26h5v-6h6z"/><path fill="'+p.dark+'" d="M18 30h28v19h-4v4H22v-4h-4z"/><path fill="'+p.color+'" d="M20 32h24v13H20z"/><path fill="#f4e4b7" d="M23 4h18v7H23z"/><path fill="#88704d" d="M25 4h14v3H25z"/><path fill="#e3f3e5" opacity=".8" d="M19 27h4v15h-4zM25 19h3v5h-3z"/><svg x="23" y="29" width="20" height="21" viewBox="0 0 32 32">'+elementIcon(e).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg></svg>';}
function plantArt(e,age=0){return gardenPlantSVG(e,age);}
function elementChartHTML(){
 const points=ELEMENT_CYCLE.map((e,i)=>{const angle=(-90+i*72)*Math.PI/180;return {e,x:128+85*Math.cos(angle),y:115+85*Math.sin(angle)}});
 let s='';points.forEach((p,i)=>{const q=points[(i+1)%5],dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;s+='<path stroke="#7c978c" stroke-width="2" d="M'+(p.x+ux*27)+' '+(p.y+uy*27)+'L'+(q.x-ux*27)+' '+(q.y-uy*27)+'"/><text fill="#e6d39b" font-size="24" text-anchor="middle" dominant-baseline="central" transform="translate('+((p.x+q.x)/2)+' '+((p.y+q.y)/2)+') rotate('+(Math.atan2(dy,dx)*180/Math.PI)+')">&gt;</text>';});
 points.forEach(p=>s+='<circle cx="'+p.x+'" cy="'+p.y+'" r="25" fill="'+ELEMENTS[p.e].dark+'" stroke="'+ELEMENTS[p.e].color+'" stroke-width="2"/><text x="'+p.x+'" y="'+(p.y+7)+'" text-anchor="middle" fill="'+ELEMENTS[p.e].color+'" font-size="22" font-weight="bold">'+ELEMENTS[p.e].name+'</text>');
 for(const [e,y]of [['light',65],['dark',165]])s+='<circle cx="299" cy="'+y+'" r="25" fill="'+ELEMENTS[e].dark+'" stroke="'+ELEMENTS[e].color+'" stroke-width="2"/><text x="299" y="'+(y+7)+'" text-anchor="middle" fill="'+ELEMENTS[e].color+'" font-size="22" font-weight="bold">'+ELEMENTS[e].name+'</text>';
 return '<svg class="element-chart" viewBox="0 0 350 230" role="img" aria-label="風剋雷、雷剋石、石剋水、水剋火、火剋風；光闇互剋">'+s+'<text x="299" y="125" text-anchor="middle" fill="#e6d39b" font-size="33">↕</text></svg><p class="element-rule-key">剋制 ×2.0 · 被剋制 ×0.5<br>有屬性 → 無屬性 ×1.5<br>無屬性 → 有屬性 ×0.75 · 其餘 ×1.0</p>';
}

const pat=()=>1;
const svg=(c,t=0)=>cozySpriteSVG('weapon-'+c+'-'+t,48);
const hex=(c,bg,cls="",t=0,w=null)=>`<div class="hxo ${cls}${isLegend(w)?" legendary":""}"><div class="hxi" style="background:${bg}">${isLegend(w)?legendWeaponSVG(w.legendId):svg(c,t)}</div>${weaponStarsHTML(w)}${w?.protected?'<span class="weapon-protected" aria-label="受保護武器">🔒</span>':''}${validElement(w?.element)?'<span class="weapon-element-icon" style="--element:'+ELEMENTS[w.element].color+'" aria-label="'+ELEMENTS[w.element].name+'屬性">'+elementIcon(w.element)+'</span>':''}</div>`;
const price=(t,c)=>Math.round(PR[t]*MUL[c]);
const tok=(bg,tx,b)=>C.includes(bg)?cozyOreMarkup(C.indexOf(bg),b):`<div class="${b?"t o":"q"}" style="background-color:${bg}">${tx}</div>`;
function forgeToolArt(k){
 const wrap=body=>'<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true">'+body+'</svg>';
 if(k==='f')return wrap('<path fill="#271718" d="M27 5h10v6h5v6h5v7h5v17h-5v9H40v6H24v-6h-7v-9h-5V24h5v-7h5v-6h5z"/><path fill="#b8341c" d="M29 9h6v6h5v6h5v6h3v13h-4v7h-6v5H26v-5h-6v-7h-4V27h3v-6h5v-6h5z"/><path fill="#eb7a28" d="M29 16h6v6h5v6h3v11h-4v6h-5v4H30v-4h-5v-6h-4V28h3v-6h5z"/><path fill="#ffe47a" d="M29 25h6v5h4v9h-4v5h-6v-5h-4v-9h4z"/><path fill="#fffbe0" d="M30 31h4v8h-4z"/><path fill="#5d422d" d="M15 47h34v7H15z"/><path fill="#d8a852" d="M17 49h30v3H17z"/><path fill="#fff0b8" d="M20 49h8v2h-8zM47 13h3v3h-3zM14 17h3v3h-3z"/>');
 if(k==='u')return wrap('<path fill="#1e2230" d="M28 4h8v6h6v6h6v6h6v9H42v25H22V31H10v-9h6v-6h6v-6h6z"/><path fill="#3168b8" d="M30 8h4v6h6v6h6v5h4v3H38v24H26V28H14v-3h4v-5h6v-6h6z"/><path fill="#66b0f5" d="M30 11h4v6h5v5h5v3H36v23h-8V25h-8v-3h5v-5h5z"/><path fill="#ffe37a" d="M30 14h4v12h4v19h-4v-7h-4v7h-4V26h4z"/><path fill="#fff8d6" d="M31 15h2v14h-2zM13 10h2v6h-2zM11 12h6v2h-6zM50 38h2v6h-2zM48 40h6v2h-6z"/>');
 if(k==='z')return wrap('<path fill="#162838" d="M27 5h10v8h7v4h8v9h-6v12h6v9h-8v4h-7v8H27v-8h-7v-4h-8v-9h6V26h-6v-9h8v-4h7z"/><path fill="#489fd4" d="M29 8h6v10h6v-4h7v7h-6v6h6v10h-6v6h6v7h-7v-4h-6v10h-6V46h-6v4h-7v-7h6v-6h-6V27h6v-6h-6v-7h7v4h6z"/><path fill="#9ee5ff" d="M30 10h4v18h14v4H34v22h-4V32H16v-4h14z"/><path fill="#9ee5ff" d="M20 18h5v5h-5zM39 18h5v5h-5zM20 41h5v5h-5zM39 41h5v5h-5z"/><path fill="#ffffff" d="M29 27h6v10h-6zM27 29h10v6H27zM31 12h2v10h-2zM31 42h2v10h-2zM14 31h10v2H14zM40 31h10v2H40z"/>');
 if(k==='l')return wrap('<path fill="#271620" d="M24 6h16v9h-3v6h6v4h7v7h3v15h-4v7h-7v4H22v-4h-7v-7h-4V32h3v-7h7v-4h6v-6h-3z"/><path fill="#9d6d42" d="M27 8h10v6H27z"/><path fill="#d8ab72" d="M28 9h5v4h-5z"/><path fill="#bfe4ee" d="M27 15h10v7H27zM18 25h28v25H18z"/><path fill="#cf3058" d="M16 32h32v15h-4v6H20v-6h-4z"/><path fill="#f25e84" d="M18 33h28v10H18zM22 29h8v5h-8zM34 29h8v5h-8z"/><path fill="#ffb3c8" d="M21 35h5v6h-5zM28 17h3v5h-3z"/><path fill="#fff3f7" d="M22 36h3v3h-3zM29 18h2v2h-2z"/><path fill="#ffd978" d="M25 21h14v3H25z"/>');
 return '';
}
const itemH=(h,b)=>h.k==='ess'?'<span class="essence-icon">'+essenceArt(h.element)+'</span>':h.k==='seed'?'<span class="seed-icon">'+seedPacketArt(h.element)+'</span>':h.k==='bp'?'<span class="bp-item-icon">'+legendBlueprintSVG(h.id)+'</span>':h.k==='m'?mold(h.s,"","f")
  :h.k==='d'?gem(h.t,"f")
  :h.k==='f'||h.k==='u'||h.k==='z'||h.k==='l'?'<span class="forge-tool-icon" data-tool="'+h.k+'">'+forgeToolArt(h.k)+'</span>'
  :h.k==='p'?mold(h.s,C[h.t],"f")
  :h.k==='w'?hex(h.c,bands(h),"",h.t,h)
  :tok(C[h.t],NM[h.t],b);
const itemName=h=>h.k==='ess'?ELEMENTS[h.element].name+'之精華':h.k==='seed'?ELEMENTS[h.element].name+'之花種子':h.k==='m'?TY[h.s]+"模"
  :h.k==='f'?"焚燒工具"
  :h.k==='u'?"礦石升級"
  :h.k==='z'?"暴風雪"
  :h.k==='l'?"生命藥水"
  :h.k==='p'?NM[h.t]+TY[h.s]+"胚"
  :h.k==='bp'?legendKind(h.id)+'藍圖：'+LEGENDS[h.id].name
  :h.k==='w'?(isLegend(h)?LEGENDS[h.legendId].name:NM[h.t]+"級"+WN[h.c])
  :h.k==='o'?NM[h.t]+"礦":NM[h.t]+"鑽";
const itemKey=h=>h.k==='ess'||h.k==='seed'?h.k+':'+h.element:h.k==='bp'?'bp'+h.id:h.k==='w'||h.k==='p'?h.k+JSON.stringify(h):h.k+(h.s!==undefined?"s"+h.s:"")+(h.t!==undefined?"t"+h.t:"");
/* 品質門檻維持平均階級無條件捨去；售價另依實際材料計算。
   舊武器若缺少 cs，沿用原品質基價；不改動存檔結構。 */
const materialPrice=w=>{
  const base=price(w.t,w.c);
  if(!Array.isArray(w.cs)||w.cs.length!==3||
    !w.cs.every(t=>Number.isInteger(t)&&t>=0&&t<PR.length))return base;
  return Math.max(base,Math.round(w.cs.reduce((sum,t)=>sum+price(t,w.c),0)/3));
};
const materialGain=w=>materialPrice(w)-price(w.t,w.c);
const materialNote=w=>"材料基價 "+materialPrice(w)+" 金幣"
  +(materialGain(w)>0?"（混材 +"+materialGain(w)+"）":"");
const wp=w=>Math.round((isUltimate(w)?ultimateSaleQuote(w):isLegend(w)?Math.max(0,Math.round(w.legendPrice||0)):Math.round(materialPrice(w)*(1+(w.b||0))))*(validElement(w.element)?1.2:1)*(1+weaponStarBonus(w)));
const recipe=c=>COMBO[c].split("").map(x=>TY[x]).join("");
const oPrice=o=>o.c===null?PR[o.t]:Math.round(price(o.t,o.c)*1.3);
const medalWeaponSaleBonus=w=>{const b=medalBonuses();return b.weaponSale+(validElement(w?.element)?b.elementWeaponSale:0);};
const salePrice=(w,o)=>Math.round(
  Math.round((wp(w)*(o.c===null?1:1.3)*pat(o)+(w.m||0))*(1+.1*sk('mc'))*(1+seasonSaleBonus(w)))*(1+guestPreferenceBonus(w,o,false))*(1+medalWeaponSaleBonus(w))*(1+(typeof forgeSaleMomentumBonus==='function'?forgeSaleMomentumBonus(w,o):0))
);

function ov(t,p,b,f){
  $("ovt").textContent=t;$("ovp").textContent=p;$("ovb").textContent=b;
  $("ovb").onclick=()=>{$("ov").style.display="none";f()};
  $("ov").style.display="flex";
}
function nb(i){
  const x=i%W,r=[];
  if(i>=W)r.push(i-W);
  if(i<W*(H-1))r.push(i+W);
  if(x>0)r.push(i-1);
  if(x<W-1)r.push(i+1);
  return r;
}
function group(i,board=g){
  const c=board[i],seen=[i];
  for(let q=0;q<seen.length;q++)nb(seen[q]).forEach(j=>{
    const n=board[j];
    if(n&&!seen.includes(j)&&n.k===c.k&&
      (c.k==='p'||(n.t===c.t&&n.s===c.s)))seen.push(j);
  });
  return seen;
}
function capDailyOrders(list){
 const used={2:0,3:0,4:0},caps={2:3,3:2,4:1};
 for(const o of list){let t=o.t;while(t>=2&&used[t]>=caps[t])t--;if(t>=2)used[t]++;if(t!==o.t){o.t=t;if(o.c!==null){o.max=100+60*t;o.wait=Math.min(o.wait,o.max);}}}
 return list;
}
function renderHarvestAlert(){
 const el=$('townGreenhouse'),count=greenhouseBeds.filter(p=>p&&plantAge(p)>=3).length;
 const key=el.dataset.artSeason+':'+count;if(el.dataset.harvestKey===key)return;el.dataset.harvestKey=key;el.dataset.harvestCount=String(count);el.querySelector('.greenhouse-ready')?.remove();
 if(count){const b=document.createElement('span');b.className='greenhouse-ready';b.setAttribute('aria-label',count+' 盆花已成熟，可收成');b.innerHTML='<svg viewBox="0 0 32 40" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3d3431" d="M5 1h22v4h4v26h-4v4h-6v5h-6v-5H5v-4H1V5h4z"/><path fill="#f2ce65" d="M6 4h20v4h2v20h-4v4h-6v4h-1v-4H6v-4H4V8h2z"/><path fill="#fff0b0" d="M7 5h17v3H7z"/><path fill="#81512f" d="M13 9h7v13h-7zM13 25h7v6h-7z"/></svg>';el.appendChild(b);}
}

function mkOrder(gn){
  const mx=Math.max(0,Math.min(4,Math.floor((day-1)/3)));
  const t=mx>0?(Math.random()<.4?mx:rnd(mx)):0;
  const fp=typeof landmarkBonuses==='function'?(landmarkBonuses().fountainPatience||0):0;
  const w=100+60*t+fp,W2=gn?1e9:w;
  return {guest:expandedGameEnabled()?guestForOrder22(forgeGuestSerial22++,false):undefined,c:gn?null:rnd(10),t,max:W2,wait:W2};
}

/* ===== 礦石佇列：第一顆飛走後，後面的往上推 ===== */
const qRects=()=>[...document.querySelectorAll("#q .q")].map(e=>e.getBoundingClientRect());
function animateQ(old){
  [...document.querySelectorAll("#q .q")].forEach((el,k)=>{
    const n=el.getBoundingClientRect(),o=old[k+1];
    const opt={duration:260,delay:130,easing:"cubic-bezier(.2,.8,.25,1)",fill:"backwards"};
    if(o){
      const dx=o.left+o.width/2-n.left-n.width/2,dy=o.top+o.height/2-n.top-n.height/2;
      el.animate([{transform:`translate(${dx}px,${dy}px) scale(${o.width/n.width})`},{transform:"none"}],opt);
    }else{
      el.animate([{transform:"translateY(28px) scale(.4)",opacity:0},{transform:"none",opacity:1}],opt);
    }
  });
}

/* ===== 任務系統 ===== */
const QD={
  mag:{i:"🔮",w:3,ok:()=>sk('mg')>0,
    mk:()=>{const n=1+Math.floor(Math.pow(Math.random(),1.6)*10);return{n,r:100*n}},
    tx:q=>`賣出一把同時包含 ${q.n} 個魔法附魔的武器`,sh:q=>`附魔×${q.n}`,
    tip:"魔法格每放一次物品 +5💰 算 1 個附魔，會隨合成保留。"},
  dia:{i:"💎",w:3,ok:()=>sk('gc')>0,
    mk:()=>{const n=1+Math.floor(Math.pow(Math.random(),1.3)*3);return{n,r:[150,300,550][n-1]}},
    tx:q=>`賣出一把同時鑲有 ${q.n} 顆鑽石的武器`,sh:q=>`鑲鑽×${q.n}`,
    tip:"一把武器最多鑲 3 顆鑽石。"},
  diaT:{i:"💠",w:2,day:true,ok:()=>sk('gc')>0,
    mk:()=>{const n=4+rnd(2);return{n,r:[500,700][n-4]}},
    tx:q=>`在 1 天中，賣出的武器累計鑲有 ${q.n} 顆鑽石`,sh:q=>`累計鑽×${q.n}`,
    tip:"當天賣出的所有武器，鑲嵌的鑽石加總。"},
  multi:{i:"⚡",w:3,ok:()=>true,
    mk:()=>{const n=Math.min(dTot||3,3+rnd(3));return{n,r:[250,450,750][n-3]}},
    tx:q=>`在 1 步內，同時將武器賣給 ${q.n} 位客人`,sh:q=>`一步賣${q.n}位`,
    tip:"放礦石、模具、鑽石算 1 步；賣武器不算步數，先備好武器再連續賣。"},
  gold:{i:"🥇",w:3,day:true,ok:()=>day>=4&&sk('mm')>0,
    mk:()=>{const n=Math.min(dTot||3,3+rnd(3));return{n,r:[300,500,800][n-3]}},
    tx:q=>`在 1 天中，賣出 ${q.n} 把金級以上的武器`,sh:q=>`金級×${q.n}`,
    tip:"金級與秘銀級武器都算。"},
  big:{i:"💰",w:2,ok:()=>true,
    mk:()=>{if(day<=3){const k=day===1?0:rnd(3);return {n:1,x:[30,60,90][k],r:[25,50,75][k]};}const k=rnd(Math.min(4,Math.floor(day/2))+1);return{n:1,x:[120,200,300,450,600][k],r:[100,180,300,500,750][k]}},
    tx:q=>`賣出一把成交價達 ${q.x} 金幣的武器`,sh:q=>`單筆≥${q.x}`,
    tip:"成交價含鑽石、魔法與大商人加成。"},
  spec:{i:"🗡️",w:2,ok:()=>true,
    mk:()=>{const n=2+rnd(2);return{n,c:rnd(10),r:[200,350][n-2]}},
    tx:q=>`賣出 ${q.n} 把${WN[q.c]}`,sh:q=>`${WN[q.c]}×${q.n}`},
  forge2:{i:"🔨",w:2,ok:()=>true,
    mk:()=>{const n=2+rnd(2);return{n,r:[200,450][n-2]}},
    tx:q=>`一次鍛造出 ${q.n} 把武器`,sh:q=>`一鍛${q.n}把`,
    tip:"4 個胚連成一線可同時鍛 2 把，5 個胚可鍛 3 把。"},
  chain:{i:"🔗",w:2,ok:()=>sk('mm')>0,
    mk:()=>{const n=2+rnd(3);return{n,r:[150,300,550][n-2]}},
    tx:q=>`一次操作連鎖合成礦石 ${q.n} 次`,sh:q=>`連鎖×${q.n}`,
    tip:"合成出的礦石又接著合成，算連鎖。"},
  safe:{i:"🛡️",w:1,day:true,ok:()=>true,
    mk:()=>({n:1,r:120}),
    tx:()=>"在 1 天中，沒有客人離開，也沒有取消訂單",sh:()=>"零失誤",
    tip:"每天結算時判定。"}
};
function genQuest(taken){
  let ks=Object.keys(QD).filter(k=>QD[k].ok());
  const fr=ks.filter(k=>!taken.includes(k));if(fr.length)ks=fr;
  let r=Math.random()*ks.reduce((a,k)=>a+QD[k].w,0),t=ks[0];
  for(const k of ks){r-=QD[k].w;if(r<0){t=k;break}}
  return {t,s:'a',p:0,n:1,...QD[t].mk()};
}
function ensureQuests(){
  if(day<1){quests=[];return}
  if(!Array.isArray(quests))quests=[];
  quests=quests.map(q=>q?.s==='a'&&q.t==='gold'&&day<4?null:q);
  for(const q of quests)if(q?.s==='a'&&q.t==='big'&&day<=3&&q.x>90){q.x=day===1?30:60;q.r=day===1?25:50;}
  for(const q of quests)if(q?.s==='a'&&q.t==='multi'&&q.n>dTot){q.n=dTot;q.r=[250,450,750][Math.max(0,dTot-3)];}
  for(const q of quests)if(q?.s==='a'&&q.t==='gold'&&q.n>dTot){q.n=dTot;q.r=[300,500,800][Math.max(0,dTot-3)];}
  const taken=quests.filter(q=>q&&q.s==='a').map(q=>q.t);
  for(let k=0;k<3;k++){
    if(!quests[k]||quests[k].s!=='a'){
      const q=genQuest(taken);quests[k]=q;taken.push(q.t);
    }
  }
}
const qEach=(t,fn)=>quests.forEach(q=>{if(q&&q.s==='a'&&q.t===t)fn(q)});
function toast(h){
  const el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.title="點擊關閉訊息";
  el.innerHTML='<span class="toast-body">'+h+'</span><span class="toast-x" aria-hidden="true">✕</span>';
  let done=false,t1=0,t2=0;
  const dismiss=()=>{if(done)return;done=true;clearTimeout(t1);clearTimeout(t2);el.classList.add("out");t2=setTimeout(()=>el.remove(),260);};
  el.addEventListener("click",dismiss);
  $("toasts").appendChild(el);
  t1=setTimeout(dismiss,3600);
}
function qFinish(q){
  q.s='d';q.p=q.n;qDone++;
  const reward=Math.round(q.r*(1+medalBonuses().questGold));
  coins+=reward;earned+=reward;dEarn+=reward;
  toast("🎉 任務完成："+QD[q.t].tx(q)+"<br>獎勵 +"+reward+" 💰　分數 +"+reward*10);
  bell();saveHi();
}
function qProg(q,p){
  q.p=Math.max(0,Math.min(q.n,p));
  if(q.p>=q.n)qFinish(q);
}
function qOnSale(w,price){
  if(!quests.length)return;
  stepSales++;
  const notes=[],mg=Math.floor((w.m||0)/5),dn=(w.dts||[]).length;
  const bump=(q,p)=>{
    if(p<=q.p)return;
    qProg(q,p);
    if(q.s==='a')notes.push(QD[q.t].sh(q)+" "+q.p+"/"+q.n);
  };
  quests.forEach(q=>{
    if(!q||q.s!=='a')return;
    switch(q.t){
      case'mag':if(mg>=q.n)qProg(q,q.n);break;
      case'dia':if(dn>=q.n)qProg(q,q.n);break;
      case'diaT':if(dn)bump(q,q.p+dn);break;
      case'multi':bump(q,stepSales);break;
      case'gold':if(w.t>=3)bump(q,q.p+1);break;
      case'big':if(price>=q.x)qProg(q,q.n);break;
      case'spec':if(w.c===q.c)bump(q,q.p+1);break;
    }
  });
  if(notes.length)say(forgeMessageText()+" 📋 "+notes.join("、"));
}
function renderQ(){
  const bar=$("qbar"),btn=$("questBtn");
  if(day<1||!quests.length){
    bar.style.display="none";
    if(btn)btn.hidden=true;
    return;
  }
  bar.style.display="flex";
  if(btn){
    const doneCnt=quests.filter(q=>q&&q.s==='d').length;
    btn.hidden=false;
    btn.innerHTML=doneCnt>=quests.length?pxIcon('check')+"任務":pxIcon('quest')+"任務"+(doneCnt?" "+doneCnt+"/"+quests.length:"");
    btn.classList.toggle("is-all-done",doneCnt>=quests.length);
  }
  const pg=q=>q.s==='d'?100:q.s==='x'?0:Math.round(q.p/q.n*100);
  bar.innerHTML=quests.map((q,k)=>{
    const d=QD[q.t];
    return `<div class="qc${q.s==='d'?" d":q.s==='x'?" x":""}"><b>${pxIconFor(d.i)} ${esc(d.sh(q))}</b><small><span>${q.s==='d'?pxIcon('check')+" 完成":q.s==='x'?"已放棄":q.p+"/"+q.n}</span><span>${pxIcon('coin')}${q.r}</span></small><u style="--pg:${pg(q)}%"></u></div>`;
  }).join("");
  $("qS").textContent="累計服務 "+all+" 位客人 · 已完成 "+qDone+" 個任務";
  $("qC").innerHTML=quests.map((q,k)=>{
    const d=QD[q.t];
    return `<div class="qr${q.s==='d'?" d":q.s==='x'?" x":""}">
    <div><b>${pxIconFor(d.i)} 任務 ${k+1}</b>　<span style="color:#ffd77e">${pxIcon('coin')} ${q.r}（分數 +${q.r*10}）</span></div>
    <div>${esc(d.tx(q))}</div>
    ${d.tip?`<small>${esc(d.tip)}</small>`:""}${d.day?"<small>每天重新計算進度</small>":""}
    <div class="qb"><i style="width:${pg(q)}%"></i></div>
    <div class="qa"><span>${q.s==='d'?pxIcon('check')+" 已完成，明天換新任務":q.s==='x'?"已放棄，明天換新任務":"進度 "+q.p+" / "+q.n}</span>${q.s==='a'?`<button data-k="${k}">放棄任務</button>`:""}</div></div>`;
  }).join("");
}
$("qbar").onclick=()=>openP('qP');
$("qC").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  const q=quests[+b.dataset.k];if(!q||q.s!=='a')return;
  confirmBox("放棄這個任務？","放棄後這格任務會在明天換成新任務。","放棄",()=>{q.s='x';render();saveNow()});
};

function render(){
  syncWorkshopLook();syncSeasonMusic();
  renderAvatarBadges();
  const currentSeason=SEASONS[seasonIndex()];
  $("app").dataset.season=currentSeason.id;
  $("srv").title=currentSeason.name+" · 季節第 "+seasonDay()+"/3 天 · "+seasonBenefitText()+(seasonIndex()===2?" 餘燼剩餘 "+autumnForgeCharges+" 次":"");
  if(day===0&&tutStage===1&&dServed>=1)tutSetup2();
  if(day===0&&tutStage===2&&g[17]?.k==='d')tutSetup3();
  if(cheat.m)coins=1e12;
  if(cheat.s)sp=9999;
  if(day===0&&!tutP2&&g.some(x=>x&&(x.k==='p'||x.k==='w')))tutP2=true;

  $("coin").innerHTML=(testRun?pxIcon('test')+" ":pxIcon('coin')+" ")+(sandboxSession?"∞":coins);
  $("ctn").innerHTML=pxIcon('play')+" 繼續遊戲"+(saves.length?"（"+saves.length+"）":"");
  $("ctn").disabled=!saves.length;
  $("lv").innerHTML=pxHearts(lives,3,true);
  $("mu").innerHTML=pxIcon(muted?'sound_off':'sound_on');$("townMute").innerHTML=(sandboxSession?pxIcon(muted?'sound_off':'sound_on')+' 音效':pxIcon(muted?'sound_off':'sound_on'));$("townMute").setAttribute("aria-label",muted?"開啟音效":"關閉音效");
  $("spb").hidden=false;
  $("spb").innerHTML=pxIcon('skill')+"技能";
  if(day===0){
    $("tut").style.display="flex";
    $("tutt").textContent=tutMsg();
  }else $("tut").style.display="none";
  $("sc").innerHTML=pxIcon('star')+" "+score()+" · "+pxIcon('trophy')+" "+hi;
  $("hs").innerHTML=pxIcon('trophy')+" 歷史最高分："+hi;
  $("srv").innerHTML=`<span class="season-info">${pxSeasonIcon(currentSeason.id)}${currentSeason.name}${seasonIndex()===2&&autumnForgeCharges?'<sup class="season-charge">'+pxIcon('flame')+autumnForgeCharges+'</sup>':''}</span><span class="day-info">${day===0?"教學":"第 "+day+" 天"} · 客人 ${dServed}/${dTot}</span>`;
  renderQ();

  if(!drag)clearPrediction();
  if(forgeDeliverPick){
    const picked=forgeDeliverPick.kind==='w'?g[forgeDeliverPick.i]:hand;
    if(!forgeWeaponMatchesAnyOrder(picked))forgeDeliverPick=null;
  }
  const pickedWeapon=forgeDeliverPick?(forgeDeliverPick.kind==='w'?g[forgeDeliverPick.i]:hand):null;
  const readyW=[...g,hand].filter(w=>w?.k==='w'&&!w.protected);
  $("orders").classList.toggle("is-tutorial",day===0);
  $("orders").innerHTML=orders.map((o,k)=>{
    const dl=enter.has(k)?enter.get(k)-Date.now():null;
    if(dl!==null&&dl<=-600)enter.delete(k);
    const an=dl!==null&&dl>-600;
    const matched=readyW.filter(w=>(o.c===null||o.c===w.c)&&w.t>=o.t);
    const matchCls=matched.length?(matched.some(w=>guestPreferenceBonus(w,o,false)>0)?' is-match is-pref-match':' is-match'):'';
    const deliverCls=(pickedWeapon&&forgeWeaponMatchesOrder(pickedWeapon,o))||(!pickedWeapon&&hand?.k==='w'&&forgeWeaponMatchesOrder(hand,o))?' is-deliver-target':'';
    const openOrder=o.c===null;
    const grade=(openOrder?'':'≥')+NM[o.t]+'級';
    const item=openOrder?'道具':WN[o.c];
    const icon=openOrder?workshopAnyOrderIcon(C[o.t]):hex(o.c,C[o.t],"",o.t);
    const recipe=openOrder?'<small>配方不限</small>':COMBO[o.c].split('').map(s=>mold(+s,'','s')).join('');
    const wait=openOrder?'∞':Math.max(0,o.wait);
    return `<div class="od workshop-order${an?' in':''}${matchCls}${deliverCls}"${an?` style="animation-delay:${dl}ms"`:''} data-k="${k}">${workshopOrderContent(o,{wait,grade,item,icon,recipe})}</div>`;
  }).join("")+(()=>{
    /* 補上看不見的空位，讓外框大小固定；客人全部離開後顯示打烊字樣 */
    let h="";
    for(let i=orders.length;i<(day===0?1:3);i++)
      h+='<div class="od odg" aria-hidden="true"></div>';
    return h+(orders.length?"":`<div id="closed">${pxIcon('moon')} 今日已打烊</div>`);
  })();

  const th=day===0?tutHints():{};
  $("grid").innerHTML=g.map((c,i)=>{
    let h="";
    if(c){
      const nw=flyI===i?" land":(fresh===i||pop.has(i))?" new":"";
      if(c.k==='o')
        h=`<div class="t o${nw}${cozyOreClass()}"${cozyOreAttributes(c.t)} style="background-color:${C[c.t]};${cozyOreStyle(c.t)}">${NM[c.t]}${mb(c)}</div>`;
      else if(c.k==='p')
        h=`<div class="t2${nw}">${mold(c.s,C[c.t])}${mb(c)}</div>`;
      else if(c.k==='d')
        h=`<div class="t2 dg${nw}">${gem(c.t)}${mb(c)}</div>`;
      else
        h=`<div class="t2${nw}">${hex(c.c,bands(c),"",c.t,c)}${mb(c)}${c.b?`<span class="bd">💎+${Math.round(c.b*100)}%</span>`:""}</div>`;
    }
    if(!c&&th[i])h=th[i];
    if(shown.has(i))h=shown.get(i);
    else if(hold.has(i)&&h)
      h=`<div style="display:contents;visibility:hidden">${h}</div>`;
    const canDeliver=c?.k==='w'&&!c.protected&&forgeWeaponMatchesAnyOrder(c);
    const isSel=forgeDeliverPick?.kind==='w'&&forgeDeliverPick.i===i;
    return `<div class="c${c&&c.k==='w'?" wc":""}${canDeliver?" is-deliver-ready":""}${isSel?" is-deliver-selected":""}${forgeFlashes.get(i)===c?" forge-complete":""}${magicSet.has(i)?" mg":""}${isOff(i)?" off":""}${leaves.has(i)?" has-leaf":""}${frozen.has(i)?" is-frozen":""}${heat[i]>0?" is-overheated":""}"
      style="${heat[i]>0?workshopHeatStyle(heat[i]):""}${magicSet.has(i)?`animation-delay:-${Date.now()%1400}ms`:""}"
      data-i="${i}" data-piece-kind="${c?.k||'empty'}">${h}${c?.k==='p'?'<span class="piece-stage">'+NM[c.t]+'胚</span>':''}${c?.k==='w'&&!hold.has(i)&&!shown.has(i)?forgeCellLabel(c):''}${seasonCellHTML(i)}${heat[i]>0?`<span class="ht">${heat[i]}</span>`:""}${magicSet.has(i)?`<span class="mgs" style="animation-delay:-${Date.now()%1800}ms">✦</span>`:""}</div>`;
  }).join("");

  renderBlueprintCells();renderElementTiles();if(typeof renderWorkshopMomentumBars==='function')renderWorkshopMomentumBars();if($('greenhouseP').style.display==='flex')renderGreenhousePanel();
  $("tools").innerHTML=`<div class="tl2">模具</div>
    <span class="dm" data-drag="mold">${mold(MQ[0],"","f")}</span>
    <div class="mq">${MQ.slice(1,3).map(m=>mold(m,"","")).join("")}</div>`;
  const pouchSvg='<svg class="workshop-pouch-svg" viewBox="0 0 64 64" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1e1510" d="M22 10h20v6h6v8h6v26h-6v6H16v-6h-6V24h6v-8h6z"/><path fill="#7a4c2a" d="M24 14h16v6h8v28H16V20h8z"/><path fill="#a66c3e" d="M18 22h28v10H18zM26 14h12v4H26z"/><path fill="#54331b" d="M18 32h28v4H18zM18 46h28v4H18z"/><path fill="#e6be62" d="M28 29h8v9h-8z"/><path fill="#fff1b8" d="M30 31h4v3h-4z"/><path fill="#c49458" d="M22 20h4v4h-4zM38 20h4v4h-4z"/></svg>';
  $("handSlot").classList.toggle("is-deliver-ready",!!(hand?.k==='w'&&forgeWeaponMatchesAnyOrder(hand)));
  $("handSlot").classList.toggle("is-deliver-selected",forgeDeliverPick?.kind==='hand');
  $("handSlot").innerHTML=hand!==null?
    '<div class="tl2">手持</div>'+`<span class="dm" data-drag="hand">${hand.k==='bp'?blueprintShapeHTML(hand.id,hand.rot||0):itemH(hand,1)}</span>`
    +'<button class="hand-stow" onclick="stowHand(event)" aria-label="收回手持物品" title="收回">×</button>'
    :'<div class="tl2">道具箱</div><button class="dm hand-bag" onclick="openHandBag()" aria-label="開啟道具箱" title="道具箱">'+pouchSvg+'</button>';

  $("q").innerHTML="<small>接下來</small>"+Q.map((t,k)=>
    `<div class="q${k?"":" first"}${cozyOreClass()}"${cozyOreAttributes(t)} data-step="${k+1}" aria-label="第${k+1}顆：${NM[t]}礦" style="background-color:${C[t]};${cozyOreStyle(t)}">${NM[t]}</div>`
  ).join("");

  const toolItems=[
    {key:'f',icon:'🔥',color:'#c0392b',name:'焚燒工具',price:FIREP,description:'清除一個非武器物件，不能焚燒武器'},
    {key:'u',icon:'⬆️',color:'#2f7de1',name:'礦石升級',price:UPGP,description:'將一顆礦石提升一階'},
    {key:'z',icon:'❄️',color:'#54a4cc',name:'暴風雪',price:BLIZZP,description:'將全盤過熱步數歸零'},
    {key:'l',icon:'🧪',color:'#b94568',name:'生命藥水',price:LIFEP,description:'恢復一顆愛心'}
  ];
  $("shop").innerHTML=
    '<div class="sh">模具<span class="shop-stock">今日剩餘 '+shopRemaining('m')+'/3</span></div>'
    +'<div class="sg">'+[0,1,2].map(m=>'<button class="si" data-m="'+m+'" '+(coins<MPR||!shopRemaining('m')?'disabled':'')+'>'+mold(m,'','f')+'<small>'+TY[m]+'模 '+pxIcon('coin')+MPR+'</small></button>').join('')+'</div>'
    +'<div class="sh">工具<span class="shop-stock">今日剩餘 '+shopRemaining('tool')+'/1</span></div>'
    +'<div class="sg sg-tools">'+toolItems.map(it=>'<button class="si si-tool" data-'+it.key+'="1" '+(coins<it.price||!shopRemaining('tool')?'disabled':'')+'><span class="forge-tool-icon" data-tool="'+it.key+'">'+forgeToolArt(it.key)+'</span><small>'+it.name+' '+pxIcon('coin')+it.price+'</small><span class="tool-desc">'+it.description+'</span></button>').join('')+'</div>'
    +'<div class="sh">礦石<span class="shop-stock">今日剩餘 '+shopRemaining('o')+'/3</span></div>'
    +'<div class="sg sg5">'+[0,1,2,3,4].map(t=>'<button class="si" data-o="'+t+'" '+(coins<OP[t]||!shopRemaining('o')?'disabled':'')+'><div class="q" style="background-color:'+C[t]+'">'+NM[t]+'</div><small>'+pxIcon('coin')+OP[t]+'</small></button>').join('')+'</div>'
    +'<div class="sh">鑽石（每日庫存，各限購一個）</div>'
    +(sk('gc')
      ?'<div class="sg">'+shopD.map((t,k)=>t===null?'<button class="si" disabled>已售完</button>':'<button class="si" data-d="'+k+'" '+(coins<DP[t]?'disabled':'')+'>'+gem(t,'f')+'<small>'+NM[t]+'鑽 '+pxIcon('coin')+DP[t]+'</small></button>').join('')+'</div>'
      :'<div class="shop-locked-note">'+pxIcon('lock')+' 學習訓練所「寶石匠」後開放購買鑽石</div>');

  syncPack();
  $("pack").className=packCap()?"":"all-locked";
  $("pack").innerHTML=`<span class="chest-icon">${pxIcon('chest')}</span><small>${pack.filter(Boolean).length}/${packCap()}</small>`;
  $("chestItems").innerHTML=packHTML();
  $("chestInfo").textContent=packCap()?"點擊武器取到手持欄，再拖到棋盤空格。":"升級武器箱技能後可收納武器（2／4／6 格）。";

  $("skl").innerHTML="<b>目前技能：</b>"+(
    Object.keys(SK).filter(k=>sk(k)).map(k=>SK[k].i+SK[k].n+" Lv"+sk(k)).join("　")||"尚無"
  );
  const grp={};
  bag.forEach(it=>{
    const k=itemKey(it);
    (grp[k]=grp[k]||{it,n:0}).n++;
  });
  $("bagC").innerHTML=Object.entries(grp).map(([k,v])=>
    `<button class="si" data-k="${esc(k)}"><span class="bag-item-art${v.it.k==='ess'?'':' bag-item-large'}">${itemH(v.it)}</span><small>${itemName(v.it)} ×${v.n}</small></button>`
  ).join("")||"<small>道具箱是空的</small>";

  $("lg").innerHTML=[0,1,2,3].map(s=>
    `<span>${mold(s,"","f")} ${s<3?TY[s]:"鑽石"}</span>`
  ).join("");
  $("col").innerHTML=colHTML(best);
  fresh=-1;pop=new Set();flyI=-1;fit();syncWorkshopMergeMasks('forge');
  if($("townP").style.display==="flex")renderTown();
  if(qFlip){const o=qFlip;qFlip=null;animateQ(o)}
}


/* 合成與預覽共用的材料、路徑判定 */
function moldMaterials(i,board=g){
  const ore=j=>board[j]&&board[j].k==='o'?board[j].t:-1;
  for(let t=4;t>=0;t--){
    const seen=new Set(),cells=[];
    nb(i).forEach(j=>{
      if(ore(j)===t&&!seen.has(j)){seen.add(j);cells.push(j)}
    });
    for(let k=0;k<cells.length;k++)nb(cells[k]).forEach(j=>{
      if(j!==i&&ore(j)===t&&!seen.has(j)){seen.add(j);cells.push(j)}
    });
    if(cells.length>=2)return {t,cells};
  }
  return null;
}
function forgePath(i,board=g){
  if(board[i]?.k!=='p')return null;
  const gr=group(i,board);
  if(gr.length<3)return null;
  if(gr.length===4)return workshopFour(gr,i);
  for(let n=gr.length;n>=3;n--){
    const path=workshopChain(gr.slice(0,n));if(path)return path;
  }
  return null;
}

function place(i,s2){
  if(day===0&&tutStage===2&&i!==17){say('請把鑽石模具放在棋盤中央的提示格。');return false;}
  if(cellBlock(i)){say(cellBlock(i));return false;}
  const mat=moldMaterials(i);
  if(!mat){say("模具要放在兩顆相鄰同階礦石的旁邊");return}
  const t=mat.t;
  const mm=mat.cells.reduce((a,j)=>a+(g[j].m||0),0)+(magicSet.has(i)?5:0);
  const oreFrom=expandedGameEnabled()?mat.cells.map(j=>({i:j,h:oreH(g[j].t,'',g[j].m||0),key:workshopItemKey(g[j])})):null;mat.cells.forEach(j=>g[j]=null);
  const s=s2!==undefined?s2:MQ.shift();
  if(s2===undefined&&MQ.length<3)MQ.push(rollM());
  g[i]=s===3?{k:'d',t,m:mm}:{k:'p',t,s,m:mm};
  tool=-1;fresh=i;
  say((mat.cells.length>2?"一次消耗了 "+mat.cells.length+" 顆礦石！":"")
    +(magicSet.has(i)?" ✨ 附魔 +1 層（額外售價 +5 金幣）":""));
  if(expandedGameEnabled()){const ev={step:0,tg:i,from:oreFrom,to:[i],res:{[i]:workshopPieceHTML(g[i])},keys:{[i]:workshopItemKey(g[i])}};fx.push(ev);const begin=fx.length;if(s!==3)forge(i);fx.slice(begin).forEach(e=>e.step++);}else if(s!==3)forge(i);
  return true;
}
function mergeGroup(i,lvl=0){
 const plan=workshopMaterialPlan(i,g);if(!plan)return [];const source=new Map(plan.cells.map(j=>[j,{...g[j]}]));plan.cells.forEach(j=>g[j]=null);
 for(const batch of plan.groups){const magic=batch.cells.reduce((n,j)=>n+(source.get(j).m||0),0),w={k:'o',t:batch.tier,m:magic};g[batch.target]=w;
  fx.push({step:lvl,tg:batch.target,from:batch.cells.map(j=>({i:j,h:oreH(source.get(j).t,'',source.get(j).m||0),key:workshopItemKey(source.get(j))})),to:[batch.target],res:{[batch.target]:oreH(w.t,'',w.m)},keys:{[batch.target]:workshopItemKey(w)}});
 }return plan.groups.map(b=>b.target);
}
function auto(i,l0=0){
  if(!sk('mm'))return;
  let up=0,q=[[i,l0]];
  while(q.length){
    const [p,l]=q.shift();
    if(!g[p]||g[p].k!=='o'||g[p].t>=4)continue;
    const r=mergeGroup(p,l);
    if(r.length){up++;q.push(...r.map(x=>[x,l+1]))}
  }
  if(up){
    say(up>1?"連鎖升階 ×"+up+"！":"自動合成升階！");
    if(up>=2&&typeof triggerChainComboFX==='function'){triggerChainComboFX('grid',up,'⚡ CHAIN ×'+up+' 連鎖升階');addWorkshopFever('forge',12*up);}
    qEach('chain',q=>{if(up>=q.n)qProg(q,q.n)});
  }
}
function merge(i){
  const c=g[i];
  if(c.k==='o'&&c.t>=4){say("已是最高階礦石");return}
  const gr=group(i);
  if(gr.length<3){say("需要三個以上相連的同類");return}
  if(c.k==='o'){
    if(!sk('mm'))say("需要「合成大師」技能才能合成礦石");
    else auto(i);
    return;
  }
  if(!forge(i))say("胚需要排成直線或彎線才能合成");
}
function forge(i){
  const path=forgePath(i);
  if(!path)return false;
  const n=path.length,tris=[];
  for(let k=0;k<n-2;k++)tris.push(path.slice(k,k+3));
  const source=new Map(path.map(j=>[j,{...g[j]}]));
  const spots=workshopRecipeWindows(path,i).map(b=>b.target);
  const info=tris.map(t=>({
    w:COMBO.indexOf(t.map(j=>g[j].s).sort().join("")),
    wt:Math.floor(t.reduce((s,j)=>s+g[j].t,0)/3),
    cells:t,
    cs:t.map(j=>g[j].t).sort((x,y)=>y-x),
    parts:t.map(j=>({s:g[j].s,t:g[j].t})),
    mm:t.reduce((a,j)=>a+(g[j].m||0),0)
  }));
  const cb=typeof contractBonuses==='function'?contractBonuses():{};
  const hadHotNeighbor=info.map(f=>f.cells.some(j=>nb(j).some(n=>!path.includes(n)&&heat[n]>0)));
  const pt=path.map(j=>g[j].t);
  path.forEach(j=>{g[j]=null;heat[j]=hotSteps();justHeated.add(j)});
  const msgs=[];
  info.forEach((f,k)=>{
    let b=0,dm=0;const dts=[];
    [...new Set(f.cells.flatMap(nb))]
      .filter(j=>g[j]&&g[j].k==='d')
      .slice(0,3).forEach(j=>{
        b+=.3*(g[j].t+1);dm+=g[j].m||0;
        dts.push(g[j].t);g[j]=null;heat[j]=0;justHeated.delete(j);
      });
    const emberM=(cb.emberTemper&&hadHotNeighbor[k])?10:0;
    g[spots[k]]={k:'w',t:f.wt,c:f.w,b,cs:f.cs,parts:f.parts,m:f.mm+dm+emberM,dts,statVersion:1,...(info.length>=2?{chainBonus:true}:{})};
    const wo=applyWeaponElement(g[spots[k]],spots[k]);recordWeaponCraft(wo);
    if(cb.forgeCraftGold){coins+=cb.forgeCraftGold;earned+=cb.forgeCraftGold;dEarn+=cb.forgeCraftGold;}
    const ev={step:0,tg:spots[k],from:f.cells.map(j=>({i:j,h:workshopPieceHTML(source.get(j)),key:workshopItemKey(source.get(j))})),to:[spots[k]],res:{[spots[k]]:workshopItemHTML(wo)},keys:{[spots[k]]:workshopItemKey(wo)},forged:[]};fx.push(ev);
    const emberGold=consumeAutumnForgeReward();if(emberGold)toast("🍂 落葉餘燼：鍛造獎金 +100 金幣（不計分）");
    (ev.forged||(ev.forged=[])).push({w:wo,i:spots[k]});
    if(day>0&&!testRun)rememberWeapon(wo);
    if(rankOf(wo)>rankOf(best[f.w]))
      best[f.w]={t:wo.t,cs:wo.cs,parts:wo.parts,b:wo.b,dts:wo.dts,m:wo.m,element:wo.element,stars:wo.stars,starXp:wo.starXp,statVersion:1};
    qOnForgeStats(wo);

    msgs.push(NM[f.wt]+"級"+WN[f.w]+"（"+materialNote(wo)+"）"+(b?"（💎+"+Math.round(b*100)+"%）":"")+(emberM?"（🔥淬火+2層）":""));
  });
  if(typeof addWorkshopFever==='function'){
    addWorkshopFever('forge',16*info.length+(info.length>=2&&cb.twinCraft?20:0));
    if(info.length>=2)triggerChainComboFX('grid',info.length,'🔥 CHAIN ×'+info.length+' 連續鍛造！');
  }
  say("鍛造出 "+msgs.join("、")+"！");
  qEach('forge2',q=>{if(info.length>=q.n)qProg(q,q.n)});
  burnLeaves();
  const free=path.filter(j=>!spots.includes(j));
  if(free.length){
    const r=free[rnd(free.length)];
    const pr=sk('mm')>=3?.5:sk('mm')===2?.25:0;
    const dt=Math.random()<pr?pt[rnd(pt.length)]:0;
    g[r]={k:'o',t:dt};
    auto(r,1);
  }
  saveHi();
  return true;
}

function removeOrder(k){
  const card=document.querySelector('.od[data-k="'+k+'"]');
  const r=card&&card.getBoundingClientRect(),gh=card&&card.cloneNode(true);
  dServed++;
  if(dLeft>0){
    orders[k]=dq.shift();dLeft--;
    enter.set(k,Date.now()+600);gameTimeout(bell,600);
  }else{
    orders.splice(k,1);exitMs=900;
  }
  if(gh)leave(gh,r);
}
function checkWait(){
  let n=0;
  for(let k=orders.length-1;k>=0;k--){
    if(orders[k].wait<=0){removeOrder(k);n++}
  }
  if(n){qEach('safe',q=>q.failed=true);lives-=n;say("客人等太久離開了！生命 -"+n)}
}
function gameOver(why){active=false;cancelKitchenDrag();clearKitchenIngredientFlights();clearKitchenDepartures();$("kitchenP").hidden=true;$("kitchenModal").hidden=true;
  stopExpeditionPlayback();$("expeditionP").style.display="none";$("weaponStatsP").style.display="none";
  $("townP").style.display="none";
  saveHi();removeSave(runId);
  if(day===0){
    ov("格子滿了","教學卡住了，重新試一次吧！","重做教學",()=>start("tut"));
    return;
  }
  ov("遊戲結束",why+"第 "+day+" 天，累計分數 "+score()+"。服務 "+all+" 位客人、完成 "+qDone+" 個任務。歷史最高 "+hi+"。"+rec(),"再來一局",beginNewCharacter);
}
function cancelOrder(k){
  if(!orders[k])return;
  qEach('safe',q=>q.failed=true);lives--;say("已取消訂單，生命 -1");removeOrder(k);render();
  const T=exitMs;exitMs=0;
  gameTimeout(()=>{
    if(lives<=0)gameOver("生命用完了。");
    else if(!orders.length)endDay();
  },T);
}
function dropGem(t){
  const em=[];
  g.forEach((x,j)=>{if(!x&&heat[j]<=0&&!cellBlock(j))em.push(j)});
  if(!em.length)return;
  const j=em[rnd(em.length)];
  g[j]={k:'d',t,m:0};fresh=j;
  say(forgeMessageText()+" 💎 掉落一顆"+NM[t]+"鑽！");
}
function sellW(c,k,clear){
  if(c?.protected){toast('這把武器已受保護，請先取消保護');return false;}const o=orders[k];
  if(o.c!==null&&o.c!==c.c){say("這位客人要的是"+WN[o.c]);return false}
  if(c.t<o.t){say("品質不夠，這位客人需要"+NM[o.t]+"級以上");return false}
  const mg=c.m||0,p=salePrice(c,o);
  coins+=p;earned+=p;dEarn+=p;dMagic+=mg*10;
  clear();all++;dSold++;saveHi();
  const magicGold=mg?p-salePrice({...c,m:0},o):0;
  say("成交！+"+p+" 金幣"+(mg?"（附魔 "+weaponStats(c).stacks+" 層 · 額外金幣 +"+magicGold+"）":"")
    +(sk("mc")?"，大商人 +"+10*sk("mc")+"%":"")+seasonSaleNote(c)+(guestPreferenceBonus(c,o,false)?'，喜好 +10%':''));
  qOnSale(c,p);recordFestival('weapon',c);
  if(typeof addWorkshopFever==='function')addWorkshopFever('forge',18+(contractBonuses().saleFever||0));
  if(c.dts&&c.dts.length&&sk('gc')>=2&&Math.random()<.25)
    dropGem(sk('gc')>=3?Math.max(...c.dts):0);
  removeOrder(k);
  return true;
}
const sellTo=(i,k)=>sellW(g[i],k,()=>{g[i]=null});
function over(){
  if(legendProjects.length)return false;
  if(!g.every((c,i)=>c||heat[i]>0||isOff(i)||cellBlock(i)))return false;
  // 有可用的暴風雪（或買得起）時，保留解除過熱死局的機會。
  if(heat.some((h,i)=>h>0&&!g[i]&&!cellBlock(i))&&
    ((hand&&hand.k==='z')||bag.some(it=>it.k==='z')||(coins>=BLIZZP&&shopRemaining('tool')>0)))return false;
  if(pack.some(w=>w&&sellable(w)))return false;
  return !g.some((c,i)=>c&&(
    c.k==='w'?(sellable(c)||pack.includes(null))
    :c.k==='d'?false
    :c.k==='o'&&!sk('mm')?false
    :!(c.k==='o'&&c.t>=4)&&group(i).length>=3
  ));
}

const TOWN_SEASONS=[
 {sky:'#bad9dc',ground:'#6f914f',road:'#d5c18c',tree:'#426b41',light:'#8fba60',roof:'#7b586d',snow:false},
 {sky:'#91d6e9',ground:'#e7d39c',road:'#d3b77c',tree:'#346642',light:'#83ae52',roof:'#9b654a',snow:false},
 {sky:'#d8c6ae',ground:'#998049',road:'#d9b77f',tree:'#974e36',light:'#e6a34e',roof:'#85554e',snow:false},
 {sky:'#afc9dc',ground:'#d1e2e6',road:'#a6bbc7',tree:'#506d75',light:'#8faeb0',roof:'#637b91',snow:true}
];
function townChimney(){
 const puffs=Array.from({length:4},(_,i)=>`<g class="forge-smoke" style="--smoke-delay:-${i*1.3}s"><path fill="#ccd7d1" d="M142-1v-5h-4v-7h4v-4h11v4h5v8h-5v4z"/><path fill="#ecedda" opacity=".65" d="M142-12h5v-3h6v5h-5v5h-6z"/></g>`).join('');
 return `<g><path fill="#343f49" d="M140 4h19v60l-19-3z"/><path fill="#69777d" d="M140 4h6v55h-6z"/><path fill="#9b9f93" d="M137 2h25v8h-25z"/><path stroke="#3d4b52" stroke-width="2" d="M141 18h17M141 29h17M141 40h17M141 51h17M149 10v8M149 29v11"/>${puffs}<path fill="#263a43" d="M140 1h18v3h-18z"/><path fill="#bac0ad" d="M137 1h25v2h-25z"/></g>`;
}
function townClouds(){
 return [22,44,69].map((y,i)=>`<g class="town-cloud" style="--cloud-time:${78+i*23}s;--cloud-delay:-${[18,67,42][i]}s" opacity="${[.86,.6,.4][i]}"><g transform="translate(0 ${y}) scale(${[1,.8,.6][i]})"><path fill="#e5e9d6" d="M0 11h8V5h13V0h18v5h15v5h10v8H0z"/><path fill="#fff2d6" d="M8 10h14V4h15v5h15v5H8z"/><path fill="#cbd6cc" d="M4 17h56v3H4z"/></g></g>`).join('');
}
let townBirdTimer=null;
function scheduleTownBirds(){
 if(lowEffects)return;
 if(townBirdTimer!==null)return;
 townBirdTimer=gameTimeout(()=>{
  townBirdTimer=null;if($('townP').style.display!=='flex')return;if(townMotionPaused){scheduleTownBirds();return;}
  const flock=document.createElement('div'),count=2+rnd(3),duration=7+rnd(4),reverse=Math.random()<.5;
  flock.className='town-bird-flight'+(reverse?' reverse':'');flock.style.setProperty('--bird-time',duration+'s');flock.style.top=(6+rnd(16))+'%';
  flock.innerHTML='<svg viewBox="0 0 80 42" shape-rendering="crispEdges">'+Array.from({length:count},(_,i)=>`<g transform="translate(${i*19} ${[13,4,22,11][i]})"><g class="town-bird-wings" style="animation-delay:-${i*.14}s"><path fill="#354a59" d="M0 0h4v2h3v3h3V2h3V0h4v3h-3v3h-3v3H6V6H3V3H0z"/><path fill="#e1dac2" d="M7 6h3v2H7z"/></g></g>`).join('')+'</svg>';
  $('townBirds').appendChild(flock);gameTimeout(()=>flock.remove(),duration*1000+100);scheduleTownBirds();
 },9000+rnd(15000));
}
function townExpeditionSign(){
 return `<span class="town-expedition-sign"><svg viewBox="0 0 180 46" aria-hidden="true" shape-rendering="crispEdges"><path fill="#263238" d="M7 11h166v5h5v23h-5v5H7v-5H2V16h5z"/><path fill="#ba9552" d="M9 13h162v5h4v18h-4v5H9v-5H5V18h4z"/><path fill="#694b35" d="M12 17h156v19H12z"/><path fill="#865e3b" d="M15 19h150v5H15z"/><path stroke="#a87945" d="M15 28h148M16 34h146"/><path fill="#e5ca82" d="M12 17h4v4h-4zM164 17h4v4h-4zM12 32h4v4h-4zM164 32h4v4h-4z"/><path fill="#2c3b48" stroke="#d6b36a" d="M25 15h21v16l-10 8-11-8z"/><path stroke="#e6e3c8" stroke-width="2" d="M29 19l14 14M43 19L29 33"/><path stroke="#c9a35b" stroke-width="2" d="M27 28l7-7M38 21l7 7"/><text x="106" y="33" text-anchor="middle" font-size="20" font-weight="900" font-family="sans-serif" fill="#fff0bf" style="paint-order:stroke;stroke:#2a3030;stroke-width:2px">遠征</text></svg></span>`;
}

let townMotionPaused=false;
function renderCachedTownHouse(id,kind,label,p,season){
 const el=$(id),artKey=expandedGameEnabled()?season+':studio15':season;el.setAttribute('aria-label',label);
 if(el.dataset.artSeason!==artKey){el.innerHTML=townHouse(kind,p)+(kind==='training'?'<span class="town-counter">'+townSkillStar()+'</span>':'');el.dataset.artSeason=artKey;el.dataset.points=String(sp+(kitchen?.sp||0));}
 else if(kind==='training'&&el.dataset.points!==String(sp+(kitchen?.sp||0))){el.querySelector('.town-counter').innerHTML=townSkillStar();el.dataset.points=String(sp+(kitchen?.sp||0));}
}
function townGreenhouseArt(p,si=townVisualSeason()){const art=public_townGreenhouseArt(p,si);if(!expandedGameEnabled())return art;return art.replace(/<g fill="#826649" stroke="#4d5a46"[\s\S]*?<\/g><path fill="[^"]*" d="M19 142[^"]*"\/>/,'').replace('<svg ','<svg data-building-identity="glasshouse" ').replace('</svg>','<g data-roof-vent="open"><path fill="#4b746b" stroke="#c8b77f" stroke-width="2" d="M84 49l14-14 25 6-14 15z"/><path fill="#b7d9c2" d="M89 48l10-10 18 5-10 10z"/><path fill="#e6edcc" d="M92 46l8-7 5 2-8 7z"/><path stroke="#789a80" stroke-width="2" d="M84 49v7M109 56v7"/></g></svg>');}
function public_townGreenhouseArt(p,si=townVisualSeason()){
 const snow=p.snow,frame='#b2a16d',light='#e1d4a0',dark='#3c5d55',glass=snow?'#7babb8':'#8ebdb4',glint=snow?'#e0f6ee':'#c9e7d2',leaf=si===2?'#bd9b54':'#659b65',flower=['#e9b1c0','#e6d489','#dcac6d','#c3e3e1'][si];
 const pts=a=>a.map(p=>p.map(Math.round).join(',')).join(' '),A=[13,76],B=[65,22],C=[160,45],D=[119,103],at=(u,v)=>[A[0]*(1-u)*(1-v)+B[0]*u*(1-v)+C[0]*u*v+D[0]*(1-u)*v,A[1]*(1-u)*(1-v)+B[1]*u*(1-v)+C[1]*u*v+D[1]*(1-u)*v];
 let roof='';for(let r=0;r<5;r++)for(let k=0;k<5;k++){const u=r/5,v=k/5;roof+='<polygon points="'+pts([at(u,v),at(u+.2,v),at(u+.2,v+.2),at(u,v+.2)])+'" fill="'+[(r+k)%3?'#8fbfb7':'#b5d6c4',glass][(r+k)%2]+'" stroke="'+frame+'" stroke-width="2"/>';if((r+k)%3===0)roof+='<path d="M'+pts([at(u+.03,v+.025),at(u+.03,v+.16)]).replace(' ','L')+'" stroke="'+glint+'" stroke-width="2"/>';}
 let frontFrames='';for(let x=27;x<=112;x+=22){const y=86+(x-24)*.24;frontFrames+='<path stroke="'+frame+'" stroke-width="3" d="M'+x+' '+y+'v55"/><path stroke="'+light+'" d="M'+(x+1)+' '+(y+1)+'v52"/>';}
 let sideFrames='';for(let x=128;x<180;x+=16){const y=104-(x-121)*.26;sideFrames+='<path stroke="'+frame+'" stroke-width="3" d="M'+x+' '+y+'v52"/>';}
 const plant=(x,y,n)=>'<g transform="translate('+x+' '+y+')"><path fill="#826346" d="M-6-1H6v9H-6z"/><path fill="#bf9b65" d="M-7-2H7v3H-7z"/><path stroke="#4e7652" stroke-width="2" d="M0-2v-22M0-10l-8-8M0-8l9-12"/><path fill="'+leaf+'" d="M-10-21h7v8h-7zM4-24h8v7H4zM-3-30h7v10h-7z"/><path fill="'+flower+'" d="M-2-'+(32+n)+'h5v5h-5z"/></g>';
 return '<svg viewBox="0 -28 192 212" data-greenhouse-depth="2" aria-hidden="true" shape-rendering="crispEdges"><defs><clipPath id="gh-roof-depth"><polygon points="'+pts([A,B,C,D])+'"/></clipPath><clipPath id="gh-front-depth"><path d="M24 85l91 22v58l-91-22z"/></clipPath><clipPath id="gh-side-depth"><path d="M121 106l57-15v58l-57 16z"/></clipPath></defs><g transform="translate(192 0) scale(-1 1)"><path fill="#243b30" opacity=".28" d="M8 147l112 31 69-24v9l-69 25L8 157z"/><path fill="#626d60" d="M16 142l103 27 66-22v12l-66 24-103-28z"/><path fill="#bcb492" d="M16 142l103 27 66-22-8-4-58 19-96-25z"/><path fill="#435a52" d="M119 169l66-22v12l-66 24z"/><path fill="'+dark+'" stroke="#324c46" stroke-width="3" d="M20 77l98 22 64-15v69l-64 19-98-25z"/><path fill="'+glass+'" d="M24 85l91 22v58l-91-22z"/><path fill="#648f8c" d="M121 106l57-15v58l-57 16z"/><g clip-path="url(#gh-front-depth)"><path fill="#729e8c" d="M24 128l92 23v20l-92-22z"/>'+plant(39,137,1)+plant(61,143,3)+plant(101,154,0)+'<path stroke="'+glint+'" stroke-width="4" opacity=".7" d="M29 116l20-19M35 124l29-25M82 149l26-25"/><path fill="#daf1d4" opacity=".2" d="M26 88l24 6v52l-24-6z"/></g><g clip-path="url(#gh-side-depth)">'+plant(135,151,2)+plant(164,143,1)+'<path stroke="#b7d9cc" stroke-width="3" opacity=".5" d="M128 136l17-20M153 136l18-19"/></g>'+frontFrames+sideFrames+'<path stroke="'+frame+'" stroke-width="3" fill="none" d="M24 113l91 23M121 132l57-15M24 141l91 23 63-18"/><path stroke="'+light+'" fill="none" d="M25 110l89 22M123 128l53-14"/><path fill="#719c96" stroke="'+frame+'" stroke-width="3" d="M77 124l24 6v35l-24-6z"/><path fill="'+glint+'" opacity=".6" d="M80 130l8 2v16l-8-2z"/><path stroke="'+light+'" stroke-width="2" d="M89 128v31M78 149l22 5"/><path fill="#6d6044" d="M95 147h3v4h-3z"/><path fill="#7da9a2" stroke="'+dark+'" stroke-width="3" d="M118 101l42-56 27 42z"/><path stroke="'+frame+'" stroke-width="3" fill="none" d="M160 47v43M140 73l36 9M149 61l27 23"/><path stroke="'+glint+'" d="M158 54l-15 21"/><polygon points="'+pts([A,B,C,D])+'" fill="'+dark+'" stroke="#38534b" stroke-width="5"/><g clip-path="url(#gh-roof-depth)">'+roof+'</g><path fill="'+light+'" d="M61 21l5-3 95 24 3 4-4 3-95-24z"/><path fill="'+dark+'" d="M10 75l109 27v6L10 81zM119 102l42-58 4 3-44 61z"/><path fill="'+light+'" d="M13 75l104 26v2L13 77z"/><path fill="#68867a" d="M74 161l29 7 7 5-32-7z"/><path fill="#cfc49b" d="M77 159l24 6v3l-24-6z"/>'+(snow?'<path fill="#eef8ed" d="M13 76l52-54 95 23-5 6-90-22-45 48zM20 139l99 25 61-17v6l-61 18-99-25zM45 67l14-15 18 4-7 8-16-1-5 7zM104 96l9-10 15 4-9 13-11-3z"/>':'')+townHouseSign('greenhouse')+'<g fill="#826649" stroke="#4d5a46" stroke-width="2"><path d="M17 148h12v14H17zM168 152h12v15h-12z"/></g><path fill="'+leaf+'" d="M19 142h7v8h-7zM170 145h8v9h-8z"/></g></svg>';
}
function renderGreenhouse(p,season){
 const el=$('townGreenhouse'),key=season+':depth2'+(expandedGameEnabled()?':studio15':'');if(el.dataset.greenhouseArt===key)return;el.dataset.greenhouseArt=key;el.dataset.artSeason=season;el.dataset.harvestKey='';el.innerHTML=townGreenhouseArt(p,Math.max(0,DECOR_SEASONS.indexOf(season)));
}/* ==========================================================================
   Global Benefit Pet System (5 Pets, Lv 1-5, Town Walking & Pet House)
   ========================================================================== */

const PET_DEFS=[
 {id:'cat',name:'鍛爐貓',role:'冶煉夥伴',cost:0,initial:true,
  skill:'火候加持：冶煉過熱格出現時，免費為最熱 1 格（Lv3+ 為 2 格）降溫 1 階。',
  desc:'冶煉武器售價 +3/5/7/9/12% · 鍛造狂熱充能 +4/8/12/16/20%',
  effects:{forgeSale:[.03,.05,.07,.09,.12],forgeFever:[.04,.08,.12,.16,.20]}},
 {id:'dog',name:'牧羊犬',role:'護衛與商隊夥伴',cost:0,initial:true,
  skill:'堅盾守護：遠征開場賦予 +12% 最大生命護盾。',
  desc:'遠征防禦 +3/5/7/10/13% · 商隊收益 +3/5/7/9/12%',
  effects:{expDef:[.03,.05,.07,.10,.13],trade:[.03,.05,.07,.09,.12]}},
 {id:'owl',name:'秘法貓頭鷹',role:'溪畔與餐廳夥伴',cost:260,initial:false,
  skill:'星夜尋蹤：派遣尋寶帶回稀有元素花種與溪畔金幣。',
  desc:'釣魚稀有率 +4/7/10/13/16% · 餐廳售價 +3/5/7/9/12%',
  effects:{fishRare:[.04,.07,.10,.13,.16],kitchenSale:[.03,.05,.07,.09,.12]}},
 {id:'fox',name:'熔岩小狐',role:'戰鬥與附魔夥伴',cost:360,initial:false,
  skill:'炎牙助陣：遠征開場發動火焰連擊，造成大量額外傷害。',
  desc:'遠征攻擊 +3/5/7/10/13% · 附魔額外金幣 +1/2/3/4/5',
  effects:{expAtk:[.03,.05,.07,.10,.13],enchantGold:[1,2,3,4,5]}},
 {id:'rabbit',name:'溫室兔',role:'料理與保鮮夥伴',cost:320,initial:false,
  skill:'保鮮露珠：餐廳有完成料理時，全盤料理保鮮 +3 步（Lv3+ 為 +5 步）。',
  desc:'料理保鮮 +2/4/6/8/10 步 · 餐廳狂熱充能 +4/8/12/16/20%',
  effects:{kitchenFresh:[2,4,6,8,10],kitchenFever:[.04,.08,.12,.16,.20]}}
];
const PET_XP_REQ=[0,100,160,240,340];

function freshPetsState(){
 return {day:0,giftCount:0,leadPet:'cat',errandDay:0,owned:{cat:{lv:1,xp:0,petDay:0,mood:80},dog:{lv:1,xp:0,petDay:0,mood:80}}};
}

function ensurePetsState(){
 if(day<1)return freshPetsState();
 const m=ensureWorkshopMomentum();
 if(!m.pets||typeof m.pets!=='object')m.pets=freshPetsState();
 const p=m.pets;
 if(!p.owned||typeof p.owned!=='object')p.owned={};
 for(const def of PET_DEFS){
  if(def.initial&&!p.owned[def.id])p.owned[def.id]={lv:1,xp:0,petDay:0,mood:80};
  if(p.owned[def.id]){
   const st=p.owned[def.id];
   st.lv=Math.max(1,Math.min(5,Math.floor(Number(st.lv)||1)));
   st.xp=Math.max(0,Math.floor(Number(st.xp)||0));
   st.petDay=Math.max(0,Math.floor(Number(st.petDay)||0));
   st.mood=Number.isFinite(Number(st.mood))?Math.max(0,Math.min(100,Math.floor(Number(st.mood)))):80;
  }
 }
 if(!p.leadPet||!p.owned[p.leadPet])p.leadPet='cat';
 p.errandDay=Math.max(0,Math.floor(Number(p.errandDay)||0));
 if(p.day!==day){p.day=day;p.giftCount=0;}
 p.giftCount=Math.max(0,Math.floor(Number(p.giftCount)||0));
 return p;
}

function petFeedCost(lv){return 80+40*(Math.max(1,lv)-1);}
function petNextXp(lv){return lv>=5?0:(PET_XP_REQ[lv]||340);}
function petMoodLabel(mood=80){return mood>=85?'🌟 興高采烈':mood>=60?'💛 親暱撒嬌':'😊 精神飽滿';}

function petBonuses(){
 const out={forgeSale:0,forgeFever:0,expDef:0,trade:0,fishRare:0,kitchenSale:0,expAtk:0,enchantGold:0,kitchenFresh:0,kitchenFever:0};
 if(!sandboxSession||day<1)return out;
 const p=ensurePetsState();
 for(const def of PET_DEFS){
  const st=p.owned[def.id];if(!st)continue;
  const idx=Math.max(0,Math.min(4,st.lv-1));
  const leadMult=p.leadPet===def.id?1.25:1;
  for(const [k,arr] of Object.entries(def.effects)){
   const val=(arr[idx]||0)*leadMult;
   out[k]+=Number.isInteger(arr[idx])?Math.round(val):Math.round(val*10000)/10000;
  }
 }
 return out;
}
function setLeadPet(id){
 if(!sandboxSession||day<1)return false;
 const p=ensurePetsState(),def=PET_DEFS.find(x=>x.id===id);
 if(!def||!p.owned[id])return false;
 p.leadPet=id;
 workshopToolSound('clean');
 if(typeof hapticPulse==='function')hapticPulse(10);
 toast('⭐ 已將「'+def.name+'」設為隨行夥伴（全局加成 +25%）！');
 renderPetHouse();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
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

function feedPet(id,tier='daily'){
 if(day<1)return false;
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def)return false;
 const isSpecial=tier==='special';
 if(st.lv>=5&&!isSpecial)return false;
 const baseCost=petFeedCost(st.lv),cost=isSpecial?baseCost*2:baseCost;
 if(!sandboxSession&&coins<cost){toast('金幣不足 '+cost+'，無法餵食「'+def.name+'」。');return false;}
 if(!sandboxSession)coins-=cost;
 const xpGain=isSpecial?115:50;
 st.mood=isSpecial?100:Math.min(100,(st.mood||80)+15);
 const leveled=petGrantXp(id,xpGain);
 if(!leveled)workshopToolSound('clean');
 if(typeof hapticPulse==='function')hapticPulse(isSpecial?20:10);
 toast((isSpecial?'✨ 星露特調 ':'🍖 日常點心 ')+'餵食 '+def.name+'（+'+xpGain+' XP · 心情 '+st.mood+'）'+(leveled?' · 升級了！':''));
 renderPetHouse();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function dispatchPetErrand(id){
 if(!sandboxSession||day<1)return false;
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def||p.errandDay===day){toast('今日寵物派遣尋寶已完成，明天再派吧！');return false;}
 p.errandDay=day;
 st.mood=Math.min(100,(st.mood||80)+10);
 let loot='';
 if(id==='cat'){bag.push({k:'u'});coins+=40;loot='礦石升級＋💰40';}
 else if(id==='dog'){coins+=120;loot='商隊金幣 💰120';}
 else if(id==='owl'){const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;coins+=50;loot=ELEMENTS[e].name+'花種＋💰50';}
 else if(id==='fox'){const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];bag.push({k:'ess',element:e});coins+=40;loot=ELEMENTS[e].name+'精華＋💰40';}
 else{if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'spice',spice:'herb'});addWorkshopFever('kitchen',25);loot='香草調味包＋餐廳狂熱 +25%';}
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse([18,35,24]);
 if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('decorPetShopBody'));
 toast('🧭 '+def.name+' 尋寶歸來！帶回 '+loot+'！');
 renderPetHouse();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function petTownInteract(id,forceGift=false){
 const p=ensurePetsState(),st=p.owned[id],def=PET_DEFS.find(x=>x.id===id);
 if(!st||!def)return null;
 let xpGain=0,giftText='';
 if(day>0&&st.petDay!==day){
  st.petDay=day;
  st.mood=Math.min(100,(st.mood||80)+20);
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
 const p=ensurePetsState(),pb=petBonuses(),leadDef=PET_DEFS.find(d=>d.id===p.leadPet)||PET_DEFS[0],leadSt=p.owned[leadDef.id]||{lv:1,xp:0,mood:80};
 const leadReq=petNextXp(leadSt.lv),leadPct=leadSt.lv>=5?100:Math.min(100,Math.round((leadSt.xp||0)/leadReq*100));
 const sprite=id=>'<span class="pet-gait">'+(typeof petCozySVG==='function'?petCozySVG(id):petArt(id))+'</span>';
 const leadBanner='<div class="pet-lead-banner">'
  +'<div class="pet-avatar-box">'+sprite(leadDef.id)+'</div>'
  +'<div class="pet-lead-copy"><div class="pet-lead-head"><span class="pet-lead-tag">'+pxIcon('star')+' 隨行夥伴 +25%</span><b>'+leadDef.name+'</b> <span class="pet-lv-pill">Lv '+leadSt.lv+'</span> <span class="pet-mood-pill">'+petMoodLabel(leadSt.mood)+'</span></div>'
  +'<small>'+petEffectSummary(leadDef,leadSt.lv)+'</small>'
  +'<div class="pet-xp-bar"><i style="width:'+leadPct+'%"></i><span>'+(leadSt.lv>=5?'MAX 滿級':'XP '+(leadSt.xp||0)+' / '+leadReq)+'</span></div></div>'
  +'</div>';
 const summary='<div class="pet-bonus-summary">'
  +'<span>'+pxIcon('architect')+' 冶煉 +'+Math.round(pb.forgeSale*100)+'%</span>'
  +'<span>'+pxIcon('dish')+' 餐廳 +'+Math.round(pb.kitchenSale*100)+'%</span>'
  +'<span>'+pxIcon('winter')+' 保鮮 +'+pb.kitchenFresh+'步</span>'
  +'<span>'+pxIcon('sword')+' 遠征 +'+Math.round(pb.expAtk*100)+'%/'+Math.round(pb.expDef*100)+'%</span>'
  +'<span>'+pxIcon('fishing')+' 稀有 +'+Math.round(pb.fishRare*100)+'%</span>'
  +'<span>'+pxIcon('chest')+' 商隊 +'+Math.round(pb.trade*100)+'%</span>'
  +'</div>';
 const errandUsed=day>0&&p.errandDay===day;
 const cards=PET_DEFS.map(def=>{
  const st=p.owned[def.id];
  if(!st){
   return '<div class="pet-card is-locked">'
    +'<div class="pet-avatar-box">'+sprite(def.id)+'</div>'
    +'<div class="pet-card-info"><b>'+def.name+' <small>'+def.role+'</small></b><p class="pet-bonus-tag">'+def.desc+'</p><div class="pet-skill-box">'+def.skill+'</div></div>'
    +'<div class="pet-actions"><button type="button" class="tw-act" onclick="adoptPet(\''+def.id+'\')" '+(!sandboxSession&&coins<def.cost?'disabled':'')+'>領養 '+pxIcon('coin')+def.cost+'</button></div>'
    +'</div>';
  }
  const req=petNextXp(st.lv),pct=st.lv>=5?100:Math.min(100,Math.round(st.xp/req*100));
  const cost=petFeedCost(st.lv),spCost=cost*2,petted=day>0&&st.petDay===day,isLead=p.leadPet===def.id;
  return '<div class="pet-card is-active'+(isLead?' is-lead':'')+'">'
   +'<div class="pet-avatar-box">'+sprite(def.id)+'</div>'
   +'<div class="pet-card-info">'
   +'<b>'+def.name+' <span class="pet-lv-pill">Lv '+st.lv+'/5</span> <span class="pet-mood-pill">'+petMoodLabel(st.mood)+'</span></b>'
   +'<small class="pet-bonus-tag">'+petEffectSummary(def,st.lv)+'</small>'
   +'<div class="pet-skill-box">'+def.skill+'</div>'
   +'<div class="pet-xp-bar"><i style="width:'+pct+'%"></i><span>'+(st.lv>=5?'MAX 滿級':'XP '+st.xp+' / '+req)+'</span></div>'
   +'</div>'
   +'<div class="pet-actions"><div class="pet-care-grid">'
   +'<button type="button" class="tw-act" onclick="petLove(\''+def.id+'\');renderPetHouse()" '+(petted?'disabled':'')+'>'+(petted?pxIcon('check')+' 已撫摸':pxIcon('heart')+' 撫摸')+'</button>'
   +'<button type="button" class="tw-act" onclick="dispatchPetErrand(\''+def.id+'\')" '+(errandUsed?'disabled':'')+'>'+(errandUsed?pxIcon('check')+' 今日已尋寶':pxIcon('compass')+' 派遣尋寶')+'</button>'
   +'<button type="button" class="tw-act" onclick="setLeadPet(\''+def.id+'\')" '+(isLead?'disabled':'')+'>'+(isLead?pxIcon('star')+' 隨行中':'設為隨行')+'</button>'
   +'</div>'
   +'<div class="pet-treat-row">'
   +(st.lv>=5?'<button type="button" class="tw-act" disabled>已滿級</button>':'<button type="button" class="tw-act is-feed" onclick="feedPet(\''+def.id+'\',\'daily\')" '+(!sandboxSession&&coins<cost?'disabled':'')+'>'+pxIcon('meat')+' 日常點心 +50XP</button>')
   +'<button type="button" class="tw-act is-feed" onclick="feedPet(\''+def.id+'\',\'special\')" '+(!sandboxSession&&coins<spCost?'disabled':'')+'>'+pxIcon('sparkle')+' 星露特調 +115XP</button>'
   +'</div></div></div>';
 }).join('');
 body.innerHTML=leadBanner+summary+'<div class="pet-card-grid">'+cards+'</div>';
}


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


function townHouseSign(kind){
 const labels={archive:'圖鑑館',forge:'冶煉廠',shop:'商店',training:'訓練所',decor:'裝飾行',greenhouse:'溫室'},colors={archive:'#384e68',forge:'#804931',shop:'#3d6244',training:'#3e526f',decor:'#76547b',greenhouse:'#3b6f63'},x=25,y=82;
 const lettering=(kind==='shop'||kind==='archive'||kind==='greenhouse')?' transform="translate(104 0) scale(-1 1)"':'';
 return `<g class="town-house-sign" data-sign-plane="front-wall" transform="matrix(.86 .20 0 .83 ${x} ${y})"><path fill="#292c2b" d="M0 4h5V0h94v4h5v26h-5v4H5v-4H0z"/><path fill="#b49559" d="M3 6h5V3h88v3h5v21h-5v4H8v-4H3z"/><path fill="${colors[kind]}" d="M7 8h90v17h-5v3H12v-3H7z"/><path stroke="#e4c68b" d="M12 7h79M13 28h78"/><path fill="#eed199" d="M10 11h3v3h-3zM91 11h3v3h-3zM10 21h3v3h-3zM91 21h3v3h-3z"/><text${lettering} x="52" y="23" text-anchor="middle" fill="#fff0c4" font-size="20" font-weight="900" font-family="sans-serif" style="paint-order:stroke;stroke:#18262c;stroke-width:2px">${labels[kind]}</text></g>`;
}
function townFountainArt(){
 return `<svg viewBox="0 0 100 100" role="img" aria-label="圓形石造噴水池" shape-rendering="crispEdges"><ellipse cx="50" cy="82" rx="43" ry="12" fill="#293d3b" opacity=".25"/><path fill="#4a6471" d="M12 56h76v18h-6v9H69v5H31v-5H18v-9h-6z"/><path fill="#93a5a5" d="M8 53h6V43h14v-6h44v6h14v10h6v15h-6v9H73v5H27v-5H14v-9H8z"/><path fill="#ced3bd" d="M14 51v-7h15v-5h42v5h15v7h4v12h-6v9H72v5H28v-5H16v-9h-6V51z"/><path fill="#668e9b" d="M18 50h12v-5h40v5h12v15H70v6H30v-6H18z"/><path fill="#3c8caa" d="M22 53h10v-5h36v5h10v9H68v6H32v-6H22z"/><path class="fountain-ripple" fill="none" stroke="#a9e3df" stroke-width="2" d="M28 57h10v-4h24v4h10v5H62v3H38v-3H28z"/><path fill="#557380" d="M41 53h18v10H41zM45 29h10v24H45z"/><path fill="#b0c4bc" d="M44 31h5v25h-5zM37 26h26v7H37z"/><path fill="#d7dfc7" d="M39 24h22v4H39z"/><path class="fountain-stream" fill="none" stroke="#bdeee3" stroke-width="3" d="M49 24V12h-5V8h-6v4h-4v15h-4v20M52 23V11h5V8h6v6h4v15h4v18"/><path class="fountain-drops" fill="#e6fff3" d="M28 48h4v6h-4zM69 46h4v6h-4zM46 4h4v5h-4zM58 2h3v4h-3z"/><path fill="#f1efcc" d="M17 47h9v3h-9zM29 40h16v3H29zM19 71h8v3h-8z"/><path fill="#69818a" d="M27 78h3v5h-3zM69 78h3v5h-3zM12 59h5v3h-5zM82 59h5v3h-5z"/></svg>`;
}
const townVisitorAnimations=new Set();
function renderTownVisitors(remaining){
 const el=$('townQueue'),key=runId+':'+day+':'+isSandboxNight();
 if(el.dataset.visitors===key&&el.dataset.remaining===String(remaining))return;
 const rect=$('townMap').getBoundingClientRect(),sx=(rect.width||360)/360,sy=(rect.height||620)/620,previous=new Map();
 if(el.dataset.visitors===key)for(const n of el.querySelectorAll('.town-visitor')){const r=n.getBoundingClientRect();previous.set(n.dataset.visitorId,[(r.left+r.width/2-rect.left)/sx,(r.bottom-rect.top)/sy]);}
 townVisitorAnimations.forEach(a=>a.cancel?.());townVisitorAnimations.clear();el.dataset.visitors=key;el.dataset.remaining=String(remaining);
 el.innerHTML=Array.from({length:remaining},(_,i)=>{
  const guest=townGuestIdentity(i),[x,y]=kitchenTownGuestPoint(i);
  return '<span class="town-visitor" style="left:'+x/360*100+'%;top:'+y/620*100+'%" data-guest-feet="true" data-visitor-id="'+guest.id+'" data-guest="'+i+'" data-guest-role="'+guest.role+'" data-guest-gender="'+guest.gender+'" aria-label="排隊客人 '+(i+1)+' · '+guest.gender+guest.role+'">'+townGuestArt(guest.id)+'</span>';
 }).join('');
 if(lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 [...el.querySelectorAll('.town-visitor')].forEach((n,i)=>{
  const [x,y]=kitchenTownGuestPoint(i),prior=previous.get(n.dataset.visitorId),route=prior?[prior,[x,y]]:townGuestRoute(i);let length=0;const distances=route.map((point,k)=>{if(k)length+=Math.hypot(point[0]-route[k-1][0],point[1]-route[k-1][1]);return length;});if(length<1)return;
  const frames=route.map(([px,py],k)=>({transform:`translate3d(${(px-x)*sx}px,${(py-y)*sy}px,0) scale(${prior?1:(1+.65*(1-distances[k]/length)).toFixed(3)})`,offset:distances[k]/length}));
  const a=n.animate(frames,{duration:prior?500:Math.min(8000,Math.max(3800,length*9))+i*70,delay:prior?0:i*300,easing:'linear',fill:'backwards'});townVisitorAnimations.add(a);n.classList.add('arriving');
  a.onfinish=()=>{n.classList.remove('arriving');townVisitorAnimations.delete(a)};
  if(townMotionPaused)a.pause?.();
 });
}


function townHouse(kind,p){if(expandedGameEnabled()&&['archive','training','decor'].includes(kind))return townCivicBuildingArt(kind,p);if(expandedGameEnabled()&&kind==='forge')return townForgeWorkshopArt(p);const art=public_townHouse(kind,p);return expandedGameEnabled()?art.replace(/<g fill="#735338" stroke="#4b4132"[\s\S]*?<\/g><path stroke="#c4a575"[^>]*\/>/,''):art;}
function public_townHouse(kind,p){
 const id='townRoof-'+kind,roof=kind==='forge'?['#6f3934','#984b3b','#b7684b','#d08860']:kind==='decor'?['#43374f','#715c7a','#a58a9f','#d0b5ba']:kind==='training'?['#283f57','#395a74','#507891','#79a0ac']:kind==='shop'?['#254b3c','#3d7150','#61905d','#9bb974']:p.snow?['#3d536d','#566f89','#758b9d','#a4b4b9']:['#49434f',p.roof,'#987c8a','#b79a9f'];
 const A=[13,76],B=[65,22],C=[160,45],D=[119,103];
 const at=(u,v)=>[A[0]*(1-u)*(1-v)+B[0]*u*(1-v)+C[0]*u*v+D[0]*(1-u)*v,A[1]*(1-u)*(1-v)+B[1]*u*(1-v)+C[1]*u*v+D[1]*(1-u)*v];
 const points=a=>a.map(x=>x.map(Math.round).join(',')).join(' ');
 let tiles='';
 for(let r=0;r<9;r++)for(let k=-1;k<11;k++){
   const v0=(k+(r%2)*.5)/10,v1=v0+.1,u0=r/9,u1=(r+1)/9;
   tiles+=`<polygon points="${points([at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)])}" fill="${roof[1+(r*7+k*3+30)%2]}" stroke="${roof[0]}" stroke-width=".7"/><path d="M${points([at(u0+.018,v0+.018),at(u0+.018,v1-.012)]).replace(' ','L')}" stroke="${roof[3]}" stroke-width="1" opacity=".6"/>`;
 }
 let wall='';for(let i=0;i<18;i++){const x=27+(i*17)%82,y=107+Math.floor(i/6)*14;wall+=`<rect x="${x}" y="${y}" width="${i%2?6:3}" height="2" fill="#9c8f66" opacity=".42"/>`;}
 const window=(x,y)=>`<g transform="translate(${x} ${y})"><path fill="#3c3b32" d="M-2-2h23v27H-2z"/><path fill="#638b92" d="M1 1h17v19H1z"/><path fill="#b2d0ba" d="M2 2h6v7H2zM11 11h6v8h-6z"/><path fill="#dbba72" d="M8 0h3v21H8zM0 9h19v3H0zM-3 22h26v4H-3z"/><path fill="#77613e" d="M-5 0h4v21h-4zM20 0h4v21h-4z"/></g>`;
 const chimney=kind==='forge'?townChimney():'';
 const crest=kind==='training'?'<path fill="#263f5c" stroke="#cfb774" stroke-width="2" d="M156 60l14 5-2 18-12 10-12-10-2-18z"/><path stroke="#c7d7d8" stroke-width="3" d="M150 68l13 16M163 68l-13 16"/><path stroke="#d7b56d" stroke-width="2" d="M148 78l6-5M159 78l6 5"/>':kind==='archive'?'<path fill="#34495b" stroke="#c4b37b" stroke-width="2" d="M144 65h25v22h-25z"/><path fill="#e6d6a5" d="M148 69h7v14h-7zM157 69h7v14h-7z"/>':'<path fill="#9e8049" d="M151 64h13v3h-13zM149 69h17v3h-17zM151 74h13v3h-13z"/>';
 const snow=p.snow?`<g fill="#f1f7f4"><path d="M13 76l52-54 95 23-5 6-90-22-45 48zM20 79l34-34 9 2-26 31-4 8h-9v-5zM84 58l14-14 25 6-6 8-16-2-6 9H84zM103 95l8-10 18 4-10 14-12-3v6h-6z"/><path d="M19 139l100 25 62-16v6l-62 16-100-24z"/><path d="M28 120h22v5H28zM71 129h19v5H71z"/></g><path fill="#a9c8d7" d="M35 81v8h3v-8zM109 103v10h3v-9zM126 105v8h3v-9z"/>`:'';
 return `<svg viewBox="0 -28 192 212" aria-hidden="true" shape-rendering="crispEdges"><g data-house-facing="${kind==='shop'||kind==='archive'?'right':'left'}" transform="${kind==='shop'||kind==='archive'?'translate(192 0) scale(-1 1)':''}"><defs><clipPath id="${id}"><polygon points="${points([A,B,C,D])}"/></clipPath></defs><path fill="#243b30" opacity=".25" d="M8 147l112 31 69-24v9l-69 25L8 157z"/><g class="town-house-plinth"><path fill="#626b60" d="M14 145l105 27 66-22v10l-66 23-105-27z"/><path fill="#b5ab8c" d="M14 145l105 27 66-22-8-5-58 20-98-25z"/><path fill="#454f49" d="M119 172l66-22v10l-66 23z"/><path fill="#d2c7a5" d="M75 166l28 7v5l-28-7z"/></g><path fill="#655440" stroke="#393c33" stroke-width="3" d="M20 77l98 22 64-15v69l-64 19-98-25z"/><path fill="#dfcea0" d="M24 85l91 22v58l-91-22z"/><path fill="#b8aa7f" d="M121 106l57-15v58l-57 16z"/>${wall}<path fill="#edd8a2" stroke="#554b39" stroke-width="3" d="M118 101l42-56 27 42z"/><path fill="#6a5039" d="M157 51h5v37h-5zM140 75l36 9v4l-39-9z"/><path fill="#67513b" d="M23 88l94 23v6L23 94zM23 130l94 24v6l-94-24zM23 84h7v61h-7zM111 106h7v62h-7zM60 94h5v60h-5zM122 108l56-15v6l-56 15zM175 92h6v59h-6z"/><path fill="#362f2c" d="M75 123l26 6v35l-26-6z"/><path fill="#77563a" d="M78 127l19 5v28l-19-5z"/><path stroke="#493e32" stroke-width="2" d="M84 129v26M91 131v26"/><rect x="92" y="144" width="2" height="3" fill="#dfbb64"/>${window(35,102)}<path fill="#8b734d" d="M72 159l29 7 7 5-32-7z"/><path fill="#d0b47b" d="M75 158l24 6v3l-24-6z"/><polygon points="${points([A,B,C,D])}" fill="${roof[0]}" stroke="#383536" stroke-width="5"/><g clip-path="url(#${id})">${tiles}</g><path fill="${roof[3]}" d="M61 21l5-3 95 24 3 4-4 3-95-24z"/><path fill="${roof[0]}" d="M10 75l109 27v6L10 81zM119 102l42-58 4 3-44 61z"/><path fill="${roof[3]}" opacity=".6" d="M13 75l104 26v2L13 77z"/>${crest}${chimney}${kind==='forge'?`<image href="${UNITY_ART.anvil}" x="33" y="149" width="39" height="27"/><path fill="#302f2c" d="M128 122h37v29l-37 10z"/><path fill="#a75432" d="M132 125h29v21l-29 9z"/><image href="${UNITY_ART.fire0}" x="136" y="126" width="22" height="27"/><path fill="#b69767" d="M126 151l41-11v8l-41 12z"/>`:''}${kind==='shop'?'<path fill="#e2bd76" d="M25 96l34 8-2 8-34-8z"/><path fill="#6e9353" d="M27 97l5 1-2 8-5-1zM39 100l5 1-2 8-5-1zM51 103l5 1-2 8-5-1z"/>':''}${snow}${townHouseSign(kind)}<g fill="#735338" stroke="#4b4132" stroke-width="2"><path d="M8 149h13v18H8zM165 155h15v17h-15z"/></g><path stroke="#c4a575" stroke-width="2" d="M9 153h11M9 162h11M166 159h13M166 168h13"/></g></svg>`;
}
function townCastle(p){const art=public_townCastle(p);return expandedGameEnabled()?art.replace('translate(96 5) scale(.78 1)','translate(20 4) scale(.74 .9)'):art;}
function public_townCastle(p){
 const snow=p.snow,stone=snow?'#d0dce0':'#d8cba7',lit=snow?'#ecf1e7':'#f0dfb9',mid=snow?'#9db4bd':'#b4ac89',shade=snow?'#6f8d9d':'#7d8b83',deep='#425a68';
 const slate=snow?['#344b67','#526e89','#7996aa','#b7cbd1']:['#2e465d','#476580','#6f8ea1','#a6b6b5'];
 const block=(x,y,w,h)=>{
  let s='';for(let r=0;r<Math.floor(h/7);r++)for(let k=0;k<Math.ceil(w/8);k++){
   const bx=x+2+k*8+(r%2)*4,bw=Math.min(6,x+w-2-bx);if(bw<2)continue;
   s+=`<path fill="${(k+r)%4===0?shade:(k+r)%3===0?lit:mid}" opacity="${(k+r)%3===0?.65:.48}" d="M${bx} ${y+4+r*7}h${bw}v2h-${bw}z"/>`;
  }return s;
 };
 const window=(x,y,w=7,h=15)=>`<g><path fill="${mid}" d="M${x-2} ${y+2}h2v-4h${w}v4h2v${h}h-${w+4}z"/><path fill="${deep}" d="M${x} ${y+2}h2v-3h${w-4}v3h2v${h-3}h-${w}z"/><path fill="#dbcc8d" d="M${x+2} ${y+3}h${Math.max(1,w-4)}v${h-6}h-${Math.max(1,w-4)}z"/><path fill="${lit}" d="M${x-3} ${y+h}h${w+6}v3h-${w+6}z"/><path fill="${shade}" d="M${x-3} ${y+h+3}h${w+6}v2h-${w+6}z"/></g>`;
 const flag=(x,y,i)=>`<g transform="translate(${x} ${y})"><path fill="#6d624c" d="M-1-1h2v21h-2z"/><path fill="#e3c16e" d="M-2-3h4v4h-4z"/><g class="castle-flag-cloth" style="--flag-delay:-${i*.53}s"><path fill="#663b42" d="M1 1h18v3h4l-4 5 4 5h-9v-2H1z"/><path fill="#b66362" d="M2 2h15v3h4l-4 4 3 3h-7v-2H2z"/><path fill="#e2bb70" d="M5 3h2v6H5zM4 5h5v2H4z"/><path fill="#e7aa82" opacity=".7" d="M10 3h6v2h-6z"/></g></g>`;
 const roof=(x,y,w)=>{
  const cx=x+w/2;let lines='';
  for(let r=1;r<=5;r++){
   const yy=y-28+r*5,half=(r*5/28)*(w/2+6);
   lines+=`<path stroke="${slate[r%2+1]}" stroke-width="1" d="M${cx-half} ${yy}h${half*2}"/>`;
   for(let k=-r;k<=r;k+=2)lines+=`<path stroke="${slate[0]}" opacity=".7" d="M${cx+k*3} ${yy}v4"/>`;
  }
  return `<path fill="${slate[0]}" stroke="#314956" stroke-width="2" d="M${x-6} ${y}l${w/2+6}-28 ${w/2+13} 24-7 6z"/><path fill="${slate[1]}" d="M${x-3} ${y-2}l${w/2+3}-24 2 24z"/><path fill="${slate[2]}" d="M${cx} ${y-26}l3 1-${w/2+3} 24h-5z"/>${lines}<path fill="${slate[0]}" d="M${x-7} ${y}h${w+13}v4h-${w+13}z"/><path fill="${slate[3]}" d="M${x-6} ${y}h${w+11}v1h-${w+11}z"/>${snow?`<path fill="#f2f7f0" d="M${x-5} ${y-1}l${w/2+5}-27 6 6-6 1-${w/2} 21zM${x+1} ${y-1}h10v3h-10zM${x+w-9} ${y}h10v3h-10z"/>`:''}`;
 };
 const tower=(x,y,w,h,i)=>`<g><path fill="${shade}" d="M${x+w} ${y-1}l7-4v${h}l-7 5z"/><path fill="${stone}" d="M${x} ${y}h${w}v${h}h-${w}z"/><path fill="${lit}" d="M${x} ${y}h4v${h}h-4z"/><path fill="${mid}" d="M${x+w-5} ${y}h5v${h}h-5z"/>${block(x+3,y+5,w-6,h-10)}<path fill="${shade}" d="M${x-2} ${y+4}h${w+4}v5h-${w+4}zM${x-3} ${y+h-7}h${w+6}v7h-${w+6}z"/><path fill="${lit}" d="M${x-2} ${y+4}h${w+3}v2h-${w+3}zM${x-2} ${y+h-7}h${w+4}v2h-${w+4}z"/>${window(x+w/2-3,y+17,7,14)}${h>80?window(x+w/2-3,y+47,7,15):''}<path fill="${mid}" d="M${x-3} ${y+h-30}h5v25h-5zM${x+w-2} ${y+h-30}h5v25h-5z"/>${roof(x,y,w)}${flag(x+w/2,y-42,i)}</g>`;
 let crenels='';for(let x=35;x<=168;x+=13)crenels+=`<path fill="${shade}" d="M${x+6} 86l4-3v11h-4z"/><path fill="${stone}" d="M${x} 84h8v10h-8z"/><path fill="${lit}" d="M${x} 84h8v2h-8z"/>`;
 const banner=(x,y)=>`<g transform="translate(${x} ${y})"><path fill="#6a3941" d="M0 0h13v25l-6-4-7 4z"/><path fill="#ac615e" d="M2 0h9v20l-4-3-5 3z"/><path fill="#dfbd6f" d="M5 5h3v9H5zM3 8h7v3H3z"/><path fill="#e5ce91" d="M-2-2h17v3H-2z"/></g>`;
 const lantern=(x,y)=>`<g transform="translate(${x} ${y})"><path fill="#394b50" d="M0 0h8v3h3v14H-2V3h2z"/><path fill="#e5b260" d="M0 5h8v8H0z"/><path fill="#fff0ac" d="M2 5h3v7H2z"/><path fill="#657277" d="M-2 14h13v3H-2z"/></g>`;
 return `<g transform="translate(96 5) scale(.78 1)" data-town-castle="royal-pixel"><path fill="#526e72" opacity=".35" d="M0 146h218l11 11H-6z"/><path fill="${shade}" d="M9 141h196v12H9z"/><path fill="${lit}" d="M11 141h193v4H11z"/>${tower(88,44,42,91,0)}${tower(50,74,23,59,1)}${tower(143,68,24,66,2)}<path fill="${shade}" d="M30 96l148-8 15 9v47H30z"/><path fill="${stone}" d="M30 94h150v49H30z"/>${block(33,96,144,43)}${crenels}<path fill="${lit}" d="M29 94h155v4H29z"/><path fill="${shade}" d="M29 99h155v3H29z"/>${banner(56,105)}${banner(152,104)}<path fill="${shade}" d="M81 117v-9h5v-8h8v-5h28v5h8v8h5v9h4v29H77v-29z"/><path fill="${lit}" d="M83 117v-8h6v-7h8v-4h22v4h8v7h6v8h3v28H80v-28z"/><path fill="${mid}" d="M88 117v-7h7v-6h25v6h7v7h4v29H84v-29z"/><path fill="#344a54" d="M91 118v-6h7v-4h19v4h6v6h4v28H87v-28z"/><path fill="#6d705e" d="M93 120v-7h7v-3h14v3h7v7h3v23H90v-23z"/><path stroke="#c0ad79" stroke-width="2" d="M96 115v28M103 111v32M110 111v32M117 115v28M91 123h32M91 132h32"/><path fill="#e6c077" d="M104 131h5v6h-5z"/><path stroke="#5b645c" stroke-width="2" d="M83 115v28M131 115v28"/>${lantern(72,117)}${lantern(137,117)}<path fill="#7d735b" d="M83 143h48l13 11H70z"/><path fill="#c9b88c" d="M84 142h46l10 9H74z"/><path stroke="#958a68" d="M82 145h49M77 149h59"/>${tower(13,77,31,70,3)}${tower(175,70,31,77,4)}<path fill="${lit}" d="M18 141h21v3H18zM180 141h21v3h-21z"/>${snow?'<path fill="#f4f8f1" d="M33 92h39v3H33zM140 92h39v3h-39zM79 147h57v3H79z"/>':''}<path fill="#b9c19e" opacity=".6" d="M46 135h3v6h-3zM166 133h3v8h-3z"/></g>`;
}

const TOWN_STREETS=[
 {id:'north',w:25,p:[[182,151],[182,217],[182,285],[184,336]]},
 {id:'south',w:27,p:[[188,470],[188,532],[188,625]]},
 {id:'archive',w:16,p:[[145,355],[125,333],[92,320],[73,311]]},
 {id:'forge',w:18,p:[[232,352],[251,338],[280,325]]},
 {id:'greenhouse',w:15,p:[[121,414],[103,433],[59,440]]},
 {id:'shop',w:15,p:[[188,590],[152,607],[78,607]]},
 {id:'training',w:15,p:[[188,590],[230,614],[289,613]]},
 {id:'decor',w:13,p:[[248,414],[279,430],[311,440]]}
];
const TOWN_TREES=[[26,130,.72],[331,137,.68],[14,316,.34],[342,431,.48],[343,359,.38]];
function summerTownScene(p,streets,stones){
 let sparkles='';for(let k=0;k<3;k++){let marks='';for(let i=0;i<10;i++){const x=(i*41+k*17)%360,y=87+(i*13+k*11)%67;marks+='<path d="M'+x+' '+y+'h'+(2+i%4)+'v1h-'+(2+i%4)+'z"/>'; }sparkles+='<g class="coast-glitter" style="--glitter-delay:-'+k*1.4+'s" fill="'+['#f4fff5','#b3f4ed','#e3f9ff'][k]+'">'+marks+'</g>';}
 const coast='<path fill="#d4b778" d="M0 141l23 10 33 4 24-6 33 5 29-6 38 8 31-4 33 4 31-7 24 4 36-9 25-2v20H0z"/><path fill="#f8e8b5" d="M0 137l24 10 32 4 24-6 33 5 29-6 39 8 30-4 33 4 31-7 25 4 35-9 25-2v7l-24 2-36 9-25-4-31 7-33-4-31 4-39-8-29 6-33-5-24 6-32-4-24-10z"/>';
 return '<svg viewBox="0 0 360 620" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges" data-summer-coast="1"><rect width="360" height="620" fill="'+p.ground+'"/><rect width="360" height="155" fill="#91d6e9"/><path fill="#c1e8eb" d="M0 60h360v24H0z"/>'+townClouds()+'<rect y="83" width="360" height="73" fill="#247b9e"/><rect y="94" width="360" height="62" fill="#329db5"/><path fill="#4db9c4" d="M0 117h360v39H0z"/><path fill="#81d5ce" d="M0 134h360v22H0z"/><path fill="#64988d" d="M4 83l18-12 13-2 20 14zM288 83l15-9 8 2 7-5 19 12z"/><path fill="#91b4a1" d="M15 77l9-5 12 1 14 10H22zM302 77l8 1 6-4 15 9h-21z"/><g class="coast-wave" fill="#b4eee1"><path d="M0 108h37v2H0zM48 105h28v2H48zM93 110h43v2H93zM157 107h35v2h-35zM218 109h47v2h-47zM287 105h48v2h-48zM338 111h22v2h-22z"/></g><g class="coast-wave coast-wave-near" fill="#ddf8e6"><path d="M0 128h29v2H0zM43 131h42v2H43zM100 127h28v2h-28zM151 132h53v2h-53zM221 129h31v2h-31zM270 130h46v2h-46zM330 126h30v2h-30z"/></g>'+sparkles+coast+'<g fill="#cfb479" opacity=".6">'+Array.from({length:36},(_,i)=>'<path d="M'+(8+i*67%343)+' '+(177+i*47%435)+'h3v1h-3z"/>').join('')+'</g><g fill="none" stroke-linecap="round" stroke-linejoin="round">'+streets+'</g>'+stones+townCastle(p)+'</svg>';
}
function iceCrystalArchArt(){
 const f=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>';
 return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-label="冰晶拱門">'+f('#233e5444','M0 59h64v5H0z')+f('#294d69','M3 60V23h4V14h7V8h9V3h18v5h9v6h7v9h4v37H47V27h-4v-7H21v7h-4v33z')+f('#679fb9','M5 58V24h4v-9h7v-5h9V5h14v5h9v5h7v9h4v34H49V26h-4v-8H19v8h-4v32z')+f('#a0dce8','M6 24h8v32H6zM50 24h8v32h-8zM11 16h7v8h-7zM17 11h9v7h-9zM25 6h13v11H25zM38 11h9v7h-9zM47 16h6v8h-6z')+f('#def8f6','M6 25h3v28H6zM11 17h3v6h-3zM18 12h7v2h-7zM26 7h4v9h-4zM39 12h7v2h-7zM51 25h2v28h-2z')+f('#4c82a3','M12 26h2v30h-2zM56 26h2v30h-2zM17 18h3v6h-3zM43 18h3v6h-3zM31 7h5v9h-5z')+f('#bdebf0','M2 54h16v5H2zM46 54h16v5H46zM1 59h18v3H1zM45 59h18v3H45z')+f('#ecffff','M2 54h15v2H2zM47 54h14v2H47z')+f('#4e8cab','M25 4l7-4 7 4-7 11zM5 34l6-5 5 6-5 12zM49 35l5-6 6 6-6 12z')+f('#b3f0f2','M27 4l5-3 4 3-4 8zM7 35l4-4 3 4-3 9zM51 35l3-4 4 4-4 9z')+f('#f3ffff','M29 4h3v5h-1zM8 35h2v6H8zM52 35h2v6h-2z')+f('#c9f3f3','M19 19h4v8l-2 6-2-6zM29 18h4v5l-2 5-2-5zM40 19h3v8l-1 5-2-5z')+'<g class="ice-arch-glint">'+f('#fffef5','M20 5h1v7h-1zM17 8h7v1h-7zM56 17h1v7h-1zM53 20h7v1h-7zM3 46h1v5H3zM1 48h5v1H1z')+'</g></svg>';
}

function townScene(p){return townMasterScene(p);}
function renderTownPlaza(p,season){
 const el=$('townPlaza'),key=season+':'+isSandboxNight();if(el.dataset.season===key)return;el.dataset.season=key;
 el.innerHTML=townMasterPlazaArt(p);$('townFurniture').innerHTML='';
}
function renderTownWeather(si){
 const el=$('townWeather'),night=isSandboxNight(),key=si+':'+night;if(el.dataset.season===key)return;el.dataset.season=key;
 let particles='';
 if(si===3||si===2){const count=si===3?14:8;for(let i=0;i<count;i++)particles+=`<i class="town-weather-particle ${si===3?'town-snow':'town-leaf'}" style="left:${(i*37+13)%100}%;top:-16px;animation-duration:${si===3?11+i%7:13+i%6}s;animation-delay:-${(i*2.7)%19}s;${si===2?'background:'+['#db9741','#c96a36','#e8b756'][i%3]+';':''}scale:${si===3?.55+(i%3)*.25:.7+(i%3)*.2}"></i>`;}
 else if(!night&&si===1){for(let i=0;i<3;i++)particles+=`<i class="town-weather-particle town-sunray" style="left:${15+i*23}%;animation-delay:-${i%2?7:1}s;animation-duration:${13+i%2*3}s;width:${10+i%3*5}%"></i>`;}
 else if(!night){for(let i=0;i<10;i++)particles+=`<i class="town-weather-particle town-petal" style="left:${(i*29+9)%100}%;top:-14px;animation-duration:${10+i%5}s;animation-delay:-${(i*1.9)%12}s;scale:${.65+(i%3)*.2}"></i>`;}
 if(night){
  particles+=Array.from({length:14},(_,i)=>{
   const sz=3+(i%4),tone=(i%2===0?'is-gold':'is-cyan')+(i%3===0?' is-big':'');
   return '<i class="night-firefly '+tone+'" style="left:'+((i*37+7)%96+2)+'%;top:'+((i*23+12)%82+6)+'%;width:'+sz+'px;height:'+sz+'px;animation-delay:-'+(i*.8)+'s"></i>';
  }).join('');
 }
 el.innerHTML=particles;
}
function seasonalCompassHTML(){return '';}

function renderTown(){
 document.body?.classList?.toggle?.('is-pixel-ui',!!sandboxSession);
 const si=townVisualSeason(),p=nightTownPalette(TOWN_SEASONS[si]),s=SEASONS[si],night=isSandboxNight(),remaining=night?(kitchen?.orders.length||0)+(kitchen?.queue.length||0):orders.length+dq.length;
 $('sandboxNextDay').hidden=!sandboxSession;$('sandboxTag').innerHTML=sandboxSession?pxIcon('test')+' 後台獨立進度':'';$('townP').dataset.season=s.id;$('townP').dataset.sandbox=sandboxSession?'true':'false';$('townStats').innerHTML=pxIcon('coin')+' '+(sandboxSession?'∞':coins)+(sandboxSession?' '+pxIcon('skill')+'∞':' '+pxIcon('star')+score())+' '+pxHearts(lives,3,false);
 $('townSeason').innerHTML=pxSeasonIcon(si)+' '+s.name+' · 第'+day+'天'+(night?'黑夜 · 餐廳':'白天 · '+(typeof isForgeEnabled==='function'&&!isForgeEnabled()?'餐廳':'冶煉廠'))+'營業';
 $('townSeason').title=seasonBenefitText();
 $('townP').dataset.previewKitchen='true';
 const scenery=$('townScenery'),mapRect=$('townMap').getBoundingClientRect(),sceneKey=s.id+':master:'+Math.round(mapRect.width)+'x'+Math.round(mapRect.height);if(scenery.dataset.season!==sceneKey){scenery.innerHTML=townScene(p);scenery.dataset.season=sceneKey;}
 [['townArchive','archive','圖鑑館'],['townForge','forge','冶煉廠'],['townTraining','training','訓練所'],['townDecorShop','decor',sandboxSession?'裝飾寵物店':'裝飾行']].forEach(([id,kind,label])=>{
   renderCachedTownHouse(id,kind,label,p,s.id);
 });
 $('townForge').setAttribute('aria-label','冶煉廠，進入棋盤');
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 ['townForge','townExpedition','townGreenhouse','townShop'].forEach(id=>{
  const el=$(id);if(!el)return;
  el.hidden=false;
  el.classList.toggle('is-mode-disabled',!forgeOn);
  el.disabled=!forgeOn;
  el.setAttribute('aria-disabled',String(!forgeOn));
 });
 if($('townKitchen')){
  const el=$('townKitchen');
  el.hidden=false;
  el.classList.toggle('is-mode-disabled',!kitchenOn);
  el.disabled=!kitchenOn;
  el.setAttribute('aria-disabled',String(!kitchenOn));
 }
 renderTownVisitors(remaining);
 if(!$('townFountain').innerHTML)$('townFountain').innerHTML=townFountainArt();
 if(!$('townExpedition').dataset.built){$('townExpedition').innerHTML=townExpeditionSign();$('townExpedition').dataset.built='1';}
 renderGreenhouse(p,s.id);
 renderTownPlaza(p,s.id);renderCityDecor();renderArchitect();renderHarvestAlert();scheduleTownBirds();renderTownChest();renderTownWeather(si);renderTownNight();renderGeminiTown();if(typeof initTownPets==='function')initTownPets();if(typeof renderTownWing==='function')renderTownWing();renderFestivalBoard();if(typeof updateTownDailyBadge==='function')updateTownDailyBadge();
}
function showTown(){
 if(day<=0)return;return performSceneTransition('城鎮',()=>{clearKitchenIngredientFlights();clearForgeFeedback();phase='town';$('townP').style.display='flex';renderTown();syncTownMotion();showTownDayBanner();saveNow();});
}
function returnToTown(){if(busy){say('請等這次合成完成，再返回城鎮。');return;}if(day<=0){goHome();return;}showTown();}
function enterTownForge(){
 if(typeof isForgeEnabled==='function'&&!isForgeEnabled()){toast('餐廳模式未開放冶煉廠。');return;}
 startTownForge();
}
function enterTownGreenhouse(){
 if(sandboxSession)return performSceneTransition('晨露溫室',()=>openP('greenhouseP'));
 openP('greenhouseP');
}
function townNextAction(){enterTownForge();}
function visitTrainingFromGame(){if(day===0){openSkills(false);return;}openLearnedForgeSkills();}
let townDayBannerKey='',townDayBannerAnimation=null,townDayBannerTimer=null;
function showTownDayBanner(){
 const key=runId+':'+day+':'+isSandboxNight();if(day<1||townDayBannerKey===key)return;townDayBannerKey=key;
 const banner=$('townDayBanner'),season=SEASONS[seasonIndex()];townDayBannerAnimation?.cancel?.();if(townDayBannerTimer!==null)clearTimeout(townDayBannerTimer);
 banner.textContent=season.icon+' '+season.name+' · 第 '+day+' 天 · '+(isSandboxNight()?'晚上':'早上');banner.hidden=false;
 const hide=()=>{banner.hidden=true;townDayBannerAnimation=null;townDayBannerTimer=null;};
 if(lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){townDayBannerTimer=gameTimeout(hide,1800);return;}
 townDayBannerAnimation=banner.animate([{opacity:0,transform:'translate(-50%,14px)'},{opacity:1,transform:'translate(-50%,0)',offset:.14},{opacity:1,transform:'translate(-50%,0)',offset:.78},{opacity:0,transform:'translate(-50%,-10px)'}],{duration:2700,easing:'ease-out'});townDayBannerAnimation.onfinish=hide;
}



function townSkillStar(){const points=sp+(kitchen?.sp||0);
 return '<span class="town-skill-star '+(points>0?'has-points':'')+'" aria-label="剩餘 '+(sandboxSession?'∞':points)+' 點技能點"><svg viewBox="0 0 64 64" aria-hidden="true" shape-rendering="crispEdges"><path fill="#73502e" d="M27 1h10v10h5v8h19v12h-7v6h-7v8h4v16H39v-5h-7v-4h-7v4h-8v5H9V45h4v-8H6v-6H1V19h20v-8h6z"/><path fill="#d89b35" d="M29 5h6v10h5v8h17v6h-7v6h-7v10h4v10h-6v-5h-9v-4h-9v5h-8v4h-2v-9h4V35h-7v-6H5v-6h19v-8h5z"/><path fill="#f8d976" d="M29 7h6v13h5v7h12l-13 12 3 11-11-7-11 7 3-13-12-10h14v-7h4z"/><path fill="#fff0aa" d="M29 8h4v14h-5v8H16v-3h10V17h3z"/></svg><b>'+(sandboxSession?'∞':points)+'</b></span>';
}
function townChestArt(open=false){return workshopChestSVG(open);}
function renderTownChest(){
 const el=$('townChest');el.hidden=pendingChests<=0;if(el.dataset.count===String(pendingChests))return;el.dataset.count=String(pendingChests);
 el.innerHTML=townChestArt()+'<span class="town-chest-count">'+pendingChests+'</span>';
 el.setAttribute('aria-label','營業寶箱，剩餘 '+pendingChests+' 次');
}
function syncTownLootAllBtn(){
 const allBtn=$('townLootOpenAll');
 if(!allBtn)return;
 allBtn.hidden=pendingChests<2;
 allBtn.disabled=chestOpening||pendingChests<2;
 allBtn.textContent='✨ 一鍵全開（×'+pendingChests+'）';
}
function openTownChest(){
 if(pendingChests<=0||chestOpening)return;
 $('townLootArt').classList.remove('is-batch');
 $('townLootArt').innerHTML=townChestArt();$('townLootName').textContent='營業完成的贈禮';
 $('townLootRemaining').textContent='累積 '+pendingChests+' 次，每次可獲得 1 個冶煉廠或餐廳道具。';
 $('townLootOpen').textContent='開啟寶箱';$('townLootOpen').disabled=false;
 $('townLootClose').textContent='稍後再開';$('townLootClose').disabled=false;
 syncTownLootAllBtn();
 $('townLootP').style.display='flex';
}
function claimTownChest(){
 if(chestOpening||pendingChests<=0)return;
 chestOpening=true;const reward=drawTownChestReward(),item=reward.item;pendingChests--;grantTownChestReward(reward);
 // Commit the item and counter together before animation so reloads cannot lose or duplicate a reward.
 saveNow();renderTown();
 $('townLootArt').classList.remove('is-batch');
 $('townLootOpen').disabled=true;$('townLootClose').disabled=true;syncTownLootAllBtn();
 $('townLootArt').innerHTML=townChestArt(true);$('townLootName').textContent='寶箱開啟中…';
 gameTimeout(()=>{
   $('townLootArt').innerHTML='<div class="town-loot-item">'+(reward.workshop==='kitchen'?kitchenArt(item):itemH(item))+'</div>';
   $('townLootName').textContent=(reward.workshop==='kitchen'?'餐廳 · ':'冶煉廠 · ')+(reward.workshop==='kitchen'?kitchenItemName(item):itemName(item));$('townLootRemaining').textContent=(item.k==='seed'?'種子已送入溫室':reward.workshop==='kitchen'?'已放入廚房道具箱':'已放入冶煉廠道具箱')+' · 還有 '+pendingChests+' 次';
   $('townLootOpen').textContent='再開一個';$('townLootOpen').disabled=pendingChests<=0;
   $('townLootClose').textContent='收下';$('townLootClose').disabled=false;chestOpening=false;syncTownLootAllBtn();
 },700);
}
function claimAllTownChests(){
 if(chestOpening||pendingChests<=0)return;
 chestOpening=true;const total=pendingChests,rewards=[];
 while(pendingChests>0){const r=drawTownChestReward();pendingChests--;grantTownChestReward(r);rewards.push(r);}
 saveNow();renderTown();
 $('townLootArt').classList.remove('is-batch');
 $('townLootOpen').disabled=true;$('townLootClose').disabled=true;syncTownLootAllBtn();
 $('townLootArt').innerHTML=townChestArt(true);$('townLootName').textContent='正在開啟全部 '+total+' 個寶箱…';
 gameTimeout(()=>{
  const summary=new Map();
  rewards.forEach(r=>{
   const shortName=r.workshop==='kitchen'?kitchenItemName(r.item):itemName(r.item);
   const key=(r.workshop==='kitchen'?'k:':'f:')+shortName;
   const cur=summary.get(key)||{r,shortName,n:0};cur.n++;summary.set(key,cur);
  });
  $('townLootArt').classList.add('is-batch');
  $('townLootArt').innerHTML='<div class="town-loot-batch">'+[...summary.values()].map(x=>'<div class="town-loot-batch-item" title="'+esc((x.r.workshop==='kitchen'?'餐廳 · ':'冶煉廠 · ')+x.shortName)+'"><span class="tlb-art">'+(x.r.workshop==='kitchen'?kitchenArt(x.r.item):itemH(x.r.item))+'</span>'+(x.n>1?'<em class="tlb-qty">×'+x.n+'</em>':'')+'<b>'+esc(x.shortName)+'</b></div>').join('')+'</div>';
  $('townLootName').textContent='🎉 已一鍵開啟全部 '+total+' 個寶箱！';
  $('townLootRemaining').textContent='全部道具與種子已自動送入對應道具箱與溫室 · 還有 0 次';
  $('townLootOpen').textContent='已全數開啟';$('townLootOpen').disabled=true;
  $('townLootClose').textContent='收下';$('townLootClose').disabled=false;chestOpening=false;syncTownLootAllBtn();
 },550);
}
let townSkillBranch='forge';
function requireWorkshopTraining(branch){
 if(day<1||sandboxSession)return false;const points=branch==='kitchen'?kitchen.sp:sp;if(points<=0)return false;
 if(workshopSkillsMaxed(branch)){convertWorkshopSurplus(branch);saveNow();render();return false;}
 remindTownSkills(branch);return true;
}
function remindTownSkills(branch='forge'){
 townSkillBranch=branch;const name=branch==='kitchen'?'餐廳':'冶煉廠',points=branch==='kitchen'?kitchen.sp:sp;
 $('townSkillCount').textContent=name+'還有 '+points+' 點技能點尚未使用。請先到訓練所分配完畢，才能進入'+name+'營業。';
 $('townSkillP').style.display='flex';
}
function openRequiredTraining(){closeP('townSkillP');return performSceneTransition('城鎮',()=>{$('kitchenP').hidden=true;showTown();openSkills(false);trainingBranch=townSkillBranch;renderSk();});}
function openTownForgeBoard(){
 if(isSandboxNight()){toast('現在是晚餐時段，前往廚房餐廳營業。');return;}
 if(requireWorkshopTraining('forge'))return;
 $('townSkillP').style.display='none';phase='play';$('townP').style.display='none';render();saveNow();showPendingSeasonNotice();
}
function startTownForge(){
 if(forgeSettlementPending()){renderForgeSettlement();return;}
 if(isSandboxNight()){openTownForgeBoard();return;}
 if(requireWorkshopTraining('forge'))return;
 return performSceneTransition('冶煉廠',openTownForgeBoard);
}
function restoreTownProgress(t){
 pendingChests=Math.max(0,Math.floor(Number(t.pendingChests)||0));
 lastCompletedDay=Math.max(0,Math.floor(Number(t.lastCompletedDay)||0));
 if(t.phase==='reward'){
   // Old saves already received their skill point; only carry over the unclaimed daily item.
   if(!t.gachaUsed)pendingChests++;
   lastCompletedDay=Math.max(lastCompletedDay,day);newDay();return;
 }
 if(day>0)showTown();
}


/* Stats v1: material provenance is independent of price and the quality gate. */
const ORE_POWER=[1,1.7,2.8,4.4,6.8];
const MOLD_STATS=[{atk:8,def:1,spd:2},{atk:2,def:2,spd:7},{atk:1,def:8,spd:1}];
const STAT_NAMES={atk:'攻擊力',def:'防禦力',spd:'速度'};
function weaponParts(w){
 if(Array.isArray(w.parts)&&w.parts.length===3&&w.parts.every(p=>Number.isInteger(p.s)&&p.s>=0&&p.s<3&&Number.isInteger(p.t)&&p.t>=0&&p.t<5))return w.parts.map(p=>({s:p.s,t:p.t}));
 const tiers=Array.isArray(w.cs)&&w.cs.length===3?w.cs:[w.t||0,w.t||0,w.t||0];
 return (COMBO[w.c]||'012').split('').map((s,i)=>({s:+s,t:Math.max(0,Math.min(4,Number(tiers[i])||0))}));
}
function weaponStats(w){
 const parts=weaponParts(w),v=isLegend(w)?{...w.legendCore}:{atk:5,def:3,spd:3};
 if(!isLegend(w))parts.forEach(p=>Object.keys(v).forEach(k=>v[k]+=MOLD_STATS[p.s][k]*ORE_POWER[p.t]));
 if(!isLegend(w)){const role=weaponTrait(w).stats;Object.keys(v).forEach(k=>v[k]*=role[k]||1);}
 const gemPower=Array.isArray(w.dts)?w.dts.reduce((a,t)=>a+.05*(Math.max(0,Math.min(4,t))+1),0):Math.max(0,w.b||0)/6;
 if(!isLegend(w))Object.keys(v).forEach(k=>v[k]=Math.round(v[k]*(1+gemPower)));
 Object.keys(v).forEach(k=>v[k]=Math.round(v[k]*(1+weaponStarBonus(w))));
 const stacks=Math.max(0,Math.floor((w.m||0)/5)),effective=Math.min(20,stacks);
 return {...v,stacks,arcane:effective*2,ward:effective*3,estimated:!isLegend(w)&&!Array.isArray(w.parts)};
}
function statsHTML(w){
 const s=weaponStats(w);return '<div class="weapon-stats">'+Object.entries(STAT_NAMES).map(([k,n])=>'<div><small>'+({atk:'⚔',def:'🛡',spd:'💨'}[k])+' '+n+'</small><b>'+s[k]+'</b></div>').join('')+'</div>'+weaponMasteryHTML(w)+weaponTraitHTML(w);
}
function weaponEnchantHTML(w){
 const s=weaponStats(w);return elementWeaponHTML(w)+'<div class="weapon-enchant"><b>✦ 奧術附魔 '+s.stacks+' 層</b><span>每次攻擊額外 '+s.arcane+' 奧術傷害 · 開戰護盾 '+s.ward+'</span><span>附魔額外售價 +'+(w.m||0)+' 金幣（訂單、商人與季節加成另計）</span><small>每層提供 2 傷害、3 護盾，戰鬥效果最多計算 20 層；售價加成不受此上限限制。</small></div>';
}
function openCraftedWeapon(w,source='鍛造作品'){
 if(!w||w.c==null)return;inspectedLiveWeapon=liveWeapons().some(x=>x.w===w)?w:null;$('weaponProtection').hidden=!inspectedLiveWeapon;$('weaponProtection').textContent=w.protected?'🔓 取消武器保護':'🔒 保護這把武器（防止賣出、出戰與投入藍圖）';
 $('weaponStatsTitle').textContent=isLegend(w)?LEGENDS[w.legendId].name+' · '+legendKind(w.legendId):NM[w.t]+'級'+WN[w.c];$('weaponStatsSource').textContent=source;
 $('weaponStatsArt').innerHTML=hex(w.c,bands(w),'',w.t,w);$('weaponStatsValues').innerHTML=statsHTML(w)+weaponEnchantHTML(w)+ultimateSkillHTML(w)+ (isUltimate(w)?ultimateArtHTML(w.legendId):'');
 $('weaponStatsParts').innerHTML=isLegend(w)?'<h3>消耗的原料武器</h3><div class="legend-ingredient-row">'+(w.legendIngredients||[]).map(x=>'<div>'+hex(x.c,bands(x),'',x.t,x)+'<span>'+itemName(x)+'</span></div>').join('')+'</div>':'<h3>製作材料</h3><div class="weapon-part-list">'+weaponParts(w).map(p=>'<div>'+mold(p.s,C[p.t],'s')+'<span>'+NM[p.t]+'・'+TY[p.s]+'胚</span></div>').join('')+'</div>';
 $('weaponStatsNote').textContent=isLegend(w)?LEGENDS[w.legendId].trait+' 加成已計入上方能力。':weaponStats(w).estimated?'舊版作品未記錄各胚的材料對應，能力值依原配方與材料估算。':'刃胚偏重攻擊、盾胚偏重防禦、柄胚偏重速度；高階材料會加強該胚的貢獻。';
 $('weaponStatsPrice').textContent=(wp(w)+(w.m||0))+' 金幣 · 不含指定訂單與商人加成'+seasonSaleNote(w);
 $('weaponStatsP').style.display='flex';
}
function qOnForgeStats(w){
 const s=weaponStats(w);
 ['atk','def','spd'].forEach(k=>qEach('stat_'+k,q=>{if(s[k]>=q.x)qProg(q,q.n)}));
}
function addStatQuests(){
 const thresholds={atk:[20,30,45,65,90],def:[18,28,42,62,85],spd:[16,24,36,52,72]};
 Object.keys(STAT_NAMES).forEach(k=>QD['stat_'+k]={
  i:{atk:'⚔️',def:'🛡️',spd:'💨'}[k],w:2,ok:()=>true,
  mk:()=>{const band=Math.max(0,Math.min(4,Math.floor((day-1)/3)));return {n:1,x:thresholds[k][band],r:[150,230,350,500,700][band]};},
  tx:q=>'鍛造一把'+STAT_NAMES[k]+'達 '+q.x+' 以上的武器',sh:q=>STAT_NAMES[k]+'≥'+q.x,
  tip:'完成鍛造時判定，不必賣出；混合材料與實際鑲嵌的鑽石都會計入。'
 });
 QD.mag.tip='每累積 +5 金幣魔法值算 1 層附魔；同時提供遠征的奧術傷害與開戰護盾。';
}
addStatQuests();


let expeditionLab={weapon:'n0',tier:4,stacks:0,element:'none',stage:1};
function expeditionCleared(stage){return stage<20?expeditionState.cleared.includes(stage):stage<20+(expeditionState.endless||0);}
function endlessMonster(stage){
 const wave=Math.max(1,Math.floor(stage)-19),kind=['dragon','golem','wolf','knight'][(wave-1)%4],names={dragon:'星海古龍',golem:'界域巨像',wolf:'虛空獵王',knight:'不朽王鎧'},choices=['none',...ELEMENT_IDS];
 return {name:names[kind]+' · '+wave,area:'無限試煉',kind,color:['#dbacdc','#9bd5d2','#c3a7ee','#e7cf91'][(wave-1)%4],hp:5000+900*wave+90*wave*wave,atk:310+28*wave+2*wave*wave,def:220+16*wave+wave*wave,spd:Math.floor(115+6*wave+.25*wave*wave),gold:2200+300*wave+25*wave*wave,element:choices[((stage*17+Math.max(1,day)*13)>>>0)%choices.length],endless:wave,traitIndex:(wave-1)%10};
}
function labWeapon(){
 if(!sandboxSession)return null;const t=expeditionLab.tier,key=expeditionLab.weapon;let w;
 if(key[0]==='n')w=baseAlbumWeapon(Number(key.slice(1)),t);
 else{const id=Number(key.slice(1));w=id<10?legendaryWeapon(id,LEGENDS[id].recipe.map(c=>baseAlbumWeapon(c,t))):legendaryWeapon(id,LEGENDS[id].recipe.map(parent=>legendaryWeapon(parent,LEGENDS[parent].recipe.map(c=>baseAlbumWeapon(c,t)))));}
 w.stars=Math.max(0,Math.min(3,Number(expeditionLab.stars)||0));w.starXp=w.stars*3;w.m=expeditionLab.stacks*5;if(validElement(expeditionLab.element))w.element=expeditionLab.element;else delete w.element;return w;
}
function updateExpeditionLab(){
 if(!sandboxSession)return;expeditionLab={weapon:$('labWeapon').value,stars:Math.max(0,Math.min(3,Number($('labStars').value)||0)),tier:Math.max(0,Math.min(4,Number($('labTier').value)||0)),stacks:Math.max(0,Math.min(20,Math.floor(Number($('labStacks').value)||0))),element:$('labElement').value,stage:Math.max(1,Math.min(1000000,Math.floor(Number($('labStage').value)||1)))};
 expeditionStage=expeditionLab.stage-1;expeditionSelected='lab';renderExpedition();
}
function renderExpeditionLab(){
 const el=$('expeditionLab');el.hidden=!sandboxSession;if(!sandboxSession)return;renderLabFood();
 if(!$('labWeapon').innerHTML){$('labWeapon').innerHTML='<optgroup label="普通武器">'+WN.map((n,c)=>'<option value="n'+c+'">'+n+'</option>').join('')+'</optgroup><optgroup label="傳說武器">'+LEGENDS.slice(0,10).map((l,id)=>'<option value="l'+id+'">'+l.name+'</option>').join('')+'</optgroup><optgroup label="終極武器">'+LEGENDS.slice(10).map((l,i)=>'<option value="l'+(i+10)+'">'+l.name+'</option>').join('')+'</optgroup>';$('labTier').innerHTML=NM.map((n,t)=>'<option value="'+t+'">'+n+'級</option>').join('');$('labElement').innerHTML='<option value="none">無屬性</option>'+ELEMENT_IDS.map(e=>'<option value="'+e+'">'+elementName(e)+'</option>').join('');}
 $('labStars').value=String(expeditionLab.stars||0);$('labWeapon').value=expeditionLab.weapon;$('labTier').value=String(expeditionLab.tier);$('labStacks').value=String(expeditionLab.stacks);$('labElement').value=expeditionLab.element;$('labStage').value=String(expeditionStage+1);
}
let expeditionLabFood=null;
function updateLabFood(){
 if(!sandboxSession||!$('expeditionBattle').hidden)return false;
 const id=Number($('labFood').value),tier=Math.max(0,Math.min(4,Math.trunc(Number($('labFoodTier').value)||0))),stars=Math.max(0,Math.min(3,Math.trunc(Number($('labFoodStars').value)||0))),spice=$('labFoodSpice').value;
 expeditionLabFood=Number.isInteger(id)&&id>=0&&id<10?{k:'w',c:id,t:tier,fresh:999,testStars:stars,...(Object.hasOwn(KITCHEN_SPICES,spice)?{spice}:{} )}:null;
 expeditionFoodSelected=expeditionLabFood;renderExpeditionFoodSetup();return true;
}
function renderLabFood(){
 if(!sandboxSession)return;
 if(!$('labFood').innerHTML){$('labFood').innerHTML='<option value="-1">不使用測試料理</option>'+KITCHEN_NAMES.map((n,c)=>'<option value="'+c+'">'+n+'</option>').join('');$('labFoodTier').innerHTML=KITCHEN_GRADES.map((n,t)=>'<option value="'+t+'">'+n+'</option>').join('');}
 $('labFood').value=String(expeditionLabFood?.c??-1);$('labFoodTier').value=String(expeditionLabFood?.t??0);$('labFoodStars').value=String(expeditionLabFood?.testStars||0);$('labFoodSpice').value=expeditionLabFood?.spice||'';
}


let blueprintGoalId=null,inspectedLiveWeapon=null,plannerRows=[];
function liveWeapons(){const a=[];[['棋盤',g],['武器箱',pack],['道具箱',bag]].forEach(([source,list])=>list.forEach(w=>{if(w?.k==='w')a.push({w,source});}));if(hand?.k==='w')a.push({w:hand,source:'手持'});return a;}
function toggleWeaponProtection(){
 const w=inspectedLiveWeapon;if(!w||!liveWeapons().some(x=>x.w===w))return;w.protected=!w.protected;openCraftedWeapon(w,'武器管理');render();saveNow();if($('blueprintGoalP').style.display==='flex')renderBlueprintGoal();
}
function setBlueprintGoal(id){if(!validLegendId(id))return;blueprintGoalId=id;['legendBlueprintP','weaponAlbumP','chestP'].forEach(closeP);openBlueprintGoal();saveNow();}
function clearBlueprintGoal(){blueprintGoalId=null;renderBlueprintGoal();render();saveNow();}
function planBlueprint(id){
 const entries=liveWeapons(),used=new Set(),active=legendProjects.find(p=>p.id===id);
 function allocate(r){const held=entries.find(x=>!used.has(x.w)&&(r.legendId!==undefined?isLegend(x.w)&&x.w.legendId===r.legendId:!isLegend(x.w)&&x.w.c===r.c&&x.w.t===r.tier));if(held){used.add(held.w);return {r,ready:true,held,children:[]};}const children=r.legendId!==undefined?LEGENDS[r.legendId].recipe.map((_,k)=>allocate(blueprintRequirement(r.legendId,k))):[];return {r,ready:false,children};}
 return LEGENDS[id].recipe.map((_,k)=>active?.filled[k]?{r:blueprintRequirement(id,k),ready:true,invested:true,children:[]}:allocate(blueprintRequirement(id,k)));
}
function openBlueprintGoal(){closeP('chestP');renderBlueprintGoal();$('blueprintGoalP').style.display='flex';}
function renderBlueprintGoal(){
 $('blueprintGoalClear').hidden=blueprintGoalId===null;plannerRows=[];
 if(!validLegendId(blueprintGoalId)){$('blueprintGoalTitle').textContent='📋 藍圖製作計畫';$('blueprintGoalInfo').innerHTML='<p>到武器箱的藍圖收藏，打開想製作的藍圖，再按「設為製作目標」。</p>';$('blueprintGoalTree').innerHTML='';return;}
 const id=blueprintGoalId,rows=planBlueprint(id),ready=rows.filter(x=>x.ready).length;$('blueprintGoalTitle').textContent='📋 '+LEGENDS[id].name;$('blueprintGoalInfo').innerHTML='<p>原料 '+ready+' / '+rows.length+' 已備妥'+(hasLegendBlueprint(id)?'':' · 藍圖尚未解鎖，需通過第 '+(id+1)+' 關')+'</p><button onclick="openLegendBlueprint('+id+')">查看藍圖與放置樣式</button><p class="exp-note">受保護的原料必須先取消保護，才能投入。展開傳說原料可查看其普通武器需求；同一件武器只會計算一次。</p>';
 function rowHTML(row){const index=plannerRows.push(row)-1,body='<div class="plan-row '+(row.ready?'ready':'')+'"><span>'+requirementArt(row.r)+'</span><div><b>'+(row.invested?'✓ 已投入':row.ready?'✓ 已備妥':'○ 尚缺')+' '+requirementName(row.r)+'</b>'+(row.held?'<small>'+row.held.source+(row.held.w.protected?' · 🔒 受保護':'')+'</small><button data-plan-inspect="'+index+'">查看／保護</button>':'')+'</div></div>';return row.children.length?'<details open><summary>'+body+'</summary><div class="plan-children">'+row.children.map(rowHTML).join('')+'</div></details>':body;}
 $('blueprintGoalTree').innerHTML=rows.map(rowHTML).join('');
}
function inspectPlannerWeapon(index){const row=plannerRows[index];if(row?.held)openCraftedWeapon(row.held.w,row.held.source);}

const BACKUP_KEYS=['forgeSaves','forgeRecs','forgeHi','forgeName','forgeAvatarPresetV1','forgeWeaponAlbumV1','forgeLegendBlueprintsV1','forgeLegendCollectionV1','forgeTownLayoutsV1','forgeDishAlbumV1','forgeFestivalBadgesV1','forgeMedalCollectionV2'];
let pendingBackup=null,lowEffects=localStorage.getItem('forgeLowEffectsV1')==='1';
function captureBackup(){
 if(sandboxSession||testRun)throw new Error('後台測試資料不會匯出，請先回到首頁');saveNow();return {format:'ForgeMasterBackup',version:1,exportedAt:new Date().toISOString(),data:Object.fromEntries(BACKUP_KEYS.map(k=>[k,localStorage.getItem(k)]))};
}
function validateBackup(text){
 if(typeof text!=='string'||text.length>8000000)throw new Error('備份檔過大或格式錯誤');let v;try{v=JSON.parse(text);}catch{throw new Error('檔案不是有效的 JSON 備份');}
 if(v?.format!=='ForgeMasterBackup'||v.version!==1||!v.data||typeof v.data!=='object'||Array.isArray(v.data))throw new Error('這不是支援的 Forge Master 備份');
 if(Object.keys(v.data).some(k=>!BACKUP_KEYS.includes(k)))throw new Error('備份含有不支援的欄位');
 if(!Object.hasOwn(v.data,'forgeMedalCollectionV2'))v.data.forgeMedalCollectionV2=null;if(!Object.hasOwn(v.data,'forgeFestivalBadgesV1'))v.data.forgeFestivalBadgesV1=null;if(!Object.hasOwn(v.data,'forgeDishAlbumV1'))v.data.forgeDishAlbumV1=null;for(const key of BACKUP_KEYS)if(v.data[key]!==null&&typeof v.data[key]!=='string')throw new Error('備份欄位不完整：'+key);
 const number=(n,min=0,max=1e15)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
 const item=w=>{if(w===null)return true;if(!w||typeof w!=='object')return false;if(w.k==='w')return (!('stars'in w)||Number.isInteger(w.stars)&&w.stars>=0&&w.stars<=3)&&(!('starXp'in w)||Number.isSafeInteger(w.starXp)&&w.starXp>=0&&w.starXp<=1000000)&&Number.isInteger(w.c)&&w.c>=0&&w.c<10&&Number.isInteger(w.t)&&w.t>=0&&w.t<5&&(!('legendId'in w)||validLegendId(w.legendId)&&w.legendCore&&['atk','def','spd'].every(k=>number(w.legendCore[k],1,1e9)));if(w.k==='o'||w.k==='d')return Number.isInteger(w.t)&&w.t>=0&&w.t<5;if(w.k==='p')return Number.isInteger(w.s)&&w.s>=0&&w.s<3&&Number.isInteger(w.t)&&w.t>=0&&w.t<5;if(w.k==='m')return Number.isInteger(w.s)&&w.s>=0&&w.s<=3;if(['f','u','z','l'].includes(w.k))return true;if(w.k==='seed'||w.k==='ess')return validElement(w.element);return w.k==='bp'&&validLegendId(w.id);};
 const parse=(key,fallback)=>{try{return v.data[key]===null?fallback:JSON.parse(v.data[key]);}catch{throw new Error('備份內容損壞：'+key);}};
 const saves=parse('forgeSaves',[]),records=parse('forgeRecs',[]);if(!Array.isArray(saves)||saves.length>3||!Array.isArray(records)||records.length>5)throw new Error('存檔或歷史紀錄數量不符');
 const ids=new Set();for(const save of saves){const s=save?.state;if(s?.restaurant)validateRestaurant(s.restaurant,s.day);if(!s||!number(save.id)||ids.has(save.id)||typeof save.name!=='string'||save.name.length>100)throw new Error('存檔格式錯誤');ids.add(save.id);
  for(const key of ['coins','earned','all','dTot','dServed','dEarn','dLeft','magic','dMagic','dSold'])if(!number(s[key]))throw new Error('存檔數值錯誤：'+key);
  if(!Number.isInteger(s.day)||s.day<1||!Number.isInteger(s.lives)||s.lives<1||s.lives>3||!s.skills||typeof s.skills!=='object'||Object.keys(SK).some(k=>s.skills[k]!==undefined&&(!Number.isInteger(s.skills[k])||s.skills[k]<0||s.skills[k]>3)))throw new Error('存檔日期、生命或技能不符');
  if(!Array.isArray(s.g)||s.g.length<30||s.g.length>42||!s.g.every(item)||!Array.isArray(s.heat)||s.heat.length<30||!s.heat.every(n=>number(n,0,100000)))throw new Error('棋盤內容錯誤');
  for(const key of ['pack','bag'])if(!Array.isArray(s[key])||s[key].length>10000||!s[key].every(item))throw new Error('物品欄內容錯誤');
  if(!item(s.hand)||!Array.isArray(s.best)||s.best.length!==10||!s.best.every((w,c)=>!w||item({...w,k:'w',c})))throw new Error('武器內容錯誤');
  if(!Array.isArray(s.Q)||s.Q.length!==5||!s.Q.every(t=>Number.isInteger(t)&&t>=0&&t<5)||!Array.isArray(s.MQ)||s.MQ.length<1||s.MQ.length>3||!s.MQ.every(t=>Number.isInteger(t)&&t>=0&&t<4))throw new Error('佇列內容錯誤');
  for(const key of ['orders','dq'])if(!Array.isArray(s[key])||s[key].length>20||!s[key].every(o=>o&&number(o.t,0,4)&&(o.c===null||Number.isInteger(o.c)&&o.c>=0&&o.c<10)&&number(o.wait)&&number(o.max)))throw new Error('訂單內容錯誤');
  if(s.legendProjects&&(!Array.isArray(s.legendProjects)||s.legendProjects.length>10||!s.legendProjects.every(p=>validLegendId(p.id)&&Array.isArray(p.filled)&&p.filled.every(item))))throw new Error('藍圖內容錯誤');
 }
 if(records.some(r=>!r||!number(r.score)||typeof r.name!=='string'||!Array.isArray(r.best)||r.best.length!==10||!r.best.every((w,c)=>!w||item({...w,k:'w',c}))))throw new Error('歷史紀錄內容錯誤');
 if(v.data.forgeHi!==null&&!/^\d+(?:\.\d+)?$/.test(v.data.forgeHi))throw new Error('最高分格式錯誤');
 for(const key of ['forgeWeaponAlbumV1','forgeLegendBlueprintsV1','forgeLegendCollectionV1','forgeTownLayoutsV1'])if(!Array.isArray(parse(key,[])))throw new Error('收藏內容錯誤');
 const medalStars=parse('forgeMedalCollectionV2',{});if(!medalStars||typeof medalStars!=='object'||Array.isArray(medalStars)||Object.entries(medalStars).some(([id,n])=>!MEDAL_DEFS.some(d=>d.id===id&&Number.isInteger(n)&&n>=0&&n<=d.max)))throw new Error('紀念章星級收藏內容錯誤');
 const medals=parse('forgeFestivalBadgesV1',[]);if(!Array.isArray(medals)||medals.some(i=>!Number.isInteger(i)||i<0||i>3))throw new Error('紀念章收藏內容錯誤');
 const dishes=parse('forgeDishAlbumV1',[]);if(!Array.isArray(dishes)||dishes.some(k=>!validAlbumKey(k)))throw new Error('料理收藏內容錯誤');if(parse('forgeTownLayoutsV1',[]).length>40)throw new Error('版型數量過多');return {value:v,saves:saves.length,records:records.length};
}
function downloadBackup(){
 try{const backup=captureBackup(),url=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Forge_Master_備份_'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('backupStatus').textContent='已下載備份。請妥善保存；排行榜身份識別碼需另外保管。';}catch(e){$('backupStatus').textContent=e.message;}
}
async function readBackupFile(input){
 pendingBackup=null;$('backupRestore').disabled=true;const file=input.files?.[0];if(!file)return;
 try{if(file.size>8000000)throw new Error('備份檔超過 8 MB');const checked=validateBackup(await file.text());pendingBackup=checked.value;$('backupStatus').textContent='備份可還原：'+checked.saves+' 個存檔、'+checked.records+' 筆紀錄。匯出日期：'+checked.value.exportedAt;$('backupRestore').disabled=sandboxSession||testRun;}catch(e){$('backupStatus').textContent=e.message;}
}
function applyBackup(backup){
 if(sandboxSession||testRun)throw new Error('後台模式不能還原正式資料');const checked=validateBackup(JSON.stringify(backup)),previous=Object.fromEntries(BACKUP_KEYS.map(k=>[k,localStorage.getItem(k)]));
 try{for(const key of BACKUP_KEYS){const value=checked.value.data[key];if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}}
 catch(e){for(const key of BACKUP_KEYS)localStorage.removeItem(key);for(const key of BACKUP_KEYS)if(previous[key]!==null)localStorage.setItem(key,previous[key]);throw new Error('儲存空間不足，已保留原有資料');}
 active=false;location.reload();return true;
}
function confirmBackupRestore(){
 if(!pendingBackup||sandboxSession||testRun)return;confirmBox('還原這份備份？','這會替換本機存檔、歷史紀錄與收藏。建議先下載目前備份；排行榜身份與雲端最高分不會被替換。','還原備份',()=>{try{applyBackup(pendingBackup);}catch(e){$('backupStatus').textContent=e.message;}});
}
function setLowEffects(value){lowEffects=!!value;gameStorage.setItem('forgeLowEffectsV1',lowEffects?'1':'0');document.body.classList.toggle('low-effects',lowEffects);$('lowEffectsToggle').checked=lowEffects;syncTownMotion();if(!lowEffects&&$('townP').style.display==='flex')renderTown();}
function openBackup(){pendingBackup=null;$('backupRestore').disabled=true;$('backupDownload').disabled=sandboxSession||testRun;$('backupFile').disabled=sandboxSession||testRun;$('backupStatus').textContent=sandboxSession||testRun?'後台測試不能匯出或還原正式資料。':'備份包含存檔、無限遠征進度、城鎮、收藏與版型，不包含排行榜身份識別碼。';$('lowEffectsToggle').checked=lowEffects;closeP('svP');closeP('help');$('backupP').style.display='flex';}const WEAPON_ROLES=[
 {name:'疾爪',stats:{atk:.9,spd:1.35},scale:{third:[.2,.25,.3,.35,.4,.45,.5]}},
 {name:'重斬',stats:{},scale:{third:[.3,.35,.4,.45,.5,.55,.65]}},
 {name:'迴旋護刃',stats:{},scale:{gain:[.08,.1,.12,.14,.16,.18,.2],cap:[.4,.5,.6,.7,.8,.9,1]}},
 {name:'穿刺',stats:{},scale:{first:[.5,.55,.6,.65,.7,.75,.8],after:[.1,.15,.2,.25,.3,.35,.4]}},
 {name:'堅甲',stats:{atk:.85,def:1.25},scale:{reduce:[.08,.1,.12,.15,.18,.21,.25]}},
 {name:'震擊',stats:{atk:1.6,def:.75},scale:{third:[.25,.3,.35,.4,.45,.5,.6],delay:[.35,.45,.5,.6,.7,.8,.9]}},
 {name:'靈能杖',stats:{},scale:{arcane:[.15,.2,.25,.3,.35,.4,.45]}},
 {name:'開拓者',stats:{atk:1.2},scale:{heal:[.04,.05,.06,.08,.1,.12,.14]}},
 {name:'裂甲',stats:{atk:2,def:.65,spd:.9},scale:{step:[.04,.05,.06,.07,.08,.09,.1],cap:[.3,.35,.4,.45,.5,.55,.6]}},
 {name:'盾返',stats:{},scale:{bash:[.15,.18,.22,.26,.3,.35,.4],gain:[.25,.3,.35,.4,.45,.5,.6],cap:[.8,.9,1,1.15,1.3,1.45,1.6]}}
];
const BOSS_TRAITS=[
 ['黏液外殼','首次受到的普通物理傷害減少20%；奧術與主動技能不受影響。'],
 ['獵手先機','第一次攻擊傷害提高20%；提前防禦可降低壓力。'],
 ['岩甲裂隙','被破甲時額外降低初始防禦3%；適合裂甲武器。'],
 ['戰術反擊','每受到四次普通攻擊，反擊20%攻擊傷害；可用重擊減少出手次數。'],
 ['寒霜屏障','開戰具有最大生命10%的護盾；破盾後不再恢復。'],
 ['灼熱吐息','普通攻擊額外提高10%傷害；適合護盾與堅甲。'],
 ['影步','每第三次受到的普通物理傷害減少25%；奧術與主動技能不受影響。'],
 ['遺跡修復','每第三次行動回復最大生命2%；需要集中輸出。'],
 ['龍血狂熱','生命低於一半時，攻擊傷害提高15%。'],
 ['王者決意','生命低於四分之一時，下次攻擊傷害提高25%，每場一次。']
];
function weaponTrait(w){return WEAPON_ROLES[w?.c]||WEAPON_ROLES[1];}
function weaponTraitTier(w){
 if(isUltimate(w))return 6;
 const raw=isLegend(w)?(LEGENDS[w.legendId]?.tier??w?.t):w?.t;
 const base=Math.max(0,Math.min(4,Math.floor(Number(raw)||0)));
 return isLegend(w)?Math.min(5,base+1):base;
}
function weaponTraitTierLabel(w){
 if(isUltimate(w))return '終極';
 const raw=isLegend(w)?(LEGENDS[w.legendId]?.tier??w?.t):w?.t;
 const base=Math.max(0,Math.min(4,Math.floor(Number(raw)||0)));
 return NM[base]+'級'+(isLegend(w)?'傳說':'');
}
function weaponTraitValues(w){
 const role=weaponTrait(w),tier=weaponTraitTier(w),out={tier};
 for(const [key,arr]of Object.entries(role.scale))out[key]=arr[Math.min(arr.length-1,tier)];
 return out;
}
function weaponTraitText(w){
 const c=w?.c??1,v=weaponTraitValues(w),pct=n=>Math.round(n*100)+'%';
 if(c===0||c===1)return '每第三次普通攻擊傷害提高 '+pct(v.third)+'。';
 if(c===2)return '每次普通命中獲得防禦 '+pct(v.gain)+' 的護盾；此效果累計最多防禦 '+pct(v.cap)+'。';
 if(c===3)return '首次普通攻擊忽略 '+pct(v.first)+' 防禦，之後忽略 '+pct(v.after)+'。';
 if(c===4)return '受到的怪物攻擊傷害再減少 '+pct(v.reduce)+'。';
 if(c===5)return '每第三次普通攻擊傷害提高 '+pct(v.third)+'，並延緩敵方 '+v.delay+' 個行動週期。';
 if(c===6)return '每次普通攻擊額外造成速度 '+pct(v.arcane)+' 的奧術傷害。';
 if(c===7)return '每次普通命中回復防禦 '+pct(v.heal)+' 的生命，至少 1 點。';
 if(c===8)return '每次普通命中降低敵方初始防禦 '+pct(v.step)+'，累計最多 '+pct(v.cap)+'。';
 return '每次普通攻擊額外造成防禦 '+pct(v.bash)+' 的盾擊傷害；防禦架勢每次抵擋攻擊再累積防禦 '+pct(v.gain)+' 反擊傷害，最多防禦 '+pct(v.cap)+'，下次普攻釋放。';
}
function weaponTraitHTML(w){const t=weaponTrait(w);return '<div class="weapon-trait"><b>武器特性 · '+t.name+'（'+weaponTraitTierLabel(w)+'）</b><span>'+weaponTraitText(w)+'</span></div>';}
function bossTraitIndex(m){const i=Number.isInteger(m.traitIndex)?m.traitIndex:EXPEDITIONS.findIndex(x=>x.name===m.name);return i<0?-1:i%10;}
function bossRule(m){const i=bossTraitIndex(m);return baseBossRule(m)+(i<0?'':' 特性【'+BOSS_TRAITS[i][0]+'】：'+BOSS_TRAITS[i][1]);}
function initCombatTraits(b){if(bossTraitIndex(b.monster)===4)b.enemyWard=Math.round(b.monster.hp*.1);return b;}
function weaponAttackProfile(b){
 b.heroTurns=(b.heroTurns||0)+1;const n=b.heroTurns,c=b.weapon.c,third=n%3===0,v=weaponTraitValues(b.weapon);
 return {power:third&&[0,1,5].includes(c)?1+v.third:1,ignore:c===3?(n===1?v.first:v.after):0,arcane:c===6?Math.max(1,Math.round(b.stats.spd*v.arcane)):0,counter:c===9?(b.counterBonus||0)+Math.max(1,Math.round(b.stats.def*v.bash)):0,text:third&&[0,1,5].includes(c)?weaponTrait(b.weapon).name:c===3&&n===1?'穿刺':c===6?'靈能':c===9?(b.counterBonus?'盾返':'盾擊'):''};
}
function bossPhysicalFactor(b){const id=bossTraitIndex(b.monster);return id===0&&(b.heroTurns||0)===1?.8:id===6&&(b.heroTurns||0)%3===0?.75:1;}
function applyHeroExtra(b,row){
 const c=b.weapon.c,s=b.stats,v=weaponTraitValues(b.weapon);if(c===9)b.counterBonus=0;
 if(c===2){const max=Math.round(s.def*v.cap),gain=Math.min(Math.round(s.def*v.gain),Math.max(0,max-(b.bladeWardGained||0)));b.shield+=gain;b.bladeWardGained=(b.bladeWardGained||0)+gain;if(gain)row.text+=' · 護刃 +'+gain+'盾';}
 if(c===5&&b.heroTurns%3===0)b.enemyClock+=v.delay*1000/Math.max(1,b.monster.spd);
 if(c===7){const healed=Math.min(b.hpMax-b.hp,Math.max(1,Math.round(s.def*v.heal)));b.hp+=healed;if(healed)row.text+=' · 回復 '+healed;}
 if(c===8&&b.enemyHp>0){const base=b.monster.def,broken=(b.axeBreak||0)<v.cap,extra=bossTraitIndex(b.monster)===2?.03:0;b.axeBreak=Math.min(v.cap,(b.axeBreak||0)+v.step);if(broken){const normal=Math.round(base*b.axeBreak)-(b.axeBreakDamage||0);b.axeBreakDamage=Math.round(base*b.axeBreak);b.enemyDef=Math.max(0,b.enemyDef-normal-Math.round(base*extra));row.text+=' · 裂甲';}}
 if(b.enemyHp>0&&bossTraitIndex(b.monster)===3&&b.heroTurns%4===0){const raw=Math.max(1,Math.round(b.monster.atk*.2)),block=Math.min(b.shield,raw);b.shield-=block;const damage=Math.min(b.hp,raw-block);b.hp-=damage;b.foodRecovered=Math.max(0,(b.foodRecovered||0)-damage);row.text+=' · 遭反擊 '+damage;}
}
function bossAttackPower(b){const id=bossTraitIndex(b.monster);let n=1;if(id===1&&!(b.enemyAttacks||0))n*=1.2;if(id===5)n*=1.1;if(id===8&&b.enemyHp<b.monster.hp*.5)n*=1.15;if(id===9&&!b.royalUsed&&b.enemyHp<b.monster.hp*.25){n*=1.25;b.royalUsed=true;}return n;}
function weaponIncoming(b,raw){const v=weaponTraitValues(b.weapon);if(b.weapon.c===4)raw=Math.max(1,Math.ceil(raw*(1-v.reduce)));if(b.guarding&&b.weapon.c===9)b.counterBonus=Math.min(Math.round(b.stats.def*v.cap),(b.counterBonus||0)+Math.max(1,Math.round(b.stats.def*v.gain)));return raw;}
function applyBossAfterAction(b,row){if(bossTraitIndex(b.monster)===7&&b.enemyTurns%3===0&&b.enemyHp>0){const heal=Math.min(b.monster.hp-b.enemyHp,Math.round(b.monster.hp*.02));b.enemyHp+=heal;if(heal)row.text+=' · 遺跡修復 '+heal;}}


const EXPEDITIONS=[
 {name:'苔原史萊姆',area:'林間小徑',kind:'slime',color:'#81ad67',hp:85,atk:14,def:4,spd:9,gold:120,loot:{k:'o',t:1}},
 {name:'疾風灰狼',area:'風嘯森林',kind:'wolf',color:'#a3b9bc',hp:150,atk:20,def:8,spd:20,gold:200,loot:{k:'m',s:0}},
 {name:'岩甲魔像',area:'廢棄礦坑',kind:'golem',color:'#99a397',hp:235,atk:25,def:25,spd:9,gold:300,loot:{k:'d',t:0}},
 {name:'盜賊隊長',area:'舊城商道',kind:'knight',color:'#af7773',hp:285,atk:35,def:18,spd:27,gold:450,loot:{k:'o',t:2}},
 {name:'冰霜守衛',area:'霜封哨站',kind:'golem',color:'#a5dbe8',hp:365,atk:39,def:30,spd:19,gold:650,loot:{k:'d',t:1}},
 {name:'熔火魔獸',area:'赤焰山谷',kind:'dragon',color:'#dc9470',hp:440,atk:47,def:23,spd:29,gold:900,loot:{k:'o',t:3}},
 {name:'夜影獵豹',area:'月影古林',kind:'wolf',color:'#a593c7',hp:520,atk:52,def:29,spd:45,gold:1200,loot:{k:'d',t:2}},
 {name:'遺跡巨兵',area:'沉睡王陵',kind:'golem',color:'#c3b17b',hp:625,atk:65,def:44,spd:22,gold:1500,loot:{k:'o',t:4}},
 {name:'暮色飛龍',area:'龍脊山巔',kind:'dragon',color:'#a587b5',hp:755,atk:73,def:41,spd:35,gold:2000,loot:{k:'d',t:3}},
 {name:'古王之鎧',area:'星隕王座',kind:'knight',color:'#e0c57a',hp:910,atk:84,def:52,spd:37,gold:2600,loot:{k:'d',t:4}}
];
const SECOND_BOSSES=[
 ['深淵苔皇','潮汐深林','slime','#4f9f8b',1410,111,76,51,3400],
 ['雷嵐獵王','碎雷海岸','wolf','#81c7e5',1790,138,97,66,4100],
 ['玄晶巨像','玄晶礦脈','golem','#a39ed5',2300,165,124,60,4900],
 ['永夜劍侯','暗影王道','knight','#b38ebf',2880,194,139,81,5800],
 ['極寒霜后','冰海王庭','knight','#b5e7ef',3520,222,161,85,6800],
 ['熔日龍王','赤日熔城','dragon','#ef9d72',4350,252,184,91,7900],
 ['虛空追獵者','斷星天梯','wolf','#aa8fe2',5380,289,207,114,9100],
 ['界門鎮守者','世界裂隙','golem','#d9b67c',6460,334,245,100,10500],
 ['星噬古龍','終夜星海','dragon','#b6a0eb',7680,380,269,125,12200],
 ['終焉星冕王','終焉王座','knight','#f0d7a2',9280,435,316,137,15000]
];
SECOND_BOSSES.forEach(([name,area,kind,color,hp,atk,def,spd,gold])=>EXPEDITIONS.push({name,area,kind,color,hp,atk,def,spd,gold,cycle:2}));
function freshExpeditionState(){return {day:0,attempts:0,unlocked:0,cleared:[],wonToday:[],victories:0,endless:0,lastBattle:null};}
let expeditionState=freshExpeditionState(),expeditionSelected='',expeditionOffhand='',expeditionStage=0,expeditionBattleStep=0,expeditionTimer=null;

function restoreExpeditionState(raw){
 const r=raw&&typeof raw==='object'?raw:{},s=freshExpeditionState();
 s.day=Math.max(0,Number(r.day)||0);s.attempts=Math.max(0,Math.floor(Number(r.attempts)||0));
 s.cleared=[...new Set((Array.isArray(r.cleared)?r.cleared:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<EXPEDITIONS.length))];
 s.wonToday=[...new Set((Array.isArray(r.wonToday)?r.wonToday:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<EXPEDITIONS.length))];
 s.endless=Math.max(0,Math.min(999980,Math.floor(Number(r.endless)||0)));
 s.unlocked=s.cleared.includes(19)?20+s.endless:Math.max(0,Math.min(EXPEDITIONS.length-1,s.cleared.length?Math.max(...s.cleared)+1:0));
 s.victories=Math.max(s.cleared.length,Math.floor(Number(r.victories)||0));
 s.lastBattle=r.lastBattle&&Number.isInteger(r.lastBattle.stage)&&r.lastBattle.stage>=0&&r.lastBattle.stage<1000000&&r.lastBattle.weapon&&r.lastBattle.stats&&Array.isArray(r.lastBattle.log)?r.lastBattle:null;
 if(s.lastBattle){if(s.lastBattle.outcome==='ongoing')s.lastBattle.outcome='draw';s.lastBattle.resolved=true;}
 return s;
}
function syncExpeditionDay(){
 syncMonsterElements();
 if(day>0&&expeditionState.day!==day){expeditionState.day=day;expeditionState.attempts=0;expeditionState.wonToday=[];}
}
function expeditionWeapons(){
 const a=[];[['g',g],['pack',pack],['bag',bag]].forEach(([where,list])=>(list||[]).forEach((w,i)=>{if(w&&w.k==='w')a.push({key:where+':'+i,w,source:{g:'棋盤',pack:'武器箱',bag:'道具箱'}[where]});}));
 if(hand&&hand.k==='w')a.push({key:'hand',w:hand,source:'手持'});if(sandboxSession)a.unshift({key:'lab',w:labWeapon(),source:'後台測試武器'});return a;
}

function monsterArt(m){const id=monsterSpriteIndex(m);return '<svg viewBox="0 0 64 64" role="img" aria-label="'+esc(m.name)+'" data-monster-art="'+id+'"><image href="'+REVIEW_MONSTER_ART[id]+'" width="64" height="64" preserveAspectRatio="xMidYMid meet" style="image-rendering:pixelated"/></svg>';}
function baseBossRule(m){return m.kind==='dragon'?'巨龍循環：蓄力 → 雙倍重擊 → 普通攻擊。蓄力時不造成傷害，可準備防禦或延緩技能。':m.kind==='golem'?'魔像每第三次行動後硬化，下一次受到的物理傷害減少 60%；奧術與主動技能不受影響。':m.kind==='wolf'?'狼王每第三次行動使用兩段連擊，每段為 60% 攻擊；防禦分別抵擋兩段傷害。':'以普通攻擊交戰，速度決定出手頻率。';}
function bossIntent(b){const next=(b.enemyTurns||0)+1,m=b.monster;if(m.kind==='dragon')return ['蓄力（本次不攻擊）','蓄力重擊 ×2','普通攻擊'][(next-1)%3];if(m.kind==='wolf'&&next%3===0)return '雙段連擊（各 60%）';if(m.kind==='golem'&&next%3===0)return '攻擊後硬化';return '普通攻擊';}
function guardBattle(b){if(!b||b.resolved||b.outcome!=='ongoing'||b.guardUsed)return false;b.guardUsed=true;b.guarding=true;b.guardRemainingMs=EXPEDITION_GUARD_MS;b.effectStamp=Date.now();return true;}
function useExpeditionGuard(){syncExpeditionEffects();if(guardBattle(expeditionState.lastBattle))renderExpeditionBattle();}
function computeExpeditionWeaponStats(w){
 const base=weaponStats(w),mb=medalBonuses(),cb=typeof contractBonuses==='function'?contractBonuses():{battleAtk:0,battleDef:0},effective=Math.min(20,base.stacks||0);
 return {...base,atk:Math.round(base.atk*(1+mb.battleAtk+(cb.battleAtk||0))),def:Math.round(base.def*(1+mb.battleDef+(cb.battleDef||0))),spd:Math.round(base.spd*(1+mb.battleSpd)),arcane:base.arcane+effective*mb.enchantExtra,ward:base.ward+effective*mb.enchantExtra};
}
function expeditionBattleState(w,monster,offhand=null){
 const mb=medalBonuses(),stats=computeExpeditionWeaponStats(w),offhandStats=offhand?computeExpeditionWeaponStats(offhand):null;
 const hpMax=100+stats.def*2+(offhandStats?Math.round(offhandStats.def*.5):0),shield=stats.ward+Math.round(hpMax*mb.battleStartShield);
 return initCombatTraits({weapon:JSON.parse(JSON.stringify(w)),offhand:offhand?JSON.parse(JSON.stringify(offhand)):null,monster:JSON.parse(JSON.stringify(monster)),stats,offhandStats,hpMax,hp:hpMax,shield,enemyHp:monster.hp,heroClock:1000/Math.max(1,stats.spd),enemyClock:1000/Math.max(1,monster.spd),enemyDef:monster.def,skillUsed:false,offhandSkillUsed:false,tagCooldown:0,bossStunned:0,guardUsed:false,guarding:false,guardRemainingMs:0,foodRecovered:0,enemyTurns:0,bossHardened:false,outcome:'ongoing',resolved:false,log:[]});
}
function runBattleTurn(b){
 if(b.outcome!=='ongoing')return;const s=b.stats,m=b.monster,heroElement=elementOf(b.weapon),enemyElement=elementOf(m);let row;
 if(b.heroClock<=b.enemyClock){
  // Time still passes while guarding, but a missed attack is never banked for later.
  if(b.guarding){b.heroClock+=1000/Math.max(1,s.spd);return;}
  if(b.tagCooldown>0)b.tagCooldown--;
  const profile=weaponAttackProfile(b),mult=elementMultiplier(heroElement,enemyElement),base=Math.max(1,Math.round(s.atk*mult*profile.power)-Math.floor(b.enemyDef*(1-profile.ignore)*.6)),stunMult=b.bossStunned>0?1.35:1,physical=Math.max(1,Math.round(base*(b.bossHardened?.4:1)*bossPhysicalFactor(b)*stunMult)),hardened=!!b.bossHardened,raw=physical+s.arcane+profile.arcane+profile.counter,absorbed=Math.min(b.enemyWard||0,raw),damage=Math.min(b.enemyHp,raw-absorbed);b.enemyWard=Math.max(0,(b.enemyWard||0)-absorbed);b.bossHardened=false;b.enemyHp-=damage;b.heroClock+=1000/Math.max(1,s.spd);
  row={actor:'hero',damage,effect:profile.text,element:heroElement,multiplier:mult,text:elementName(heroElement)+'屬性命中 '+damage+' 傷害（×'+mult.toFixed(2)+'）'+(stunMult>1?' · 破招暴擊':'')+(hardened?' · 硬化抵擋部分物理傷害':'')+(profile.text?' · '+profile.text:'')+(absorbed?' · 敵盾吸收 '+absorbed:'')};applyHeroExtra(b,row);
 }else{
  if(b.bossStunned>0){
   b.bossStunned--;b.enemyClock+=1000/Math.max(1,m.spd);
   row={actor:'enemy',damage:0,absorbed:0,stunned:true,text:m.name+' 暈眩中，無法行動！'};
   b.log.push({...row,hp:b.hp,shield:b.shield,enemyHp:b.enemyHp});checkBattleOutcome(b);return;
  }
  b.enemyTurns=(b.enemyTurns||0)+1;const turn=b.enemyTurns,phase=(turn-1)%3,mult=elementMultiplier(enemyElement,heroElement),charge=m.kind==='dragon'&&phase===0,heavy=m.kind==='dragon'&&phase===1,hits=m.kind==='wolf'&&turn%3===0?2:1,power=heavy?2:hits===2?.6:1;
  let damage=0,absorbed=0;const traitPower=charge?1:bossAttackPower(b);
  if(!charge){for(let k=0;k<hits;k++){let raw=Math.max(1,Math.round(m.atk*mult*power*traitPower)-Math.floor(s.def*.6));raw=weaponIncoming(b,raw);if(b.guarding)raw=Math.max(1,Math.ceil(raw*.4));const block=Math.min(b.shield,raw);b.shield-=block;absorbed+=block;const hit=Math.min(b.hp,raw-block);b.hp-=hit;damage+=hit;}b.enemyAttacks=(b.enemyAttacks||0)+1;const defended=b.guarding;b.foodRecovered=Math.max(0,(b.foodRecovered||0)-damage);row={actor:'enemy',damage,absorbed,element:enemyElement,multiplier:mult,text:m.name+(heavy?' 蓄力重擊':hits===2?' 雙段連擊':'攻擊')+'造成 '+damage+' 傷害'+(defended?' · 防禦架勢減傷 60%':'')+(absorbed?' · 護盾吸收 '+absorbed:'')};}
  else row={actor:'enemy',damage:0,absorbed:0,charge:true,text:m.name+' 正在蓄力，下一次將使用雙倍重擊！'};
  if(m.kind==='golem'&&turn%3===0){b.bossHardened=true;row.text+=' · 進入硬化';}
  b.enemyClock+=1000/Math.max(1,m.spd);applyBossAfterAction(b,row);
 }
 b.log.push({...row,hp:b.hp,shield:b.shield,enemyHp:b.enemyHp});checkBattleOutcome(b);
}
function battleTick(b){
 const start=b.log.length,attack=b.stats.atk,boost=b.foodAttackTurns>0?b.foodAttack||0:0;
 try{if(boost)b.stats.atk=Math.round(attack*(1+boost));runBattleTurn(b);}finally{b.stats.atk=attack;}
 const row=b.log.length>start?b.log.at(-1):null;if(row?.actor==='hero'){if(b.foodCooldown>0)b.foodCooldown--;if(b.foodAttackTurns>0){b.foodAttackTurns--;row.foodBoost=boost;if(boost)row.text+=' · 料理增幅';if(!b.foodAttackTurns)b.foodAttack=0;}}
}

function checkBattleOutcome(b){b.outcome=b.enemyHp<=0?'win':b.hp<=0?'lose':b.log.length>=120?'draw':'ongoing';return b.outcome;}
function castBattleSkill(b){
 const skill=ultimateSkill(b.weapon);if(!skill||b.skillUsed||b.guarding||b.outcome!=='ongoing')return false;
 b.skillUsed=true;const mult=elementMultiplier(elementOf(b.weapon),elementOf(b.monster)),raw=Math.max(1,Math.round(b.stats.atk*skill.power*mult)+b.stats.arcane),absorbed=Math.min(b.enemyWard||0,raw),damage=Math.min(b.enemyHp,raw-absorbed);b.enemyWard=Math.max(0,(b.enemyWard||0)-absorbed);b.enemyHp-=damage;
 const healed=Math.min(b.hpMax-b.hp,Math.round(b.hpMax*(skill.heal||0)));b.hp+=healed;
 const addedShield=Math.round(b.stats.def*(skill.shield||0));b.shield+=addedShield;
 b.enemyDef=Math.round(b.enemyDef*(1-(skill.break||0)));if(skill.break&&bossTraitIndex(b.monster)===2)b.enemyDef=Math.max(0,b.enemyDef-Math.round(b.monster.def*.03));b.enemyClock+=(skill.delay||0)*1000/Math.max(1,b.monster.spd);
 b.log.push({actor:'hero',skill:true,damage,hp:b.hp,shield:b.shield,enemyHp:b.enemyHp,text:'✦ '+skill.name+'！'+damage+' 傷害'+(absorbed?' · 敵盾吸收 '+absorbed:'')+(healed?' · 回復 '+healed:'')+(addedShield?' · 護盾 +'+addedShield:'')+(skill.break?' · 破甲':'')+(skill.delay?' · 延緩敵方':'')});checkBattleOutcome(b);return true;
}
// Kept pure for balance checks; the actual battle advances one action at a time.
function simulateExpedition(w,monster,useSkill=false){const b=expeditionBattleState(w,monster);if(useSkill)castBattleSkill(b);while(b.outcome==='ongoing')battleTick(b);return b;}
let expeditionAdvanceTimer=null;
function consumeExpeditionWeapon(chosen){
 if(chosen.key==='lab')return !!sandboxSession;
 if(chosen.key==='hand'){if(hand!==chosen.w)return false;hand=null;}
 else{const [where,index]=chosen.key.split(':'),list=where==='g'?g:where==='pack'?pack:where==='bag'?bag:null,i=Number(index);if(!list||list[i]!==chosen.w)return false;if(where==='bag')list.splice(i,1);else list[i]=null;}
 return true;
}
function tagSwitchBattle(b){
 if(!b||!b.offhand||b.resolved||b.outcome!=='ongoing'||b.guarding||(b.tagCooldown||0)>0)return false;
 const prevW=b.weapon,prevS=b.stats,prevSkill=b.skillUsed;
 b.weapon=b.offhand;b.stats=b.offhandStats||computeExpeditionWeaponStats(b.weapon);b.skillUsed=!!b.offhandSkillUsed;
 b.offhand=prevW;b.offhandStats=prevS;b.offhandSkillUsed=!!prevSkill;
 b.tagCooldown=3;
 const e1=elementOf(prevW),e2=elementOf(b.weapon),em=elementOf(b.monster),mult=elementMultiplier(e2,em);
 const resonance=e1!=='none'&&e2!=='none'&&e1!==e2;
 const power=resonance?1.55:1.15;
 const raw=Math.max(1,Math.round(b.stats.atk*mult*power)-Math.floor(b.enemyDef*.45))+b.stats.arcane;
 const absorbed=Math.min(b.enemyWard||0,raw),damage=Math.min(b.enemyHp,raw-absorbed);
 b.enemyWard=Math.max(0,(b.enemyWard||0)-absorbed);b.enemyHp-=damage;
 const canInterrupt=!!(b.chargeName&&b.chargeRemainingMs>0)&&([5,8].includes(b.weapon.c)||mult>=1.5||resonance);
 if(canInterrupt){
  b.chargeName=null;b.chargeRemainingMs=0;b.chargeTurn=0;b.bossStunned=1;
  b.enemyClock+=600/Math.max(1,b.monster.spd);
 }
 b.log.push({actor:'hero',skill:true,tag:true,resonance,interrupted:canInterrupt,damage,hp:b.hp,shield:b.shield,enemyHp:b.enemyHp,text:'🔄 換手連攜「'+itemName(b.weapon)+'」！'+damage+' 傷害'+(resonance?' · 元素共鳴！':'')+(canInterrupt?' · ⚡打斷蓄力並暈眩！':'')+(absorbed?' · 敵盾吸收 '+absorbed:'')});
 checkBattleOutcome(b);return true;
}
function useExpeditionTag(){
 syncExpeditionEffects();const b=expeditionState.lastBattle;if(!b||!tagSwitchBattle(b))return;
 expeditionBattleStep=b.log.length;combatSound('hero');if(b.outcome!=='ongoing')settleExpeditionBattle(b);
 renderExpeditionBattle();showBattleFeedback(b.log.at(-1));
}
function beginExpedition(confirmed=false){
 syncExpeditionDay();if((!sandboxSession&&(lives<=0||expeditionStage>expeditionState.unlocked||expeditionCleared(expeditionStage)))||$('expeditionSetup').hidden)return;
 if(!sandboxSession&&lives===1&&!confirmed){confirmBox('只剩最後一顆愛心','這次遠征若落敗，會失去最後一顆愛心並結束遊戲。出戰武器也會消耗。確定要挑戰嗎？','仍要挑戰',()=>beginExpedition(true));return;}
 const list=expeditionWeapons(),chosen=list.find(x=>x.key===expeditionSelected);if(!chosen)return;if(chosen.w.protected){toast('請先取消武器保護才能出戰');return;}
 const offhandChosen=expeditionOffhand&&expeditionOffhand!==chosen.key?list.find(x=>x.key===expeditionOffhand&&!x.w.protected):null;
 if(expeditionFoodSelected&&!expeditionFoodOptions().some(x=>x.w===expeditionFoodSelected)){expeditionFoodSelected=null;renderExpeditionFoodSetup();toast('選定料理已不可用，請重新選擇。');return;}
 const b=expeditionBattleState(chosen.w,expeditionMonster(expeditionStage),offhandChosen?offhandChosen.w:null);b.foodChoice=expeditionFoodSelected;
 if(!consumeExpeditionWeapon(chosen))return;
 if(offhandChosen){
  // Re-index if both were in bag and main was earlier in array
  const sameBag=chosen.key.startsWith('bag:')&&offhandChosen.key.startsWith('bag:');
  const okOff=sameBag?consumeExpeditionWeapon({...offhandChosen,key:'bag:'+(Number(offhandChosen.key.split(':')[1])>(Number(chosen.key.split(':')[1]))?Number(offhandChosen.key.split(':')[1])-1:Number(offhandChosen.key.split(':')[1]))}):consumeExpeditionWeapon(offhandChosen);
 }
 battleUserPaused=false;battleLastAdvance=0;expeditionFoodOpen=false;stopExpeditionPlayback();expeditionState.attempts++;expeditionState.lastBattle={...b,stage:expeditionStage,gold:0,loot:null,first:true,day};expeditionSelected='';expeditionOffhand='';expeditionBattleStep=0;
 if(sandboxSession&&typeof triggerPetAssist==='function')triggerPetAssist('expedition',expeditionState.lastBattle);
 // Save the consumed weapon before the first action. Reload/exit never refunds it or grants an unearned reward.
 saveNow();if(sandboxSession)saveReviewProgress();render();$('expeditionSetup').hidden=true;$('expeditionBattle').hidden=false;renderExpeditionBattle();
 expeditionTimer=setInterval(advanceExpeditionBattle,420);startExpeditionFeedbackClock();
}
function stepExpeditionBattle(){
 const b=expeditionState.lastBattle;if(!b||b.outcome!=='ongoing'){stopExpeditionPlayback();return;}
 const rows=b.log.length;battleTick(b);expeditionBattleStep=b.log.length;if(b.log.length>rows)combatSound(b.log.at(-1).actor);
 if(b.outcome!=='ongoing')settleExpeditionBattle(b);renderExpeditionBattle();
}
function advanceExpeditionBattle(){
 const b=expeditionState.lastBattle;if(!b||b.resolved||b.outcome!=='ongoing')return stepExpeditionBattle();const now=Date.now();syncExpeditionEffects(now);
 if(battleUserPaused||document.hidden||battleLastAdvance&&now-battleLastAdvance<400)return;
 if((b.guarding||b.heroClock>b.enemyClock)&&b.chargeName&&b.chargeRemainingMs>0)return;
 battleLastAdvance=now;const rows=b.log.length;stepExpeditionBattle();if(b.log.length>rows)showBattleFeedback(b.log.at(-1));
}
function useExpeditionSkill(){syncExpeditionEffects();const b=expeditionState.lastBattle;if(!b||!castBattleSkill(b))return;expeditionBattleStep=b.log.length;combatSound('hero');if(b.outcome!=='ongoing')settleExpeditionBattle(b);renderExpeditionBattle();if(typeof triggerExpeditionCutIn==='function')triggerExpeditionCutIn(b.weapon);}
function settleExpeditionBattle(b){
 if(!b||b.resolved||b.outcome==='ongoing')return;stopExpeditionPlayback();b.resolved=true;b.guarding=false;b.guardRemainingMs=0;b.chargeName=null;b.chargeRemainingMs=0;
 if(b.outcome==='win'&&!expeditionCleared(b.stage)){
  b.gold=Math.round(b.monster.gold*(1+medalBonuses().expeditionGold+(typeof contractBonuses==='function'?contractBonuses().expeditionGold||0:0)));b.loot=b.stage<20?{k:'bp',id:b.stage}:null;coins+=b.gold;earned+=b.gold;dEarn+=b.gold;expeditionState.victories++;expeditionState.wonToday.push(b.stage);if(b.stage<20){expeditionState.cleared.push(b.stage);grantBlueprintItem(b.stage);}else expeditionState.endless=Math.max(expeditionState.endless||0,b.stage-19);expeditionState.unlocked=b.stage+1;
 }else if(b.outcome==='lose'&&!sandboxSession)lives=Math.max(0,lives-1);
 syncAchievementMedals();if(lives<=0)removeSave(runId);saveHi();render();saveNow();
 reviewMetrics.battles.push({stage:b.stage+1,result:b.outcome==='win'?'勝利':b.outcome==='lose'?'生命歸零':'回合上限或撤退',supplies:b.foodUsed||0});reviewMetrics.battles=reviewMetrics.battles.slice(-50);saveReviewProgress();
}
function stopExpeditionPlayback(){stopExpeditionFeedbackClock();clearBattleFeedback();if(expeditionTimer!==null){clearInterval(expeditionTimer);expeditionTimer=null;}if(expeditionAdvanceTimer!==null){clearTimeout(expeditionAdvanceTimer);expeditionAdvanceTimer=null;}}
function finishExpeditionPlayback(){
 const b=expeditionState.lastBattle;if(!b||b.resolved)return;while(b.outcome==='ongoing'){primeExpeditionCharge(b);advanceExpeditionEffects(b,420+(b.heroClock>b.enemyClock?b.chargeRemainingMs||0:0));battleTick(b);}expeditionBattleStep=b.log.length;settleExpeditionBattle(b);renderExpeditionBattle();
}
function showExpeditionSetup(){stopExpeditionPlayback();expeditionFoodSelected=null;$('expeditionSetup').hidden=false;$('expeditionBattle').hidden=true;renderExpedition();$('expeditionSetup').scrollIntoView?.({block:'start'});}
function openExpedition(){
 if(typeof isForgeEnabled==='function'&&!isForgeEnabled()){toast('餐廳模式未開放遠征。');return;}
 syncExpeditionDay();const b=expeditionState.lastBattle;
 if(b&&b.outcome==='ongoing'&&!b.resolved){$('expeditionP').style.display='flex';$('expeditionSetup').hidden=true;$('expeditionBattle').hidden=false;renderExpeditionBattle();if(expeditionTimer===null)expeditionTimer=setInterval(advanceExpeditionBattle,420);startExpeditionFeedbackClock();return;}
 expeditionStage=sandboxSession?Math.max(0,expeditionLab.stage-1):expeditionState.unlocked;saveNow();$('expeditionP').style.display='flex';showExpeditionSetup();
}
function closeExpedition(){
 const b=expeditionState.lastBattle;if(b?.outcome==='ongoing'&&!b.resolved){b.outcome='draw';settleExpeditionBattle(b);}stopExpeditionPlayback();$('expeditionP').style.display='none';if(lives<=0)gameOver('遠征落敗，最後一顆愛心已用完。');
}
const EXPEDITION_GUARD_MS=3000,EXPEDITION_CHARGE_MS=1500;let expeditionFeedbackTimer=null;
function expeditionBossAbility(b){
 const turn=(b.enemyTurns||0)+1,kind=(b.monster||expeditionMonster(b.stage||0)).kind;
 return kind==='dragon'&&(turn-1)%3===1?'蓄力重擊 ×2':kind==='wolf'&&turn%3===0?'雙段連擊':kind==='golem'&&turn%3===0?'硬化攻擊':null;
}
function primeExpeditionCharge(b){
 if(b.resolved||b.outcome!=='ongoing'){b.chargeRemainingMs=0;b.chargeName=null;b.chargeTurn=0;return;}
 const ability=expeditionBossAbility(b),turn=(b.enemyTurns||0)+1;
 if(!ability){b.chargeRemainingMs=0;b.chargeName=null;b.chargeTurn=0;return;}
 if(b.chargeTurn!==turn){b.chargeTurn=turn;b.chargeRemainingMs=EXPEDITION_CHARGE_MS;}b.chargeName=ability;
}
function advanceExpeditionEffects(b,elapsed){
 if(!b||b.resolved||b.outcome!=='ongoing')return;const dt=Math.max(0,elapsed||0);
 b.guardRemainingMs=Math.max(0,(b.guardRemainingMs||0)-dt);b.guarding=b.guardRemainingMs>0;
 if(b.chargeName)b.chargeRemainingMs=Math.max(0,(b.chargeRemainingMs||0)-dt);
}
function syncExpeditionEffects(now=Date.now()){
 const b=expeditionState.lastBattle;if(!b)return;const elapsed=b.effectStamp?Math.max(0,now-b.effectStamp):0;b.effectStamp=now;
 if(!battleUserPaused&&!document.hidden&&!$('expeditionBattle').hidden&&$('expeditionP').style.display!=='none')advanceExpeditionEffects(b,elapsed);
 primeExpeditionCharge(b);renderExpeditionProgress();
}
function renderExpeditionProgress(){
 const b=expeditionState.lastBattle,ongoing=b&&!b.resolved&&b.outcome==='ongoing',guard=ongoing&&(b.guardRemainingMs||0)>0,charge=ongoing&&!!b.chargeName;
 $('expeditionGuardMeter').hidden=!guard;$('expeditionBossCharge').hidden=!charge;
 if(guard){$('expeditionGuardProgress').max=EXPEDITION_GUARD_MS;$('expeditionGuardProgress').value=b.guardRemainingMs;$('expeditionGuardTime').textContent=(b.guardRemainingMs/1000).toFixed(1)+' 秒'+(battleUserPaused?' · 暫停':'');}
 $('expeditionSkill').disabled=!ongoing||!!b.skillUsed||!!guard;
 if(charge){$('expeditionChargeProgress').max=EXPEDITION_CHARGE_MS;$('expeditionChargeProgress').value=EXPEDITION_CHARGE_MS-b.chargeRemainingMs;$('expeditionChargeName').textContent=(b.monster||expeditionMonster(b.stage||0)).name+' · '+b.chargeName;$('expeditionChargeTime').textContent=battleUserPaused?'已暫停':b.chargeRemainingMs>0?'蓄力 '+(b.chargeRemainingMs/1000).toFixed(1)+' 秒':'蓄力完成';}
}
function startExpeditionFeedbackClock(){
 if(expeditionFeedbackTimer!==null)return;const b=expeditionState.lastBattle;if(b)b.effectStamp=Date.now();syncExpeditionEffects();expeditionFeedbackTimer=setInterval(syncExpeditionEffects,50);
}
function stopExpeditionFeedbackClock(){if(expeditionFeedbackTimer!==null)clearInterval(expeditionFeedbackTimer);expeditionFeedbackTimer=null;}
function expeditionHealthHTML(b){
 const hp=Math.max(0,b.hp),shield=Math.max(0,b.shield||0),healed=Math.min(hp,Math.max(0,b.foodRecovered||0));b.healthShieldCapacity=Math.max(shield,b.healthShieldCapacity||0);const scale=Math.max(1,b.hpMax+b.healthShieldCapacity),width=n=>(Math.max(0,n)/scale*100).toFixed(3)+'%';
 return '<div class="exp-health-meter" role="img" aria-label="生命 '+hp+' / '+b.hpMax+'，料理恢復剩餘 '+healed+'，護盾 '+shield+'"><span class="exp-health-base" style="width:'+width(hp-healed)+'"></span><span class="exp-health-food" style="width:'+width(healed)+'"></span><span class="exp-health-shield" style="width:'+width(shield)+'"></span></div><span class="exp-health-key"><i>生命</i><i>料理回復</i><i>護盾'+(shield?' '+shield:'')+'</i></span>';
}
document.addEventListener('visibilitychange',()=>{const b=expeditionState.lastBattle;if(b)b.effectStamp=Date.now();battleLastAdvance=Date.now();});

const EXPEDITION_ARENA_ART={
 forest:'assets/arena/arena_forest.5528812724e2.jpg',
 magma:'assets/arena/arena_magma.3f8c6a56711e.jpg',
 frost:'assets/arena/arena_frost.28c4121b2cef.jpg',
 sanctum:'assets/arena/arena_sanctum.d4060a08cb02.jpg'
};
const WORKSHOP_FAMILIAR_ART={
 forge:'assets/arena/forge_familiar.e183ae1722af.png',
 kitchen:'assets/arena/kitchen_familiar.169e28c0ed42.png',
 hero:'assets/arena/expedition_hero.5c3b4c17bbe7.png',
 crest:'assets/arena/legend_anvil_crest.0c9710eeecad.png'
};
function expeditionArenaTheme(stage){
 const s=Math.max(0,Number(stage)||0);
 if(s>=15)return 'sanctum';
 if(s>=10)return 'frost';
 if(s>=5)return 'magma';
 return 'forest';
}

function renderExpeditionBattle(){
 const b=expeditionState.lastBattle;if(!b)return;syncExpeditionEffects();updateBattlePace();renderExpeditionFood();const m=b.monster||{...EXPEDITIONS[b.stage],element:'none'},done=b.resolved;
 const arena=$('expeditionArena'),theme=expeditionArenaTheme(b.stage);
 if(arena){arena.dataset.arena=theme;arena.style.setProperty('--arena-bg','url("'+EXPEDITION_ARENA_ART[theme]+'")');}
 const enemyPct=Math.max(0,Math.min(100,(b.enemyHp/Math.max(1,m.hp))*100)).toFixed(2);
 const prevEnemyPct=(typeof b._lastEnemyPct==='number'?b._lastEnemyPct:100).toFixed(2);
 b._lastEnemyPct=Number(enemyPct);
 const offhandBadge=b.offhand?'<span class="exp-offhand-pill" title="副武器：'+esc(itemName(b.offhand))+'">🔄 副：'+esc(itemName(b.offhand))+'</span>':'';
 arena.innerHTML='<div class="exp-stage-fx" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div class="exp-fighter is-hero"><div class="exp-hero-rig"><img class="exp-hero-sprite" src="'+WORKSHOP_FAMILIAR_ART.hero+'" alt="鍛造冒險者" decoding="async"><span class="exp-held-weapon">'+hex(b.weapon.c,bands(b.weapon),'',b.weapon.t,b.weapon)+'</span></div><b>'+itemName(b.weapon)+'</b>'+offhandBadge+'<small>♥ '+b.hp+' / '+b.hpMax+'</small>'+expeditionHealthHTML(b)+'</div><strong>VS</strong><div class="exp-fighter is-enemy"><div><span class="exp-rune-ring" aria-hidden="true"></span>'+monsterArt(m)+'</div><div class="exp-enemy-title"><b>'+m.name+'</b>'+elementBadge(m.element,'battle-element')+'</div><small>♥ '+b.enemyHp+' / '+m.hp+'</small><div class="exp-enemy-hpwrap"><span class="exp-hp-ghost" style="width:'+prevEnemyPct+'%"></span><progress max="'+m.hp+'" value="'+b.enemyHp+'" aria-label="怪物生命值"></progress></div><span class="exp-health-key exp-monster-key" aria-hidden="true"></span></div>';
 const ghost=arena.querySelector('.exp-hp-ghost');
 if(ghost)requestAnimationFrame(()=>{ghost.style.width=enemyPct+'%';});
 $('expeditionLog').innerHTML=(done?b.log:b.log.slice(-5)).map(x=>'<p class="'+x.actor+(x.skill?' skill-hit':'')+'">'+esc(x.text)+'</p>').join('')||'<p>武器已投入遠征；可在戰鬥中施放終極武器技能或換手連攜。</p>';
 $('expeditionLog').dataset.complete=String(done);$('expeditionGuard').hidden=done;$('expeditionIntent').textContent=done?'本次戰鬥已結束':('敵方下次：'+bossIntent(b)+(b.bossStunned>0?' · 💫 暈眩中':'')+(b.bossHardened?' · 現正硬化':'')+(b.guarding?' · 防禦中（停止攻擊、減傷60%）':''));if(!done&&expandedGameEnabled()&&b.foodAttackTurns>0)$('expeditionIntent').textContent+=' · 🍖 攻擊 +'+Math.round((b.foodAttack||0)*100)+'%（剩 '+b.foodAttackTurns+' 次）';if(!done&&b.enemyWard)$('expeditionIntent').textContent+=' · 怪物護盾 '+b.enemyWard;$('expeditionGuard').disabled=done||b.guardUsed;$('expeditionGuard').textContent=b.guardUsed?'🛡 已使用防禦架勢':'🛡 防禦3秒 · 停止攻擊、減傷60%（每場一次）';
 const tagBtn=$('expeditionTag');
 if(tagBtn){
  tagBtn.hidden=done||!b.offhand;
  if(!tagBtn.hidden){
   const cd=b.tagCooldown||0;
   tagBtn.disabled=done||!!b.guarding||cd>0;
   tagBtn.textContent=cd>0?('🔄 換手冷卻（還需 '+cd+' 次攻擊）'):('🔄 換手連攜：'+itemName(b.offhand)+(b.chargeName&&b.chargeRemainingMs>0?' ⚡可打斷蓄力':''));
  }
 }
 const skill=ultimateSkill(b.weapon);$('expeditionSkill').hidden=done||!skill;$('expeditionSkill').disabled=done||b.skillUsed||b.guarding;$('expeditionSkill').textContent=skill?(b.skillUsed?'✓ 已施放 '+skill.name:'✦ 施放 '+skill.name):'';
 $('expeditionResult').innerHTML=done?'<h3>'+({win:'🏆 遠征勝利',lose:'遠征落敗',draw:'已撤退'}[b.outcome])+'</h3><p>'+(b.outcome==='win'?'獲得 '+b.gold+' 金幣'+(b.loot?'＋'+itemName(b.loot):'')+'。':b.outcome==='lose'?'失去一顆愛心，剩餘 '+lives+' 顆。':'未獲得獎勵，出戰武器已消耗。')+'</p>'+(b.outcome==='win'&&b.stage>=10&&b.stage<20?'<button class="ultimate-unlocked" onclick="openUltimateArt('+b.stage+')">'+ultimatePixelArt(b.stage)+'<span>終極藍圖已解鎖 · 查看高清美術 ↗</span></button>':''):'';
 $('expeditionAgain').textContent=lives<=0?'結束旅程':'返回遠征';$('expeditionSkip').hidden=done;$('expeditionAgain').hidden=!done;
}

function renderExpedition(){
 renderExpeditionFoodSetup();syncExpeditionDay();renderExpeditionLab();const options=expeditionWeapons().filter(x=>!x.w.protected);if(!options.some(x=>x.key===expeditionSelected))expeditionSelected=options[0]?.key||'';if(expeditionOffhand===expeditionSelected||!options.some(x=>x.key===expeditionOffhand))expeditionOffhand='';
 const chosen=options.find(x=>x.key===expeditionSelected),offChosen=options.find(x=>x.key===expeditionOffhand),m=expeditionMonster(expeditionStage),cleared=(!sandboxSession&&expeditionCleared(expeditionStage));
 const expEl=$('expeditionP');if(expEl?.dataset)expEl.dataset.cycle=expeditionStage>=20?'3':expeditionStage>=10?'2':'1';
 $('expeditionAttempts').textContent=(expeditionStage>=20?'無限模式 · 第 '+(expeditionStage-19)+' 隻':expeditionStage>=10?'二周目':'一周目')+' · 第 '+day+' 天 · 累計勝利 '+expeditionState.victories+' 場 · 無限通關 '+(expeditionState.endless||0)+' 隻';
 $('expeditionStages').innerHTML=EXPEDITIONS.map((x,i)=>{const isCleared=expeditionState.cleared.includes(i),isLocked=!sandboxSession&&i>expeditionState.unlocked;return '<button data-exp-stage="'+i+'" data-cycle="'+(i>=10?2:1)+'"'+(isCleared?' data-cleared="true"':'')+(isLocked?' data-locked="true"':'')+' '+(!sandboxSession&&(i>expeditionState.unlocked||expeditionCleared(i))?'disabled':'')+' aria-label="第 '+(i+1)+' 關 '+x.name+'" aria-pressed="'+(i===expeditionStage)+'">'+(isCleared?'✓':i>expeditionState.unlocked?'·':'⚑')+(i+1)+'</button>';}).join('')+((sandboxSession||expeditionState.cleared.includes(19))?'<button data-exp-stage="'+(20+(expeditionState.endless||0))+'" data-cycle="3" aria-pressed="'+(expeditionStage>=20)+'">∞ '+((expeditionState.endless||0)+1)+'</button>':'');
 $('expeditionMonster').innerHTML='<div class="exp-monster-art">'+monsterArt(m)+'</div><div class="exp-monster-info"><div class="exp-monster-head"><small>第 '+(expeditionStage+1)+' 關 · '+m.area+'</small>'+elementBadge(m.element,'monster-element')+'</div><h3>'+m.name+'</h3><div class="exp-monster-stats"><span class="exp-stat-pill is-hp">♥ '+m.hp+'</span><span class="exp-stat-pill is-atk">⚔ '+m.atk+'</span><span class="exp-stat-pill is-def">🛡 '+m.def+'</span><span class="exp-stat-pill is-spd">💨 '+m.spd+'</span></div></div>';
 const mb=medalBonuses(),cb=typeof contractBonuses==='function'?contractBonuses():{battleAtk:0,battleDef:0,expeditionGold:0},expGold=Math.round(m.gold*(1+mb.expeditionGold+(cb.expeditionGold||0))),buffParts=[];
 if(mb.battleAtk+cb.battleAtk)buffParts.push('攻 +'+Math.round((mb.battleAtk+cb.battleAtk)*100)+'%');if(mb.battleDef+cb.battleDef)buffParts.push('防 +'+Math.round((mb.battleDef+cb.battleDef)*100)+'%');if(mb.battleSpd)buffParts.push('速 +'+Math.round(mb.battleSpd*100)+'%');if(mb.enchantExtra)buffParts.push('附魔每層 +'+mb.enchantExtra+'傷/盾');if(mb.battleStartShield)buffParts.push('開戰 +'+Math.round(mb.battleStartShield*100)+'%生命盾');if(mb.supplyBoost)buffParts.push('料理補給 +'+Math.round(mb.supplyBoost*100)+'%');
 $('expeditionBossRule').textContent=bossRule(m);$('expeditionReward').textContent=cleared?'已通關'+(expeditionStage===19?'，二周目全部完成！':'，請前往下一關。'):(expeditionStage>=20?'無限勝利：'+expGold+' 金幣':'首次勝利：'+expGold+' 金幣＋'+itemName(m.loot)+(expeditionStage>=10?' · 解鎖高清武器美術':''));
 $('expeditionWeapons').innerHTML=options.length?options.map(x=>{const isMain=x.key===expeditionSelected,isOff=x.key===expeditionOffhand;return '<div class="exp-weapon-wrap"><button class="exp-weapon '+(isMain?'selected':isOff?'is-offhand':'')+'" data-exp-weapon="'+x.key+'"><span class="exp-weapon-art">'+hex(x.w.c,bands(x.w),'',x.w.t,x.w)+'</span><span><b>'+(isMain?'[主] ':isOff?'[副] ':'')+esc(itemName(x.w))+'</b><small>'+x.source+' · ⚔'+weaponStats(x.w).atk+' 🛡'+weaponStats(x.w).def+' 💨'+weaponStats(x.w).spd+'</small></span></button>'+(options.length>=2&&!isMain?'<button type="button" class="exp-offhand-btn'+(isOff?' is-on':'')+'" data-exp-offhand="'+x.key+'">'+(isOff?'✓ 副武器':'+ 設副手')+'</button>':'')+'</div>';}).join(''):'<div class="exp-empty">沒有未受保護的可出戰武器。請先在冶煉廠鍛造武器；每次出戰都會消耗一把。</div>';
 const resonanceNote=(chosen&&offChosen)?(()=>{const e1=elementOf(chosen.w),e2=elementOf(offChosen.w),res=e1!=='none'&&e2!=='none'&&e1!==e2;return '<div class="exp-dual-banner"><b>🔄 雙兵連攜：'+esc(itemName(chosen.w))+' ＋ '+esc(itemName(offChosen.w))+'</b><small>戰鬥中可切換武器發動連攜攻擊並打斷 Boss 蓄力'+(res?' · ✨ 不同屬性觸發元素共鳴 ×1.55！':'')+'</small></div>';})():'';
 $('expeditionSelectedStats').innerHTML=chosen?resonanceNote+statsHTML(chosen.w)+weaponEnchantHTML(chosen.w)+ultimateSkillHTML(chosen.w)+elementMatchupHTML(chosen.w,m)+(buffParts.length?'<p class="exp-note">🏅 紀念章戰鬥加成（出戰生效）：'+buffParts.join(' · ')+'</p>':'')+'<p class="exp-note">⚠ 出戰後消耗所選武器（主／副手），勝利、失敗或撤退都不退回。</p>':'';
 if(!$('elementChart').innerHTML)$('elementChart').innerHTML=elementChartHTML();
 $('expeditionFight').disabled=!chosen||lives<=0||cleared;$('expeditionFight').textContent='消耗武器 · 開始挑戰';
 $('expeditionLast').textContent=expeditionState.lastBattle?'上次遠征：'+(expeditionState.lastBattle.monster||expeditionMonster(expeditionState.lastBattle.stage)).name+' · '+({win:'勝利',lose:'落敗',draw:'撤退',ongoing:'戰鬥中'}[expeditionState.lastBattle.outcome]):'';
}

function startExpeditionDemo(){
 $('title').style.display='none';cheat.m=false;cheat.s=false;start('normal',{test:true});
 $('seasonP').style.display='none';seasonNoticePending=false;
 const make=(c,t,m=0)=>({k:'w',c,t,cs:[t,t,t],parts:COMBO[c].split('').map(s=>({s:+s,t})),m,b:0,dts:[]});
 g=Array(W*H).fill(null);g[11]=make(0,0);g[12]=make(6,0);g[13]=make(9,1);g[16]=make(1,1,20);g[17]=make(4,2);g[18]=make(8,3,50);
 best=Array(10).fill(null);g.forEach(w=>{if(w)best[w.c]={...w};});
 quests=['atk','def','spd'].map(k=>({t:'stat_'+k,s:'a',p:0,n:1,x:{atk:30,def:28,spd:24}[k],r:230}));
 coins=600;sp=1;pendingChests=1;render();showTown();openExpedition();
}
$('expeditionStages').onclick=e=>{const b=e.target.closest('[data-exp-stage]');if(!b||b.disabled)return;expeditionStage=+b.dataset.expStage;if(sandboxSession)expeditionLab.stage=expeditionStage+1;renderExpedition();};
$('expeditionWeapons').onclick=e=>{
 const offBtn=e.target.closest('[data-exp-offhand]');
 if(offBtn){expeditionOffhand=expeditionOffhand===offBtn.dataset.expOffhand?'':offBtn.dataset.expOffhand;renderExpedition();return;}
 const b=e.target.closest('[data-exp-weapon]');if(!b)return;
 expeditionSelected=b.dataset.expWeapon;if(expeditionOffhand===expeditionSelected)expeditionOffhand='';renderExpedition();
};
$('expeditionAgain').onclick=()=>{if(lives<=0){closeExpedition();return;}if(expeditionState.lastBattle?.outcome==='win')expeditionStage=expeditionState.unlocked;showExpeditionSetup();};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-record-weapon]')){e.preventDefault();e.target.click();}});
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-record-weapon]');if(!item)return;
 const c=+item.dataset.recordWeapon,record=item.closest('[data-record-index]');const w=record?recs[+record.dataset.recordIndex]?.best?.[c]:best[c];
 if(w)openCraftedWeapon({...w,k:'w',c},record?'歷史紀錄':'本次最佳作品');
});


const LEGENDS=[
 {name:'苔冠獵爪',c:0,tier:0,recipe:[0,1,6],scale:1.5,price:1.15,magic:10,color:'#80d79b',trait:'翠刃工藝：攻擊額外提升 12%。'},
 {name:'逐風長矛',c:3,tier:0,recipe:[3,6,1],scale:1.5,price:1.17,magic:10,color:'#81d9eb',trait:'逐風工藝：速度額外提升 15%。'},
 {name:'岩心大盾',c:9,tier:1,recipe:[9,2,4],scale:1.55,price:1.19,magic:15,color:'#c4bd85',trait:'岩心工藝：防禦額外提升 15%。'},
 {name:'竊影大劍',c:1,tier:1,recipe:[1,0,3,8],scale:1.6,price:1.21,magic:20,color:'#c4a1ef',trait:'影刃工藝：攻擊與速度額外提升 8%。'},
 {name:'霜衛聖鎧',c:4,tier:2,recipe:[4,9,2,5],scale:1.6,price:1.23,magic:25,color:'#b6ecf1',trait:'霜衛工藝：防禦額外提升 15%。'},
 {name:'熔核戰錘',c:5,tier:2,recipe:[5,8,1],scale:1.65,price:1.25,magic:30,color:'#f3a06a',trait:'熔核工藝：攻擊額外提升 15%。'},
 {name:'夜行長棍',c:6,tier:3,recipe:[6,3,0,2],scale:1.7,price:1.27,magic:35,color:'#ba9ce7',trait:'夜行工藝：速度額外提升 18%。'},
 {name:'遺跡破城鏟',c:7,tier:3,recipe:[7,5,9,4],scale:1.7,price:1.29,magic:40,color:'#e9cb83',trait:'破城工藝：攻擊與防禦額外提升 10%。'},
 {name:'龍焰巨斧',c:8,tier:4,recipe:[8,1,5,3,4],scale:1.75,price:1.32,magic:45,color:'#f2b477',trait:'龍焰工藝：攻擊額外提升 18%。'},
 {name:'星隕盾刃',c:2,tier:4,recipe:[2,9,1,0,6],scale:1.8,price:1.35,magic:50,color:'#e9d4ff',trait:'星隕工藝：攻擊、防禦、速度額外提升 8%。'}
];
const LEGEND_BONUS=[{atk:1.12},{spd:1.15},{def:1.15},{atk:1.08,spd:1.08},{def:1.15},{atk:1.15},{spd:1.18},{atk:1.1,def:1.1},{atk:1.18},{atk:1.08,def:1.08,spd:1.08}];
// The second journey uses exactly named first-journey legends as ingredients.
const ULTIMATE_ART=["assets/ultimate/0.9ffd61a6ed70.jpg","assets/ultimate/1.dfe50648d0f3.jpg","assets/ultimate/2.01b0f2c37981.jpg","assets/ultimate/3.bef7b35d37e7.jpg","assets/ultimate/4.1c5c214e9a34.jpg","assets/ultimate/5.a6ed0adc72d4.jpg","assets/ultimate/6.30c9ced58943.jpg","assets/ultimate/7.1da0b99ac4a9.jpg","assets/ultimate/8.49b26f45cb33.jpg","assets/ultimate/9.dffb97620ad4.jpg"];
const ULTIMATES=[
 {name:'翠嵐龍牙',c:3,recipe:[0,1],color:'#88f1c6',skill:{name:'翠嵐連牙',power:3.2,heal:.18,desc:'造成 320% 攻擊傷害，回復 18% 最大生命。'}},
 {name:'玄岩夜裁',c:1,recipe:[2,3],color:'#b6a2fb',skill:{name:'碎岩裁決',power:3.6,break:.45,desc:'造成 360% 攻擊傷害，敵方防禦永久降低 45%。'}},
 {name:'熔霜聖錘',c:5,recipe:[4,5],color:'#9de9ef',skill:{name:'熔霜聖域',power:3,shield:1.2,desc:'造成 300% 攻擊傷害，獲得防禦 ×120% 的護盾。'}},
 {name:'夜行破城杖',c:6,recipe:[6,7],color:'#e0b5ff',skill:{name:'夜幕破城',power:3.3,delay:2,desc:'造成 330% 攻擊傷害，延緩敵方兩個行動週期。'}},
 {name:'星焰龍皇斧',c:8,recipe:[8,9],color:'#ffce84',skill:{name:'龍皇星墜',power:4.5,desc:'造成 450% 攻擊傷害，無視敵方防禦。'}},
 {name:'萬象天穹槍',c:3,recipe:[0,1,2],color:'#a1f5dd',skill:{name:'萬象天穹',power:4.5,heal:.3,break:.35,desc:'造成 450% 攻擊傷害，回復 30% 最大生命，敵方防禦降低 35%。'}},
 {name:'永夜霜王刃',c:1,recipe:[3,4,6],color:'#c1b7ff',skill:{name:'永夜霜封',power:4.8,delay:3,shield:1,desc:'造成 480% 攻擊傷害，延緩敵方三個行動週期，獲得防禦等量護盾。'}},
 {name:'熔星鎮界錘',c:5,recipe:[5,7,9],color:'#ffb985',skill:{name:'鎮界熔星',power:5.2,break:.5,desc:'造成 520% 攻擊傷害，敵方防禦永久降低 50%。'}},
 {name:'龍魂翠影爪',c:0,recipe:[0,3,8],color:'#b5ee93',skill:{name:'龍魂追獵',power:5.5,heal:.25,delay:2,desc:'造成 550% 攻擊傷害，回復 25% 最大生命，延緩敵方兩個行動週期。'}},
 {name:'終焉星冕盾刃',c:2,recipe:[9,1,4],color:'#f6e5ad',skill:{name:'終焉星冕',power:6.5,heal:.35,shield:1.5,break:.5,desc:'造成 650% 攻擊傷害，回復 35% 最大生命、獲得防禦 ×150% 護盾，敵方防禦降低 50%。'}}
];
ULTIMATES.forEach((u,i)=>{LEGENDS.push({...u,tier:4,ultimate:true,scale:1,price:i<5?1.8:2.2,magic:i<5?80:120,trait:u.skill.name+'：'+u.skill.desc+' 每場戰鬥限施放一次，無視防禦並計算屬性倍率。'});LEGEND_BONUS.push({});});
function isUltimate(w){return isLegend(w)&&w.legendId>=10;}
function ultimateSkill(w){return isUltimate(w)?ULTIMATES[w.legendId-10].skill:null;}
function legendKind(id){return id>=10?'終極':'傳說';}
function requirementName(r){return r.legendId!==undefined?LEGENDS[r.legendId].name:NM[r.tier]+'級'+WN[r.c];}
function requirementArt(r){return r.legendId!==undefined?legendWeaponSVG(r.legendId):hex(r.c,C[r.tier],'',r.tier);}
function ultimateSaleQuote(w){
 const l=LEGENDS[w.legendId],ingredients=Array.isArray(w.legendIngredients)&&w.legendIngredients.length===l.recipe.length?w.legendIngredients:l.recipe.map(id=>baseLegendWeapon(id));
 return Math.ceil(ingredients.reduce((sum,x)=>sum+wp(x),0)*l.price);
}
function firstUltimateReward(id){return id>=10&&!hasLegendCollection(id)?(LEGENDS[id].recipe.length===2?2500:4500):0;}
function ultimateWeapon(id,ingredients){
 const u=LEGENDS[id],values=ingredients.map(weaponStats),three=ingredients.length===3,core={};
 // Two/three legends contribute every stat. Floors keep early copper recipes useful in NG+.
 const band=id-10,floor=three?{atk:320+(band-5)*40,def:260+(band-5)*30,spd:180+(band-5)*18}:{atk:165+band*18,def:140+band*15,spd:95+band*8};
 ['atk','def','spd'].forEach(k=>core[k]=Math.round(Math.max(floor[k],values.reduce((n,s)=>n+s[k],0)*(three?1.25:1.5))));
 if(u.c===3||u.c===6)core.spd=Math.round(core.spd*1.2);
 else if(u.c===2)core.def=Math.round(core.def*1.2);
 else core.atk=Math.round(core.atk*1.2);
 return {k:'w',c:u.c,t:4,cs:[4,4,4],legendId:id,legendCore:core,legendPrice:Math.ceil(ingredients.reduce((n,w)=>n+wp(w),0)*u.price),legendIngredients:JSON.parse(JSON.stringify(ingredients)),m:ingredients.reduce((n,w)=>n+(w.m||0),0)+u.magic,dts:ingredients.flatMap(w=>w.dts||[]).sort((a,b)=>b-a).slice(0,3),b:0,statVersion:2};
}
function ultimateSkillHTML(w){const skill=ultimateSkill(w);return skill?'<section class="ultimate-skill"><b>✦ 主動技能 · '+skill.name+'</b><p>'+skill.desc+'</p><small>每場限一次 · 技能傷害無視防禦，套用屬性相剋</small></section>':'';}
function ultimatePixelArt(id){
 const u=LEGENDS[id],i=id-10,c=u.color;
 const metal=['#4b4a73','#b5bdd8','#f4f4e6'],gold=['#80603b','#dab76b','#fff0b3'];
 let shape='';
 if(u.c===3||u.c===6){shape='<path fill="'+metal[0]+'" d="M29 24h7v35h-7zM23 18l9-16 10 16-8 12z"/><path fill="'+metal[1]+'" d="M31 25h3v32h-3zM26 18l6-13 6 13-5 8z"/><path fill="'+metal[2]+'" d="M32 6v18l-5-6z"/><path fill="'+gold[1]+'" d="M21 26l-7-8 3 14 13 6v-8zM42 26l7-8-3 14-12 6v-8zM27 45h11v4H27zM27 53h11v4H27z"/>';}
 else if(u.c===5){shape='<path fill="'+metal[0]+'" d="M8 8h47v23H8zM29 29h8v29h-8z"/><path fill="'+metal[1]+'" d="M10 10h40v17H10zM31 31h3v23h-3z"/><path fill="'+gold[1]+'" d="M6 12h8v14H6zM49 9h8v20h-8zM24 6h16v25H24zM27 52h12v7H27z"/><path fill="'+c+'" d="M28 10h8v16h-8z"/>';}
 else if(u.c===8){shape='<path fill="'+metal[0]+'" d="M28 6h8v54h-8zM27 13L9 5v10L2 22l7 12 19-10M36 13l18-8v10l7 7-7 12-18-10"/><path fill="'+metal[1]+'" d="M27 16L11 9v8l-5 6 5 7 16-9M37 16l15-7v8l5 6-5 7-15-9"/><path fill="'+gold[1]+'" d="M30 7h4v49h-4zM25 35h14v4H25zM25 49h14v4H25z"/>';}
 else if(u.c===0){shape='<path fill="'+gold[0]+'" d="M12 34h41v22H12z"/><path fill="'+metal[0]+'" d="M14 36L8 8l12 6 7 25M28 36L27 2l10 11v26M41 36l9-31 9 15-12 23"/><path fill="'+metal[1]+'" d="M17 34L12 13l5 4 7 20M31 35l-1-28 4 8v21M44 36l7-25 4 10-10 18"/><path fill="'+gold[1]+'" d="M14 38h37v14H14zM18 53h29v6H18z"/>';}
 else{shape='<path fill="'+metal[0]+'" d="M25 5l8-4 8 5v29l-8 9-8-9zM29 41h8v18h-8z"/><path fill="'+metal[1]+'" d="M28 8l5-4 5 4v26l-5 7-5-7z"/><path fill="'+metal[2]+'" d="M32 6v32l-3-5V9z"/><path fill="'+gold[1]+'" d="M17 34l9 5h15l8-5-3 11-10-2v12h-7V43l-9 2zM27 55h12v5H27z"/>';
  if(u.c===2)shape='<path fill="#4b4a73" d="M8 17l15-9 19 8v24L24 55 8 42z"/><path fill="#b5bdd8" d="M11 19l13-7 15 7v19L24 50 11 40z"/><path fill="'+gold[1]+'" d="M15 22l9-5 10 5v14L24 44 15 37z"/>'+shape;
 }
 let spark='';for(const [x,y]of [[9,42],[52,43],[17,7],[46,8],[8,28],[54,31]])spark+='<path fill="'+c+'" d="M'+x+' '+y+'h2v2h-2z"/>';
 return '<svg viewBox="0 0 64 64" role="img" aria-label="'+u.name+'" shape-rendering="crispEdges"><path fill="#211f3c" d="M22 0h21l16 14v35L43 63H21L4 48V15z" opacity=".45"/>'+spark+shape+'<path fill="'+c+'" d="M28 19l5-5 5 5-5 7z"/><path fill="#fffbed" d="M31 17h3v4h-3zM10 45h2v6h-2zM8 47h6v2H8zM51 12h2v6h-2zM49 14h6v2h-6z"/></svg>';
}
function ultimateArtHTML(id){
 if(id<10||!(albumHasBlueprint(id)||hasLegendBlueprint(id)))return '';
 return '<button class="ultimate-art-button" onclick="openUltimateArt('+id+')">'+ultimatePixelArt(id)+'<span>查看高清寫實武器美術 ↗</span></button>';
}
function openUltimateArt(id){
 if(id<10||!validLegendId(id)||!(albumHasBlueprint(id)||hasLegendBlueprint(id)))return;
 $('ultimateArtTitle').textContent=LEGENDS[id].name+' · 終極武器';$('ultimateArtImage').src=ULTIMATE_ART[id-10];$('ultimateArtImage').alt=LEGENDS[id].name+'高清寫實武器美術';$('ultimateArtInfo').textContent=LEGENDS[id].trait;$('ultimateArtP').style.display='flex';
}

const legendBlueprints=new Set(),legendCollection=new Set(),legendDemoBlueprints=new Set(),legendDemoCollection=new Set();
let legendForgeId=0,legendSelection=[];
function validLegendId(id){return Number.isInteger(id)&&id>=0&&id<LEGENDS.length;}
function isLegend(w){return !!w&&validLegendId(w.legendId)&&w.legendCore&&['atk','def','spd'].every(k=>Number.isFinite(w.legendCore[k])&&w.legendCore[k]>0);}
function readLegendSet(key,set){try{const a=JSON.parse(gameStorage.getItem(key)||'[]');if(Array.isArray(a))a.forEach(id=>{if(validLegendId(id))set.add(id)});}catch(e){}}
readLegendSet('forgeLegendBlueprintsV1',legendBlueprints);readLegendSet('forgeLegendCollectionV1',legendCollection);
function persistLegendSets(){if(testRun)return;try{gameStorage.setItem('forgeLegendBlueprintsV1',JSON.stringify([...legendBlueprints].sort((a,b)=>a-b)));gameStorage.setItem('forgeLegendCollectionV1',JSON.stringify([...legendCollection].sort((a,b)=>a-b)));}catch(e){}}
function hasLegendBlueprint(id){return testRun?legendDemoBlueprints.has(id):runLegendBlueprints.has(id);}
function hasLegendCollection(id){return testRun?legendDemoCollection.has(id):runLegendCollection.has(id);}
function unlockLegendBlueprint(id){if(!validLegendId(id))return;if(testRun){legendDemoBlueprints.add(id);return;}runLegendBlueprints.add(id);if(!legendBlueprints.has(id)){legendBlueprints.add(id);persistLegendSets();}}
function importLegendProgress(){if(sandboxSession)return;
 let changed=false;const unlock=id=>{if(validLegendId(id)&&!legendBlueprints.has(id)){legendBlueprints.add(id);changed=true;}};
 const scan=w=>{if(w?.k==='bp')unlock(w.id);if(isLegend(w)){unlock(w.legendId);if(!legendCollection.has(w.legendId)){legendCollection.add(w.legendId);changed=true;}}};
 const state=s=>{if(!s)return;(s.collections?.blueprints||[]).forEach(unlock);(s.collections?.legends||[]).forEach(id=>{if(validLegendId(id)){unlock(id);if(!legendCollection.has(id)){legendCollection.add(id);changed=true}}});(s.expedition?.cleared||[]).forEach(unlock);(s.legendProjects||[]).forEach(p=>{unlock(p.id);(p.filled||[]).forEach(scan)});[...(s.best||[]),...(s.g||[]),...(s.pack||[]),...(s.bag||[]),s.hand].forEach(scan);};
 saves.forEach(x=>state(x.state));recs.forEach(r=>(r.best||[]).forEach(scan));
 if(!testRun&&day>0){(expeditionState.cleared||[]).forEach(unlock);state({best,g,pack,bag,hand,legendProjects});}
 if(changed)persistLegendSets();
}
function legendSample(id,t=LEGENDS[id].tier){const l=LEGENDS[id];return {k:'w',c:l.c,t,parts:COMBO[l.c].split('').map(s=>({s:+s,t})),cs:[t,t,t],m:0,b:0,dts:[]};}
function legendaryWeapon(id,ingredients){
 if(id>=10)return ultimateWeapon(id,ingredients);
 const l=LEGENDS[id],t=Math.floor(ingredients.reduce((a,w)=>a+w.t,0)/ingredients.length),ref=weaponStats(legendSample(id,t)),values=ingredients.map(weaponStats),core={};
 ['atk','def','spd'].forEach(k=>{const avg=values.reduce((a,s)=>a+s[k],0)/values.length;core[k]=Math.round(Math.max(ref[k]*1.4,(ref[k]*.65+avg*.35)*l.scale)*(LEGEND_BONUS[id][k]||1));});
 const dts=ingredients.flatMap(w=>w.dts||[]).sort((a,b)=>b-a).slice(0,3);
 const price=Math.ceil(ingredients.reduce((a,w)=>a+wp(w),0)*l.price);
 return {k:'w',c:l.c,t,cs:[t,t,t],legendId:id,legendCore:core,legendPrice:price,legendIngredients:JSON.parse(JSON.stringify(ingredients)),m:ingredients.reduce((a,w)=>a+(w.m||0),0)+l.magic,dts,b:dts.reduce((a,x)=>a+.3*(x+1),0),statVersion:1};
}
const BLUEPRINT_SHAPES=[[[0,0],[0,1],[1,1]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[1,0],[0,1],[1,1],[2,1],[1,2]]];
const BLUEPRINT_TIERS=[[0,0,0],[0,0,0],[1,0,0],[1,0,0,1],[2,2,1,0],[2,2,2],[3,2,2,1],[3,2,2,1],[4,3,3,2,2],[4,3,3,4,2]];
ULTIMATES.forEach((u,i)=>{BLUEPRINT_SHAPES.push(i<5?[[0,0],[1,0]]:[[0,0],[0,1],[1,1]]);BLUEPRINT_TIERS.push(u.recipe.map(()=>4));});
let legendProjects=[],blueprintSequence=0,blueprintInspectId=0,blueprintRotation=0,blueprintProjectId='';
function blueprintShape(id,rotation=0){
 let a=BLUEPRINT_SHAPES[id].map(p=>[...p]);for(let i=0;i<((rotation%4)+4)%4;i++)a=a.map(([x,y])=>[-y,x]);
 const minX=Math.min(...a.map(p=>p[0])),minY=Math.min(...a.map(p=>p[1]));a=a.map(([x,y])=>[x-minX,y-minY]);
 return {cells:a,w:Math.max(...a.map(p=>p[0]))+1,h:Math.max(...a.map(p=>p[1]))+1};
}
function blueprintRequirement(id,k){if(id>=10){const legendId=LEGENDS[id].recipe[k];return {legendId,c:LEGENDS[legendId].c,tier:LEGENDS[legendId].tier};}return {c:LEGENDS[id].recipe[k],tier:BLUEPRINT_TIERS[id][k]};}
function blueprintAccepts(id,k,w){const r=blueprintRequirement(id,k);return !!w&&w.k==='w'&&(r.legendId!==undefined?isLegend(w)&&w.legendId===r.legendId:!isLegend(w)&&w.c===r.c&&w.t===r.tier);}
function blueprintSlotAt(i){for(const project of legendProjects){const slot=project.cells.indexOf(i);if(slot>=0)return {project,slot};}return null;}
function hasBlueprintItem(id){return hasLegendBlueprint(id);}
function grantBlueprintItem(id){unlockLegendBlueprint(id);}
function ensureBlueprintInventory(){bag=bag.filter(x=>x.k!=='bp');if(hand?.k==='bp'&&!hasLegendBlueprint(hand.id))hand=null;}

function blueprintShapeHTML(id,rotation=0){
 const s=blueprintShape(id,rotation);let a='';for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const k=s.cells.findIndex(p=>p[0]===x&&p[1]===y);if(k<0)a+='<span class="bp-shape-gap"></span>';else{const r=blueprintRequirement(id,k);a+='<span class="bp-shape-tile"><span class="bp-ghost">'+requirementArt(r)+'</span><b>'+(k+1)+'</b></span>';}}
 return '<span class="bp-shape" style="--bp-cols:'+s.w+';--bp-rows:'+s.h+';--bp-max:'+Math.max(s.w,s.h)+'">'+a+'</span>';
}
function legendAlbumSection(){
 return [0,10].map(start=>{const list=LEGENDS.slice(start,start+10),count=list.filter((_,i)=>albumHasBlueprint(start+i)).length;return '<section class="album-section legend-album-section '+(start?'legend-ultimate':'')+'"><h3>'+(start?'終極藍圖 · 二周目':'傳說藍圖 · 一周目')+' <small>'+count+'/10</small></h3><div class="album-grid">'+archiveLegendOrder(start).map(id=>{const l=LEGENDS[id];return '<button class="album-card '+(albumHasLegend(id)?'collected':albumHasBlueprint(id)?'blueprint-known':'uncollected')+'" data-legend="'+id+'">'+archiveSortValueHTML('weapons',id,null,true)+'<span class="album-art">'+(albumHasLegend(id)?legendWeaponSVG(id):legendBlueprintSVG(id))+(albumHasLegend(id)&&!albumFromHome?weaponStarsHTML(masterySample({k:'w',c:l.c,t:l.tier,legendId:id,legendCore:{atk:1,def:1,spd:1}})):'')+'</span><b>'+l.name+'</b><small>'+(albumHasLegend(id)?'已鍛造':albumHasBlueprint(id)?'藍圖已取得':'第 '+(id+1)+' 關')+'</small></button>';}).join('')+'</div></section>';}).join('');
}

function renderLegendAlbum(){$('albumWeapons').innerHTML=legendAlbumSection();}
function openLegendRecipes(){albumFromHome=false;importLegendProgress();ensureBlueprintInventory();albumTier=-2;renderWeaponAlbum();$('weaponAlbumP').style.display='flex';}
function openLegendBlueprint(id,readOnly=false){
 blueprintReadOnly=!!readOnly;
 if(!validLegendId(id))return;blueprintInspectId=id;blueprintRotation=hand?.k==='bp'&&hand.id===id?(hand.rot||0):0;
 renderBlueprintPreview();$('legendBlueprintP').style.display='flex';
}
function renderBlueprintPreview(){
 const id=blueprintInspectId,l=LEGENDS[id];$('legendBlueprintTitle').textContent=l.name+'・'+legendKind(id)+'藍圖';$('legendBlueprintArt').innerHTML=blueprintShapeHTML(id,blueprintRotation);
 $('legendBlueprintState').textContent=blueprintReadOnly?'首頁圖鑑僅供欣賞；進入遊戲後，可從武器箱的藍圖收藏使用藍圖。':hasLegendBlueprint(id)?'將藍圖移到手持欄，再拖曳到棋盤放置。':'第 '+(id+1)+' 關「'+EXPEDITIONS[id].name+'」首次勝利取得';
 const sample=blueprintReadOnly?baseLegendWeapon(id):masterySample(baseLegendWeapon(id));$('legendBlueprintStats').innerHTML='<p class="exp-note">'+legendKind(id)+'武器基礎能力 · 未附魔</p>'+statsHTML(sample)+ultimateSkillHTML(sample)+ultimateArtHTML(id)+(id>=10?'<p class="exp-note">售價為原料合計的 '+(LEGENDS[id].price*100)+'%。'+(firstUltimateReward(id)?'本局首次打造另得 '+firstUltimateReward(id)+' 金幣（不計分）。':'本局首次打造獎金已領取。')+'</p>':'');
 $('legendBlueprintRecipe').innerHTML='<div class="bp-requirements">'+l.recipe.map((c,k)=>{const r=blueprintRequirement(id,k);return '<div><b>'+(k+1)+'</b>'+requirementArt(r)+'<span>'+requirementName(r)+'</span></div>';}).join('')+'</div><p class="exp-note">'+(id>=10?'每格只接受上方指定名稱的一周目傳說武器；普通武器、其他傳說或終極武器都不能替代。':'每格需要指定種類與固定階級的普通武器，更高或更低階都不能放入。')+'原料會消耗，最後一件放入的位置產生成品。</p><p class="exp-note">'+l.trait+' 完成後藍圖回到收藏，可重複使用。點擊黃色格可撤回藍圖與已投入原料。</p>';
 $('blueprintGoalSet').hidden=blueprintReadOnly;const active=legendProjects.some(p=>p.id===id);$('legendBlueprintForge').hidden=blueprintReadOnly;$('legendBlueprintForge').disabled=!hasLegendBlueprint(id)||active;$('legendBlueprintForge').textContent=active?'這張藍圖已放在棋盤':'確認放置 · 移到手持欄';
}

function rotateBlueprint(){blueprintRotation=(blueprintRotation+1)%4;renderBlueprintPreview();}
function prepareBlueprintHand(){
 if(blueprintReadOnly)return;
 const id=blueprintInspectId;if(!hasLegendBlueprint(id)||legendProjects.some(p=>p.id===id))return;
 if(hand?.k==='bp'&&hand.id===id)hand.rot=blueprintRotation;
 else{if(hand&&hand.k!=='bp')bag.push(hand);hand={k:'bp',id,rot:blueprintRotation};}
 ['legendBlueprintP','bagP','weaponAlbumP','chestP'].forEach(id=>$(id).style.display='none');render();saveNow();say('傳說藍圖已移到手持欄，拖到棋盤空位放置。');
}
function stowHand(e){
 e?.stopPropagation();if(hand===null||busy||drag)return;
 const item=hand;if(item.k!=='bp')bag.push(item);hand=null;clearPrediction();render();saveNow();say((item.k==='bp'?'已收回藍圖收藏：':'已收回道具箱：')+itemName(item));
}
function blueprintFootprint(id,rotation,origin){
 if(!validLegendId(id)||!Number.isInteger(origin)||!Number.isInteger(rotation))return [-1];
 const s=blueprintShape(id,rotation),x=origin%W,y=Math.floor(origin/W);return s.cells.map(([dx,dy])=>x+dx>=W||y+dy>=H||origin<0||origin>=W*H?-1:(y+dy)*W+x+dx);
}
function blueprintPlacement(id,rotation,origin){
 const cells=blueprintFootprint(id,rotation,origin);if(cells.some(i=>i<0))return {cells,why:'藍圖超出棋盤邊界'};
 for(const i of cells){if(isOff(i))return {cells,why:'藍圖包含尚未開放的格子'};if(g[i])return {cells,why:'藍圖需要完整的空格區域'};if(blueprintSlotAt(i))return {cells,why:'不能重疊其他藍圖'};if(frozen.has(i)||leaves.has(i))return {cells,why:'不能放在結冰或落葉格'};if(heat[i]>0)return {cells,why:'不能放在過熱格'};}
 return {cells,why:''};
}
function placeBlueprint(origin){
 if(hand?.k!=='bp'||!validLegendId(hand.id))return false;const bp=hand,r=blueprintPlacement(bp.id,bp.rot||0,origin);
 if(r.why){toast(r.why);say(r.why);render();return false;}
 legendProjects.push({uid:'bp-'+Date.now()+'-'+(++blueprintSequence),id:bp.id,rot:bp.rot||0,origin,cells:r.cells,filled:r.cells.map(()=>null)});hand=null;
 cool();say('黃色藍圖已放置，將指定武器拖到對應的暗色圖樣上。');settle();saveNow();return true;
}
function renderBlueprintCells(){
 $('app').classList.toggle('blueprint-mode',legendProjects.length>0);
 legendProjects.forEach(p=>p.cells.forEach((i,k)=>{const el=$('grid').children[i];if(!el)return;const r=blueprintRequirement(p.id,k),w=p.filled[k];el.classList.add('blueprint-cell');if(w)el.classList.add('blueprint-filled');
  el.innerHTML='<div class="bp-board-art '+(w?'':'bp-ghost')+'">'+(w?hex(w.c,bands(w),'',w.t,w):requirementArt(r))+'</div><small class="bp-board-need">'+(w?'✓ 已放入':requirementName(r))+'</small><span class="bp-board-index">'+(k+1)+'</span>';
 }));
}
function fillBlueprint(i,w,clear){
 if(w?.protected){toast('原料武器已受保護，請先取消保護');return false;}const target=blueprintSlotAt(i);if(!target)return false;const {project:p,slot:k}=target,r=blueprintRequirement(p.id,k);
 if(p.filled[k]){toast('這格原料已放入');render();return false;}
 if(!blueprintAccepts(p.id,k,w)){toast('無法放入：此格只接受'+requirementName(r));say('無法放入，原料種類與階級都必須完全符合，更高階也不能替代。');render();return false;}
 let completed=null;
 const value=JSON.parse(JSON.stringify(w));clear();p.filled[k]=value;
 if(p.filled.every(Boolean)){
  const result=applyWeaponElement(legendaryWeapon(p.id,p.filled),i);completed=result;recordWeaponCraft(result);const emberGold=consumeAutumnForgeReward();if(emberGold)toast('🍂 落葉餘燼：鍛造獎金 +100 金幣（不計分）');legendProjects=legendProjects.filter(x=>x!==p);g[i]=result;if(blueprintGoalId===p.id){blueprintGoalId=null;toast("製作計畫完成！");}
  p.cells.forEach(j=>{heat[j]=hotSteps();justHeated.add(j)});const debutReward=firstUltimateReward(p.id);recordLegendForge(p.id);if(debutReward){coins+=debutReward;toast("首次打造獎金 +"+debutReward+" 金幣（不計分）");}
  if(!testRun){legendBlueprints.add(p.id);persistLegendSets();rememberWeapon(result);}
  if(rankOf(result)>rankOf(best[result.c]))best[result.c]=JSON.parse(JSON.stringify(result));qOnForgeStats(result);grantBlueprintItem(p.id);burnLeaves();saveHi();
  say('🌟 '+LEGENDS[p.id].name+' 已在最後放入的位置鍛造完成！藍圖已回到藍圖收藏。');
 }else say('已放入原料 '+p.filled.filter(Boolean).length+' / '+p.cells.length+'，繼續完成藍圖。');
 render();if(completed)presentForgeResults([{w:completed,i}]);saveNow();return true;
}
function openBlueprintProject(uid){
 const p=legendProjects.find(x=>x.uid===uid);if(!p)return;blueprintProjectId=uid;$('blueprintProjectTitle').textContent=LEGENDS[p.id].name+'・進行中';
 $('blueprintProjectInfo').innerHTML='<p>已投入 '+p.filled.filter(Boolean).length+' / '+p.cells.length+' 把武器</p><div class="bp-requirements">'+p.filled.map((w,k)=>{const r=blueprintRequirement(p.id,k);return '<div><b>'+(k+1)+'</b>'+requirementArt(r)+'<span>'+(w?'✓ '+itemName(w):'等待 '+requirementName(r))+'</span></div>';}).join('')+'</div><p class="exp-note">撤回後，原料武器退回道具箱，藍圖保留在武器箱的藍圖收藏。</p>';
 $('blueprintProjectP').style.display='flex';
}
function cancelBlueprintProject(){
 const p=legendProjects.find(x=>x.uid===blueprintProjectId);if(!p)return;legendProjects=legendProjects.filter(x=>x!==p);bag.push(...p.filled.filter(Boolean));grantBlueprintItem(p.id);
 $('blueprintProjectP').style.display='none';render();saveNow();say('已撤回藍圖，原料完整退回道具箱。');
}
function restoreBlueprintProjects(raw){
 legendProjects=[];if(!Array.isArray(raw))return;const occupied=new Set();
 for(const p of raw){if(!p||!validLegendId(p.id))continue;const cells=blueprintFootprint(p.id,p.rot||0,p.origin),filled=Array.isArray(p.filled)?p.filled.map((w,k)=>{if(w&&k<cells.length&&!blueprintAccepts(p.id,k,w)){bag.push(w);return null;}return w;}):[];
  const good=Number.isInteger(p.origin)&&cells.every(i=>i>=0&&!g[i]&&!occupied.has(i))&&filled.length===cells.length&&filled.every((w,k)=>!w||blueprintAccepts(p.id,k,w))&&!filled.every(Boolean);
  if(!good){bag.push(...filled.filter(Boolean));continue;}
  const project={uid:'bp-'+Date.now()+'-'+(++blueprintSequence),id:p.id,rot:((p.rot||0)%4+4)%4,origin:p.origin,cells,filled};legendProjects.push(project);cells.forEach(i=>occupied.add(i));
 }
}
function blueprintDragPreview(e){
 const cell=at(e.clientX,e.clientY,'.c');if(!cell){showPrediction('拖曳整張藍圖到棋盤','需要相連的空格區域，可先在藍圖預覽旋轉。');return;}
 const origin=+cell.dataset.i,r=blueprintPlacement(hand.id,hand.rot||0,origin),shape=blueprintShape(hand.id,hand.rot||0),rect=cell.getBoundingClientRect(),gap=parseFloat(getComputedStyle($('grid')).columnGap)||4;
 drag.gh.classList.add('blueprint-drag');drag.gh.innerHTML=blueprintShapeHTML(hand.id,hand.rot||0);drag.gh.style.width=(rect.width*shape.w+gap*(shape.w-1))+'px';drag.gh.style.height=(rect.height*shape.h+gap*(shape.h-1))+'px';drag.gh.style.left=rect.left+'px';drag.gh.style.top=rect.top+'px';
 drag.gh.style.setProperty('--bp-tile-size',rect.width+'px');drag.gh.style.setProperty('--bp-grid-gap',gap+'px');
 r.cells.filter(i=>i>=0).forEach(i=>markPrediction(i,r.why?'pv-bad':'pv-target'));showPrediction(r.why||'放開部署 '+LEGENDS[hand.id].name,r.why||'依黃色格的暗色圖樣投入武器，最後一件的位置產生成品。',!!r.why);
}
function autumnLeafArt(){return '<svg viewBox="0 0 36 36" shape-rendering="crispEdges" aria-hidden="true">'
 +'<ellipse cx="18" cy="29" rx="12" ry="3.5" fill="#1e0f08" opacity=".42"/>'
 /* Companion smaller golden-amber leaf on bottom-right */
 +'<path fill="#6d3a1a" d="M21 17h4v2h3v2h2v4h-2v2h-3v2h-2v-2h-3v-2h-1v-4h1v-2h1z"/>'
 +'<path fill="#e39a38" d="M22 19h3v2h2v3h-2v2h-3v-2h-2v-3h2z"/>'
 +'<path fill="#f8cb66" d="M23 20h2v4h-2zM21 22h5v1h-5z"/>'
 /* Main crisp 5-lobe crimson-maple leaf slightly tilted */
 +'<path fill="#5a2414" d="M14 4h4v3h3V6h4v4h3v4h-3v3h3v3h-4v2h-4v2h-2v5h-3v-5h-2v-2H9v-2H5v-3h3v-3H5v-4h3V6h4v1h2z"/>'
 +'<path fill="#c84b26" d="M15 6h2v4h3V8h3v3h3v2h-3v3h3v2h-4v2h-4v2h-3v-2h-4v-2H7v-2h3v-3H7v-2h3V8h3v2h2z"/>'
 +'<path fill="#e67e30" d="M15 8h2v5h4v-2h2v3h-4v2h3v2h-5v2h-2v-2h-5v-2h3v-2H9v-3h2v2h4z"/>'
 +'<path fill="#f7be59" d="M15 9h2v10h-2zM11 14h10v2H11zM13 11h2v2h-2zM17 11h2v2h-2z"/>'
 +'<path fill="#8c3c1b" d="M15 21h2v7h-2z"/>'
 +'</svg>';}
EXPEDITIONS.forEach((m,id)=>m.loot={k:'bp',id});


function legendWeaponSVG(id){if(expandedGameEnabled())return cozySpriteSVG('legend-'+id,64,'','role="img" aria-label="'+LEGENDS[id].name+'"');if(id>=10)return ultimatePixelArt(id);return '<svg viewBox="0 0 64 64" role="img" aria-label="'+LEGENDS[id].name+'" shape-rendering="crispEdges"><image href="'+UNITY_ART['legend'+id]+'" width="64" height="64" style="image-rendering:pixelated"/></svg>';}
function legendBlueprintSVG(id){return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" aria-label="'+LEGENDS[id].name+'藍圖"><path fill="#263a51" d="M7 6h45v5h6v46H11v-5H5V12h2z"/><path fill="#4c7295" d="M11 10h37v5h6v37H15v-5h-4z"/><path stroke="#87b6cb" stroke-width="1" opacity=".35" d="M15 19h35M15 28h35M15 37h35M15 46h35M20 14v34M29 14v34M38 14v34M47 14v34"/><path fill="#e1cc90" d="M5 8h9v40H5zM12 48h43v9H12z"/><path fill="#fff0bd" d="M7 10h4v34H7zM15 50h37v3H15z"/><svg x="17" y="12" width="35" height="35" viewBox="0 0 64 64" style="filter:grayscale(1) brightness(1.6)">'+legendWeaponSVG(id).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg><path fill="#e6c875" d="M43 46h11v9H43z"/></svg>';}

const AVATAR_OPTIONS={
 skin:[{n:'暖白',c:'#f2d4b7',s:'#c59374',h:'#ffe8cf'},{n:'桃膚',c:'#eab998',s:'#b77f64',h:'#f8d7b6'},{n:'米膚',c:'#dca77d',s:'#a47253',h:'#edc69a'},{n:'蜂蜜',c:'#c28e5b',s:'#8d5f3e',h:'#ddb382'},{n:'暖棕',c:'#ad7750',s:'#784c34',h:'#cd986c'},{n:'紅棕',c:'#986347',s:'#693f2f',h:'#b98764'},{n:'深棕',c:'#79503b',s:'#513329',h:'#9d7052'},{n:'烏棕',c:'#583c30',s:'#352720',h:'#7e5742'}],
 hairStyle:['短髮','側分','齊瀏海','刺蝟頭','捲髮','長髮','馬尾','光頭'],
 hairColor:[{n:'深黑',c:'#303039',s:'#171b24',h:'#54515b'},{n:'栗棕',c:'#73503a',s:'#3e302a',h:'#9c7352'},{n:'淺棕',c:'#ac7a4b',s:'#694d35',h:'#d4aa70'},{n:'金色',c:'#d7af60',s:'#98753b',h:'#f0d591'},{n:'銀白',c:'#cad6d4',s:'#84969b',h:'#f1f3de'},{n:'赤紅',c:'#b45f46',s:'#71382f',h:'#da8e62'},{n:'海藍',c:'#527d9b',s:'#334d67',h:'#84b2c0'},{n:'苔綠',c:'#6f8b58',s:'#405841',h:'#a2b67a'},{n:'紫羅蘭',c:'#8c699c',s:'#503f6c',h:'#b599c9'},{n:'粉紅',c:'#c884a0',s:'#87506d',h:'#e9b6c6'}],
 brows:['平眉','上揚眉','柔弧眉','濃眉','短眉','無眉'],
 eyes:['圓眼','杏眼','細眼','銳眼','笑眼','平視'],
 eyeColor:[{n:'墨黑',c:'#292a35'},{n:'棕色',c:'#815836'},{n:'琥珀',c:'#b68b3d'},{n:'湖藍',c:'#447f9d'},{n:'森林綠',c:'#548063'},{n:'紫色',c:'#806299'},{n:'灰色',c:'#839797'},{n:'玫瑰',c:'#a25c72'}],
 nose:['小鼻','直鼻','圓鼻','寬鼻','短鼻'],mouth:['微笑','平口','開朗','小嘴','堅毅','露齒笑']
};
const AVATAR_DEFAULT={skin:1,hairStyle:0,hairColor:1,brows:0,eyes:0,eyeColor:1,nose:0,mouth:0};
let playerAvatar={...AVATAR_DEFAULT},avatarDraft={...AVATAR_DEFAULT},pendingNewAvatar=null,avatarCreatorMode='',avatarComplete=null,albumFromHome=false,blueprintReadOnly=false;
function normalizeAvatar(raw){
 const r=raw&&typeof raw==='object'?raw:{},a={};Object.keys(AVATAR_DEFAULT).forEach(k=>a[k]=Number.isInteger(r[k])&&r[k]>=0&&r[k]<AVATAR_OPTIONS[k].length?r[k]:AVATAR_DEFAULT[k]);return a;
}
function avatarSVG(raw){
 const a=normalizeAvatar(raw),skin=AVATAR_OPTIONS.skin[a.skin],hair=AVATAR_OPTIONS.hairColor[a.hairColor],iris=AVATAR_OPTIONS.eyeColor[a.eyeColor].c;
 const rect=(x,y,w,h,c)=>'<path fill="'+c+'" d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z"/>';
 let back='';if(a.hairStyle===5)back='<path fill="'+hair.s+'" d="M16 15h32v7h4v33H12V22h4z"/><path fill="'+hair.c+'" d="M14 24h5v27h-5zM45 22h5v30h-5z"/>';
 if(a.hairStyle===6)back='<path fill="'+hair.s+'" d="M45 18h8v8h4v21h-5v9h-7V39h4V25h-4z"/><path fill="'+hair.c+'" d="M49 26h5v18h-3v8h-4V40h2z"/>';
 if(a.hairStyle===4)back='<path fill="'+hair.s+'" d="M16 15h30v4h5v6h3v16h-5v7H15v-6h-5V25h3v-6h3z"/>';
 const fringe=[
  '<path d="M16 23V15h4v-4h23v4h5v13h-5v-7H23v4z"/><path d="M18 18h9v5h-9z"/>',
  '<path d="M16 27V16h4v-5h25v5h4v11h-7V17h-9v5h-9v6z"/>',
  '<path d="M16 27V16h4v-5h24v5h5v13h-5v-6h-6v4h-5v-4h-5v4h-5v-4h-3v4z"/>',
  '<path d="M16 25V14h6V7h5v6h5V5h5v7h6V9h4v12h-5v-3h-8v3H23v5z"/>',
  '<path d="M13 27v-8h4v-6h7V9h15v3h8v6h5v9h-8v-5h-6v3h-6v-4h-6v5h-6v3z"/>',
  '<path d="M16 29V17h3v-5h25v5h5v11h-5V17h-9v6h-8v5h-5v5h-4z"/>',
  '<path d="M16 26V16h4v-5h24v5h5v12h-6V18H23v7z"/><path d="M47 21h6v5h-6z"/>',''
 ][a.hairStyle];
 const brows=[
  '<path d="M22 27h7v2h-7zM35 27h7v2h-7z"/>',
  '<path d="M22 28h3v-2h5v2h-3v2h-5zM34 26h5v2h3v2h-5v-2h-3z"/>',
  '<path d="M22 28v-2h6v1h2v2h-3v-1zM34 29v-2h2v-1h6v2h-5v1z"/>',
  '<path d="M21 26h9v3h-9zM34 26h9v3h-9z"/>',
  '<path d="M24 27h5v2h-5zM35 27h5v2h-5z"/>',''
 ][a.brows];
 let eyes='';
 for(const x of [22,35]){
  if(a.eyes===4){eyes+=rect(x,32,2,2,hair.s)+rect(x+2,30,3,2,hair.s)+rect(x+5,32,2,2,hair.s);continue;}
  const height=a.eyes===2?2:a.eyes===5?3:4,y=a.eyes===2?32:30;
  eyes+=rect(x,y,7,height+2,'#483e3c')+rect(x+1,y+1,5,height,'#f2e7cc')+rect(x+3,y+1,3,height,iris)+rect(x+4,y+2,1,Math.max(1,height-1),'#222b34')+rect(x+3,y+1,1,1,'#fff8dc');
  if(a.eyes===1)eyes+=rect(x,y,2,2,skin.c)+rect(x+6,y+height,1,2,skin.c);
  if(a.eyes===3)eyes+=rect(x,y,2,2,hair.s)+rect(x+2,y+1,5,1,hair.s);
 }
 const noses=[rect(31,36,2,4,skin.s)+rect(33,39,2,1,skin.h),rect(31,34,2,6,skin.s)+rect(33,38,2,2,skin.h),rect(30,37,5,3,skin.s)+rect(31,36,3,2,skin.h),rect(29,38,7,2,skin.s)+rect(31,36,3,3,skin.h),rect(31,38,3,2,skin.s)];
 const lip=a.skin>=5?'#c58a70':'#915e50',mouths=[
  rect(27,43,2,2,lip)+rect(29,45,6,2,lip)+rect(35,43,2,2,lip),
  rect(27,44,10,2,lip),
  rect(27,43,10,5,'#5c3c37')+rect(29,43,6,2,'#fff0d7')+rect(30,47,4,1,'#bd7866'),
  rect(30,44,5,2,lip),rect(27,44,10,2,lip)+rect(27,43,3,1,lip),
  rect(26,43,12,4,'#6b4840')+rect(28,43,8,2,'#fff3d5')+rect(29,46,6,1,lip)
 ];
 return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" role="img" aria-label="玩家像素頭像"><path fill="#172431" d="M5 1h54v4h4v54h-4v4H5v-4H1V5h4z"/><path fill="#d7bd7a" d="M6 3h52v3h3v52h-3v3H6v-3H3V6h3z"/><path fill="#3d5b68" d="M7 7h50v50H7z"/><path fill="#496e77" d="M7 7h50v22H7z"/><path fill="#597d7c" opacity=".7" d="M9 11h12v3H9zM43 17h10v3H43z"/>'+back+'<path fill="#263847" d="M21 48h22v3h8v6h6v4H7v-4h6v-6h8z"/><path fill="#4d6878" d="M18 51h28v10H18z"/><path fill="#bc9a61" d="M20 51h5v10h-5zM39 51h5v10h-5z"/><path fill="'+skin.s+'" d="M26 43h12v11H26z"/><path fill="'+skin.c+'" d="M28 44h8v9h-8z"/><path fill="#ede2bc" d="M24 51l8 7 8-7v5l-8 5-8-5z"/><path fill="'+skin.s+'" d="M20 15h24v5h4v9h3v10h-5v8h-5v5H23v-5h-5v-8h-5V29h4v-9h3z"/><path fill="'+skin.c+'" d="M22 18h20v4h3v19h-3v6h-5v3H26v-4h-5V23h1z"/><path fill="'+skin.h+'" d="M22 23h3v17h-3zM25 20h15v2H25zM26 40h3v2h-3z"/>'+rect(14,31,4,6,skin.c)+rect(47,31,3,6,skin.c)+eyes+'<g fill="'+hair.s+'">'+brows+'</g>'+noses[a.nose]+mouths[a.mouth]+'<g fill="'+hair.c+'">'+fringe+'</g>'+(a.hairStyle===7?'':'<path fill="'+hair.h+'" d="M22 14h11v2H22zM19 17h5v2h-5z" opacity=".8"/>')+'<path fill="#f0dba2" d="M7 7h3v3H7zM54 54h3v3h-3z"/></svg>';
}
function renderAvatarBadges(){
 const key=JSON.stringify(playerAvatar);['townAvatar','expeditionAvatar'].forEach(id=>{const el=$(id);if(el.dataset.avatarKey!==key){el.innerHTML=avatarSVG(playerAvatar);el.dataset.avatarKey=key;}});
 $('townAvatar').setAttribute('aria-label',playerName+'的頭像，點擊調整外觀');$('expeditionAvatar').setAttribute('aria-label',playerName+'的頭像');
}
function openAvatarCreator(mode='new',done=null){
 avatarCreatorMode=mode;avatarComplete=done;
 let preset=null;try{preset=JSON.parse(gameStorage.getItem('forgeAvatarPresetV1')||'null')}catch(e){}
 avatarDraft=normalizeAvatar(mode==='edit'?playerAvatar:preset||playerAvatar);
 $('avatarCreatorTitle').textContent=mode==='new'?'設計你的角色':'調整角色外觀';$('avatarCreatorName').textContent=playerName||'鍛造師';
 $('avatarCreatorConfirm').textContent=mode==='new'?'完成角色，開始遊戲':'儲存外觀';renderAvatarEditor();$('avatarCreatorP').style.display='flex';
}
function renderAvatarEditor(){
 $('avatarPreview').innerHTML=avatarSVG(avatarDraft);
 const palettes={skin:'膚色',hairColor:'頭髮顏色',eyeColor:'眼睛顏色'},styles={hairStyle:'髮型',brows:'眉毛樣式',eyes:'眼睛樣式',nose:'鼻子樣式',mouth:'嘴巴樣式'};
 $('avatarControls').innerHTML=Object.entries(palettes).map(([k,label])=>'<section class="avatar-palette"><h3>'+label+'</h3><div role="group" aria-label="'+label+'">'+AVATAR_OPTIONS[k].map((x,i)=>'<button type="button" class="avatar-swatch" data-avatar-field="'+k+'" data-avatar-value="'+i+'" aria-label="'+x.n+'" aria-pressed="'+(avatarDraft[k]===i)+'" title="'+x.n+'" style="--swatch:'+x.c+'"><span>'+(avatarDraft[k]===i?'✓':'')+'</span></button>').join('')+'</div></section>').join('')+'<div class="avatar-style-grid">'+Object.entries(styles).map(([k,label])=>'<section class="avatar-style"><span>'+label+'</span><div class="avatar-stepper" role="group" aria-label="'+label+'"><button type="button" data-avatar-step="-1" data-avatar-field="'+k+'" aria-label="上一個'+label+'">◀</button><output aria-live="polite">'+AVATAR_OPTIONS[k][avatarDraft[k]]+'</output><button type="button" data-avatar-step="1" data-avatar-field="'+k+'" aria-label="下一個'+label+'">▶</button></div></section>').join('')+'</div>';
}
function updateAvatarField(k,value){if(!Object.hasOwn(AVATAR_DEFAULT,k))return;avatarDraft=normalizeAvatar({...avatarDraft,[k]:Number(value)});renderAvatarEditor();}
function randomizeAvatar(){const a={};Object.keys(AVATAR_DEFAULT).forEach(k=>a[k]=Math.floor(Math.random()*AVATAR_OPTIONS[k].length));avatarDraft=a;renderAvatarEditor();}
function confirmAvatar(){
 if(!avatarCreatorMode)return;const mode=avatarCreatorMode,done=avatarComplete,chosen=normalizeAvatar(avatarDraft);avatarCreatorMode='';avatarComplete=null;$('avatarCreatorP').style.display='none';
 try{gameStorage.setItem('forgeAvatarPresetV1',JSON.stringify(chosen))}catch(e){}
 if(mode==='new'){pendingNewAvatar=chosen;done?.();}
 else{playerAvatar=chosen;renderAvatarBadges();saveHi();saveNow();}
}
function cancelAvatar(){const mode=avatarCreatorMode;avatarCreatorMode='';avatarComplete=null;$('avatarCreatorP').style.display='none';if(mode==='new'){$('title').style.display='flex';pendingNewAvatar=null;}}
function beginNewCharacter(){saveNow();active=false;pendingNewAvatar=null;askName(()=>openAvatarCreator('new',newGameFlow));}
$('avatarControls').onclick=e=>{const b=e.target.closest('button[data-avatar-field]');if(b){const k=b.dataset.avatarField,n=AVATAR_OPTIONS[k].length;updateAvatarField(k,b.dataset.avatarStep?(avatarDraft[k]+Number(b.dataset.avatarStep)+n)%n:b.dataset.avatarValue);}};
$('avatarControls').onchange=e=>{const s=e.target.closest('select[data-avatar-field]');if(s)updateAvatarField(s.dataset.avatarField,s.value);};

function newDay(){discardCityEdit();
  $("forgeSettlementP").style.display="none";if(kitchen)kitchen.forgeSettlement=null;
  phase="play";
  const previousDay=day;
  const skillExchange=previousDay>=1?convertWorkshopSurplus('forge')+convertWorkshopSurplus('kitchen'):0;
  forgeGuestSerial22=0;day++;syncFestival();elementTiles.clear();heat=heat.map(()=>0);dMagic=0;syncExpeditionDay();ensureBlueprintInventory();
  shopBought={m:0,tool:0,o:0};prepareSeasonDay(previousDay);
  const nMagic=sk('mg'),st=new Set();
  const magicCandidates=Array.from({length:W*H},(_,i)=>i).filter(i=>!blueprintSlotAt(i)),magicCount=Math.min(nMagic,magicCandidates.length);
  while(st.size<magicCount){const j=rnd(magicCandidates.length);st.add(magicCandidates.splice(j,1)[0]);}
  magicSet=st;
  dTot=day===0?2:day<=3?day+2:5+rnd(4);
  dServed=0;dSold=0;dEarn=0;
  dLv=lives;stepSales=0;justHeated.clear();
  quests.forEach(q=>{if(q&&q.s==='a'&&QD[q.t].day){q.p=0;delete q.failed;}});
  ensureQuests();
  const n=Math.min(3,dTot),gen=new Set();
  while(gen.size<Math.min(2,dTot))gen.add(rnd(dTot));
  dq=capDailyOrders(Array.from({length:dTot},(_,k)=>mkOrder(gen.has(k))));
  orders=dq.splice(0,n);dLeft=dq.length;
  if(day===0){
    const G=()=>({c:null,t:0,max:9999,wait:9999});
    orders=[G()];dq=[G()];dLeft=1;MQ=[0,1,2];
  }
  orders.forEach((_,k)=>enter.set(k,Date.now()+k*250));
  bell();
  shopD=Array.from({length:3},()=>rnd(Math.min(5,day+1))).sort();
  if(day>0&&typeof isForgeEnabled==='function'&&!isForgeEnabled()){
   orders=[];dq=[];dLeft=0;dTot=0;
   sandboxNight=true;
   if(typeof startKitchenNight==='function')startKitchenNight(true);
   say((SEASONS[seasonIndex()].icon+" "+SEASONS[seasonIndex()].name+" · ")+"第 "+day+" 天夜晚開始！前往暖爐餐廳準備營業。");
  }else{
   say((day>0?SEASONS[seasonIndex()].icon+" "+SEASONS[seasonIndex()].name+" · ":"")+"第 "+day+" 天開始！"+(sk("mg")?"紫色發光的格子放東西有魔法加成":""));
  }
  render();
  if(day>0&&!booting&&!testRun)showTown();
  showPendingSeasonNotice();
  if(skillExchange){say('🌟 全技能已滿！多餘技能點轉換為 '+skillExchange+' 金幣。');toast('技能點已轉換為 '+skillExchange+' 金幣');saveNow();}
}
function endDay(){
 if(day===0){
  tutDoneSet();
  ov("教學完成！","你已經學會放礦石、做胚、過熱、魔法格與鑽石加成了。","回到首頁",goHome);
  return;
 }
 return productionEndForgeDay();
}
function forgeSettlementPending(){return day>0&&!sandboxNight&&lastCompletedDay===day&&kitchen?.forgeSettlement?.day===day;}
function renderForgeSettlement(){
 if(!forgeSettlementPending())return;const r=kitchen.forgeSettlement;
 $('forgeSettlementTitle').textContent='第 '+day+' 天 · 白天營業完成';
 $('forgeSettlementBody').innerHTML='<p>服務 '+r.served+' / '+r.total+' 位客人 · 未完成訂單 '+r.unfulfilled+' 位</p><p>售出武器 '+r.served+' 把 · 白天收入 '+r.earned+' 金幣'+(r.tourismGold?'（含 🏆 展台觀光 +'+r.tourismGold+'💰）':'')+'</p><p>'+(r.skillGold?'技能已滿轉換 '+r.skillGold+' 金幣':'冶煉技能點 '+r.points+' 點')+' · 營業寶箱 '+r.chests+' 個</p><p class="exp-note">技能點可在城鎮訓練所使用，寶箱會留在噴水池旁等候開啟。</p>'+(typeof settlementNextHookHTML==='function'?settlementNextHookHTML('forge'):'');
 $('forgeSettlementP').style.display='flex';
}
function finishForgeDay(){
 if(!forgeSettlementPending()||lives<=0)return;
 if(typeof isKitchenEnabled==='function'&&!isKitchenEnabled()){
  if(typeof activeRunMode==='function'&&activeRunMode()==='sprint9'&&day>=9&&!ensureWorkshopMomentum().sprintDone){
   ensureWorkshopMomentum().sprintDone=true;$('forgeSettlementP').style.display='none';saveHi();saveNow();
   ov('🏆 9 天極速衝分完成！','最終總分：⭐ '+score()+' · 總金幣：💰 '+coins+' · 累計服務 '+all+' 位客人 · 遠征勝利 '+expeditionState.victories+' 場！可繼續無盡經營或回首頁再挑戰新高分！','繼續經營第 10 天',()=>{performSceneTransition('城鎮',()=>{newDay();saveNow();});});
   return;
  }
  return performSceneTransition('城鎮',()=>{if(!forgeSettlementPending()||lives<=0)return;$('forgeSettlementP').style.display='none';newDay();saveNow();});
 }
 return performSceneTransition('城鎮',()=>{if(!forgeSettlementPending()||lives<=0)return;$('forgeSettlementP').style.display='none';setSandboxNight(true);showTown();saveNow();});
}

let skMode="",skillDone=false,spentToday=0;
const itemPool=full=>{
  const p=[];
  ELEMENT_IDS.forEach(e=>p.push([{k:'seed',element:e},ELEMENTS[e].price]));
  [0,1,2].forEach(m=>p.push([{k:'m',s:m},MPR]));
  p.push([{k:'f'},FIREP]);p.push([{k:'u'},UPGP]);p.push([{k:'z'},BLIZZP]);p.push([{k:'l'},LIFEP]);
  [0,1,2,3,4].forEach(t=>p.push([{k:'o',t},OP[t]]));
  if(full||sk('gc'))[0,1,2,3,4].forEach(t=>p.push([{k:'d',t},DP[t]]));
  return p;
};
function drawItem(){
  const p=itemPool();
  const w=p.map(x=>{
    const k=itemKey(x[0]);
    return gw&&gw[k]!==undefined?gw[k]:1/x[1];
  });
  const tot=w.reduce((a,b)=>a+b,0);
  let r=Math.random()*tot;
  for(let k=0;k<p.length;k++){r-=w[k];if(r<0)return {...p[k][0]}}
  return {...p[0][0]};
}
function openReward(keep){
  if(!keep){gachaUsed=false;skillDone=false;spentToday=0}
  renderRw();$("rw").style.display="flex";
}
const canUp=()=>{
  const tot=Object.values(skills).reduce((a,b)=>a+b,0);
  return sp>0&&Object.keys(SK).some(k=>skills[k]<3&&(tot>0||k==='mm'));
};
function renderRw(){
  $('rwp').textContent='獲得 1 點技能點（目前 ⭐ '+sp+'），可到城鎮的訓練所使用。領取道具後迎接新的一天。';
  $('rwk').style.display='none';$('rwg').textContent='🎴 道具';$('rwg').disabled=gachaUsed;
  $('rwn').textContent=gachaUsed?'迎接第 '+(day+1)+' 天，回到城鎮':'請先領取今日道具';$('rwn').disabled=!gachaUsed;
}
$("rwk").onclick=()=>openSkills(false);
$("rwg").onclick=()=>{
  if(gachaUsed)return;
  gcItems=[drawItem(),drawItem(),drawItem()];
  $("gcc").innerHTML=gcItems.map((it,k)=>
    `<div class="gwrap" data-k="${k}"><div class="gin"><button class="gcard gf" data-k="${k}">🎴<small>點我翻牌</small></button><div class="gcard gb">${itemH(it)}<small>${itemName(it)}</small></div></div></div>`
  ).join("");
  $("gcb").style.display="block";
  $("gcb").disabled=true;
  $("gcp").textContent="選一張道具卡！（價格越便宜的道具越容易抽到）";
  $("gcP").style.display="flex";
};
$("gcc").onclick=e=>{
  const b=e.target.closest("button.gcard");
  if(!b||gachaUsed)return;
  const k=+b.dataset.k,ws=[...$("gcc").children];
  gachaUsed=true;grantGardenLoot(gcItems[k]);
  ws[k].classList.add("flip","sel");
  ws[k].querySelector(".gb small").textContent=itemName(gcItems[k]);
  ws.forEach((w,j)=>{if(j!==k)gameTimeout(()=>w.classList.add("flip","dim"),650+j*140)});
  gameTimeout(()=>{
    $("gcp").textContent="你抽到了「"+itemName(gcItems[k])+"」！";
    $("gcb").disabled=false;
  },1800);
  render();
};
$("gcb").onclick=()=>{if($("gcb").disabled)return;$("gcP").style.display="none";renderRw()};
$("rwn").onclick=()=>{if(!gachaUsed)return;$("rw").style.display="none";newDay()};
function workshopSkillsMaxed(branch){const tree=branch==='kitchen'?KITCHEN_SKILLS:SK,levels=branch==='kitchen'?kitchen?.skills:skills;return Object.keys(tree).every(k=>(levels?.[k]||0)>=3);}
function convertWorkshopSurplus(branch){
 if(sandboxSession||!workshopSkillsMaxed(branch))return 0;const points=branch==='kitchen'?kitchen.sp:sp;if(!points)return 0;
 if(branch==='kitchen')kitchen.sp=0;else sp=0;const gold=points*1000;coins+=gold;return gold;
}
function grantDailyWorkshopSkill(branch){
 if(workshopSkillsMaxed(branch)){coins+=1000;return {points:0,gold:1000};}
 if(branch==='kitchen')kitchen.sp++;else sp++;return {points:1,gold:0};
}
function drawTownChestReward(){
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 if(forgeOn&&(!kitchenOn||Math.random()<.5))return {workshop:'forge',item:drawItem()};
 const pool=[...[0,1,2].map(s=>[{k:'m',s},200]),...[0,1,2,3,4].map(t=>[{k:'o',t},[50,90,145,220,330][t]]),...[['f',200],['u',500],['z',500]].map(([k,p])=>[{k},p]),...Object.keys(KITCHEN_SPICES).map(spice=>[{k:'spice',spice},200])];
 let value=Math.random()*pool.reduce((n,[,p])=>n+1/p,0);for(const [item,price]of pool){value-=1/price;if(value<0)return {workshop:'kitchen',item:{...item}};}return {workshop:'kitchen',item:{k:'m',s:0}};
}
function grantTownChestReward(reward){if(reward.workshop==='kitchen'){if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({...reward.item});}else grantGardenLoot(reward.item);}

function renderForgeSkillList(){
 const tot=Object.values(skills).reduce((a,b)=>a+b,0);
 $("skp").textContent="冶煉技能點：⭐ "+(sandboxSession?"∞":sp)+(tot===0?" · 第一點只能學習「合成大師」，解鎖後即可自由修習三大流派。":" · 點擊技能節點查看各級效果，或直接升級。");
 $("skc").innerHTML=renderSkillTree('forge',{points:sp,infinite:!!sandboxSession,readOnly:false});
 $("skb").hidden=skMode!=="end";
 $("skb").textContent=skMode==="end"?"進入第 "+(day+1)+" 天":"關閉";
}
function updateTrainingTabBadges(){
 const forgeMax=Object.keys(SK).every(k=>(skills[k]||0)>=3);
 const kitchenMax=!!kitchen&&Object.keys(KITCHEN_SKILLS).every(k=>kitchenLevel(k)>=3);
 const fSp=sandboxSession?'∞':sp,kSp=kitchen?kitchen.sp:0;
 $('trainingForge').innerHTML='<span>⚒ 冶煉廠</span><em class="st-tab-pill'+(forgeMax?' is-max':sp>0?' is-sp':'')+'">'+(forgeMax?'已滿':'⭐ '+fSp)+'</em>';
 $('trainingKitchen').innerHTML='<span>🍲 餐廳</span><em class="st-tab-pill'+(kitchenMax?' is-max':kSp>0?' is-sp':'')+'">'+(kitchenMax?'已滿':'⭐ '+kSp)+'</em>';
}
function openSkills(end){if(!skills.mm)trainingSelected.forge='mm';if(day===0){skMode=end?"end":"menu";renderSk();$("sk").style.display="flex";return;}if($('townP').style.display!=='flex'||!$('kitchenP').hidden){openLearnedForgeSkills();return;}trainingReadOnly=false;trainingBranch=(typeof isForgeEnabled==='function'&&!isForgeEnabled())?'kitchen':'forge';skMode='training';renderSk();$('sk').style.display='flex';}
function renderSk(){
 if(day===0){
  $('trainingTabs').hidden=true;
  $('trainingTitle').textContent='🌟 技能樹';
  $('sk').classList.remove('training-readonly');
  renderForgeSkillList();
  return;
 }
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 if($('trainingForge'))$('trainingForge').hidden=!forgeOn;
 if($('trainingKitchen'))$('trainingKitchen').hidden=!kitchenOn;
 if(!forgeOn&&trainingBranch==='forge')trainingBranch='kitchen';
 if(!kitchenOn&&trainingBranch==='kitchen')trainingBranch='forge';
 $('sk').classList.toggle('training-readonly',trainingReadOnly);
 $('trainingTabs').hidden=trainingReadOnly||!forgeOn||!kitchenOn;
 $('trainingTitle').textContent=trainingReadOnly?'⚒ 已學冶煉技能':'🛡 星盾訓練所';
 $('trainingForge').setAttribute('aria-pressed',String(trainingBranch==='forge'));
 $('trainingKitchen').setAttribute('aria-pressed',String(trainingBranch==='kitchen'));
 if(!trainingReadOnly)updateTrainingTabBadges();
 if(trainingReadOnly){
  const tot=Object.values(skills).reduce((a,b)=>a+b,0);
  $('skp').textContent=tot>0?'已修習 '+tot+' / '+(Object.keys(SK).length*3)+' 級 · 點擊節點查看詳細效果，到城鎮的星盾訓練所可升級技能。':'尚未學習冶煉技能。返回城鎮的星盾訓練所消耗技能點解鎖「合成大師」。';
  $('skc').innerHTML=renderSkillTree('forge',{points:0,infinite:false,readOnly:true});
  $('skb').hidden=true;
  return;
 }
 if(trainingBranch==='kitchen')return renderKitchenTraining();
 renderForgeSkillList();
}
$("skc").onclick=e=>{
 const sel=e.target.closest("[data-skill-select]");
 if(sel){
  const activeBranch=(day>0&&!trainingReadOnly&&trainingBranch==="kitchen")?"kitchen":"forge";
  trainingSelected[activeBranch]=sel.dataset.skillSelect;
  renderSk();
  return;
 }
 if(day>0){
  if(trainingReadOnly||$("sk").style.display!=="flex"||$("townP").style.display!=="flex")return;
  if(trainingBranch==="kitchen"){
   const kitchenButton=e.target.closest("[data-kitchen-skill],[data-tree-upgrade]");
   if(kitchenButton&&!kitchenButton.disabled){
    const key=kitchenButton.dataset.kitchenSkill||kitchenButton.dataset.treeUpgrade;
    trainingSelected.kitchen=key;
    trainingFlash={branch:'kitchen',key};
    upgradeKitchenSkill(key);
   }
   return;
  }
 }
 const b=e.target.closest("[data-k],[data-tree-upgrade]");
 if(!b||b.disabled)return;
 const key=b.dataset.k||b.dataset.treeUpgrade;
 const tot=Object.values(skills).reduce((a,c)=>a+c,0);
 if(!SK[key]||skills[key]>=3||sp<1||(tot===0&&key!=="mm"))return;
 trainingSelected.forge=key;
 trainingFlash={branch:'forge',key};
 skills[key]++;if(key==='cd')heat=heat.map(h=>Math.max(0,h-10));sp--;spentToday++;
 const surplus=convertWorkshopSurplus('forge');if(surplus)toast('冶煉技能已滿，多餘技能點轉換 '+surplus+' 金幣。');
 syncPack();renderSk();render();if($("townP").style.display==="flex")renderTown();saveNow();
};
$("skb").onclick=()=>{
 $("sk").style.display="none";
 if($("rw").style.display==="flex"&&spentToday>0)skillDone=true;
 renderRw();
};


function playFx(evs){
 const job=startWorkshopMerge('forge',evs,lead,e=>{if(e.forged)presentForgeResults(e.forged,false);});
 if(!job){workshopMergeSound('forge','complete');for(const ev of evs)if(ev.forged)presentForgeResults(ev.forged,false);}return job;
}
$("grid").onclick=e=>{
  const d=e.target.closest(".c");
  if(!d)return;
  if(busy){
    if(sandboxSession&&typeof fastForwardWorkshopMerges==='function')fastForwardWorkshopMerges('forge');
    return;
  }
  clearPrediction();if(forgeSettlementPending()){renderForgeSettlement();return;}
  const i=+d.dataset.i,c=g[i];
  if(isOff(i))return;
  const bp=blueprintSlotAt(i);if(bp){openBlueprintProject(bp.project.uid);return;}
  if(cellBlock(i)){say(cellBlock(i));return;}
  if(!c){
    if(heat[i]>0)say("過熱中，還要 "+heat[i]+" 步才能放置");
    else{
      forgeDeliverPick=null;
      qFlip=qRects();flyIn(i,Q[0]);thud(.2);if(typeof hapticPulse==='function')hapticPulse(10);flyI=i;lead=150;
      g[i]={k:'o',t:Q.shift(),m:0};Q.push(rollOre());
      fresh=i;say("");magicAt(i);auto(i);cool();
    }
  }else if(c.k==='w'){openCraftedWeapon(c,"棋盤上的武器");return;}
  else if(c.k==='d')say("鑽石會在鍛造時自動加裝到旁邊的武器");
  else merge(i);
  settle();
};
function settle(){
 burnLeaves();justHeated.clear();checkWait();const evs=fx;fx=[];hold=new Set();shown=new Map();if(sandboxSession&&typeof triggerPetAssist==='function')triggerPetAssist('forge');render();
 const playback=evs.length?playFx(evs):null,exit=exitMs,epoch=forgeFeedbackEpoch;exitMs=0;lead=0;busy=!!(playback||exit);
 const finish=()=>{if(epoch!==forgeFeedbackEpoch)return;busy=false;saveNow();if(hold.size||shown.size){hold=new Set();shown=new Map();render();}if(lives<=0)gameOver('生命用完了。');else if(!orders.length)endDay();else if(over())gameOver('棋盤已無法操作。');};
 if(playback)playback.promise.then(finish);else gameTimeout(finish,exit);
}
function magicAt(i){
  if(!magicSet.has(i)||!g[i])return;
  const bonus=5+(typeof petBonuses==='function'?petBonuses().enchantGold:0);
  g[i].m=(g[i].m||0)+bonus;
  say(forgeMessageText()+" ✨附魔 +1 層（額外售價 +"+bonus+" 金幣，賣出時結算）");
}
let forgeBlizzardJob=null;
function cancelForgeBlizzard(){forgeBlizzardJob?.finish(false);}
function castForgeBlizzard(){
 if(busy||hand?.k!=='z')return false;
 const hotCells=heat.map((h,i)=>h>0?i:-1).filter(i=>i>=0);
 hand=null;busy=true;render();say('❄️ 暴風雪正在席捲棋盤…');
 playWorkshopToolFX('grid','blizzard',{cells:hotCells});
 const reduced=lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,grid=$('grid'),node=document.createElement('div');
 node.className='forge-blizzard';node.setAttribute('aria-hidden','true');
 node.innerHTML='<svg viewBox="0 0 100 120" preserveAspectRatio="none"><defs><radialGradient id="bliz-vortex"><stop offset="0%" stop-color="#e8fbff" stop-opacity=".75"/><stop offset="45%" stop-color="#76d3f7" stop-opacity=".38"/><stop offset="100%" stop-color="#3c8cc2" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="60" r="56" fill="url(#bliz-vortex)"/><g fill="#f2fcff">'+Array.from({length:64},(_,i)=>{const a=i*2.39996,r=6+Math.sqrt(i/64)*52,x=(50+Math.cos(a)*r).toFixed(2),y=(60+Math.sin(a)*r).toFixed(2),op=(.5+i%5*.12).toFixed(2);return i%5===0?'<path d="M'+x+' '+(+y-2.4)+'v4.8M'+(+x-2.4)+' '+y+'h4.8" stroke="#ffffff" stroke-width="1" opacity="'+op+'"/>':'<rect x="'+x+'" y="'+y+'" width="'+(i%3===0?2.1:1.1)+'" height="'+(i%3===0?2.6:1.3)+'" opacity="'+op+'"/>';}).join('')+'</g></svg>';grid.appendChild(node);
 const job={node,animation:null,timer:null,finish:null};forgeBlizzardJob=job;
 job.finish=(continuePlay=true)=>{if(forgeBlizzardJob!==job)return;forgeBlizzardJob=null;clearTimeout(job.timer);job.animation?.cancel?.();node.remove();heat=heat.map(()=>0);justHeated.clear();busy=false;if(continuePlay){say('❄️ 暴風雪！全盤過熱已歸零，棋盤物品保留。');settle();}};
 job.timer=setTimeout(()=>job.finish(),reduced?80:880);
 if(!reduced&&typeof node.animate==='function'){job.animation=node.animate([{transform:'scale(.12) rotate(0deg)',opacity:0},{transform:'scale(.55) rotate(130deg)',opacity:1,offset:.22},{transform:'scale(1.06) rotate(330deg)',opacity:1,offset:.76},{transform:'scale(1.52) rotate(520deg)',opacity:0}],{duration:840,easing:'cubic-bezier(.22,.8,.36,1)',fill:'forwards'});job.animation.onfinish=()=>job.finish();}
 return true;
}


/* 拖曳預覽：只讀取棋盤，不消耗材料 */
let drag=null,forgeDeliverPick=null;
const at=(x,y,sel)=>{
  const el=document.elementFromPoint(x,y);
  return el&&el.closest(sel);
};
function forgeWeaponMatchesOrder(w,o){
  return !!(w&&o&&w.k==='w'&&!w.protected&&(o.c===null||o.c===w.c)&&w.t>=o.t);
}
function forgeWeaponMatchesAnyOrder(w){
  return !!(w&&orders.some(o=>forgeWeaponMatchesOrder(w,o)));
}
function clearPrediction(){
  document.querySelectorAll(".pv-use,.pv-forge,.pv-target,.pv-bad,.pv-sale,.pv-crosshair,.pv-can-place,.pv-combo-5,.pv-chain-multi").forEach(el=>{
    el.classList.remove("pv-use","pv-forge","pv-target","pv-bad","pv-sale","pv-crosshair","pv-can-place","pv-combo-5","pv-chain-multi");
  });
  document.querySelectorAll(".forge-preview-label,.board-float-tag").forEach(el=>el.remove());
  $("prediction").hidden=true;
}
function highlightValidMoldCells(){
  for(let idx=0;idx<30;idx++){
    if(!isOff(idx)&&!cellBlock(idx)&&!g[idx]&&!(heat[idx]>0)&&moldMaterials(idx))markPrediction(idx,"pv-can-place");
  }
}
function showPrediction(title,detail,bad=false){
  const box=$("prediction");
  box.hidden=false;box.classList.toggle("bad",bad);
  box.innerHTML="<b>"+esc(title)+"</b>"+esc(detail);
}
function markPrediction(i,cls){
  const el=$("grid").children[i];
  if(el)el.classList.add(cls);
}
function predictMold(i,s){
  const mat=moldMaterials(i);
  if(!mat)return null;
  const board=g.map(x=>x?{...x}:null);
  const mm=mat.cells.reduce((a,j)=>a+(board[j].m||0),0)
    +(magicSet.has(i)?5:0);
  mat.cells.forEach(j=>board[j]=null);
  board[i]=s===3?{k:'d',t:mat.t,m:mm}:{k:'p',t:mat.t,s,m:mm};
  const path=s===3?null:forgePath(i,board),weapons=[],gems=[];
  if(path){
    const tris=Array.from({length:path.length-2},(_,k)=>path.slice(k,k+3));
    const info=tris.map(cells=>({
      k:'w',
      c:COMBO.indexOf(cells.map(j=>board[j].s).sort().join("")),
      t:Math.floor(cells.reduce((a,j)=>a+board[j].t,0)/3),
      m:cells.reduce((a,j)=>a+(board[j].m||0),0),
      cs:cells.map(j=>board[j].t).sort((x,y)=>y-x),
      parts:cells.map(j=>({s:board[j].s,t:board[j].t})),
      b:0,cells
    }));
    path.forEach(j=>board[j]=null);
    info.forEach((w,k)=>{
      [...new Set(w.cells.flatMap(nb))]
        .filter(j=>board[j]&&board[j].k==='d')
        .slice(0,3).forEach(j=>{
          (w.dts||(w.dts=[])).push(board[j].t);w.b+=.3*(board[j].t+1);
          w.m+=board[j].m||0;gems.push(j);board[j]=null;
        });
      w.target=workshopRecipeWindows(path,i)[k].target;applyWeaponElement(w,w.target);weapons.push(w);
      board[path.length===3?i:path[k+1]]=w;
    });
  }
  return {mat,mm,path,weapons,gems};
}
function mv(e){
  if(!drag)return;
  drag.distance=Math.max(drag.distance||0,Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY));
  const px=e.clientX,py=e.clientY-(drag.offsetY||0);
  drag.gh.style.left=e.clientX+"px";
  drag.gh.style.top=e.clientY+"px";
  document.querySelectorAll(".hl,.hl2").forEach(o=>o.classList.remove("hl","hl2"));
  clearPrediction();
  const k=drag.kind;
  if(k==="hand"&&hand?.k==="bp"){blueprintDragPreview({clientX:px,clientY:py});return;}

  if(k==="w"||k==="p"||(k==="hand"&&hand&&hand.k==='w')){
    const w=k==="w"?g[drag.i]:k==="p"?pack[drag.i]:hand;
    const od=at(px,py,".od");
    if(od&&w){
      const o=orders[+od.dataset.k];
      const why=w.protected?'這把武器已受保護':o.c!==null&&o.c!==w.c
        ?"需要"+WN[o.c]+"，這把是"+WN[w.c]
        :w.t<o.t?"需要"+NM[o.t]+"級以上，這把是"+NM[w.t]+"級":"";
      od.classList.add(why?"pv-bad":"pv-sale");
      showPrediction(
        why?"無法出售":"放開成交：+"+salePrice(w,o)+" 金幣",
        why||(materialNote(w)+" · 分數 +"+salePrice(w,o)*10+" · 已包含材料、鑽石、魔法與商人加成"+seasonSaleNote(w)),
        !!why
      );
      return;
    }
    if(at(px,py,'#pack')){
      const full=!pack.slice(0,packCap()).some(x=>!x),locked=!packCap();
      showPrediction(locked?'武器箱尚未解鎖':full?'武器箱已滿':'放開收進武器箱',locked?'升級武器箱技能即可解鎖':full?'請先取出箱內武器':'點擊箱子可取到手持欄，再放回棋盤',locked||full);
    }else if(k==='hand'){
      const cell=at(px,py,'.c');
      if(cell){const i=+cell.dataset.i,why=isOff(i)?'這格尚未開放':cellBlock(i)|| (g[i]?'這格已有物件':heat[i]>0?'這格仍在過熱':'');if(drag.isTouch)markPrediction(i,'pv-crosshair');markPrediction(i,why?'pv-bad':'pv-target');showPrediction(why?'無法放置':'放開放回棋盤',why||'保留武器的品質、鑽石與魔法加成',!!why);}
      else showPrediction('拖到棋盤、客人或武器箱','空格可放置；客人可出售；箱子可收納');
    }else showPrediction('拖到客人或武器箱','客人可出售；箱子可收納');
    return;
  }

  const h=k==="hand"?hand:null;
  if(k==="mold"||h?.k==='m')highlightValidMoldCells();
  const d=at(px,py,".c");
  if(!d){
    showPrediction("拖到棋盤查看放置結果","金框＝消耗材料；紫框＝參與鍛造；綠框＝放置位置");
    return;
  }
  const i=+d.dataset.i;
  if(drag.isTouch)markPrediction(i,"pv-crosshair");
  let why=isOff(i)?"這格尚未在教學中開放":cellBlock(i);
  if(h&&h.k==='ess'){const blocked=isOff(i)||frozen.has(i)||leaves.has(i)||elementTiles.get(i)===h.element;markPrediction(i,blocked?'pv-bad':'pv-target');showPrediction(blocked?'無法附魔':'放開設置'+elementName(h.element)+'屬性附魔格',blocked?'冰凍、落葉與同屬性格不能使用；精華會保留。':'當天有效，藍圖不會蓋掉效果，武器在此生成時取得屬性。',blocked);return;}
  if(h&&h.k==='l'){
    markPrediction(i,lives>=3?"pv-bad":"pv-target");
    showPrediction(lives>=3?"愛心已滿":"放開使用生命藥水",lives>=3?"生命藥水不會消耗":"恢復一顆愛心，不消耗步數",lives>=3);return;
  }
  if(h&&h.k==='z'){
    markPrediction(i,"pv-target");
    showPrediction("放開施放暴風雪","消耗 1 個暴風雪，將全盤過熱步數歸零；不清除棋盤上的物品，也不消耗步數。");
    return;
  }

  if(!why&&h&&h.k==='f'){
    why=g[i]?.k==='w'?"焚燒工具不能焚燒武器":g[i]?"":"這裡沒有可焚燒的物件";
    markPrediction(i,why?"pv-bad":"pv-target");
    showPrediction(
      why?"無法使用":"放開焚燒這個物件",
      why||"會消耗 1 個焚燒工具；原有過熱步數不變",
      !!why
    );
    return;
  }
  if(!why&&h&&h.k==='u'){
    why=!g[i]||g[i].k!=='o'?"請選擇礦石"
      :g[i].t>=4?"已經是最高階礦石":"";
    markPrediction(i,why?"pv-bad":"pv-target");
    showPrediction(
      why?"無法升級":"放開升級："+NM[g[i].t]+" → "+NM[g[i].t+1],
      why||"升級後可能觸發連鎖合成",!!why
    );
    return;
  }
  if(!why)why=g[i]?"這格已有物件"
    :heat[i]>0?"過熱中，還要 "+heat[i]+" 步才能放置":"";
  if(why){
    markPrediction(i,"pv-bad");
    showPrediction("無法放置",why,true);return;
  }

  if(k==="ore"||h?.k==='o'){previewForgeMaterial(i,h?.t??Q[0]);return;}
  if(k==="mold"||h&&h.k==='m'){
    const s=k==="mold"?MQ[0]:h.s,r=predictMold(i,s);
    if(!r){
      markPrediction(i,"pv-bad");
      showPrediction("無法製胚","附近至少需要兩顆同階礦石",true);return;
    }
    r.mat.cells.forEach(j=>markPrediction(j,"pv-use"));
    (r.path||[]).forEach(j=>markPrediction(j,"pv-forge"));
    r.gems.forEach(j=>markPrediction(j,"pv-use"));
    markPrediction(i,"pv-target");
    const detail="消耗 "+r.mat.cells.length+" 顆"+NM[r.mat.t]
      +"礦 → "+NM[r.mat.t]+(s===3?"鑽石":TY[s]+"胚");
    if(r.weapons.length){
      markForgeOutputs(r.weapons);
      if(r.weapons.length>=2){
        const el=$("grid").children[i];
        if(el){el.classList.add("pv-chain-multi");const tag=document.createElement("span");tag.className="board-float-tag";tag.textContent="連鎖×"+r.weapons.length;el.appendChild(tag);}
      }
      const names=r.weapons.map(w=>NM[w.t]+"級"+WN[w.c]+"（"+materialNote(w)+"）"
        +(w.b?"（鑽石 +"+Math.round(w.b*100)+"%）":"")
        +(w.m?"（魔法 +"+w.m+"）":"")).join("、");
      showPrediction(
        "放開鍛造 "+r.weapons.length+" 把："+names,
        detail+"。參與鍛造的胚格將過熱 "+hotSteps()+" 步；鑽石格立即空出，另隨機掉落礦石。"
      );
    }else{
      showPrediction(
        "放開製作"+(s===3?"鑽石":"胚"),
        detail+(r.mm?" · 魔法累積 +"+r.mm+" 金幣":"")+"。"
        +(s===3?"貼著胚，鍛造時會自動鑲嵌。":"尚未連成三個胚，不會鍛造。")
      );
    }
    return;
  }
  markPrediction(i,"pv-target");
  showPrediction(
    "放開放置"+itemName(h||{k:"o",t:Q[0]}),
    h?.k==='d'?"貼著胚，鍛造時自動鑲嵌；售價加成 "+30*(h.t+1)+"%。"
      :h?.k==='w'?"舊存檔保留的武器，可放回空格後出售。"
      :h?.k==='p'?"舊存檔保留的胚，放置後可能觸發鍛造。"
      :"相鄰同階礦石可能觸發合成。"
  );
}
function startDrag(e,kind,i,html,src){
  const isTouch=e.pointerType==="touch",offsetY=isTouch?46:0;
  const gh=document.createElement("div");
  gh.className="drag"+(isTouch?" is-touch-drag":"");gh.innerHTML=html;document.body.appendChild(gh);
  drag={kind,i,gh,startX:e.clientX,startY:e.clientY,distance:0,isTouch,offsetY};src.style.opacity=.35;mv(e);
  document.addEventListener("pointermove",mv);
  document.addEventListener("pointerup",up);
  document.addEventListener("pointercancel",up);
}
function dropOn(kind,x,y){
  const d=at(x,y,".c");
  if(!d){render();return}
  const i=+d.dataset.i;
  if(kind==="hand"&&hand?.k==="bp"){placeBlueprint(i);return;}
  if(kind==="hand"&&hand?.k==='ess'){useEssence(i);return;}
  if(kind==="hand"&&hand.k==='l'){useLifePotion();return;}
  if(kind==="hand"&&hand.k==='z'){
    castForgeBlizzard();return;
  }
  if(isOff(i)){render();return}
  if(cellBlock(i)){say(cellBlock(i));render();return;}
  if(kind==="hand"&&hand.k==='f'){
    if(!g[i]){say("要拖到有東西的格子上");render();return}
    if(g[i].k==='w'){say("焚燒工具不能焚燒武器，道具保留。");render();return;}
    g[i]=null;hand=null;say("🔥 燒掉了一個物件");playWorkshopToolFX('grid','burn',{cell:i});settle();return;
  }
  if(kind==="hand"&&hand.k==='u'){
    if(!g[i]||g[i].k!=='o'){say("要拖到礦石上");render();return}
    if(g[i].t>=4){say("已是最高階礦石");render();return}
    g[i].t++;hand=null;fresh=i;say("⬆️ 礦石升了一階！");
    playWorkshopToolFX('grid','upgrade',{cell:i});auto(i);settle();return;
  }
  if(g[i]){say("要放在空格上");render();return}
  if(heat[i]>0){say("過熱中，還要 "+heat[i]+" 步才能放置");render();return}
  if(kind==="ore"){qFlip=qRects();flyIn(i,Q[0]);flyI=i;lead=150;g[i]={k:'o',t:Q.shift(),m:0};Q.push(rollOre());fresh=i;magicAt(i);thud(.2);auto(i);cool();settle();return;}
  if(kind==="mold"||(kind==="hand"&&hand.k==='m')){
    const hm=kind==="hand";
    if(!place(i,hm?hand.s:undefined)){render();return}
    if(hm)hand=null;
    cool();
  }else{
    const h=hand;
    g[i]=h.k==='d'?{k:'d',t:h.t,m:h.m||0}:h.k==='o'?{k:'o',t:h.t,m:h.m||0}:{...h};
    hand=null;fresh=i;say("");magicAt(i);
    if(h.k==='o'){thud();auto(i)}
    else if(h.k==='p')forge(i);
    cool();
  }
  settle();
}
function up(e){
  if(!drag)return;
  const {kind,i,gh,distance,offsetY}=drag;drag=null;gh.remove();clearPrediction();
  document.querySelectorAll(".hl,.hl2").forEach(o=>o.classList.remove("hl","hl2"));
  document.removeEventListener("pointermove",mv);
  document.removeEventListener("pointerup",up);
  document.removeEventListener("pointercancel",up);
  if(e.type!=="pointerup"){render();return}
  const x=e.clientX,y=e.clientY-(offsetY||0);
  if(kind==="w"||kind==="p"||(kind==="hand"&&hand&&hand.k==='w')){
    const w=kind==="w"?g[i]:kind==="p"?pack[i]:hand;
    if(!w){render();return}
    if(kind==="w"&&(distance||0)<=8){
      const cell=at(e.clientX,e.clientY,".c");
      if(cell&&+cell.dataset.i===i){
        if(forgeWeaponMatchesAnyOrder(w)&&!(forgeDeliverPick?.kind==='w'&&forgeDeliverPick.i===i)){
          forgeDeliverPick={kind:'w',i};render();say("已選取 "+itemName(w)+"：點擊上方亮起訂單即可快速成交（再點一次武器看詳情）");return;
        }
        forgeDeliverPick=null;render();openCraftedWeapon(w,"棋盤上的武器");return;
      }
    }
    if(kind==="hand"&&(distance||0)<=8&&forgeWeaponMatchesAnyOrder(w)){
      forgeDeliverPick=forgeDeliverPick?.kind==='hand'?null:{kind:'hand'};
      render();if(forgeDeliverPick)say("已選取手持武器：點擊上方亮起訂單即可快速成交");return;
    }
    forgeDeliverPick=null;
    const clr=kind==="w"?()=>{g[i]=null}:kind==="p"?()=>{pack[i]=null}:()=>{hand=null};
    const bpCell=at(x,y,".c");if(bpCell&&blueprintSlotAt(+bpCell.dataset.i)){fillBlueprint(+bpCell.dataset.i,w,clr);return;}
    const od=at(x,y,".od");
    if(od){
      if(sellW(w,+od.dataset.k,clr)){if(typeof hapticPulse==='function')hapticPulse(20);settle();}else render();
      return;
    }
    if(kind!=='p'&&at(x,y,'#pack')){storeWeapon(w,clr);return;}
    if(kind==='hand'){dropOn(kind,x,y);return;}
    render();return;
  }
  forgeDeliverPick=null;
  dropOn(kind,x,y);
}
$("prediction").onclick=()=>clearPrediction();

$("grid").addEventListener("pointerdown",e=>{
  if(busy||e.button>0)return;
  const d=e.target.closest(".c");if(!d)return;
  const i=+d.dataset.i,c=g[i];
  if(!c||c.k!=='w')return;
  e.preventDefault();
  startDrag(e,"w",i,hex(c.c,bands(c),"",c.t,c),d);
});
$("side").addEventListener("pointerdown",e=>{
  if(busy||e.button>0)return;
  const t=e.target.closest("[data-drag]");if(!t)return;
  e.preventDefault();const kind=t.dataset.drag;
  startDrag(e,kind,null,kind==="mold"?mold(MQ[0],"","f"):itemH(hand,1),t);
});
$("shop").onclick=e=>{
  const button=e.target.closest('button');if(!button||button.disabled)return;
  const d=button.dataset;let it,cost,category,diamond=-1;
  if(d.m!==undefined){it={k:'m',s:+d.m};cost=MPR;category='m';}
  else if(d.f!==undefined){it={k:'f'};cost=FIREP;category='tool';}
  else if(d.u!==undefined){it={k:'u'};cost=UPGP;category='tool';}
  else if(d.z!==undefined){it={k:'z'};cost=BLIZZP;category='tool';}
  else if(d.l!==undefined){it={k:'l'};cost=LIFEP;category='tool';}
  else if(d.o!==undefined){it={k:'o',t:+d.o};cost=OP[+d.o];category='o';}
  else if(d.d!==undefined){diamond=+d.d;if(!sk('gc')||shopD[diamond]==null)return;it={k:'d',t:shopD[diamond]};cost=DP[it.t];}
  else return;
  if(coins<cost){say('金幣不足');return;}
  if(category&&!shopRemaining(category)){say('這類商品今日已達購買上限，明天補貨。');render();return;}
  coins-=cost;if(category)shopBought[category]=(shopBought[category]||0)+1;
  if(diamond>=0)shopD[diamond]=null;
  bag.push(it);say('已放入道具箱：'+itemName(it));render();saveNow();
};
$("bagC").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  const idx=bag.findIndex(x=>itemKey(x)===b.dataset.k);
  if(idx<0)return;
  if(bag[idx].k==='bp'){openLegendBlueprint(bag[idx].id);return;}
  if(hand!==null)bag.push(hand);
  hand=bag.splice(idx,1)[0];closeP("bagP");
  say("已拿到手持欄："+itemName(hand)+"，拖到棋盤上使用");render();
};


function start(){$('forgeSettlementP').style.display='none';if(formalSaveTimer!==null){clearTimeout(formalSaveTimer);formalSaveTimer=null;}cancelKitchenDrag();clearKitchenIngredientFlights();clearKitchenDepartures();reviewMetrics=freshPlayMetrics();forgeGuestSerial22=0;kitchenGuestSerial22=0;expeditionFoodSelected=null;const args=[...arguments];if(!booting&&args[0]==='tut')return performSceneTransition('冶煉廠',()=>resetRunState(...args));return resetRunState(...args);}
function resetRunState(mode,opt){
 sandboxNight=false;kitchen=freshKitchen();
  if(sandboxSession)opt={...opt,test:true};
  clearForgeFeedback();autumnForgeCharges=0;weaponMastery=new Map();resetWorkshopMomentum();
  $("townP").style.display="none";$("townContractP").style.display="none";
  mode=mode||(day===0?"tut":"normal");
  runId=Date.now();runDate=todayStr();runTime=timeStr();
  testRun=!!(opt&&opt.test);
  if(mode==="normal"&&!booting&&!testRun){playerAvatar=normalizeAvatar(pendingNewAvatar||AVATAR_DEFAULT);pendingNewAvatar=null;}
  if(!testRun){cheat.m=false;cheat.s=false}
  active=!booting&&mode!=="tut"&&!testRun;
  skills={mm:0,gc:0,mg:0,wb:0,mc:0,mn:0,cd:0};
  pack=[];bag=[];gachaUsed=false;pendingChests=0;lastCompletedDay=0;chestOpening=false;
  resetCity();resetEcology();resetRunCollections();legendProjects=[];blueprintSequence=0;blueprintGoalId=null;inspectedLiveWeapon=null;
  legendDemoBlueprints.clear();legendDemoCollection.clear();
  $("legendBlueprintP").style.display="none";$("blueprintProjectP").style.display="none";
  stopExpeditionPlayback();expeditionState=freshExpeditionState();expeditionSelected="";expeditionStage=0;
  $("expeditionP").style.display="none";$("weaponStatsP").style.display="none";
  leaves=new Set();frozen=new Set();seasonEffects=new Map();seasonNoticePending=false;shopBought={m:0,tool:0,o:0};
  $("seasonP").style.display="none";
  $("sk").style.display="none";$("rw").style.display="none";$("gcP").style.display="none";$("townLootP").style.display="none";$("townSkillP").style.display="none";
  g=Array(W*H).fill(null);best=Array(10).fill(null);
  Q=Array(5).fill(0);MQ=Array.from({length:3},rollM);
  fx=[];hold=new Set();pop=new Set();shown=new Map();busy=false;
  heat=Array(W*H).fill(0);coins=0;earned=0;magic=0;
  magicSet=new Set();lives=3;all=0;day=mode==="tut"?-1:0;sp=0;
  quests=[];qDone=0;stepSales=0;justHeated.clear();
  tutP2=false;tutStage=1;hand=null;tool=-1;fresh=-1;
  clearPrediction();$("ov").style.display="none";newDay();
}
$("orders").onclick=e=>{
  const c=e.target.closest(".od");if(!c||c.classList.contains("odg")||busy||forgeSettlementPending())return;
  const k=+c.dataset.k,o=orders[k];if(!o)return;
  let chosen=null;
  if(forgeDeliverPick){
    const w=forgeDeliverPick.kind==='w'?g[forgeDeliverPick.i]:hand;
    const clr=forgeDeliverPick.kind==='w'?()=>{g[forgeDeliverPick.i]=null}:()=>{hand=null};
    if(forgeWeaponMatchesOrder(w,o))chosen={w,clr};
  }
  if(!chosen){
    const candidates=[];
    g.forEach((w,idx)=>{if(forgeWeaponMatchesOrder(w,o))candidates.push({w,clr:()=>{g[idx]=null}});});
    if(forgeWeaponMatchesOrder(hand,o))candidates.push({w:hand,clr:()=>{hand=null}});
    if(candidates.length===1||(candidates.length>1&&c.classList.contains("is-match"))){
      candidates.sort((a,b)=>salePrice(b.w,o)-salePrice(a.w,o));
      chosen=candidates[0];
    }
  }
  if(chosen&&sellW(chosen.w,k,chosen.clr)){
    forgeDeliverPick=null;
    if(typeof hapticPulse==='function')hapticPulse(20);
    settle();return;
  }
  if(forgeDeliverPick){say("這把武器不符合該客人需求");return;}
  if(day===0)return;
  confirmBox("取消這位客人的訂單？",guestPreferenceText(o,false)+" 取消訂單會扣 1 點生命（目前 "+lives+" 條）。","取消訂單",()=>cancelOrder(k));
};
function toggleMute(){
  muted=!muted;
  try{gameStorage.setItem("forgeMute",muted?"1":"0")}catch(e){}
  render();
}
function goHome(){return performSceneTransition('遊戲首頁',()=>{$('forgeSettlementP').style.display='none';clearKitchenIngredientFlights();cancelKitchenDrag();$("kitchenP").hidden=true;$("kitchenModal").hidden=true;clearForgeFeedback();if(architect.active){discardCityEdit();architect.active=false;closeCityPanels();}stopExpeditionPlayback();$("expeditionP").style.display="none";$("weaponStatsP").style.display="none";saveNow();finishSandbox();$("townP").style.display="none";render();$("title").style.display="flex";});}
function openRec(){
  $("recS").textContent=recs.length
    ?"最多保留 5 筆，依分數由高到低排列。":"還沒有紀錄，快去玩一局吧！";
  $("recC").innerHTML=recs.map((r,k)=>
    `<div class="rcard" data-record-index="${k}"><div class="rh"><b>#${k+1} ${esc(r.name)}</b><span>${pxIcon('star')} ${r.score} 分</span></div><div class="rd">${pxIcon('hourglass')} ${esc(r.date||"")}${r.served!=null?" · "+pxIcon('friends')+" 服務 "+r.served+" 位 · "+pxIcon('check')+" 任務 "+(r.quests||0)+" 個":""}</div><div class="rg">${colHTML(r.best)}</div></div>`
  ).join("");
  $("recClr").style.display=recs.length?"block":"none";
  $("recP").style.display="flex";
}
$("recClr").onclick=()=>confirmBox(
  "清除所有歷史紀錄？","清除後無法復原。","清除",()=>{
    recs=[];hi=0;
    try{gameStorage.removeItem("forgeHi");gameStorage.removeItem("forgeRecs")}catch(e){}
    openRec();render();
  }
);
function confirmBox(t,p,yes,fn){
  $("cfn").textContent=yes==="取消訂單"?"保留":yes==="仍要挑戰"?"先不挑戰":"取消";
  $("cft").textContent=t;$("cfp").textContent=p;$("cfy").textContent=yes;
  if(yes==="取消訂單")$("cfy").before($("cfn"));
  else $("cfn").before($("cfy"));
  $("cf").style.display="flex";
  $("cfy").onclick=()=>{$("cf").style.display="none";fn()};
  $("cfn").onclick=()=>{$("cf").style.display="none"};
}
$("nmq").onclick=()=>{$("nm").style.display="none";$("title").style.display="flex"};
function askName(cb){
 const requestVersion=++onlineNameRequestVersion;
 $('nmi').value=onlinePlayer?.name||playerName;$('nmi').readOnly=false;$('nm').style.display='flex';$('onlineNameOffline').hidden=true;
 $('onlineNameStatus').textContent=onlinePlayer?'使用已保留的排行榜名稱。若要換另一位玩家，請到排行榜切換身份。':'名稱會在網路上檢查是否重複；名字、頭像與最高紀錄將公開在排行榜。';
 gameTimeout(()=>$('nmi').focus(),60);let busy=false;
 const finish=name=>{playerName=name;try{gameStorage.setItem('forgeName',name)}catch(e){}$('nm').style.display='none';cb();};
 const go=async()=>{
  if(busy)return;const v=$('nmi').value.trim();if(!v){$('nmi').focus();return;}
  busy=true;$('nmb').disabled=true;$('onlineNameStatus').textContent='確認玩家名稱中…';
  try{const p=await claimOnlineName(v);if(requestVersion===onlineNameRequestVersion&&$('nm').style.display==='flex')finish(p.name);}catch(e){if(requestVersion===onlineNameRequestVersion){$('onlineNameStatus').textContent=e.message;$('onlineNameOffline').hidden=!!e.status||String(e.message).includes('已被使用')||String(e.message).includes('目前使用');}}finally{busy=false;if(requestVersion===onlineNameRequestVersion)$('nmb').disabled=false;}
 };
 $('nmb').disabled=false;$('nmb').onclick=go;$('nmi').onkeydown=e=>{if(e.key==='Enter')go();};
 $('onlineNameOffline').onclick=()=>{if(!busy)finish($('nmi').value.trim().slice(0,16));};
}

function beginNormal(){beginNewCharacter();}


function persistSaves(){
  try{gameStorage.setItem("forgeSaves",JSON.stringify(saves))}catch(e){}
}
function removeSave(id){
  saves=saves.filter(x=>x.id!==id);
  if(id===runId)active=false;
  persistSaves();
}
function saveNow(){
 if(sandboxSession){queueReviewSave();return;}
 if(formalRestoring)return;
 if(formalSaveTimer!==null){clearTimeout(formalSaveTimer);formalSaveTimer=null;}
 if(!active||testRun||day<1||lives<=0||!runId)return;
 const st={restaurant:snapshotRestaurant(),
  g,coins,earned,all,day,dTot,dServed,dEarn,dLeft,orders,dq,best,Q,MQ,
  heat,hand,shopD,magic,magicSet:[...magicSet],dMagic,dSold,lives,
  skills,pack,sp,bag,gachaUsed,skillDone,spentToday,phase,quests,qDone,dLv,pendingChests,lastCompletedDay,expedition:expeditionState,legendProjects,blueprintGoalId,collections:snapshotRunCollections(),ecology:snapshotEcology(),orderCapVersion:1,city:snapshotCity(),avatar:normalizeAvatar(playerAvatar),
  shopBought,leaves:[...leaves],frozen:[...frozen],seasonVersion:1,seasonNoticePending,seasonCraft:{day,charges:autumnForgeCharges},weaponMastery:snapshotWeaponMastery(),momentum:snapshotWorkshopMomentum()
 };
 const e={
  id:runId,name:playerName||"玩家",date:runDate,time:runTime,avatar:normalizeAvatar(playerAvatar),
  coins,score:score(),day,updated:Date.now(),
  state:JSON.parse(JSON.stringify(st))
 };
 const i=saves.findIndex(x=>x.id===runId);
 if(i>=0)saves[i]=e;
 else if(saves.length<3)saves.push(e);
 else return;
 persistSaves();
}
/* 舊版末排與超出容量的武器箱物品，完整轉入道具箱。 */
function resizeSaveBoard(t){const size=W*H,oldG=t.g||[],oldPack=t.pack||[];const cap=[0,2,4,6][(t.skills&&t.skills.wb)||0];return {...t,g:Array.from({length:size},(_,i)=>oldG[i]||null),heat:Array.from({length:size},(_,i)=>(t.heat||[])[i]||0),magicSet:(t.magicSet||[]).filter(i=>i>=0&&i<size),pack:oldPack.slice(0,cap),bag:[...(t.bag||[]),...oldG.slice(size).filter(Boolean),...oldPack.slice(cap).filter(Boolean)]};}
function loadGame(id){
  if(sandboxSession)finishSandbox();const e=saves.find(x=>x.id===id);if(!e)return;try{if(e.state.restaurant)validateRestaurant(e.state.restaurant,e.state.day);}catch(err){toast(err.message);return;}if(formalSaveTimer!==null){clearTimeout(formalSaveTimer);formalSaveTimer=null;}formalRestoring=true;try{
  clearForgeFeedback();
  const t=resizeSaveBoard(e.state);
  runId=e.id;playerName=e.name;runDate=e.date;runTime=e.time;
  playerAvatar=normalizeAvatar(t.avatar||e.avatar);pendingNewAvatar=null;avatarCreatorMode="";avatarComplete=null;
  finishSandbox();testRun=false;cheat.m=false;cheat.s=false;
  day=t.day;restoreCity(t.city);
  g=t.g;coins=t.coins;earned=t.earned;all=t.all;day=t.day;
  dTot=t.dTot;dServed=t.dServed;dEarn=t.dEarn;dLeft=t.dLeft;
  orders=t.orders;dq=t.dq;if(!t.orderCapVersion)capDailyOrders([...orders,...dq]);best=t.best;Q=t.Q;MQ=t.MQ;
  heat=t.heat;hand=t.hand;shopD=t.shopD;magic=t.magic;
  magicSet=new Set(t.magicSet);dMagic=t.dMagic;dSold=t.dSold;
  lives=t.lives;skills={mm:0,gc:0,mg:0,wb:0,mc:0,mn:0,cd:0,...t.skills};pack=t.pack;sp=t.sp;bag=t.bag;
  blueprintGoalId=validLegendId(t.blueprintGoalId)?t.blueprintGoalId:null;inspectedLiveWeapon=null;restoreEcology(t.ecology);restoreBlueprintProjects(t.legendProjects);
  stopExpeditionPlayback();expeditionState=restoreExpeditionState(t.expedition);syncExpeditionDay();expeditionSelected="";expeditionStage=expeditionState.unlocked;restoreRunCollections(t);importLegendProgress();ensureBlueprintInventory();
  gachaUsed=t.gachaUsed;skillDone=t.skillDone;spentToday=t.spentToday;
  shopBought={m:0,tool:0,o:0,...t.shopBought};
  leaves=new Set((t.leaves||[]).filter(i=>i>=0&&i<W*H&&!g[i]));
  frozen=new Set((t.frozen||[]).filter(i=>i>=0&&i<W*H&&!g[i]));
  seasonEffects=new Map();seasonNoticePending=!!t.seasonNoticePending;
  legendProjects.forEach(p=>p.cells.forEach(i=>{leaves.delete(i);frozen.delete(i)}));
  if(!t.seasonVersion){
    if(seasonIndex()===2)addSeasonCells(leaves,3,'leaf',false);

    seasonNoticePending=day>0;
  }
  normalizeWinterCells(false);restoreSeasonBenefits(t.seasonCraft);
  phase=t.phase||"play";
  quests=t.quests||[];qDone=t.qDone||0;dLv=t.dLv!=null?t.dLv:lives;
  stepSales=0;justHeated.clear();ensureQuests();
  tool=-1;fresh=-1;fx=[];hold=new Set();pop=new Set();shown=new Map();
  restoreRestaurant(t.restaurant);enter.clear();busy=false;tutP2=false;lead=0;flyI=-1;exitMs=0;active=true;
  ["forgeSettlementP","ov","cf","sk","rw","gcP","svP","recP","help","seasonP","townLootP","townSkillP","townContractP","expeditionP","weaponStatsP","legendBlueprintP","blueprintProjectP","avatarCreatorP","greenhouseP","seedP"].forEach(x=>$(x).style.display="none");
  $("title").style.display="none";clearPrediction();restoreWorkshopMomentum(t.momentum,{recoverLegacyMuseum:true});render();
  restoreWeaponMastery(t.weaponMastery);render();
  restoreTownProgress(t);
  showPendingSeasonNotice();
}finally{formalRestoring=false;}saveNow();
}
let svMode="load";
function openSaves(mode){
  svMode=mode;
  $("svT").textContent=mode==="over"?"存檔已滿：選擇要覆蓋的存檔":"📁 繼續遊戲";
  $("svS").textContent=mode==="over"
    ?"最多 3 個存檔，請選一個覆蓋後開始新遊戲。":"選擇存檔繼續。遊戲會自動存檔。";
  const list=[...saves].sort((a,b)=>b.updated-a.updated);
  $("svC").innerHTML=list.map(e=>
    `<div class="rcard"><div class="rh"><span class="save-player-heading"><span class="player-avatar">${avatarSVG(e.avatar||e.state?.avatar)}</span><b>${esc(e.name)}</b></span><span>第 ${e.day} 天</span></div>
    <div class="rd">${pxIcon('scroll')} 模式：${esc(typeof runModeSummaryText==='function'?runModeSummaryText(e.state?.momentum):'標準模式')}</div>
    <div class="rd">${pxIcon('hourglass')} 開始：${esc(e.date)} ${esc(e.time||"")}</div>
    <div>${pxIcon('coin')} ${e.coins}　${pxIcon('star')} ${e.score} 分</div>
    <div>${pxIcon('friends')} 服務 ${(e.state&&e.state.all)||0} 位　${pxIcon('check')} 任務 ${(e.state&&e.state.qDone)||0} 個</div>
    <div style="display:flex;gap:8px;margin-top:8px">
    <button class="pri" style="flex:1" data-id="${e.id}" data-a="${mode==="over"?"over":"load"}">${mode==="over"?"覆蓋這個存檔":"繼續"}</button>
    ${mode==="over"?"":`<button data-id="${e.id}" data-a="del" aria-label="刪除存檔">刪除</button>`}
    </div></div>`
  ).join("")||"<p>沒有存檔</p>";
  $("svP").style.display="flex";
}
$("svC").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  const id=+b.dataset.id,a=b.dataset.a,ent=saves.find(x=>x.id===id);
  if(!ent)return;
  if(a==="load")loadGame(id);
  else if(a==="del"){
    confirmBox("刪除這個存檔？","「"+ent.name+"」第 "+ent.day+" 天的存檔會被刪除。","刪除",()=>{
      removeSave(id);openSaves(svMode);render();
    });
  }else{
    confirmBox("覆蓋這個存檔？","「"+ent.name+"」的存檔會被刪除，並開始新遊戲。","覆蓋",()=>{
      removeSave(id);$("svP").style.display="none";
      $("title").style.display="none";start("normal");
    });
  }
};
function newGameFlow(){
  if(!pendingNewAvatar){openAvatarCreator("new",newGameFlow);return;}
  if(saves.length>=3){openSaves("over");return}
  $("title").style.display="none";start("normal");
}


const DECOR_SEASONS=['spring','summer','autumn','winter'];
const TOWN_NIGHT_COLOR_MATRIX='.30 0 0 0 .015 0 .40 0 0 .025 0 0 .64 0 .065 0 0 0 1 0';
const DECOR_CATALOG=[
 ['tree','庭園樹',150,'all','tree',48,66],['lamp','暖光路燈',220,'all','lamp',30,56],['bench','木製長椅',180,'all','bench',44,28],['fountain','石造噴水池',850,'all','fountain',116,116],['flowers','小花叢',80,'all','flowers',25,22],['fence','木柵欄',100,'all','fence',52,28],['cat','小貓',600,'all','cat',26,26],['dog','小狗',600,'all','dog',28,28],
 ['sp-cherry','櫻花樹',650,'spring','cherry',58,72],['sp-tulips','鬱金香花圃',200,'spring','tulips',40,32],['sp-daisy','雛菊花盆',160,'spring','daisy',29,34],['sp-arch','蝴蝶花拱門',750,'spring','flowerarch',70,76],['sp-rabbit','白兔石像',380,'spring','rabbit',34,42],['sp-picnic','春日野餐',420,'spring','picnic',58,34],['sp-windmill','花園風車',520,'spring','windmill',42,70],['sp-birdhouse','小鳥屋',280,'spring','birdhouse',32,58],['sp-clover','幸運草石',240,'spring','clover',34,31],['sp-lantern','花瓣燈',360,'spring','blossomlamp',31,55],
 ['su-palm','夏日棕櫚',500,'summer','palm',58,76],['su-chair','躺椅',240,'summer','deckchair',48,38],['su-parasol','海藍陽傘',420,'summer','parasol',64,65],['su-watermelon','西瓜攤',550,'summer','melonstall',59,53],['su-surf','衝浪板架',280,'summer','surf',40,57],['su-castle','沙堡',360,'summer','sandcastle',56,48],['su-sunlamp','太陽燈',400,'summer','sunlamp',36,62],['su-pond','荷花池',650,'summer','pond',63,42],['su-sunflowers','向日葵花圃',260,'summer','sunflowers',44,49],['su-tiki','熱帶圖騰',450,'summer','tiki',28,62],
 ['au-maple','紅楓樹',650,'autumn','maple',58,74],['au-pumpkin','南瓜堆',220,'autumn','pumpkins',43,32],['au-scarecrow','稻草人',380,'autumn','scarecrow',46,63],['au-cart','豐收草車',550,'autumn','haycart',62,47],['au-mushrooms','蘑菇圈',260,'autumn','mushrooms',49,31],['au-basket','豐收果籃',200,'autumn','basket',34,30],['au-leaves','落葉小丘',100,'autumn','leafpile',46,26],['au-acornbench','橡實長椅',420,'autumn','acornbench',50,35],['au-owl','貓頭鷹石像',400,'autumn','owl',32,43],['au-lantern','琥珀燈',360,'autumn','amberlamp',31,58],
 ['wi-pine','積雪松樹',550,'winter','snowpine',52,76],['wi-snowman','雪人',220,'winter','snowman',37,52],['wi-crystal','冰晶叢',380,'winter','icecrystal',43,47],['wi-gifts','禮物堆',300,'winter','gifts',44,37],['wi-sleigh','冬日雪橇',500,'winter','sleigh',64,41],['wi-reindeer','小麋鹿',650,'winter','reindeer',47,52],['wi-cocoa','熱可可攤',600,'winter','cocoastall',58,54],['wi-arch','冰晶拱門',800,'winter','icearch',67,77],['wi-banner','雪花旗',260,'winter','snowbanner',37,61],['wi-starlamp','星光燈',450,'winter','starlamp',36,64]
].map(([id,name,price,season,art,w,h])=>({id,name,price,season,art,w,h}));
const DECOR_BY_ID=new Map(DECOR_CATALOG.map(d=>[d.id,d]));
function decorSVG(id,season=seasonIndex(),uid='preview'){
 const svg=cozyDecorSVG(...arguments),d=DECOR_BY_ID.get(id);
 if(!d?.night)return svg;
 if(decorIsLighted(d))return svg.replace(/<svg\b([^>]*)>/,'<svg$1 data-night-palette="3">');
 const filter='decor-moonlight-'+String(id+'-'+uid).replace(/[^a-zA-Z0-9_-]/g,'');
 return svg.replace(/<svg\b([^>]*)>/,'<svg$1 data-night-palette="3"><defs><filter id="'+filter+'" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+TOWN_NIGHT_COLOR_MATRIX+'"/></filter></defs><g filter="url(#'+filter+')">').replace(/<\/svg>\s*$/,'</g></svg>');
}
let cityEditDraft=null,decorShopNight=false;
function cityContextLabel(si=seasonIndex(),night=isSandboxNight()){return SEASONS[si].name+' · '+(night?'夜晚':'白天');}
function decorMatchesContext(d,si=seasonIndex(),night=isSandboxNight()){return !!d&&d.season===DECOR_SEASONS[si]&&!!d.night===!!night;}
function cityContextEditable(){return architect.active&&architect.season===seasonIndex()&&(!cityEditDraft||cityEditDraft.night===isSandboxNight()&&cityEditDraft.season===DECOR_SEASONS[seasonIndex()]);}
function buildContextDecorCatalog(base,nightRows){
 const rows=[];for(const season of DECOR_SEASONS)for(const night of [false,true])for(const d of base.filter(d=>d.season==='all'||d.season===season))rows.push({...d,id:d.season==='all'?(night?'night-':'')+season+'-'+d.id:(night?'night-':'')+d.id,sourceId:d.id,season,night,name:d.name+(night?'・夜色':''),lighted:false});
 for(const [id,name,price,season,art,w,h]of nightRows)rows.push({id,sourceId:id,name,price,season,art,w,h,night:true,lighted:true});return rows;
}
function decorVariantId(id,season,night){const direct=DECOR_BY_ID.get(id);if(direct&&direct.season===season&&!!direct.night===!!night)return id;return DECOR_CATALOG.find(d=>d.sourceId===id&&d.season===season&&!!d.night===!!night)?.id||null;}
function migrateCityItems(items,season,night){return (Array.isArray(items)?items:[]).slice(0,100).map(i=>{const id=decorVariantId(i?.id,season,night);return id?cleanCityItem({...i,id}):null;}).filter(Boolean);}
function beginCityEdit(){cityEditDraft={season:DECOR_SEASONS[seasonIndex()],night:isSandboxNight(),items:JSON.parse(JSON.stringify(cityLayout()))};architect.active=true;architect.season=seasonIndex();architect.selected=null;architect.placing=null;}
function finishCityEdit(save=true){
 cancelCityPresetSave();if(cityEditDraft&&!save){const store=cityEditDraft.night?cityState.nightLayouts:cityState.layouts;store[cityEditDraft.season]=JSON.parse(JSON.stringify(cityEditDraft.items));}
 cityEditDraft=null;architect.active=false;architect.selected=null;architect.placing=null;architect.drag=null;$('architectConfirmP').style.display='none';closeCityPanels();cityRevision++;renderTown();saveNow();
}
function discardCityEdit(){if(cityEditDraft)finishCityEdit(false);}
function cityEditChanged(){return !!cityEditDraft&&JSON.stringify(cityLayout())!==JSON.stringify(cityEditDraft.items);}
function confirmCityEdit(){if(!architect.active)return;if(!cityEditChanged()){finishCityEdit(false);return;}$('architectConfirmText').textContent='是否儲存「'+cityContextLabel()+'」的造景修改？選擇維持原樣會還原擺設，已購買的裝飾仍保留在收藏。';$('architectConfirmP').style.display='flex';}

function fallbackDecorSVG(id,season=seasonIndex(),uid='preview'){
 const d=DECOR_BY_ID.get(id);if(!d)return '';if(d.lighted)return nightDecorationSVG(d,season,uid);const type=d.art,p=TOWN_SEASONS[season],winter=season===3;if(type==='icearch')return iceCrystalArchArt();
 const O='#273740',wood='#85613e',gold='#e7c47a',cream='#f4dfac',green=season===2?'#ca763c':winter?'#5f8894':'#6f9c68',leaf=season===2?'#edb057':winter?'#c6e3e4':'#a6c582',pink='#e7a3b4',blue='#80b8d1';
 const path=(c,s)=>'<path fill="'+c+'" d="'+s+'"/>',box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>',gem=(x,y,c)=>'<path fill="'+c+'" stroke="'+O+'" d="M'+x+' '+(y-9)+'l7 9-7 13-7-13z"/>';
 const bloom=(x,y,c)=>path(c,'M'+(x-3)+' '+(y-9)+'h6v5h5v6h-5v5h-6V'+(y+2)+'h-5v-6h5z')+box(x-2,y-3,4,4,gold);
 const flower=(x,y,c)=>box(x-1,y,2,18,'#58795a')+path(green,'M'+(x-1)+' '+(y+10)+'l-8-5v6l8 4zM'+(x+1)+' '+(y+7)+'l8-6v6l-8 4z')+bloom(x,y,c);
 const star=(x,y,c)=>'<polygon fill="'+c+'" stroke="'+O+'" points="'+[[0,-10],[3,-3],[10,-3],[5,2],[7,10],[0,6],[-7,10],[-5,2],[-10,-3],[-3,-3]].map(([dx,dy])=>(x+dx)+','+(y+dy)).join(' ')+'"/>';
 const lantern=(color=gold,shape='normal')=>{
  const key='decor-glow-'+uid.replace(/[^\w-]/g,'');
  return '<defs><radialGradient id="'+key+'"><stop stop-color="'+color+'" stop-opacity=".8"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs><g class="town-lamp-glow"><circle cx="32" cy="21" r="25" fill="url(#'+key+')"/></g>'+path(O,'M27 59h10v4H27zM30 31h4v28h-4zM20 10h24v25H20z')+path('#617776','M28 56h8v3h-8zM31 35h1v20h-1z')+box(23,14,18,17,color)+box(26,16,5,12,cream)+path(O,'M30 14h3v17h-3zM18 9h28v4H18zM18 33h28v3H18zM26 5h12v4H26z')+(shape==='star'?star(32,10,color):shape==='sun'?bloom(32,8,'#f5c56e'):shape==='flower'?bloom(32,9,pink):'');
 };
 const planter=()=>path(O,'M6 47h52v14H6z')+path(wood,'M8 49h48v10H8z')+box(8,48,48,3,'#d7b77e');
 let s='';
 if(['tree','cherry','maple','snowpine'].includes(type)){
  s=path('#20382e55','M8 57h49v5H8z')+path(wood,'M27 23h10v38H27zM20 31h9v8h-9zM36 28h9v6h-9z')+box(28,32,3,26,'#b38f59');
  if(type==='snowpine')s+=path('#365c63','M32 0l-9 16h4L13 34h7L5 53h54L45 34h7L38 16h4z')+path('#e0f0e7','M32 0l-9 16h17l-5-6zM22 22L13 34h36l-5-5H30zM16 41L5 53h54l-5-6H27z')+path('#a5ced0','M19 51h13v3H19zM28 15h8v2h-8z');
  else{const c=type==='cherry'?'#d891a7':type==='maple'?'#c36a38':green,hi=type==='cherry'?'#f0b9c7':type==='maple'?'#e8a452':leaf;s+=path(O,'M14 6h11V1h19v7h10v8h7v23h-7v8H39v6H22v-6H8V35H3V18h7v-8h4z')+path(c,'M15 9h12V4h15v8h11v9h5v15h-7v8H38v6H23v-7H11V32H6V20h7z')+path(hi,'M16 10h12V5h12v8h10v7H38v6H17v-6H9v-3h7z')+box(12,30,8,5,hi)+box(41,34,9,4,hi);if(winter)s+=path('#e0f0e7','M14 8h12V2h17v7h11v6H39v-4H24v7H10v-4h4z');if(type==='cherry')for(const [x,y]of [[18,15],[41,20],[25,35],[45,36]])s+=bloom(x,y,'#f5d2cf');} 
 }else if(type==='fountain')return townFountainArt();
 else if(['lamp','blossomlamp','sunlamp','amberlamp','starlamp'].includes(type))s=lantern(type==='amberlamp'?'#e9ac62':type==='blossomlamp'?pink:gold,type==='blossomlamp'?'flower':type==='sunlamp'?'sun':type==='starlamp'?'star':'normal');
 else if(['cat','dog'].includes(type))return petArt(type);
 else if(['bench','acornbench'].includes(type)){
  s=path(O,'M8 18h4v37H8zM52 18h4v37h-4zM12 44h4v15h-4zM48 44h4v15h-4z')+path(wood,'M12 16h40v18H12zM5 36h53v10H5z')+path('#d4b178','M13 17h38v5H13zM13 26h38v5H13zM7 37h49v4H7z')+path('#657770','M5 32h6v9H5zM52 32h6v9h-6z');if(type==='acornbench')s+=path('#9c6e3e','M16 9h10v11H16zM39 9h10v11H39z')+path('#d2a368','M14 7h14v6H14zM37 7h14v6H37z');
 }else if(type==='fence')s=path(wood,'M3 25h58v6H3zM3 43h58v6H3zM10 15l5-6 5 6v45H10zM43 15l5-6 5 6v45H43z')+path('#c8a46b','M11 16h3v42h-3zM44 16h3v42h-3zM2 24h60v2H2z');
 else if(['flowers','tulips','daisy','sunflowers'].includes(type)){
  if(type!=='flowers')s=planter();const c=type==='sunflowers'?'#edc866':type==='tulips'?'#e598a6':cream;for(const [x,y]of [[14,33],[31,25],[49,34]])s+=flower(x,y,type==='flowers'?(x===31?pink:cream):c);if(type==='daisy')s+=box(18,49,28,12,'#ad7960');
 }else if(['flowerarch','icearch'].includes(type)){
  const c=type==='icearch'?blue:wood;s=path(O,'M4 63V20h6V11h9V5h26v6h9v9h6v43H49V23h-5v-7H20v7h-5v40z')+path(c,'M7 61V22h6V14h8V8h22v6h8v8h6v39h-5V22h-6v-9H18v9h-6v39z');for(const [x,y]of [[12,27],[19,13],[34,9],[49,20],[54,42]])s+=type==='icearch'?gem(x,y,'#d1f4ef'):bloom(x,y,x%2?cream:pink);
 }else if(type==='rabbit')s=path(O,'M18 15V1h9v17h9V1h9v18l6 8v16l-7 6v10H15V46l-6-6V28z')+path('#d8d6ba','M21 4h4v21h14V4h4v21h5v15l-7 6v11H18V45l-6-6V29h9z')+box(21,6,3,11,pink)+box(39,6,3,11,pink)+box(23,30,3,4,O)+box(38,30,3,4,O)+box(30,37,4,3,pink)+box(14,58,35,4,'#879e8c');
 else if(type==='picnic'){
  s=path('#324b4944','M1 31h61v28H1z')+path('#c87975','M3 28h57v27H3z');for(let y=29;y<54;y+=8)for(let x=4;x<59;x+=9)if((x+y)%2)s+=box(x,y,8,7,'#edc8ae');s+=box(12,16,22,21,wood)+box(14,13,18,5,'#d4ac74')+path('#d2af72','M16 12V5h13v7h-3V8h-7v4z')+bloom(47,39,cream);
 }else if(type==='windmill')s=path('#485e61','M25 17h14l8 45H17z')+path('#d2c4a0','M28 20h7l7 39H22z')+box(29,47,7,14,O)+'<g class="decor-windmill">'+path(wood,'M30 4h5v39h-5zM13 20h39v5H13z')+path(cream,'M33 3h12v11H33zM40 23h13v12H40zM20 31h12v13H20zM11 10h12v12H11z')+box(29,19,7,7,gold)+'</g>';
 else if(type==='birdhouse')s=box(30,29,4,33,wood)+path('#6596a0','M18 15h28v28H18z')+path('#c4ac74','M13 17L32 2l19 15z')+box(20,17,25,3,cream)+box(27,23,10,12,O)+box(22,37,20,3,wood)+path('#dea57c','M40 36h9v-5h5v9H40z');
 else if(type==='clover')s=path('#7c9990','M9 31l9-12 28 2 11 17-9 20H18L7 46z')+path('#b6c5a6','M16 25h29l8 12H12z')+path('#5c9465','M30 37V25h-8v-9h9v5h4v-5h9v9h-8v11h8v9h-9v-6h-4v6h-9v-9h8z')+box(31,39,3,14,green);
 else if(type==='palm')s=path(wood,'M29 22h9l-5 40H23z')+path('#b69964','M30 28h4l-1 6h-4zM27 42h5v6h-6zM25 54h6v4h-6z')+path('#5a9268','M31 22L13 8 2 13l13 4 10 9-15 1L1 39l17-5 13-5 8 6 6 16 5-15-10-13 17 6 6-6-15-8-13 3 5-12-6-6-4 19z')+path('#a1bf7d','M8 13l8-1 13 12-2 2-14-9zM36 22l18-2 4 3-19 2z');
 else if(type==='deckchair')s=path(O,'M10 55l9-37h6L17 55zM47 55L31 20h6l17 35zM14 40h39v6H14z')+path('#6b9fae','M22 15h16l11 26H15z')+path(cream,'M26 15h6l9 26h-7z')+path(wood,'M18 11h24v5H18zM12 42h43v4H12z');
 else if(type==='parasol')s=box(30,20,4,41,wood)+path('#cbb884','M21 58h23v4H21z')+path(O,'M1 24L31 2l31 22v7H1z')+path('#6ba7be','M4 24L31 5l28 19-9 4-9-4-10 4-10-4-10 4z')+path(cream,'M31 5l-7 19 7 4 8-4z');
 else if(['melonstall','cocoastall'].includes(type)){
  const c=type==='melonstall'?'#71a079':'#9b7364';s=path(wood,'M7 13h4v48H7zM53 13h4v48h-4zM9 41h46v20H9z')+path(c,'M2 13L9 3h46l7 10v12H2z')+path(cream,'M8 4h8v20H8zM25 4h8v20h-8zM43 4h8v20h-8z')+box(8,40,48,4,'#d6b57b');for(const x of [19,34,47])s+=type==='melonstall'?path('#6c9d5e','M'+(x-6)+' 33v-7h12v10h-12z')+box(x-2,26,2,9,'#b5c179'):box(x-5,29,9,10,cream)+box(x+4,31,3,5,wood);s+=box(13,48,36,3,'#c49c68');
 }else if(type==='surf')s=path(wood,'M6 49h50v5H6zM10 53h4v9h-4zM49 53h4v9h-4z')+path(blue,'M13 6l6-5 6 5v48H13z')+path(cream,'M18 4h3v47h-3z')+path('#df9d7d','M35 9l6-6 7 6v45H35z')+path('#e7c976','M39 8h4v44h-4z');
 else if(type==='sandcastle')s=path('#be9c66','M7 27h12V13h9v13h10V10h11v17h8v35H7z')+path('#e3c68a','M10 30h44v28H10zM20 15h6v12h-6zM39 12h8v15h-8z')+path('#9a8059','M27 45h10v15H27z')+path(cream,'M9 28h8v5H9zM23 28h8v5h-8zM37 28h8v5h-8zM51 28h6v5h-6z')+box(43,1,2,9,wood)+box(45,1,9,5,'#c78c7d');
 else if(type==='pond')s=path('#657f7b','M11 25h12v-7h24v7h10v9h5v17h-8v8H14v-7H3V35h8z')+path('#87b7bd','M14 28h11v-6h20v7h10v8h4v11h-8v7H17v-6H7V37h7z')+path('#b7ded3','M11 38h15v2H11zM38 49h14v2H38z')+path('#68996e','M15 34h13v9H15zM37 29h12v9H37z')+bloom(23,34,pink)+bloom(44,28,cream);
 else if(type==='tiki')s=path(O,'M20 2h24v59H20z')+box(23,4,18,56,'#b68c53')+path('#6f5b3c','M26 13h5v5h-5zM35 13h5v5h-5zM27 27h12v12H27zM24 47h17v4H24z')+path('#d3bb7b','M25 8h16v3H25zM29 28h8v3h-8zM26 55h13v3H26z');
 else if(type==='pumpkins')for(const [x,y,r]of [[19,43,12],[42,40,14],[31,24,10]])s+=path('#b16b35','M'+(x-r)+' '+(y-r+4)+'h4v-4h'+(r*2-8)+'v4h4v'+(r*2-8)+'h-4v4h-'+(r*2-8)+'v-4h-4z')+box(x-2,y-r+3,3,r*2-5,'#e2a04f')+box(x-2,y-r-5,4,6,green);
 else if(type==='scarecrow')s=box(30,17,4,45,wood)+path('#a48c5b','M6 27h52v5H6z')+path('#b47659','M22 25h20v22l-10-4-10 4z')+path('#dec68c','M24 9h17v15H24z')+path('#77623e','M18 8h30v5H18zM25 2h16v8H25z')+box(27,15,2,3,O)+box(36,15,2,3,O)+box(29,21,7,1,O)+path('#d6b871','M7 25h3v10H7zM55 25h3v10h-3z');
 else if(type==='haycart')s=path(wood,'M5 37h46v18H5zM49 40h14v4H49z')+path('#c4a66b','M8 22h18v18H8zM28 17h20v23H28zM16 6h25v15H16z')+path('#e3c281','M9 23h16v3H9zM29 18h18v3H29zM17 7h23v3H17z')+path('#967a50','M16 25h3v14h-3zM36 20h3v20h-3zM28 9h3v11h-3z')+path(O,'M10 49h11v13H10zM38 49h11v13H38z')+box(13,53,5,5,'#b3a079')+box(41,53,5,5,'#b3a079');
 else if(type==='mushrooms')for(const [x,y,r]of [[14,43,10],[34,27,13],[50,45,9]])s+=box(x-3,y,6,14,cream)+path('#b96f64','M'+(x-r)+' '+y+'v-7h5v-5h'+(r*2-10)+'v5h5v7z')+box(x-6,y-5,4,3,'#ebd9a5');
 else if(type==='basket')s=path(wood,'M9 29h46l-5 29H14z')+path('#c8a26a','M11 29h42v5H11zM16 42h33v3H16zM18 52h29v3H18z')+path('#b58756','M18 28V12h27v16h-4V16H22v12z')+bloom(22,30,'#c87b56')+bloom(38,28,'#d7b76b')+path(green,'M39 21l9-9v9l-9 5z');
 else if(type==='leafpile')for(let i=0;i<12;i++)s+=path(['#b46a36','#d99b48','#e8ba68'][i%3],'M'+(6+(i*17)%45)+' '+(32+(i*7)%22)+'l8-7 8 5-5 8h-9z');
 else if(type==='owl')s=path('#829889','M15 12h8V4l9 7 10-7v8h7v34l-8 11H23L15 46z')+path('#bdc4a0','M20 18h24v27l-7 9H27l-7-9z')+box(21,21,8,10,O)+box(35,21,8,10,O)+box(24,24,3,5,gold)+box(37,24,3,5,gold)+path('#d3b572','M29 34h7l-4 7z')+path('#5e7c75','M19 37l9 6-7 7zM45 37l-9 6 7 7z')+box(12,58,40,5,'#6d857a');
 else if(type==='snowman')s=path('#9dbfc7','M16 30h32v8h7v16h-7v7H16v-7H9V38h7zM20 10h24v21H20z')+path('#e1eee1','M17 32h29v8h6v12h-7v6H18v-6h-6V40h5zM22 12h20v17H22z')+path(O,'M17 9h29v4H17zM23 0h17v9H23z')+box(25,17,3,3,O)+box(36,17,3,3,O)+path('#d99860','M31 22h13l-13 4z')+box(20,29,26,4,'#b36f6a')+box(38,32,6,13,'#b36f6a')+box(30,40,3,3,O)+box(30,49,3,3,O);
 else if(type==='icecrystal')s=gem(30,28,'#a3dce4')+gem(15,43,'#84bdcf')+gem(48,40,'#c8edef')+path('#eef9eb','M30 18h2v26h-2zM15 36h2v17h-2zM48 34h2v17h-2z')+box(8,57,48,4,'#7aa4b4');
 else if(type==='gifts')for(const [x,y,w,c]of [[5,36,23,'#b6787f'],[30,27,28,'#729c99'],[15,9,23,'#7897b6']])s+=box(x,y,w,22,c)+box(x-1,y-3,w+2,5,cream)+box(x+Math.floor(w/2)-2,y-4,4,26,gold)+path(gold,'M'+(x+w/2)+' '+(y-3)+'l-9-8v6h18v-6z');
 else if(type==='sleigh')s=path('#7e4d4c','M5 22h10v18h35V17h8v27H11z')+path('#b67d6b','M15 34h35v8H15z')+path(gold,'M8 50h46l7-8v9l-6 5H8l-6-6v-5zM15 43h4v8h-4zM44 43h4v8h-4z')+box(15,23,35,10,'#a1b4ab')+bloom(32,20,'#d7b87b');
 else if(type==='reindeer')s=path('#986f52','M13 28h35v20H13zM39 15h15v20H39zM14 44h5v17h-5zM39 44h5v17h-5z')+path('#c9a77a','M17 30h16v10H17zM43 17h8v11h-8z')+path('#8c8264','M41 16V4h-7V0h3v7h6v8h4V6h7V1h3v8h-7v7z')+box(47,22,3,3,O)+box(51,28,5,4,'#ba7b73')+path('#708d7b','M39 32h14v5H39z')+box(43,34,5,6,gold);
 else if(type==='snowbanner')s=box(11,1,4,61,'#7c8f8f')+path('#6693af','M15 7h36v36l-17-7-19 7z')+path('#c2e3df','M32 13h4v18h-4zM25 20h18v4H25zM27 15l15 14-2 2-15-14zM40 15l2 2-15 14-2-2z')+box(5,59,17,4,'#a8c8c5');
 if(!s)s=box(14,16,36,39,wood)+bloom(32,28,pink);
 return '<svg viewBox="0 0 64 64" aria-hidden="true" shape-rendering="crispEdges">'+s+'</svg>';
}

let cityState=null,cityRevision=0,architect={active:false,season:0,selected:null,placing:null,drag:null},decorShopSeason=0,cityArtEpoch=0;
const townDecorAnimations=new Set(),cityWalkers=new Map();
function freshCity(){return {version:2,owned:{},layouts:Object.fromEntries(DECOR_SEASONS.map(s=>[s,[]])),nightLayouts:Object.fromEntries(DECOR_SEASONS.map(s=>[s,[]])),next:1};}
function cleanCityItem(raw){
 if(!raw||!DECOR_BY_ID.has(raw.id))return null;
 const finite=(v,f)=>Number.isFinite(+v)?+v:f,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 return {uid:typeof raw.uid==='string'&&/^[\w-]{1,60}$/.test(raw.uid)?raw.uid:'d-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),id:raw.id,x:clamp(finite(raw.x,50),0,100),y:clamp(finite(raw.y,70),5,100),s:clamp(finite(raw.s,1),.3,2),fx:!!raw.fx,fy:!!raw.fy,r:finite(raw.r,0)===360?360:((finite(raw.r,0)%360)+360)%360,z:raw.z===0?0:1,roam:['cat','dog'].includes(DECOR_BY_ID.get(raw.id)?.art)&&!!raw.roam};
}
function resetCity(){cityEditDraft=null;cancelCityPresetSave();stopCityAnimals();cityState=freshCity();cityRevision++;architect={active:false,season:0,selected:null,placing:null,drag:null};closeCityPanels();}
function restoreCity(raw){cityEditDraft=null;
 cancelCityPresetSave();stopCityAnimals();architect={active:false,season:seasonIndex(),selected:null,placing:null,drag:null};closeCityPanels();
 const base=freshCity();if(!raw||![1,2].includes(raw.version)){cityState=base;cityRevision++;return;}
 const legacy=raw.version===1,owned={};for(const d of DECOR_CATALOG)owned[d.id]=Math.max(0,Math.min(9999,Math.floor(Number(raw.owned?.[d.id]??(legacy?raw.owned?.[d.sourceId]:0))||0)));
 const read=(store,night)=>Object.fromEntries(DECOR_SEASONS.map((key,si)=>{const used={},uids=new Set();const items=legacy?migrateCityItems(store?.[key],key,night):(Array.isArray(store?.[key])?store[key]:[]).slice(0,100).map(cleanCityItem).filter(Boolean);return [key,items.filter(i=>{if(!decorMatchesContext(DECOR_BY_ID.get(i.id),si,night)||uids.has(i.uid)||(used[i.id]||0)>=Math.min(owned[i.id]||0,cityPlacementLimit(i.id)))return false;uids.add(i.uid);used[i.id]=(used[i.id]||0)+1;return true;})];}));
 cityState={version:2,owned,layouts:read(raw.layouts,false),nightLayouts:read(raw.nightLayouts,true),next:Number.isFinite(+raw.next)?Math.max(1,Math.floor(+raw.next)):1};cityRevision++;
}
function snapshotCity(){const copy=JSON.parse(JSON.stringify(cityState||freshCity()));if(cityEditDraft)(cityEditDraft.night?copy.nightLayouts:copy.layouts)[cityEditDraft.season]=JSON.parse(JSON.stringify(cityEditDraft.items));return copy;}
function townVisualSeason(){return seasonIndex();}
function cityLayout(si=townVisualSeason()){if(!cityState)cityState=freshCity();return isSandboxNight()?ensureNightCityLayout(si):cityState.layouts[DECOR_SEASONS[si]];}
function cityAvailable(id,si=townVisualSeason()){if(!decorMatchesContext(DECOR_BY_ID.get(id),si))return 0;return Math.max(0,Math.min(cityState?.owned[id]||0,cityPlacementLimit(id))-cityLayout(si).filter(i=>i.id===id).length);}
function commitCity(){cityRevision++;petNavigation=null;renderCityDecor();renderArchitect();saveNow();}
function closeCityPanels(){for(const id of ['architectConfirmP','decorShopP','decorInventoryP','cityLayoutsP','cityLayoutPreviewP'])$(id).style.display='none';$('architectPanel').hidden=true;}
function stickerTransform(i){return 'rotate('+i.r+'deg) scale('+(i.fx?-i.s:i.s)+','+(i.fy?-i.s:i.s)+')';}
function renderCityDecor(){
 enforceCityPlacementLimits();
 if(!cityState)cityState=freshCity();const si=townVisualSeason(),key=runId+':'+si+':'+cityRevision+':'+architect.active+':'+isSandboxNight();
 const back=$('townDecorBack'),front=$('townDecorFront');if(front.dataset.key===key){updateCitySelection();return;}
 stopCityAnimals();petNavigation=null;front.dataset.key=key;const nodes=[[],[]];
 cityLayout(si).slice().sort((a,b)=>a.y-b.y).forEach((i,k)=>{const d=DECOR_BY_ID.get(i.id);nodes[i.z].push('<button type="button" class="town-sticker'+(architect.active?' editable':'')+'" data-decor-uid="'+esc(i.uid)+'" data-decor-kind="'+esc(d.art)+'" aria-label="'+esc(d.name)+(architect.active?'，拖曳移動':'')+'" style="left:'+i.x+'%;top:'+i.y+'%;width:'+(d.w/360*100)+'%;aspect-ratio:'+d.w+'/'+d.h+';z-index:'+(k+1)+'"><span class="sticker-roamer"><span class="sticker-transform" style="transform:'+stickerTransform(i)+'">'+decorSVG(i.id,si,i.uid)+'</span></span></button>');});
 back.innerHTML=nodes[0].join('');front.innerHTML=nodes[1].join('');$('townP').classList.toggle('architect-editing',architect.active);updateCitySelection();ensureCityPetsMoving();
}
function updateCitySelection(){document.querySelectorAll('#townMap .town-sticker').forEach(n=>n.classList.toggle('selected',architect.active&&n.dataset.decorUid===architect.selected));}
function selectedCityItem(){return cityLayout().find(i=>i.uid===architect.selected)||null;}
function toggleArchitect(){if(architect.active){confirmCityEdit();return;}if(typeof townZone!=='undefined'&&townZone!=='center'){toast('🏗 建築師佈置模式僅限中央主城鎮使用，請先返回主城鎮。');return;}beginCityEdit();renderTown();renderArchitect();}
function setArchitectSeason(){if(architect.active)toast('只能編輯目前的'+cityContextLabel()+'造景。');}
function renderArchitect(){
 const selected=architect.active?selectedCityItem():null;
 $('townArchitectBtn').innerHTML=pxIcon(architect.active?'check':'architect')+(sandboxSession?(architect.active?' 完成':' 佈置'):'');$('townArchitectBtn').setAttribute('aria-label',architect.active?'完成城鎮佈置':'開啟建築師');$('townArchitectBtn').setAttribute('aria-pressed',String(architect.active));$('architectBar').hidden=!architect.active;
 $('architectPanel').hidden=!selected||!!architect.drag?.moved;
 $('architectPanel').dataset.dock=selected&&selected.y>=50?'top':'bottom';
 const mapRect=$('townMap').getBoundingClientRect(),townRect=$('townP').getBoundingClientRect();$('architectPanel').style.setProperty('--architect-map-top',Math.max(0,mapRect.top-townRect.top)+'px');
 $('architectPlacementBar').hidden=!architect.active||!architect.placing;$('architectPlacementHint').textContent=architect.placing?'輕點地面放置「'+DECOR_BY_ID.get(architect.placing).name+'」':'';
 $('architectSeasonPrev').hidden=true;$('architectSeasonNext').hidden=true;$('architectSeasonName').textContent=cityContextLabel();
 if(!architect.active)return;
 $('architectSelected').textContent=selected?DECOR_BY_ID.get(selected.id).name:'';
 if(selected){$('architectScale').value=Math.round(selected.s*100);$('architectScaleValue').textContent=Math.round(selected.s*100)+'%';$('architectRotation').value=selected.r;$('architectRotationValue').textContent=selected.r+'°';$('architectRoam').hidden=!['cat','dog'].includes(DECOR_BY_ID.get(selected.id)?.art);$('architectRoam').textContent=selected.roam?'停止散步':'開始散步';$('architectDepth').textContent=selected.z?'移到建築後方':'移到建築前方';}
}
function openDecorInventory(){if(!architect.active)toggleArchitect();renderDecorInventory();$('decorInventoryP').style.display='flex';syncTownMotion();}
function renderDecorInventory(){
 const si=townVisualSeason();$('decorInventoryTitle').textContent='裝飾收藏 · '+cityContextLabel(si);
 $('decorReturnAll').disabled=cityLayout(si).length===0;
 $('decorInventoryGrid').innerHTML=DECOR_CATALOG.filter(d=>decorMatchesContext(d,si)&&(cityState.owned[d.id]||0)>0).map(d=>{const n=cityAvailable(d.id,si);return '<article class="decor-card"><div class="decor-thumb">'+decorSVG(d.id,si,'inventory-'+d.id)+'</div><b>'+d.name+'</b><small>擁有 '+cityState.owned[d.id]+' · 可放 '+n+(expandedGameEnabled()?' · 上限 '+cityPlacementLimit(d.id):'')+'</small><button data-place-decor="'+d.id+'" '+(!n?'disabled':'')+'>放置</button></article>';}).join('')||'<p>還沒有這個季節的裝飾，可以到裝飾行購買。</p>';
}
function chooseDecoration(id){if(!cityContextEditable()||!DECOR_BY_ID.has(id)||cityAvailable(id)<1)return false;architect.placing=id;architect.selected=null;closeP('decorInventoryP');renderArchitect();return true;}
function stowAllCityDecor(){if(!cityContextEditable())return 0;const key=DECOR_SEASONS[townVisualSeason()],count=cityLayout().length;cityLayoutStore()[key]=[];architect.selected=null;architect.placing=null;architect.drag=null;commitCity();renderDecorInventory();toast('已收回'+SEASONS[townVisualSeason()].name+'的 '+count+' 件裝飾。');return count;}
function placeDecoration(id,x,y){
 if(cityLayout().filter(i=>i.id===id).length>=cityPlacementLimit(id)){toast(cityPlacementLimit(id)===1?'每種動物最多放置一隻。':'每種裝飾最多放置三件。');return false;}if(!cityContextEditable()||cityAvailable(id)<1||cityLayout().length>=100){toast('裝飾數量不足，或已達 100 件擺設上限。');return false;}
 const item=cleanCityItem({uid:'d-'+cityState.next++,id,x,y,s:1,z:1});cityLayout().push(item);architect.selected=item.uid;architect.placing=null;commitCity();return true;
}
function cityTransform(action){if(!cityContextEditable())return;
 const i=selectedCityItem();if(!i)return;
 if(action==='stow'){cityLayoutStore()[DECOR_SEASONS[townVisualSeason()]]=cityLayout().filter(x=>x!==i);architect.selected=null;}
 if(action==='flip')i.fx=!i.fx;if(action==='flipY')i.fy=!i.fy;if(action==='rotate')i.r=(i.r+45)%360;if(action==='depth')i.z=i.z?0:1;
 if(action==='roam'){const x=i.x*3.6,y=i.y*6.2;if(!i.roam&&!petGround(x,y)){toast('請先把小動物移到沒有建築的地面，再開始散步。');return;}i.roam=!i.roam;}
 commitCity();
}
function decorPrice(d){const lmDisc=typeof landmarkBonuses==='function'?(landmarkBonuses().decorDiscount||0):0;return Math.max(1,Math.round((d?.price||0)*(1-medalBonuses().decorDiscount)*(1-lmDisc)));}
let decorShopTab='decor';
function setDecorShopTab(tab){
 decorShopTab=sandboxSession&&tab==='pets'?'pets':'decor';
 renderDecorationShop();
}
function openDecorationShop(){decorShopSeason=seasonIndex();decorShopNight=isSandboxNight();if(!sandboxSession)decorShopTab='decor';renderDecorationShop();$('decorShopP').style.display='flex';syncTownMotion();}
function renderDecorationShop(){
 const si=decorShopSeason,night=decorShopNight,canBuy=sandboxSession||si===seasonIndex()&&night===isSandboxNight(),disc=Math.round(medalBonuses().decorDiscount*100),lmDisc=typeof landmarkBonuses==='function'?Math.round((landmarkBonuses().decorDiscount||0)*100):0;
 const shopEl=$('decorShopP');if(shopEl?.dataset){shopEl.dataset.shopSeason=String(si);shopEl.dataset.shopNight=String(night);shopEl.dataset.canBuy=String(canBuy);}
 const titleEl=$('decorShopTitle');
 if(titleEl)titleEl.innerHTML=pxIcon('palette')+(sandboxSession?' 裝飾寵物店':' 裝飾行');
 const modeTabs=$('decorShopModeTabs'),petBody=$('decorPetShopBody');
 if(modeTabs){
  modeTabs.hidden=!sandboxSession;
  modeTabs.querySelectorAll?.('[data-shop-tab]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.shopTab===decorShopTab)));
 }
 const showPets=sandboxSession&&decorShopTab==='pets';
 if(shopEl?.classList)shopEl.classList.toggle('is-pet-mode',showPets);
 $('decorShopSummary').hidden=showPets;$('decorShopTabs').hidden=showPets;$('decorShopTabs').style.display=showPets?'none':'';$('decorShopNotice').hidden=showPets;$('decorShopGrid').hidden=showPets;
 if(petBody)petBody.hidden=!showPets;
 if(showPets&&typeof renderPetHouse==='function'){renderPetHouse(petBody);return;}
 $('decorShopSummary').textContent=(sandboxSession?'🧪 無限金錢':'持有 '+coins+' 金幣')+' · '+cityContextLabel(si,night)+(disc?' · 🏅 造景章 -'+disc+'%':'')+(lmDisc?' · 🎨 工藝行 -'+lmDisc+'%':'');
 $('decorShopTabs').innerHTML=SEASONS.flatMap((s,i)=>[false,true].map(n=>'<button data-shop-season="'+i+'" data-shop-night="'+n+'" aria-pressed="'+(i===si&&n===night)+'">'+s.icon+s.name+' '+(n?'🌙 夜晚':'☀ 白天')+'</button>')).join('');
 $('decorShopNotice').textContent=canBuy?'此類裝飾只用於'+cityContextLabel(si,night)+'，購買後到建築師收藏放置。':'目前僅能購買'+cityContextLabel()+'的裝飾；可先欣賞其他時段。';
 $('decorShopGrid').innerHTML=DECOR_CATALOG.filter(d=>decorMatchesContext(d,si,night)).map(d=>{const p=decorPrice(d),owned=cityState.owned[d.id]||0,coinIco=sandboxSession?pxIcon('coin')+' ':'💰 ',quickBtn=sandboxSession&&owned>0&&cityContextEditable()?'<button type="button" class="decor-quick-place" onclick="quickPlaceDecoration(\''+d.id+'\')">馬上佈置</button>':'';return '<article class="decor-card'+(owned>0?' is-owned':'')+'"><div class="decor-thumb">'+decorSVG(d.id,si,'shop-'+d.id)+'</div><b>'+d.name+'</b><small>擁有 '+owned+' · 最多放 '+cityPlacementLimit(d.id)+'</small><button data-buy-decor="'+d.id+'" '+(!canBuy||!sandboxSession&&coins<p?'disabled':'')+'>'+coinIco+p+' 購買</button>'+quickBtn+'</article>';}).join('');
}
function quickPlaceDecoration(id){
 if(!sandboxSession||!DECOR_BY_ID.has(id))return false;
 closeP('decorShopP');
 if(typeof townZone!=='undefined'&&townZone!=='center')setTownZone('center');
 if(!architect.active){beginCityEdit();renderTown();renderArchitect();}
 if(cityAvailable(id)<1){toast('此裝飾已達目前時段可擺放上限，請先至建築師調整。');return false;}
 architect.placing=id;architect.selected=null;renderArchitect();
 toast('輕點城鎮地面即可放置「'+DECOR_BY_ID.get(id).name+'」！');
 return true;
}
function buyDecoration(id){
 const d=DECOR_BY_ID.get(id);if(!d||!sandboxSession&&!decorMatchesContext(d))return false;const cost=decorPrice(d);
 if(!sandboxSession&&coins<cost){toast('金幣不足。');return false;}if((cityState.owned[id]||0)>=9999)return false;
 if(!sandboxSession)coins-=cost;cityState.owned[id]=(cityState.owned[id]||0)+1;syncAchievementMedals();saveNow();render();renderDecorationShop();toast('已購買「'+d.name+'」，可到裝飾收藏放置。');return true;
}

const CITY_PRESET_CONTEXT_LIMIT=5,CITY_PRESET_TOTAL_LIMIT=40;
let cityPresetSaving=false,cityPresetSaveToken=0;
function cancelCityPresetSave(){cityPresetSaveToken++;cityPresetSaving=false;$('cityLayoutSave').disabled=false;$('cityLayoutSave').textContent='儲存目前版型';}
function readCityPresets(){try{const data=JSON.parse(gameStorage.getItem('forgeTownLayoutsV1')||'[]');return Array.isArray(data)?data.slice(0,CITY_PRESET_TOTAL_LIMIT).filter(p=>p&&typeof p.name==='string'&&DECOR_SEASONS.includes(p.season)&&Array.isArray(p.items)).map(p=>{const items=migrateCityItems(p.items,p.season,!!p.night);return {...p,night:!!p.night,items,thumbnail:items.some((i,k)=>i.id!==p.items[k]?.id)?undefined:p.thumbnail};}):[];}catch(e){return [];}}
function presetMissing(items){const needs={};for(const raw of items){const i=cleanCityItem(raw);if(!i)return [{id:'unknown',n:1}];needs[i.id]=(needs[i.id]||0)+1;}return Object.entries(needs).filter(([id,n])=>n>(cityState.owned[id]||0)).map(([id,n])=>({id,n:n-(cityState.owned[id]||0)}));}
function quoteCityPreset(p){
 if(!p||!DECOR_SEASONS.includes(p.season)||!Array.isArray(p.items)||p.items.length>100||p.items.some(i=>!cleanCityItem(i)))return {valid:false,missing:[],cost:0};
 if(p.items.some(i=>!decorMatchesContext(DECOR_BY_ID.get(i.id),DECOR_SEASONS.indexOf(p.season),!!p.night)))return {valid:false,missing:[],cost:0};
 if(cityItemsOverLimit(p.items).length)return {valid:false,missing:[],cost:0,limitExceeded:cityItemsOverLimit(p.items)};const missing=presetMissing(p.items);if(missing.some(i=>!DECOR_BY_ID.has(i.id)||(cityState.owned[i.id]||0)+i.n>9999))return {valid:false,missing:[],cost:0};
 return {valid:true,missing,cost:missing.reduce((total,i)=>total+decorPrice(DECOR_BY_ID.get(i.id))*i.n,0)};
}
function openCityLayouts(){if(!architect.active)toggleArchitect();if(!cityContextEditable())return;$('cityLayoutName').value=SEASONS[townVisualSeason()].name+'小鎮';renderCityLayouts();$('cityLayoutsP').style.display='flex';syncTownMotion();}
function renderCityLayouts(){if(!cityContextEditable())return;
 const si=townVisualSeason(),season=DECOR_SEASONS[si],list=[defaultCityPreset(si),...readCityPresets().filter(p=>p.season===season&&!!p.night===isSandboxNight())];$('cityLayoutsTitle').textContent=SEASONS[si].name+(isSandboxNight()?'夜間':'白天')+' · 城鎮版型';
 $('cityLayoutsList').innerHTML=list.map(p=>{
  const q=quoteCityPreset(p),insufficient=!sandboxSession&&coins<q.cost,author=p.authorName||'舊版版型',missing=q.missing.map(x=>(DECOR_BY_ID.get(x.id)?.name||'未知裝飾')+'×'+x.n).join('、'),image=cityPresetSavedThumbnail(p);
  return '<article class="city-layout-card"><div class="city-layout-info"><b>'+esc(p.name)+(p.builtin?'<span class="city-layout-default">預設</span>':'')+'</b><div class="city-layout-author"><span class="player-avatar">'+avatarSVG(normalizeAvatar(p.avatar||AVATAR_DEFAULT))+'</span><span>'+esc(author)+'<small>'+esc(cityPresetDate(p))+'</small></span></div><small>'+p.items.length+' 件裝飾 · '+(!q.valid?(q.limitExceeded?'超過放置上限：'+q.limitExceeded.map(id=>DECOR_BY_ID.get(id).name).join('、'):'版型內容不完整'):q.missing.length?'尚缺：'+esc(missing)+'<br>補齊總價：💰 '+q.cost+(insufficient?'（還差 '+(q.cost-coins)+' 金幣）':''):'裝飾已備齊')+'</small><div class="city-layout-buttons"><button data-apply-layout="'+esc(p.id)+'" data-buy-missing="'+(q.cost>0?'1':'0')+'" '+(!q.valid||insufficient?'disabled':'')+'>'+(q.cost>0?'💰 '+q.cost+' 補齊並套用':p.builtin?'套用預設':'套用版型')+'</button>'+(p.builtin?'':'<button data-share-layout="'+esc(p.id)+'">分享給好友</button><button data-delete-layout="'+esc(p.id)+'">刪除</button>')+'</div></div><button class="city-layout-thumbnail" data-preview-layout="'+esc(p.id)+'" aria-label="放大查看'+esc(p.name)+'的截圖"><img data-layout-thumb="'+esc(p.id)+'" '+(image?'src="'+esc(image)+'"':'')+' alt="'+esc(p.name)+'的城鎮截圖"><span>點擊放大</span></button></article>';
 }).join('');hydrateCityThumbnails(list);
}
async function saveCityLayout(){
 if(!cityContextEditable()||cityPresetSaving)return false;const si=townVisualSeason(),season=DECOR_SEASONS[si],night=isSandboxNight(),name=$('cityLayoutName').value.trim().slice(0,28)||SEASONS[si].name+'小鎮',items=JSON.parse(JSON.stringify(cityLayout())),run=runId,epoch=sandboxEpoch,sandbox=sandboxSession,createdAt=new Date().toISOString(),authorName=playerName||'玩家',avatar=normalizeAvatar(playerAvatar);
 if(readCityPresets().filter(p=>p.season===season&&!!p.night===night).length>=CITY_PRESET_CONTEXT_LIMIT){toast('每個季節與時段最多保存 '+CITY_PRESET_CONTEXT_LIMIT+' 個版型，請先刪除不需要的版型。');return false;}
 const ticket=++cityPresetSaveToken;cityPresetSaving=true;$('cityLayoutSave').disabled=true;$('cityLayoutSave').textContent='截圖儲存中…';
 try{
  const thumbnail=await captureCityLayout(items,si);if(ticket!==cityPresetSaveToken||runId!==run||sandboxEpoch!==epoch||sandboxSession!==sandbox||!cityContextEditable()||!decorMatchesContext({season,night}))return false;
  const presets=readCityPresets();if(presets.filter(p=>p.season===season&&!!p.night===night).length>=CITY_PRESET_CONTEXT_LIMIT){toast('這個季節與時段的版型已滿。');return false;}
  presets.push({id:'layout-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),name,season,night,items,thumbnail,artVersion:CITY_PRESET_ART_VERSION,authorName,avatar,createdAt});gameStorage.setItem('forgeTownLayoutsV1',JSON.stringify(presets));renderCityLayouts();toast(sandboxSession?'版型與截圖已保存在後台獨立進度區。':'城鎮版型與截圖已儲存。');return true;
 }catch(e){toast('儲存空間不足，版型未保存。');return false;}
 finally{if(ticket===cityPresetSaveToken){cityPresetSaving=false;$('cityLayoutSave').disabled=false;$('cityLayoutSave').textContent='儲存目前版型';}}
}
function applyCityLayout(id,buyMissing=false){
 if(!cityContextEditable())return false;
 const p=findCityPreset(id);if(!p||p.season!==DECOR_SEASONS[townVisualSeason()])return false;if(!!p.night!==isSandboxNight())return false;const quote=quoteCityPreset(p);
 if(!quote.valid||quote.missing.length&&!buyMissing)return false;if(!sandboxSession&&coins<quote.cost){toast('金幣不足，版型與裝飾均未變更。');return false;}
 const owned={...cityState.owned};quote.missing.forEach(i=>owned[i.id]=(owned[i.id]||0)+i.n);let next=cityState.next;const items=p.items.map(raw=>({...cleanCityItem(raw),uid:'d-'+next++}));
 cityState.owned=owned;syncAchievementMedals();cityState.next=next;cityLayoutStore()[p.season]=items;if(!sandboxSession)coins-=quote.cost;architect.selected=null;architect.placing=null;architect.drag=null;commitCity();renderTown();closeP('cityLayoutsP');toast((quote.cost?'已補齊裝飾並':'已')+'套用「'+p.name+'」'+(quote.cost&&!sandboxSession?'，花費 '+quote.cost+' 金幣。':'。'));return true;
}
function deleteCityLayout(id){if(id.startsWith('default-'))return;try{gameStorage.setItem('forgeTownLayoutsV1',JSON.stringify(readCityPresets().filter(p=>p.id!==id)));}catch(e){return;}renderCityLayouts();}

function cityObstacleAt(x,y){
 if(townBackgroundFountainBlocked(x,y))return true;
 if(townMasterBlocks().some(([x0,y0,x1,y1])=>x>=x0&&x<=x1&&y>=y0&&y<=y1))return true;
 if(!cityState)return false;return cityLayout().some(i=>{const d=DECOR_BY_ID.get(i.id);if(!d||['cat','dog','flowers','fence'].includes(d.art))return false;const px=i.x*3.6,py=i.y*6.2,s=i.s;
  if(d.art==='fountain'||d.art==='pond')return ((x-px)/(d.w*.43*s+6))**2+((y-(py-d.h*.32*s))/(d.h*.32*s+6))**2<1;
  return Math.hypot(x-px,y-py)<Math.min(20,d.w*.2*s+5);
 });
}
function cityPetSegmentClear(a,b){
 const key=a.join(',')+':'+b.join(',');petNavigation.segmentChecks=petNavigation.segmentChecks||new Map();if(petNavigation.segmentChecks.has(key))return petNavigation.segmentChecks.get(key);
 const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);let good=true;for(let k=1;k<n;k++)if(!petGround(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n)){good=false;break;}
 petNavigation.segmentChecks.set(key,good);petNavigation.segmentChecks.set(b.join(',')+':'+a.join(','),good);return good;
}
function stopCityAnimals(){cityArtEpoch++;townDecorAnimations.forEach(a=>a.cancel?.());townDecorAnimations.clear();cityWalkers.forEach(w=>{if(w.timer)clearTimeout(w.timer);});cityWalkers.clear();}
function ensureCityPetsMoving(){
 if(architect.active||townMotionPaused||$('townP').style.display!=='flex'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 for(const item of cityLayout()){if(!item.roam||!['cat','dog'].includes(DECOR_BY_ID.get(item.id)?.art))continue;let w=cityWalkers.get(item.uid);if(!w){const el=document.querySelector('[data-decor-uid="'+item.uid+'"] .sticker-roamer');if(!el)continue;w={item,el,point:[item.x*3.6,item.y*6.2],origin:[item.x*3.6,item.y*6.2],anim:null,timer:null,epoch:cityArtEpoch};cityWalkers.set(item.uid,w);}if(!w.anim&&!w.timer&&!w.walking)walkCityPet(w);}
}
async function walkCityPet(w){
 if(lowEffects||architect.active||townMotionPaused||w.walking||w.epoch!==cityArtEpoch)return;
 const route=petRoute(w.point);if(route.length<2)return;w.walking=true;const rect=$('townMap').getBoundingClientRect(),dist=route.slice(1).map((p,i)=>Math.hypot(p[0]-route[i][0],p[1]-route[i][1])),total=dist.reduce((a,b)=>a+b,0),duration=Math.max(3500,Math.min(22000,total/27*1000)),tf=p=>'translate3d('+((p[0]-w.origin[0])*rect.width/360)+'px,'+((p[1]-w.origin[1])*rect.height/620)+'px,0) scale('+(petDepthScale(p[1])/petDepthScale(w.origin[1]))+')';w.point=route[0];
 try{for(let i=1;i<route.length;i++){
  if(w.epoch!==cityArtEpoch||architect.active||townMotionPaused)break;const from=route[i-1],to=route[i];w.el.classList.remove('decor-walking');if(!await turnCityPet(w,to[0]-from[0])||w.epoch!==cityArtEpoch)break;
  w.el.classList.add('decor-walking');w.el.style.transform=tf(to);const ok=await cityPetAnimation(w.el,[{transform:tf(from)},{transform:tf(to)}],{duration:Math.max(40,duration*dist[i-1]/total),easing:'linear'},w);if(!ok||w.epoch!==cityArtEpoch)break;w.point=to;
 }}finally{w.walking=false;w.el.classList.remove('decor-walking');if(w.epoch===cityArtEpoch&&!architect.active&&!townMotionPaused)w.timer=gameTimeout(()=>{w.timer=null;walkCityPet(w);},1400+rnd(1800));}
}
function loveCityPet(node){playPetVoice(node.dataset.decorKind);const old=node.querySelector('.sticker-love');old?.remove();const b=document.createElement('span');b.className='sticker-love';b.setAttribute('aria-label','愛心');b.innerHTML='<svg viewBox="0 0 32 24" shape-rendering="crispEdges"><path fill="#fff0ce" stroke="#364b51" d="M2 1h28v18H19l-3 4-3-4H2z"/><path fill="#d88799" d="M8 6h6v3h4V6h6v7h-3v3h-3v2h-4v-2h-3v-3H8z"/></svg>';node.querySelector('.sticker-roamer').appendChild(b);gameTimeout(()=>b.remove(),1700);}
function installCityControls(){
 $('townArchitectBtn').onclick=toggleArchitect;$('architectInventoryTop').onclick=openDecorInventory;$('architectLayoutsTop').onclick=openCityLayouts;$('decorInventoryShop').onclick=()=>{closeP('decorInventoryP');openDecorationShop();};$('decorReturnAll').onclick=stowAllCityDecor;$('cityLayoutSave').onclick=saveCityLayout;
 $('architectCancelTop').onclick=()=>{architect.placing=null;renderArchitect();};
 $('architectSeasonPrev').onclick=()=>setArchitectSeason((architect.season+3)%4);$('architectSeasonNext').onclick=()=>setArchitectSeason((architect.season+1)%4);
 $('architectDeselect').onclick=()=>{architect.selected=null;renderArchitect();updateCitySelection();};
 $('architectActions').onclick=e=>{const b=e.target.closest('[data-city-action]');if(b)cityTransform(b.dataset.cityAction);};
 const preview=()=>{const i=selectedCityItem();if(!i)return;document.querySelector('[data-decor-uid="'+i.uid+'"] .sticker-transform')?.style.setProperty('transform',stickerTransform(i));};
 $('architectScale').oninput=e=>{const i=selectedCityItem();if(!i)return;i.s=Math.max(.3,Math.min(2,+e.target.value/100));preview();$('architectScaleValue').textContent=Math.round(i.s*100)+'%';};$('architectScale').onchange=()=>commitCity();
 $('architectRotation').oninput=e=>{const i=selectedCityItem();if(!i)return;i.r=Math.max(0,Math.min(360,+e.target.value||0));preview();$('architectRotationValue').textContent=i.r+'°';};$('architectRotation').onchange=()=>commitCity();
 $('decorInventoryGrid').onclick=e=>{const b=e.target.closest('[data-place-decor]');if(b)chooseDecoration(b.dataset.placeDecor);};
 $('decorShopTabs').onclick=e=>{const b=e.target.closest('[data-shop-season]');if(b){decorShopSeason=+b.dataset.shopSeason;decorShopNight=b.dataset.shopNight==='true';renderDecorationShop();}};$('decorShopGrid').onclick=e=>{const b=e.target.closest('[data-buy-decor]');if(b&&!b.disabled)buyDecoration(b.dataset.buyDecor);};
 $('cityLayoutsList').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.previewLayout){openCityLayoutPreview(b.dataset.previewLayout).catch(()=>toast('暫時無法產生預覽，請再試一次。'));return;}if(b.dataset.shareLayout){shareCityPreset(b.dataset.shareLayout);return;}if(b.dataset.applyLayout)applyCityLayout(b.dataset.applyLayout,b.dataset.buyMissing==='1');if(b.dataset.deleteLayout)deleteCityLayout(b.dataset.deleteLayout);};
 const map=$('townMap');
 map.addEventListener('pointerdown',e=>{
  if(!architect.active||e.button!==undefined&&e.button!==0||architect.drag&&architect.drag.pointer!==e.pointerId)return;
  const node=e.target.closest('.town-sticker');e.preventDefault();e.stopPropagation();
  if(architect.placing){const r=map.getBoundingClientRect();placeDecoration(architect.placing,(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);return;}
  architect.selected=node?.dataset.decorUid||null;architect.drag=null;if(node){const i=selectedCityItem();architect.drag={uid:i.uid,pointer:e.pointerId,cx:e.clientX,cy:e.clientY,x:i.x,y:i.y,moved:false};map.setPointerCapture?.(e.pointerId);}renderArchitect();updateCitySelection();
 });
 map.addEventListener('pointermove',e=>{
  const d=architect.drag;if(!d||d.pointer!==e.pointerId)return;e.preventDefault();if(!d.moved&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<=4)return;
  if(!d.moved){d.moved=true;renderArchitect();}const r=map.getBoundingClientRect(),i=selectedCityItem();if(!i)return;i.x=Math.max(1,Math.min(99,d.x+(e.clientX-d.cx)/r.width*100));i.y=Math.max(12,Math.min(99,d.y+(e.clientY-d.cy)/r.height*100));const n=document.querySelector('[data-decor-uid="'+i.uid+'"]');if(n){n.style.left=i.x+'%';n.style.top=i.y+'%';}
 });
 const finish=(e,cancel)=>{const d=architect.drag;if(!d||d.pointer!==e.pointerId)return;const i=selectedCityItem();if(cancel&&i){i.x=d.x;i.y=d.y;}architect.drag=null;map.releasePointerCapture?.(e.pointerId);if(d.moved)commitCity();else{renderArchitect();updateCitySelection();}};
 map.addEventListener('pointerup',e=>finish(e,false));map.addEventListener('pointercancel',e=>finish(e,true));
 map.addEventListener('click',e=>{if(architect.active)return;const n=e.target.closest('.town-sticker');if(!n)return;const i=cityLayout().find(i=>i.uid===n.dataset.decorUid);if(i&&['cat','dog'].includes(DECOR_BY_ID.get(i.id)?.art))loveCityPet(n);});
 window.addEventListener('resize',()=>{if(architect.active)requestAnimationFrame(renderArchitect);});
}


const cityThumbnailCache=new Map();
const cityPreviewCache=new Map();let cityPreviewRequest=0;
const CITY_DEFAULT_TIMESTAMP='2026-11-13T02:01:05.684Z';
const CITY_PRESET_ART_VERSION=3;
function cityPresetSavedThumbnail(p){return !p.night||p.artVersion===CITY_PRESET_ART_VERSION?safeCityThumbnail(p.thumbnail):'';}
function defaultCityPreset(si){const season=DECOR_SEASONS[si],night=isSandboxNight();return {id:'default-'+(night?'night-':'')+season,name:'預設版型 · '+SEASONS[si].name+(night?'夜間':'白天'),season,night,builtin:true,authorName:'Forge Master',avatar:normalizeAvatar(AVATAR_DEFAULT),createdAt:CITY_DEFAULT_TIMESTAMP,items:[]};}
function findCityPreset(id){const i=DECOR_SEASONS.findIndex(s=>id==='default-'+s||id==='default-night-'+s);return i>=0?(i===seasonIndex()&&id.startsWith('default-night-')===isSandboxNight()?defaultCityPreset(i):null):readCityPresets().find(p=>p.id===id)||friendCityPreset(id);}
function snapshotNestedSVG(svg,x,y,w,h){
 if(!svg)return '';return svg.replace(/^<svg\b([^>]*)>/,(_,attrs)=>'<svg'+attrs.replace(/\s(?:x|y|width|height)="[^"]*"/g,'')+' x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'">');
}
function citySnapshotSVG(items,si,savedHeight){return geminiTownSnapshot(items,si,savedHeight);}
function geminiOriginalCaptureCityLayout(items,si,options={}){
 const svg=citySnapshotSVG(items,si,options.worldHeight),fallback='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),canvas=document.createElement('canvas');
 if(typeof window.Image!=='function'||typeof canvas.getContext!=='function')return Promise.resolve(fallback);
 return new Promise(resolve=>{
  const ctx=canvas.getContext('2d');if(!ctx){resolve(fallback);return;}
  const image=new window.Image();let settled=false;const finish=value=>{if(settled)return;settled=true;window.clearTimeout(timeout);resolve(value);},timeout=window.setTimeout(()=>finish(fallback),5000);
  image.onload=()=>{try{
   if(options.preview){const width=Math.max(1080,Math.min(1440,Math.round((window.innerWidth||430)*Math.min(3,window.devicePixelRatio||2))));canvas.width=width;canvas.height=Math.round(width*image.height/image.width);ctx.imageSmoothingEnabled=false;ctx.drawImage(image,0,0,canvas.width,canvas.height);finish(canvas.toDataURL('image/png'));canvas.width=canvas.height=1;return;}
   let result='';for(const width of [320,280,240,200]){canvas.width=width;canvas.height=Math.max(width,Math.min(850,Math.round(width*image.height/image.width)));ctx.imageSmoothingEnabled=false;ctx.drawImage(image,0,0,canvas.width,canvas.height);result=canvas.toDataURL('image/webp',width===320?.92:.9);if(!result.startsWith('data:image/webp;'))result=canvas.toDataURL('image/jpeg',.92);if(result.length<=50000)break;}finish(result);
  }catch(e){finish(fallback);}};image.onerror=()=>finish(fallback);image.src=fallback;
 });
}
async function captureCityLayout(items,si,options={}){if(expandedGameEnabled()){await prepareGeminiSnapshot(si);await prepareCozyItemSnapshot(items,si);}return geminiOriginalCaptureCityLayout(items,si,options);}
function safeCityThumbnail(value){return typeof value==='string'&&/^data:image\/(?:png|webp|jpeg);base64,/.test(value)||typeof value==='string'&&value.startsWith('data:image/svg+xml;charset=utf-8,')?value:'';}
async function cityPresetThumbnail(p){
 const saved=cityPresetSavedThumbnail(p);if(saved)return saved;
 const key=p.id+':'+p.season+':'+JSON.stringify(p.items),cached=cityThumbnailCache.get(key);if(cached)return await cached;
 const promise=captureCityLayout(p.items.map(cleanCityItem).filter(Boolean),DECOR_SEASONS.indexOf(p.season));cityThumbnailCache.set(key,promise);const result=await promise;cityThumbnailCache.set(key,result);return result;
}
function hydrateCityThumbnails(list){for(const p of list)cityPresetThumbnail(p).then(src=>{document.querySelectorAll('#cityLayoutsList [data-layout-thumb]').forEach(img=>{if(img.dataset.layoutThumb===p.id){img.setAttribute('src',src);img.setAttribute('alt',p.name+'的城鎮截圖');}});}).catch(()=>{});}
function cityPresetDate(p){const d=new Date(p.createdAt||0);return p.createdAt&&Number.isFinite(d.getTime())?d.toLocaleString('zh-TW',{hour12:false}):'時間未記錄';}
async function cityPresetPreview(p){
 const si=DECOR_SEASONS.indexOf(p.season),items=p.items.map(cleanCityItem).filter(Boolean),key=p.id+':'+p.season+':'+JSON.stringify(items),cached=cityPreviewCache.get(key);if(cached)return await cached;
 const thumb=[...document.querySelectorAll('#cityLayoutsList [data-layout-thumb]')].find(el=>el.dataset.layoutThumb===p.id),worldHeight=thumb?.naturalWidth>0?360*thumb.naturalHeight/thumb.naturalWidth:undefined;
 const image=captureCityLayout(items,si,{preview:true,worldHeight});cityPreviewCache.set(key,image);while(cityPreviewCache.size>4)cityPreviewCache.delete(cityPreviewCache.keys().next().value);return await image;
}
async function openCityLayoutPreview(id){
 const p=findCityPreset(id);if(!p||p.season!==DECOR_SEASONS[seasonIndex()]||!!p.night!==isSandboxNight())return;const run=runId,epoch=sandboxEpoch,request=++cityPreviewRequest;
 const img=$('cityLayoutPreviewImage');img.hidden=true;$('cityLayoutPreviewStatus').textContent='正在繪製清晰預覽…';$('cityLayoutPreviewStatus').hidden=false;
 $('cityLayoutPreviewTitle').textContent=p.name;img.setAttribute('alt',p.name+'的城鎮截圖');$('cityLayoutPreviewMeta').textContent=(p.authorName||'舊版版型')+' · '+cityPresetDate(p);$('cityLayoutPreviewP').style.display='flex';syncTownMotion();
 const src=await cityPresetPreview(p);if(runId!==run||sandboxEpoch!==epoch||request!==cityPreviewRequest||$('cityLayoutPreviewP').style.display!=='flex')return;
 img.setAttribute('src',src);img.hidden=false;$('cityLayoutPreviewStatus').hidden=true;
}
function markForgeOutputs(weapons){
 weapons.forEach((w,k)=>{const el=$('grid').children[w.target];if(!el)return;el.classList.add('pv-target');const label=document.createElement('span');label.className='forge-preview-label';label.textContent=(k+1)+' · '+NM[w.t]+'級'+WN[w.c];el.appendChild(label);});
}

function forecastMaterials(source,at,item){
 const board=source.map(x=>x?{...x}:null),queue=[at],steps=[],outputs=new Map(),consumed=new Set();board[at]={...item};
 while(queue.length&&steps.length<30){const i=queue.shift(),plan=workshopMaterialPlan(i,board);if(!plan)continue;const snapshots=plan.cells.map(j=>board[j]);steps.push(plan);for(const j of plan.cells){consumed.add(j);board[j]=null;outputs.delete(j);}for(const batch of plan.groups){const result={k:'o',t:batch.tier,m:batch.cells.reduce((n,j)=>n+(snapshots[plan.cells.indexOf(j)]?.m||0),0)};board[batch.target]=result;outputs.set(batch.target,{...batch,recipe:null});queue.push(batch.target);}}
 return {board,steps,consumed:[...consumed],groups:[...outputs.values()]};
}
function previewForgeMaterial(i,t){
 if(!sk('mm')){markPrediction(i,'pv-target');showPrediction('放置'+NM[t]+'礦','學習合成大師後可合成升階。');return;}
 const forecast=forecastMaterials(g,i,{k:'o',t,m:(hand?.k==='o'?hand.m||0:0)+(magicSet.has(i)?5:0)}),has5=forecast.steps.some(s=>s.cells.length>=5),multi=forecast.steps.length>=2;
 forecast.consumed.forEach(j=>markPrediction(j,'pv-use'));
 forecast.groups.forEach((b,k)=>{const cell=$('grid').children[b.target];if(!cell)return;cell.classList.add('pv-target');if(has5)cell.classList.add('pv-combo-5');if(multi)cell.classList.add('pv-chain-multi');const label=document.createElement('span');label.className='forge-preview-label';label.textContent=(k+1)+' · '+NM[b.tier]+'礦';cell.appendChild(label);});
 markPrediction(i,'pv-target');
 if(has5||multi){const origin=$('grid').children[i];if(origin){origin.classList.add(has5?'pv-combo-5':'pv-chain-multi');const tag=document.createElement('span');tag.className='board-float-tag';tag.textContent=has5?'5連+2':'連鎖×'+forecast.steps.length;origin.appendChild(tag);}}
 showPrediction(forecast.steps.length?'連鎖 '+forecast.steps.length+' 次 · 最後 '+forecast.groups.length+' 顆':'放置'+NM[t]+'礦',forecast.steps.length?forecast.groups.map(b=>NM[b.tier]+'礦 → 第'+(b.target+1)+'格').join('、'):'尚未達三顆相連。');
}
$('grid').addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||drag||busy)return;const cell=e.target.closest('.c');if(!cell)return;const i=+cell.dataset.i;if(!g[i]&&!heat[i]&&!cellBlock(i))previewForgeMaterial(i,Q[0]);});
$('grid').addEventListener('pointerleave',()=>{if(!drag)clearPrediction();});
$('q').addEventListener('pointerdown',e=>{if(busy||e.button>0)return;const node=e.target.closest('.q');if(!node||node.dataset.step!=='1')return;e.preventDefault();startDrag(e,'ore',null,oreH(Q[0]),node);});
const SEASON_FESTIVALS=[
 {name:'春芽市集',goals:[{text:'播種屬性花',n:2},{text:'售出含配菜的料理',n:3}],gold:400,gift:'sp-tulips',hint:'準備足夠金幣或庫存種子播種屬性花，料理配方保留至少一份配菜。'},
 {name:'海風祭',goals:[{text:'售出鐵級以上武器',n:3},{stat:'aroma',label:'香氣',n:3}],gold:600,gift:'su-parasol',hint:'預留鐵礦與高香氣料理；配菜、香草或升階都能提高香氣（一至三星需求 20／30／40）。'},
 {name:'豐收工藝展',goals:[{text:'燒掉落葉格',n:3},{stat:'taste',label:'滋味',n:3}],gold:800,gift:'au-basket',hint:'預留鍛造空間燒葉，餐廳可準備主菜較多的料理或辛香調味（一至三星滋味需求 20／30／40）。'},
 {name:'暖爐慶典',goals:[{text:'售出鋼級以上武器',n:3},{stat:'fullness',label:'飽足',n:3}],gold:1000,gift:'wi-starlamp',hint:'預先合成鋼級材料，並準備主食較多的料理或奶香調味（一至三星飽足需求 20／30／40）。'}
];
function festivalStatThreshold(tier=1){return 20+10*(Math.max(1,Math.min(3,Math.floor(Number(tier)||1)))-1);}
function festivalGoalText(season,i,tier=1){const g=SEASON_FESTIVALS[season]?.goals[i];if(!g)return '';return g.stat?'售出'+g.label+festivalStatThreshold(tier)+'以上料理':g.text;}
function cleanFestivalState(raw,currentDay=day){
 const row=x=>{if(!x||!Number.isSafeInteger(x.start)||x.start<1||x.start>currentDay||(x.start-1)%3!==0||x.season!==seasonIndex(x.start))return null;const defs=SEASON_FESTIVALS[x.season],tier=[1,2,3].includes(x.tier)?x.tier:1;return {start:x.start,season:x.season,tier,progress:[0,1].map(i=>Math.max(0,Math.min(defs.goals[i].n*tier,(Number.isFinite(Number(x.progress?.[i]))?Math.floor(Number(x.progress[i])):0)))),claimed:!!x.claimed,notified:!!x.notified};};
 const badgeStars=Object.fromEntries([0,1,2,3].map(i=>[i,Math.max((raw?.badges||[]).includes?.(i)?1:0,Math.min(3,Math.max(0,Math.floor(Number(raw?.badgeStars?.[i])||0))))]));return {badgeStars,active:row(raw?.active),past:(Array.isArray(raw?.past)?raw.past:[]).map(row).filter(Boolean).filter((x,i,a)=>a.findIndex(y=>y.start===x.start)===i).slice(-8),readDays:[...new Set((Array.isArray(raw?.readDays)?raw.readDays:[]).filter(d=>Number.isSafeInteger(d)&&d>=1&&d<=currentDay))].slice(-24),badges:[...new Set((Array.isArray(raw?.badges)?raw.badges:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<4))]};
}
function syncFestival(){
 if(day<1||!kitchen)return null;if(!kitchen.festivals)kitchen.festivals={active:null,past:[],badges:[]};const state=kitchen.festivals,start=day-seasonDay()+1;if(!state.badgeStars)state.badgeStars=Object.fromEntries([0,1,2,3].map(i=>[i,state.badges.includes(i)?1:0]));
 if(state.active?.start!==start){if(state.active){state.past=state.past.filter(x=>x.start!==state.active.start);state.past.push(state.active);state.past=state.past.slice(-8);}state.active={start,season:seasonIndex(),tier:festivalNextTier(seasonIndex()),progress:[0,0],claimed:false,notified:false};}return state;
}
function festivalNextTier(si){return Math.min(3,1+(kitchen?.festivals?.badgeStars?.[si]||0));}
function festivalGoal(row,i){return SEASON_FESTIVALS[row.season].goals[i].n*(row.tier||1);}
function festivalComplete(row){return SEASON_FESTIVALS[row.season].goals.every((g,i)=>(row.progress[i]||0)>=festivalGoal(row,i));}
function recordFestival(event,item=null,count=1){
 const state=syncFestival();if(!state)return;const row=state.active;if(row.claimed)return;let goal=-1;const parts=item?.c!==undefined?(COMBO[item.c]||'').split(''):[],need=festivalStatThreshold(row.tier||1);
 if(row.season===0){if(event==='sow')goal=0;if(event==='food'&&parts.includes('2'))goal=1;}
 if(row.season===1){if(event==='weapon'&&item.t>=1)goal=0;if(event==='food'&&kitchenDishStats(item).aroma>=need)goal=1;}
 if(row.season===2){if(event==='burn')goal=0;if(event==='food'&&kitchenDishStats(item).taste>=need)goal=1;}
 if(row.season===3){if(event==='weapon'&&item.t>=2)goal=0;if(event==='food'&&kitchenDishStats(item).fullness>=need)goal=1;}
 if(goal>=0){const before=row.progress[goal];row.progress[goal]=Math.min(festivalGoal(row,goal),row.progress[goal]+Math.max(0,Math.floor(count)));if(row.progress[goal]>before&&!festivalComplete(row)&&typeof showMicroMilestoneBanner==='function')showMicroMilestoneBanner('🎪 '+SEASON_FESTIVALS[row.season].name+' · '+row.progress[goal]+'/'+festivalGoal(row,goal));}
 if(festivalComplete(row)&&!row.notified){row.notified=true;toast('🎪 '+SEASON_FESTIVALS[row.season].name+'目標完成！'+(day>=row.start+2?'可從城鎮季節資訊領獎。':'第 '+(row.start+2)+' 天開放領獎。'));if(typeof showMicroMilestoneBanner==='function')showMicroMilestoneBanner('🎪 '+SEASON_FESTIVALS[row.season].name+' 目標完成！');}
}
function festivalRewardText(season,tier=festivalNextTier(season)){const f=SEASON_FESTIVALS[season],d=DECOR_BY_ID.get(f.gift);return f.gold+' 金幣＋'+(d?.name||'節慶裝飾')+'＋'+tier+'星紀念章';}
function claimFestival(start){
 const state=syncFestival();if(!state)return false;const row=[state.active,...state.past].find(x=>x.start===start);if(!row||row.claimed||day<row.start+2||!festivalComplete(row))return false;
 row.claimed=true;const f=SEASON_FESTIVALS[row.season],d=DECOR_BY_ID.get(f.gift);let gold=f.gold;if(!cityState)cityState=freshCity();const owned=cityState.owned[f.gift]||0;if(d&&owned<cityPlacementLimit(f.gift))cityState.owned[f.gift]=owned+1;else if(d)gold+=d.price;
 if(!state.badges.includes(row.season))state.badges.push(row.season);state.badgeStars[row.season]=Math.max(state.badgeStars[row.season]||0,row.tier||1);syncAchievementMedals();persistFestivalBadges();coins+=gold;earned+=gold;dEarn+=gold;cityRevision++;saveHi();saveNow();renderFestival();if($('townP').style.display==='flex')renderTown();toast('🎪 '+f.name+'獎勵已收下：'+gold+' 金幣，裝飾已加入收藏（同款已足量時折算金幣）。');return true;
}
function festivalRowHTML(row){const f=SEASON_FESTIVALS[row.season],tier=row.tier||1,ready=festivalComplete(row),claimable=ready&&!row.claimed&&day>=row.start+2;
 return '<section class="festival-card"><h3>'+SEASONS[row.season].icon+' '+f.name+' · '+tier+'星挑戰 · 第 '+(row.start+2)+' 天</h3>'+f.goals.map((g,i)=>'<label>'+festivalGoalText(row.season,i,tier)+' <b>'+row.progress[i]+'/'+festivalGoal(row,i)+'</b><progress max="'+festivalGoal(row,i)+'" value="'+row.progress[i]+'"></progress></label>').join('')+'<p>'+festivalRewardText(row.season,tier)+'</p><button class="exp-wide" '+(!claimable?'disabled':'')+' onclick="claimFestival('+row.start+')">'+(row.claimed?'已領取':claimable?'領取節慶獎勵':ready?'第 '+(row.start+2)+' 天開放領獎':'目標尚未完成')+'</button></section>';
}
function renderFestival(){
 const state=syncFestival();if(!state)return;const row=state.active,next=(row.season+1)%4,f=SEASON_FESTIVALS[next],nextTier=festivalNextTier(next),eternalWinter=typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter';$('festivalTitle').textContent=eternalWinter?'暖爐慶典':'四季節慶與預告';$('festivalBody').innerHTML=festivalRowHTML(row)+(eternalWinter?'<section class="festival-next"><h3>❄ 永冬極限試煉</h3><p>本模式全程鎖定寒冬，不會切換至春季，無春季預告。</p></section>':'<section class="festival-next"><h3>下一季預告 · '+f.name+' · '+nextTier+'星挑戰</h3><p>第 '+(row.start+3)+' 天開始準備，第 '+(row.start+5)+' 天領獎。</p><p>'+f.goals.map((g,i)=>festivalGoalText(next,i,nextTier)+' ×'+(g.n*nextTier)).join('；')+'</p><p>'+f.hint+'</p><p>獎勵：'+festivalRewardText(next,nextTier)+'</p></section>')+'<p>本局紀念章：'+(state.badges.map(i=>SEASONS[i].name+' '+(state.badgeStars[i]||1)+'星').join('、')||'尚未取得')+'。取得後，下次該季挑戰目標數量提升為原本2倍／3倍，夏秋冬料理屬性門檻同步升至 30／40；未完成維持原難度。三星後維持最高難度。未完成不扣愛心，已完成獎勵保留最近8季可補領。</p><button class="exp-wide" onclick="openFestivalBadgeAlbum()">查看圖鑑館紀念章</button>'+state.past.filter(x=>festivalComplete(x)&&!x.claimed).map(festivalRowHTML).join('');
}
function openFestival(){if(day<1)return;markFestivalRead();closeP('seasonP');renderFestival();$('festivalP').style.display='flex';syncTownMotion();}
function renderFestivalNotice(){const state=syncFestival();if(!state)return;const row=state.active,next=(row.season+1)%4,eternalWinter=typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter';$('festivalNotice').textContent=eternalWinter?'本季：'+SEASON_FESTIVALS[row.season].name+'（第 '+(row.start+2)+' 天領獎）；永冬試煉全程維持冬季。':'本季：'+SEASON_FESTIVALS[row.season].name+'（第 '+(row.start+2)+' 天領獎）；下一季：'+SEASON_FESTIVALS[next].name+'。';}
const FESTIVAL_BADGE_NAMES=['春芽花冠章','海風珍貝章','豐收楓葉章','暖爐雪晶章'];
function festivalBadgeArt(si){
 const colors=[['#4f7744','#b9d68a','#6c394b','#c86e86'],['#2c6776','#9bd9d5','#254f63','#4f95a6'],['#8c472d','#f4b668','#683424','#b95d38'],['#3c5686','#b9def4','#354266','#637eb2']][si];if(!colors)return '';
 const symbols=[
 '<path fill="#416741" d="M30 27h4v22h-4zM23 36h7v5h-7zM34 40h7v5h-7z"/><path fill="#d985a4" d="M27 14h10v8h8v10h-8v8H27v-8h-8V22h8z"/><path fill="#f7c2c0" d="M28 16h7v8h8v6h-8v8h-6v-8h-8v-6h7z"/><path fill="#a96083" d="M28 31h9v6h-9z"/><path fill="#fff0a6" d="M28 24h9v9h-9z"/><path fill="#fff9d5" d="M29 25h4v4h-4z"/>',
 '<path fill="#eee0b3" d="M18 23h4v-5h7v-3h7v3h7v5h4v15h-4v5H22v-5h-4z"/><path fill="#c8a573" d="M22 35h21v7H22zM29 42h7v5h-7z"/><path fill="#fff3cb" d="M22 23h4v11h-4zM28 19h4v15h-4zM35 20h4v14h-4zM41 24h3v10h-3z"/><path fill="#a9805d" d="M25 28h2v9h-2zM32 23h2v14h-2zM39 28h2v9h-2z"/><path fill="#73b8c4" d="M17 46h10v2H17zM37 46h11v2H37z"/>',
 '<path fill="#78402d" d="M30 10h4v11h5v-5h4v11h8v5h-5v7H36v8h-4v6h-3V40H19v-7h-5v-5h8V17h5v5h3z"/><path fill="#e8863d" d="M31 14h2v11h6v-5h2v9h7v2h-5v6H33v10h-2V37H22v-6h-5v-1h8v-9h1v4h5z"/><path fill="#ffce71" d="M31 20h2v17h-2zM25 29h4v3h-4zM35 29h5v3h-5z"/>',
 '<path fill="#7499c5" d="M29 11h6v9h7v-4h5v8h-7v5h11v6H40v5h7v8h-5v-4h-7v9h-6v-9h-7v4h-5v-8h7v-5H13v-6h11v-5h-7v-8h5v4h7z"/><path fill="#e2f7ff" d="M31 13h2v14h5v-5h5v-3h2v3h-5v7H33v2h16v2H33v2h7v7h5v3h-2v-3h-5v-5h-5v14h-2V37h-5v5h-5v3h-2v-3h5v-7h7v-2H15v-2h16v-2h-7v-7h-5v-3h2v3h5v5h5z"/><path fill="#a6d7ef" d="M29 29h6v6h-6z"/>'
 ][si];
 return pixelMedalArt(FESTIVAL_BADGE_NAMES[si],colors,symbols);
}
function pixelMedalArt(name,colors,symbols){
 const rbDark=colors[2]||'#523d3c',rbMain=colors[3]||'#a8665d';
 return '<svg viewBox="0 0 64 72" shape-rendering="crispEdges" role="img" aria-label="'+name+'">'
  +'<path fill="#3b2d22" d="M27 0h10v5H27z"/><path fill="#e5be6d" d="M29 1h6v3h-6z"/><path fill="#fff0b6" d="M30 1h2v2h-2z"/>'
  +'<path fill="'+rbDark+'" d="M14 47h15v24l-7-5-8 5zM35 47h15v24l-8-5-7 5z"/>'
  +'<path fill="'+rbMain+'" d="M17 49h9v17l-4-3-5 3zM38 49h9v17l-5-3-4 3z"/>'
  +'<path fill="#fff0be" opacity=".28" d="M19 50h2v13h-2zM40 50h2v13h-2z"/>'
  +'<path fill="#e7c375" d="M17 61h9v2h-9zM38 61h9v2h-9z"/>'
  +'<path fill="#3d2f24" d="M17 3h30v4h8v7h5v33h-5v8h-8v5H17v-5H9v-8H4V14h5V7h8z"/>'
  +'<path fill="#c7954f" d="M18 5h28v4h8v6h3v30h-5v8h-8v4H20v-4h-8v-8H7V15h5V9h6z"/>'
  +'<path fill="#ffe599" d="M18 5h28v3H19v4h-6v6H9v24H7V15h5V9h6z"/>'
  +'<path fill="#855c34" d="M52 17h3v27h-5v7h-8v4H20v-3h22v-4h7v-6h3z"/>'
  +'<path fill="#3c2d22" d="M20 10h24v4h7v32h-7v5H20v-5h-7V14h7z"/>'
  +'<path fill="'+colors[0]+'" d="M21 12h22v4h7v29h-7v5H21v-5h-7V16h7z"/>'
  +'<path fill="'+colors[1]+'" opacity=".26" d="M21 13h22v4H19v24h-4V17h6z"/>'
  +'<path fill="#ffffff" opacity=".11" d="M23 13h6v3h-6zM19 17h5v4h-5zM16 21h4v5h-4z"/>'
  +symbols
  +'<path fill="#fff3bf" d="M12 12h3v3h-3zM49 12h3v3h-3zM15 48h3v3h-3zM46 48h3v3h-3z"/>'
  +'<path fill="#8e653a" d="M14 14h1v1h-1zM51 14h1v1h-1zM17 50h1v1h-1zM48 50h1v1h-1z"/>'
  +'</svg>';
}
function readFestivalBadgeCollection(){try{return new Set(JSON.parse(localStorage.getItem('forgeFestivalBadgesV1')||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<4));}catch{return new Set();}}
function persistFestivalBadges(){if(sandboxSession||testRun)return;const all=readFestivalBadgeCollection();for(const i of kitchen?.festivals?.badges||[])all.add(i);try{localStorage.setItem('forgeFestivalBadgesV1',JSON.stringify([...all].sort()));}catch{}persistMedalCollection(true);}
function albumFestivalBadges(){const stars=albumMedalStars();return new Set([0,1,2,3].filter(i=>stars['season-'+i]>0));}
function renderFestivalBadgeAlbum(){
 const stars=albumMedalStars(),found=MEDAL_DEFS.filter(d=>stars[d.id]>0).length,total=MEDAL_DEFS.reduce((n,d)=>n+(stars[d.id]||0),0),maxTotal=MEDAL_DEFS.reduce((n,d)=>n+d.max,0),pct=Math.round(total/maxTotal*100);
 $('albumProgress').textContent=(albumFromHome?'跨局紀念章收藏':'本局紀念章收藏')+' · '+found+'/14 · 星級 '+total+'/'+maxTotal;
 const groups=[['四季紀念章','🌿',MEDAL_DEFS.slice(0,4)],['遠征通關章','⚔',MEDAL_DEFS.slice(4,8)],['工藝與生活成就章','✦',MEDAL_DEFS.slice(8)]];
 const activeBuffs=!albumFromHome?activeMedalBonusTags(stars):[];
 const buffStrip=activeBuffs.length?'<div class="medal-active-buffs"><span class="medal-active-buffs-title">✦ 本局生效中的全局加成</span>'+activeBuffs.map(b=>'<span class="medal-buff-chip"><b>'+b.name+(b.max>1?' '+b.level+'★':'')+'</b>：'+b.text+'</span>').join('')+'</div>':'';
 const overview='<section class="medal-overview"><div class="medal-overview-top"><div class="medal-kpi"><span>已收藏</span><strong>'+found+'<small>/14</small></strong></div><div class="medal-kpi is-gold"><span>總星級</span><strong>★ '+total+'<small>/'+maxTotal+'</small></strong></div></div><div class="medal-progress-track" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'+buffStrip+'<p class="medal-rules">每枚紀念章與每個星級皆提供本局全局加成（點擊卡片查看）。四季與成就進度每局重新累計；首頁保留歷來最高星級。</p></section>';
 $('albumWeapons').innerHTML=overview+groups.map(([name,icon,defs])=>{
  const groupStars=defs.reduce((n,d)=>n+(stars[d.id]||0),0),groupMax=defs.reduce((n,d)=>n+d.max,0);
  return '<section class="medal-section"><header class="medal-section-head"><h3><span class="medal-section-icon" aria-hidden="true">'+icon+'</span>'+name+'</h3><span class="medal-section-count">★ '+groupStars+'/'+groupMax+'</span></header><div class="festival-badge-grid">'+defs.map(d=>{
   const level=stars[d.id]||0,maxed=level>=d.max,tier=d.max===1?(level?3:0):level;
   const meter=!albumFromHome&&d.goals?medalCardMeterHTML(d,level):'';
   return '<button class="festival-badge-card '+(level?'collected':'uncollected')+'" data-medal-id="'+d.id+'" data-medal-tier="'+tier+'" data-medal-maxed="'+maxed+'">'+(maxed?'<span class="medal-master-seal" aria-hidden="true">✦</span>':'')+'<span class="festival-badge-pedestal"><span class="festival-badge-art">'+medalArt(d.id)+'</span></span><b>'+d.name+'</b>'+medalStarsHTML(level,d.max)+meter+'<small>'+medalSummary(d,level)+'</small></button>';
  }).join('')+'</div></section>';
 }).join('');
}
function inspectFestivalBadge(i){if(Number.isInteger(i)&&i>=0&&i<4)inspectMedal('season-'+i);}
function openFestivalBadgeAlbum(){closeP('festivalP');openWeaponAlbum();setArchiveCategory('badges');}
function festivalBoardArt(){return '<svg viewBox="0 0 96 88" shape-rendering="crispEdges" aria-hidden="true"><ellipse cx="48" cy="82" rx="38" ry="4" fill="#1c372e" opacity=".3"/><path fill="#493727" d="M20 33h10v49H20zM68 33h10v49H68z"/><path fill="#9f7747" d="M23 36h4v44h-4zM71 36h4v44h-4z"/><path fill="#392e25" d="M5 4h86v6h4v49h-4v5H5v-5H1V10h4z"/><path fill="#aa7848" d="M7 7h82v51H7z"/><path fill="#e0b777" d="M7 7h82v4H11v43H7z"/><path fill="#705135" d="M11 54h74V12h4v46H11z"/><path fill="#425a49" d="M14 15h68v35H14z"/><path fill="#334637" d="M16 18h64v3H16zM16 45h64v3H16z"/><path fill="#f0cf87" d="M10 11h3v3h-3zM83 11h3v3h-3zM10 51h3v3h-3zM83 51h3v3h-3z"/><text x="48" y="32" font-size="13" font-family="serif" font-weight="bold" text-anchor="middle" fill="#ffe8ad">四季節慶</text><text x="48" y="46" font-size="11" font-family="serif" text-anchor="middle" fill="#f0ddb0">與預告</text><path fill="#b28d58" d="M22 68h3v11h-3zM70 63h3v16h-3z"/></svg>';}
function festivalBoardReminder(){const state=syncFestival();return !!state&&[1,3].includes(seasonDay())&&!(state.readDays||[]).includes(day);}
function renderFestivalBoard(){const board=$('townFestivalBoard');board.hidden=day<1;if(!board.dataset.built){board.innerHTML=festivalBoardArt()+'<span class="festival-board-alert" aria-hidden="true"><svg viewBox="0 0 24 30" shape-rendering="crispEdges"><path fill="#473329" d="M4 0h16v4h4v20h-7l-5 6-1-6H0V4h4z"/><path fill="#f7ce62" d="M5 3h14v3h2v15h-7l-2 4v-4H3V6h2z"/><path fill="#74472f" d="M10 7h5v8h-5zM10 17h5v3h-5z"/></svg></span>';board.dataset.built='true';}const unread=festivalBoardReminder(),kind=seasonDay()===3?'下一季預告':'本季目標';board.dataset.unread=String(unread);board.title=unread?'尚未閱讀：'+kind:'查看四季節慶與預告';board.setAttribute('aria-label','四季節慶與預告告示牌'+(unread?'，有新的'+kind:''));}
function markFestivalRead(){const state=syncFestival();if(!state)return;if(!state.readDays)state.readDays=[];if([1,3].includes(seasonDay())&&!state.readDays.includes(day)){state.readDays.push(day);state.readDays=state.readDays.slice(-24);saveNow();}renderFestivalBoard();}
/* ==========================================================================
   Seasonal Workshop Contracts (3-pick-1 / Double-Contract),
   Daily 2-Choice Town Headlines, Town Landmarks (Gold Sink),
   Trial Run Modes, Board Chain Combos, Manual Fever & Settlement Hooks
   ========================================================================== */

const RUN_SCOPES={
 both:{id:'both',icon:'🏘',name:'標準模式',tag:'雙工坊完整體驗',desc:'包含白天冶煉廠與夜晚暖爐餐廳，完整體驗鍛造、料理與遠征冒險。'},
 forge_only:{id:'forge_only',icon:'⚒',name:'冶煉廠模式',tag:'純白天鍛造',desc:'僅有白天冶煉廠營業，沒有夜晚餐廳；夜晚魚類白天也釣得到，所有餐廳道具與功能移除。'},
 kitchen_only:{id:'kitchen_only',icon:'🍲',name:'餐廳模式',tag:'純黑夜料理',desc:'僅有黑夜暖爐餐廳營業，沒有白天冶煉廠；白天魚類夜晚也釣得到，關閉遠征，所有冶煉廠道具與功能移除。'}
};

const RUN_MODES={
 normal:{id:'normal',icon:'🏘',name:'標準經營',tag:'經典無盡',desc:'自由推進四季、遠征 20 關、蒐集 14 枚紀念章與城鎮造景。'},
 sprint9:{id:'sprint9',icon:'⚡',name:'9 天極速衝分賽',tag:'快節奏 · 15 分鐘',desc:'固定 9 天（完整 3 季）結算總分！開局贈送 150 金幣，雙工坊狂熱充能速度 ×1.35。'},
 double_contract:{id:'double_contract',icon:'🎲',name:'雙契約狂歡',tag:'構築流派',desc:'每季從 4 張策略契約中任選 2 張同時生效！自由疊加浮誇 Combo 與高收益流派。'},
 eternal_winter:{id:'eternal_winter',icon:'❄️',name:'永冬極限試煉',tag:'高風險高報酬',desc:'全程鎖定寒冬、棋盤額外多 1 格冰凍、遠征怪物攻防 +15%，但所有成交金額 +35%！'}
};

const TOWN_LANDMARKS={
 forge:{
  key:'forge',buildingId:'townForge',buildingName:'鐵火冶煉廠',icon:'🔥',name:'龍焰大鍛爐',max:3,costs:[1200,3200,6800],
  tierNames:['精工鍛造擴建','龍焰雙爐改建','傳奇神匠殿堂'],
  effects:['冶煉武器售價 +8% · 過熱縮短 2 步','冶煉武器售價 +16% · 過熱縮短 4 步','冶煉武器售價 +25% · 過熱縮短 6 步 · 鍛造狂熱充能 +20%']
 },
 kitchen:{
  key:'kitchen',buildingId:'townKitchen',buildingName:'暖爐餐廳',icon:'🍲',name:'皇家星廚廳',max:3,costs:[1200,3200,6800],
  tierNames:['暖燈露台擴建','星廚金頂改建','皇家饗宴殿堂'],
  effects:['餐廳料理售價 +8% · 料理保鮮 +4 步','餐廳料理售價 +16% · 料理保鮮 +8 步','餐廳料理售價 +25% · 料理保鮮 +12 步 · 料理狂熱充能 +20%']
 },
 expedition:{
  key:'expedition',buildingId:'townExpedition',buildingName:'遠征城堡',icon:'🏰',name:'英雄凱旋堡',max:3,costs:[1500,3800,7800],
  tierNames:['金紋城垛擴建','皇家尖塔要塞','傳奇凱旋聖堡'],
  effects:['遠征全隊攻防 +8% · 每日凱旋觀光 +100💰','遠征全隊攻防 +16% · 每日凱旋觀光 +220💰','遠征全隊攻防 +26% · 每日凱旋觀光 +380💰']
 },
 training:{
  key:'training',buildingId:'townTraining',buildingName:'星盾訓練所',icon:'🔔',name:'星盾榮耀塔',max:3,costs:[1100,2800,6000],
  tierNames:['金盾校場擴建','星輝鐘樓高塔','聖盾榮耀殿堂'],
  effects:['每日雙工坊初始狂熱 +15% · 頭條津貼 +80💰','每日雙工坊初始狂熱 +30% · 頭條津貼 +180💰','每日雙工坊初始狂熱 +50% · 頭條津貼 +320💰']
 },
 greenhouse:{
  key:'greenhouse',buildingId:'townGreenhouse',buildingName:'晨露溫室',icon:'🌿',name:'水晶魔導溫室',max:3,costs:[1000,2600,5600],
  tierNames:['鎏金花脊擴建','翡翠水晶穹頂','精靈魔導聖園'],
  effects:['花種 -15% · 收成 +20% 額外精華','花種 -25% · 收成 +35% 額外精華','花種 -35% · 收成 +55% 額外精華 · 收成 +100💰']
 },
 archive:{
  key:'archive',buildingId:'townArchive',buildingName:'星頁圖鑑館',icon:'📚',name:'星穹大圖書館',max:3,costs:[1100,2800,6000],
  tierNames:['典藏書閣擴建','黃銅觀星圓頂','星穹典籍聖殿'],
  effects:['指定訂單與藍圖成品 +6% · 每日研究贊助 +80💰','指定訂單與藍圖成品 +12% · 每日研究贊助 +180💰','指定訂單與藍圖成品 +20% · 每日研究贊助 +320💰']
 },
 decor:{
  key:'decor',buildingId:'townDecorShop',buildingName:'彩匠裝飾行',icon:'🎨',name:'皇家工藝行',max:3,costs:[1000,2600,5600],
  tierNames:['慶典彩旗擴建','彩繪玻璃藝廊','皇家工藝殿堂'],
  effects:['城鎮裝飾購買 -12% · 每日繁榮分紅 +100💰','城鎮裝飾購買 -22% · 每日繁榮分紅 +220💰','城鎮裝飾購買 -35% · 每日繁榮分紅 +380💰']
 },
 fountain:{
  key:'fountain',buildingId:'townFountain',buildingName:'中央噴水池',icon:'⛲',name:'星輝許願噴泉',max:3,costs:[1400,3600,7500],
  tierNames:['精雕花泉擴建','鎏金雙層噴泉','星輝聖泉奇觀'],
  effects:['雙工坊客人耐心 +6 步 · 每日許願硬幣 +120💰','雙工坊客人耐心 +12 步 · 全工坊售價 +6% · 許願 +260💰','雙工坊客人耐心 +18 步 · 全工坊售價 +12% · 許願 +450💰']
 },
 west_camp:{
  key:'west_camp',buildingId:'townWingWest',buildingName:'西側溪畔營地',icon:'🎣',name:'星露棧橋與博物館',max:3,costs:[1200,3000,6400],
  tierNames:['堅固木棧橋','星露探險營地','皇家自然博物館'],
  effects:['每日釣魚 +1 次（共 4 次）· 稀有漁獲／古物 +15%','每日釣魚 +2 次（共 5 次）· 漁獲與古物收益 +35%','每日釣魚 +3 次（共 6 次）· 傳說機率大增 · 每日博物津貼 +280💰']
 },
 east_post:{
  key:'east_post',buildingId:'townWingEast',buildingName:'東側旅商驛站',icon:'🛒',name:'皇家旅商驛站',max:3,costs:[1200,3000,6400],
  tierNames:['旅商遮陽棚','繁榮商隊驛站','皇家跨國貿易港'],
  effects:['旅商馬車商品 +1 格且享 9 折 · 商隊回報 +15%','旅商享 8 折 · 商隊回報 +30% · 常客好感雙倍提升','旅商享 7 折 · 黃金商隊回報 +50% · 每日關稅分紅 +320💰']
 }
};
const TOWN_LANDMARK_KEYS=Object.keys(TOWN_LANDMARKS);

const SEASON_CONTRACTS=[
 {id:'ember_temper',icon:'🔥',name:'餘熱淬火',tag:'位置策略',desc:'貼著過熱格鍛造的武器自動 +2 層附魔（+10💰）；貼著爐火餘熱完成的料理售價 +15%。'},
 {id:'twin_craft',icon:'⚡',name:'雙響流水線',tag:'連鎖爆發',desc:'單步連鎖鍛造／料理 2 件以上時，該批成品售價 +22%，並立刻為狂熱條 +20% 充能。'},
 {id:'artisan_gild',icon:'💎',name:'精工溢價',tag:'高價訂製',desc:'指定武器與指定料理訂單成交額外 +20%，且每次售出／出餐額外 +10% 狂熱充能。'},
 {id:'cool_breeze',icon:'❄️',name:'疾風散熱',tag:'流暢節奏',desc:'冶煉廠過熱 -8 步、餐廳餘熱 -2 步、料理保鮮額外 +8 步。'},
 {id:'war_forge',icon:'⚔',name:'遠征軍備令',tag:'遠征專精',desc:'本季遠征我方攻擊 +18%、防禦 +15%，且每鍛造 1 把武器返還 +15 金幣軍備津貼。'},
 {id:'bountiful_hearth',icon:'🌿',name:'豐收雙工坊',tag:'資源狂熱',desc:'冶煉廠與餐廳商店每日各項庫存 +1，且開啟黃金狂熱時額外多持續 +2 步（共 7 步）。'}
];

const DAILY_HEADLINES=[
 {
  id:'gem_caravan',icon:'💎',title:'寶石商隊過境小鎮',
  lead:'一隊來自遠方的寶石商旅在城門歇腳，願意與工坊進行一日特約合作。',
  choices:[
   {id:'a',label:'💎 商隊特約（-120💰）',desc:'立即獲贈 1 顆鐵鑽入道具箱，且今日武器出售 +12% 金幣。'},
   {id:'b',label:'💰 收取過路市集禮',desc:'免費獲得 80 金幣，且今日冶煉廠初始狂熱 +35%。'}
  ]
 },
 {
  id:'food_critic',icon:'👑',title:'皇家食評家微服造訪',
  lead:'據說今晚會有挑剔的食評家光臨餐廳，做好準備就能大賺一筆！',
  choices:[
   {id:'a',label:'🌶 迎戰食評饗宴',desc:'免費獲贈 1 包辛香調味包，今晚餐廳所有出餐額外 +22% 金幣。'},
   {id:'b',label:'🥣 提前備料保底',desc:'免費獲贈 1 張隨機工序卡入廚房道具箱，今晚餐廳初始狂熱 +40%。'}
  ]
 },
 {
  id:'leyline_heat',icon:'🔥',title:'城鎮地脈火靈湧動',
  lead:'地底爐脈今天格外活躍，鐵匠與廚師都在討論該借火勢還是準備降溫。',
  choices:[
   {id:'a',label:'🔥 順勢借火淬鍊',desc:'今日冶煉廠過熱縮短 8 步，並獲贈 1 個焚燒工具入道具箱。'},
   {id:'b',label:'❄️ 領取冰霜儲備',desc:'免費獲贈 1 個暴風雪入道具箱，隨時清空全盤過熱。'}
  ]
 },
 {
  id:'wandering_florist',icon:'🌸',title:'流浪花藝師的謝禮',
  lead:'旅途中的花藝師欣賞小鎮的氛圍，帶來珍貴的植物精華與種子。',
  choices:[
   {id:'a',label:'✨ 收下元素精華',desc:'免費獲贈 1 份隨機元素精華入道具箱，今日立刻可用於附魔格！'},
   {id:'b',label:'🌱 收下 2 顆元素花種',desc:'免費獲得 2 顆隨機元素花種送入溫室庫存。'}
  ]
 },
 {
  id:'guild_bounty',icon:'⚔',title:'冒險者公會緊急徵召',
  lead:'城外魔物今日蠢蠢欲動，公會懸賞額外軍餉鼓舞出征的工匠。',
  choices:[
   {id:'a',label:'⚔ 承接遠征軍令',desc:'今日遠征我方攻擊 +15%、勝利金幣 +20%！'},
   {id:'b',label:'⬆️ 領取後勤補助',desc:'免費獲得 120 金幣＋1 個礦石升級道具入道具箱。'}
  ]
 },
 {
  id:'harvest_fair',icon:'🎉',title:'小鎮豐收市集日',
  lead:'鎮上張燈結綵舉辦一日市集，白天與夜晚的客人出手都格外闊綽！',
  choices:[
   {id:'a',label:'🎊 全城市集加碼',desc:'今日冶煉廠與餐廳所有成交金額一律 +15%！'},
   {id:'b',label:'🎒 領取雙工坊物資',desc:'冶煉廠獲贈 1 個礦石升級，餐廳獲贈 1 個冰水桶！'}
  ]
 }
];

let workshopMomentum=null,chronicleTab='daily',pendingRunMode='normal',pendingRunScope='both';
const WEST_DAILY_DIGS=3,WEST_BASE_FISH_CASTS=3,WEST_CROSS_SHOVEL_COST=150;

function freshTownLandmarks(){
 const out={};
 TOWN_LANDMARK_KEYS.forEach(k=>{out[k]=0;});
 return out;
}

function freshTownWings(){
 return {
  westDay:0,westDigs:0,westFished:0,fishStreak:0,crossUsed:false,fishSupplyDay:0,
  digBoard:null,museum:freshTownMuseum(),
  eastDay:0,eastBought:[],barterDone:false,haggleDone:false,haggleDisc:0,
  shipment:null,
  regularDay:0,regularGifted:[],regularQuestDone:[],
  regulars:{}
 };
}

function freshWorkshopMomentum(mode='normal',scope='both'){
 return {
  mode:RUN_MODES[mode]?mode:'normal',
  scope:RUN_SCOPES[scope]?scope:'both',
  seasonIndex:-1,
  seasonOffers:[],
  contractIds:[],
  dailyDay:0,
  headlineId:null,
  dailyChoice:null,
  forgeFever:0,
  forgeFeverTurns:0,
  kitchenFever:0,
  kitchenFeverTurns:0,
  landmarks:freshTownLandmarks(),
  wings:freshTownWings(),
  sprintDone:false
 };
}

function cleanWorkshopMomentum(raw){
 const base=freshWorkshopMomentum(raw?.mode,raw?.scope);
 if(!raw||typeof raw!=='object')return base;
 const validContract=id=>SEASON_CONTRACTS.some(c=>c.id===id);
 const validHeadline=id=>DAILY_HEADLINES.some(h=>h.id===id);
 base.seasonIndex=Number.isInteger(raw.seasonIndex)?raw.seasonIndex:-1;
 base.seasonOffers=Array.isArray(raw.seasonOffers)?raw.seasonOffers.filter(validContract).slice(0,4):[];
 const legacyIds=Array.isArray(raw.contractIds)?raw.contractIds:(raw.contractId?[raw.contractId]:[]);
 base.contractIds=[...new Set(legacyIds.filter(validContract))].slice(0,base.mode==='double_contract'?2:1);
 base.dailyDay=Math.max(0,Math.floor(Number(raw.dailyDay)||0));
 base.headlineId=validHeadline(raw.headlineId)?raw.headlineId:null;
 base.dailyChoice=['a','b'].includes(raw.dailyChoice)?raw.dailyChoice:null;
 base.forgeFever=Math.max(0,Math.min(100,Math.round(Number(raw.forgeFever)||0)));
 base.forgeFeverTurns=Math.max(0,Math.min(12,Math.floor(Number(raw.forgeFeverTurns)||0)));
 base.kitchenFever=Math.max(0,Math.min(100,Math.round(Number(raw.kitchenFever)||0)));
 base.kitchenFeverTurns=Math.max(0,Math.min(12,Math.floor(Number(raw.kitchenFeverTurns)||0)));
 const srcL=raw.landmarks||{};
 TOWN_LANDMARK_KEYS.forEach(k=>{
  let v=Number(srcL[k])||0;
  if(k==='training')v=Math.max(v,Number(srcL.belltower)||0);
  if(k==='expedition')v=Math.max(v,Number(srcL.monument)||0);
  base.landmarks[k]=Math.max(0,Math.min(3,Math.floor(v)));
 });
 if(raw.wings&&typeof raw.wings==='object'){
  const w=raw.wings;
  base.wings.museum=cleanTownMuseum(w.museum);
  base.wings.westDay=Math.max(0,Math.floor(Number(w.westDay)||0));
  base.wings.westFished=Math.max(0,Math.min(20,Math.floor(Number(w.westFished)||0)));
  // Older saves pooled free casts and digs, and tracked paid tools separately.
  const legacyFreeDigs=Math.max(0,Math.floor(Number(w.westUsed)||0)-base.wings.westFished);
  const legacyDigs=legacyFreeDigs+Math.max(0,Math.floor(Number(w.westExtra)||0))+Number(!!w.crossUsed);
  base.wings.westDigs=Math.max(0,Math.min(WEST_DAILY_DIGS,Math.floor(Number(w.westDigs??legacyDigs)||0)));
  if(Array.isArray(w.digBoard)&&w.digBoard.length===9){
   base.wings.digBoard=w.digBoard.map(cell=>cell&&typeof cell==='object'?{t:String(cell.t||'gold'),open:!!cell.open,v:cell.v||null}:null);
  }
  base.wings.eastDay=Math.max(0,Math.floor(Number(w.eastDay)||0));
  base.wings.eastBought=Array.isArray(w.eastBought)?w.eastBought.filter(x=>typeof x==='string').slice(0,20):[];
  base.wings.barterDone=!!w.barterDone;base.wings.haggleDone=!!w.haggleDone;base.wings.haggleDisc=Math.max(0,Math.min(.25,Number(w.haggleDisc)||0));base.wings.fishStreak=Math.max(0,Math.min(5,Math.floor(Number(w.fishStreak)||0)));base.wings.crossUsed=!!w.crossUsed;base.wings.fishSupplyDay=Math.max(0,Math.floor(Number(w.fishSupplyDay)||0));
  base.wings.regularDay=Math.max(0,Math.floor(Number(w.regularDay)||0));
  base.wings.regularGifted=Array.isArray(w.regularGifted)?w.regularGifted.filter(x=>typeof x==='string').slice(0,20):[];
  base.wings.regularQuestDone=Array.isArray(w.regularQuestDone)?w.regularQuestDone.filter(x=>typeof x==='string').slice(0,20):[];
  if(w.shipment&&typeof w.shipment==='object'&&Number(w.shipment.returnDay)>0){
   base.wings.shipment={id:String(w.shipment.id||'local'),cost:Math.max(0,Math.floor(Number(w.shipment.cost)||0)),returnDay:Math.floor(Number(w.shipment.returnDay))};
  }
  if(w.regulars&&typeof w.regulars==='object'){
   Object.entries(w.regulars).forEach(([k,v])=>{base.wings.regulars[k]=Math.max(0,Math.min(5,Math.floor(Number(v)||0)));});
  }
 }
 base.sprintDone=!!raw.sprintDone;
 return base;
}

function ensureWorkshopMomentum(){
 if(!workshopMomentum)workshopMomentum=freshWorkshopMomentum();
 return workshopMomentum;
}
function activeRunMode(){return day>0?ensureWorkshopMomentum().mode:'normal';}
function activeRunScope(){return ensureWorkshopMomentum().scope||'both';}
function isForgeEnabled(){return activeRunScope()!=='kitchen_only';}
function isKitchenEnabled(){return activeRunScope()!=='forge_only';}
function runModeSummaryText(momentum){
 const sc=RUN_SCOPES[momentum?.scope]||RUN_SCOPES.both;
 const md=RUN_MODES[momentum?.mode]||RUN_MODES.normal;
 return md.id==='normal'?sc.name:sc.name+' · '+md.name;
}
function contractLimit(){return activeRunMode()==='double_contract'?2:1;}
function resetWorkshopMomentum(mode,scope){
 const chosen=mode||pendingRunMode||'normal';
 const chosenScope=scope||pendingRunScope||'both';
 pendingRunMode='normal';
 pendingRunScope='both';
 workshopMomentum=freshWorkshopMomentum(chosen,chosenScope);
 resetTownWingSession();
 chronicleTab='daily';
}
function snapshotWorkshopMomentum(){return JSON.parse(JSON.stringify(ensureWorkshopMomentum()));}
function restoreWorkshopMomentum(raw,{recoverLegacyMuseum=false}={}){
 workshopMomentum=cleanWorkshopMomentum(raw);
 if(recoverLegacyMuseum&&raw?.wings?.museum===undefined)workshopMomentum.wings.museum=cleanTownMuseum(readLegacyTownMuseum());
 resetTownWingSession();
 syncWorkshopMomentumDay(false);
}

function rollSeasonContractOffers(count=3){
 const forgeOk=isForgeEnabled();
 const pool=SEASON_CONTRACTS.filter(c=>forgeOk||c.id!=='war_forge').map(c=>c.id);
 for(let i=pool.length-1;i>0;i--){const j=rnd(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}
 return pool.slice(0,count);
}

function syncWorkshopMomentumDay(seasonChanged=false){
 const m=ensureWorkshopMomentum();
 if(day<1){workshopMomentum=freshWorkshopMomentum('normal',m.scope);return;}
 const offerCount=m.mode==='double_contract'?4:3;
 const cycleKey=Math.floor((day-1)/3);
 if(seasonChanged||m.seasonIndex!==cycleKey||m.seasonOffers.length<offerCount){
  m.seasonIndex=cycleKey;
  m.seasonOffers=rollSeasonContractOffers(offerCount);
  m.contractIds=[];
 }
 if(m.dailyDay!==day||!m.headlineId){
  const firstDay=m.dailyDay===0&&day===1;
  m.dailyDay=day;
  const headlines=DAILY_HEADLINES.filter(h=>{
   if(!isKitchenEnabled()&&h.id==='food_critic')return false;
   if(!isForgeEnabled()&&['gem_caravan','leyline_heat','wandering_florist','guild_bounty'].includes(h.id))return false;
   return true;
  });
  const list=headlines.length?headlines:DAILY_HEADLINES;
  const idx=(day+rnd(list.length))%list.length;
  m.headlineId=list[idx].id;
  m.dailyChoice=null;
  m.forgeFeverTurns=0;
  m.kitchenFeverTurns=0;
  if(firstDay&&m.mode==='sprint9'&&coins<150)coins+=150;
  const bell=landmarkBonuses().startFever;
  if(bell>0){
   m.forgeFever=Math.max(m.forgeFever,Math.min(100,bell));
   m.kitchenFever=Math.max(m.kitchenFever,Math.min(100,bell));
  }
 }
}

function activeContracts(){
 const m=ensureWorkshopMomentum();
 return day>0?m.contractIds.map(id=>SEASON_CONTRACTS.find(c=>c.id===id)).filter(Boolean):[];
}
function activeContract(){return activeContracts()[0]||null;}
function hasContract(id){return day>0&&ensureWorkshopMomentum().contractIds.includes(id);}
function activeDailyHeadline(){
 const m=ensureWorkshopMomentum();
 return day>0&&m.headlineId?DAILY_HEADLINES.find(h=>h.id===m.headlineId)||null:null;
}

function isLandmarkEnabled(key){
 if(!isKitchenEnabled()&&key==='kitchen')return false;
 if(!isForgeEnabled()&&['forge','expedition','greenhouse'].includes(key))return false;
 return true;
}

function buildingLandmarkTier(kind){
 if(day<1||!isLandmarkEnabled(kind))return 0;
 return ensureWorkshopMomentum().landmarks[kind]||0;
}

function landmarkBonuses(){
 const raw=day>0?ensureWorkshopMomentum().landmarks:freshTownLandmarks();
 const l={...raw};
 if(!isLandmarkEnabled('forge'))l.forge=0;
 if(!isLandmarkEnabled('kitchen'))l.kitchen=0;
 if(!isLandmarkEnabled('expedition'))l.expedition=0;
 if(!isLandmarkEnabled('greenhouse'))l.greenhouse=0;
 return {
  forgeSale:[0,.08,.16,.25][l.forge]||0,
  forgeHeatReduce:[0,2,4,6][l.forge]||0,
  forgeFeverMult:l.forge>=3?1.2:1,
  kitchenSale:[0,.08,.16,.25][l.kitchen]||0,
  kitchenFreshBonus:[0,4,8,12][l.kitchen]||0,
  kitchenFeverMult:l.kitchen>=3?1.2:1,
  battleAtk:[0,.08,.16,.26][l.expedition]||0,
  battleDef:[0,.08,.16,.26][l.expedition]||0,
  startFever:[0,15,30,50][l.training]||0,
  headlineGold:[0,80,180,320][l.training]||0,
  seedDiscount:[0,.15,.25,.35][l.greenhouse]||0,
  extraEssence:[0,.2,.35,.55][l.greenhouse]||0,
  harvestGold:l.greenhouse>=3?100:0,
  archiveSpecifiedSale:[0,.06,.12,.2][l.archive]||0,
  decorDiscount:[0,.12,.22,.35][l.decor]||0,
  fountainPatience:[0,6,12,18][l.fountain]||0,
  fountainSale:[0,0,.06,.12][l.fountain]||0,
  westFishingBonus:l.west_camp||0,
  westRareBonus:[0,.15,.28,.45][l.west_camp]||0,
  westRewardMult:[1,1.15,1.35,1.6][l.west_camp]||1,
  eastDiscount:[0,.1,.2,.3][l.east_post]||0,
  eastExtraSlots:l.east_post>=1?1:0,
  eastTradeMult:[1,1.15,1.3,1.5][l.east_post]||1,
  eastHeartStep:l.east_post>=2?2:1,
  tourismGold:([0,100,220,380][l.expedition]||0)+([0,80,180,320][l.archive]||0)+([0,100,220,380][l.decor]||0)+([0,120,260,450][l.fountain]||0)+(l.west_camp>=3?280:0)+(l.east_post>=3?320:0)
 };
}

function contractBonuses(){
 const m=ensureWorkshopMomentum(),hl=day>0&&m.dailyDay===day?m.headlineId:null,dc=day>0&&m.dailyDay===day?m.dailyChoice:null,lm=landmarkBonuses();
 const wb=typeof townWingBonuses==='function'?townWingBonuses():{forgeSale:0,kitchenSale:0,battleAtk:0,battleDef:0};
 const pb=typeof petBonuses==='function'?petBonuses():{forgeSale:0,kitchenSale:0,expAtk:0,expDef:0,kitchenFresh:0};
 const winterSale=activeRunMode()==='eternal_winter'?.35:0;
 return {
  emberTemper:hasContract('ember_temper'),
  twinCraft:hasContract('twin_craft'),
  specifiedSale:hasContract('artisan_gild')?.20:0,
  saleFever:hasContract('artisan_gild')?10:0,
  forgeHeatDelta:(hasContract('cool_breeze')?8:0)+(hl==='leyline_heat'&&dc==='a'?8:0)+lm.forgeHeatReduce,
  kitchenHeatDelta:hasContract('cool_breeze')?2:0,
  kitchenFreshBonus:(hasContract('cool_breeze')?8:0)+lm.kitchenFreshBonus+pb.kitchenFresh,
  battleAtk:(hasContract('war_forge')?.18:0)+(hl==='guild_bounty'&&dc==='a'?.15:0)+lm.battleAtk+wb.battleAtk+pb.expAtk,
  battleDef:(hasContract('war_forge')?.15:0)+lm.battleDef+wb.battleDef+pb.expDef,
  expeditionGold:hl==='guild_bounty'&&dc==='a'?.20:0,
  forgeCraftGold:hasContract('war_forge')?15:0,
  shopExtra:hasContract('bountiful_hearth')?1:0,
  feverDuration:hasContract('bountiful_hearth')?7:5,
  dailyForgeSale:(hl==='gem_caravan'&&dc==='a'?.12:0)+(hl==='harvest_fair'&&dc==='a'?.15:0)+winterSale+lm.forgeSale+lm.fountainSale+wb.forgeSale+pb.forgeSale,
  dailyKitchenSale:(hl==='food_critic'&&dc==='a'?.22:0)+(hl==='harvest_fair'&&dc==='a'?.15:0)+winterSale+lm.kitchenSale+lm.fountainSale+wb.kitchenSale+pb.kitchenSale
 };
}

function isWorkshopFever(kind){
 const m=ensureWorkshopMomentum();
 return day>0&&(kind==='kitchen'?m.kitchenFeverTurns>0:m.forgeFeverTurns>0);
}

function forgeSaleMomentumBonus(w,o){
 if(day<1)return 0;
 const cb=contractBonuses(),lm=landmarkBonuses();
 let bonus=cb.dailyForgeSale;
 if(o&&o.c!==null)bonus+=cb.specifiedSale+lm.archiveSpecifiedSale;
 else if(w?.blueprint)bonus+=lm.archiveSpecifiedSale;
 if(w?.chainBonus&&cb.twinCraft)bonus+=.22;
 if(isWorkshopFever('forge'))bonus+=.25;
 return bonus;
}

function kitchenSaleMomentumBonus(w,o){
 if(day<1)return 0;
 const cb=contractBonuses(),lm=landmarkBonuses();
 let bonus=cb.dailyKitchenSale;
 if(o&&o.c!==null)bonus+=cb.specifiedSale+lm.archiveSpecifiedSale;
 if(w?.emberDish&&cb.emberTemper)bonus+=.15;
 if(w?.chainBonus&&cb.twinCraft)bonus+=.22;
 if(isWorkshopFever('kitchen'))bonus+=.25;
 return bonus;
}

function addWorkshopFever(kind,amount){
 if(day<1||amount<=0)return;
 const m=ensureWorkshopMomentum(),lm=landmarkBonuses(),pb=typeof petBonuses==='function'?petBonuses():{forgeFever:0,kitchenFever:0},modeMult=m.mode==='sprint9'?1.35:1,lmMult=kind==='kitchen'?lm.kitchenFeverMult:lm.forgeFeverMult,petMult=1+(kind==='kitchen'?pb.kitchenFever:pb.forgeFever),delta=Math.round(amount*modeMult*lmMult*petMult);
 if(kind==='kitchen'){
  if(m.kitchenFeverTurns>0)return;
  const before=m.kitchenFever;
  m.kitchenFever=Math.min(100,m.kitchenFever+delta);
  if(before<100&&m.kitchenFever>=100)toast('🔥 餐廳黃金狂熱就緒！隨時點擊開啟爆發！');
 }else{
  if(m.forgeFeverTurns>0)return;
  const before=m.forgeFever;
  m.forgeFever=Math.min(100,m.forgeFever+delta);
  if(before<100&&m.forgeFever>=100)toast('🔥 冶煉廠黃金狂熱就緒！隨時點擊開啟爆發！');
 }
}

function activateWorkshopFever(kind){
 if(day<1)return false;
 const m=ensureWorkshopMomentum(),dur=contractBonuses().feverDuration;
 if(kind==='kitchen'){
  if(!kitchen||kitchen.done||m.kitchenFever<100||m.kitchenFeverTurns>0)return false;
  m.kitchenFever=0;m.kitchenFeverTurns=dur;
  workshopToolSound('fever');
  triggerChainComboFX('kitchenGrid',dur,'🔥 黃金狂熱！'+dur+' 步');
  kitchen.message='🔥 餐廳黃金狂熱開啟（'+dur+' 步）：客人耐心與保鮮暫停、餘熱減半、出餐 +25%！';
  renderKitchen();saveNow();return true;
 }
 if(busy||m.forgeFever<100||m.forgeFeverTurns>0)return false;
 m.forgeFever=0;m.forgeFeverTurns=dur;
 workshopToolSound('fever');
 triggerChainComboFX('grid',dur,'🔥 黃金狂熱！'+dur+' 步');
 say('🔥 冶煉廠黃金狂熱開啟（'+dur+' 步）：客人耐心暫停、過熱減半、出售 +25%！');
 render();saveNow();return true;
}

function tickWorkshopFever(kind){
 const m=ensureWorkshopMomentum();
 if(kind==='kitchen'){if(m.kitchenFeverTurns>0)m.kitchenFeverTurns--;}
 else{if(m.forgeFeverTurns>0)m.forgeFeverTurns--;}
}

function triggerChainComboFX(boardId,count,label){
 workshopToolSound('combo');
 const board=$(boardId);
 if(!board||typeof board.getBoundingClientRect!=='function')return;
 const rect=board.getBoundingClientRect();
 if(!rect||rect.width<=0||rect.height<=0)return;
 const reduced=!!lowEffects||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const el=document.createElement('div');
 el.className='wfx-combo-banner'+(reduced?' is-reduced':'');
 el.setAttribute('aria-hidden','true');
 el.style.left=(rect.left+rect.width/2)+'px';
 el.style.top=(rect.top+rect.height*.34)+'px';
 el.innerHTML='<strong>'+esc(label||'⚡ CHAIN ×'+count)+'</strong>';
 document.body.appendChild(el);
 setTimeout(()=>el.remove(),reduced?350:960);
}

function cheerWorkshopFamiliar(kind,msg){
 const bar=$(kind==='kitchen'?'kitchenFeverBar':'forgeFeverBar');
 const fam=bar?.querySelector?.('.ws-familiar');if(!fam)return;
 fam.classList.remove('is-cheering');void fam.offsetWidth;fam.classList.add('is-cheering');
 const tip=fam.querySelector('.ws-fam-tip');if(tip&&msg){tip.textContent=msg;tip.hidden=false;setTimeout(()=>{tip.hidden=true;},1450);}
}

function renderWorkshopMomentumBars(){
 const m=ensureWorkshopMomentum(),contracts=activeContracts(),limit=contractLimit();
 const chipLabel=contracts.length?contracts.map(c=>pxIconFor(c.icon)+(contracts.length===1?' '+c.name:'')).join(' '):pxIcon('scroll')+' 選契約';
 const chipClass=contracts.length?'ws-contract-chip':'ws-contract-chip is-empty';
 const famArt=typeof WORKSHOP_FAMILIAR_ART!=='undefined'?WORKSHOP_FAMILIAR_ART:null;
 const fBar=$('forgeFeverBar');
 if(fBar){
  const showForge=day>0;
  fBar.hidden=!showForge;
  if(showForge){
   const active=m.forgeFeverTurns>0,ready=!active&&m.forgeFever>=100,pct=active?Math.round((m.forgeFeverTurns/contractBonuses().feverDuration)*100):m.forgeFever;
   const badge='<button type="button" class="'+chipClass+'" onclick="openTownChronicle()" title="查看本季契約與城鎮大工程">'+chipLabel+(contracts.length<limit?' +':'')+'</button>';
   const fam=famArt?'<span class="ws-familiar'+(active?' is-fever':'')+'" title="熔爐小火龍 · 陪伴鍛造"><img src="'+famArt.forge+'" alt="熔爐小火龍" decoding="async"><em class="ws-fam-tip" hidden></em></span>':'';
   const btn=active?'<span class="ws-fever-state is-active">'+pxIcon('flame')+' 狂熱剩 '+m.forgeFeverTurns+' 步</span>'
    :ready?'<button type="button" class="ws-fever-btn is-ready" onclick="activateWorkshopFever(\'forge\')">'+pxIcon('flame')+' 開啟狂熱！</button>'
    :'<span class="ws-fever-state">'+pxIcon('flame')+' 狂熱 '+m.forgeFever+'%</span>';
   fBar.classList.toggle('is-fever',active);
   fBar.classList.toggle('is-ready',ready);
   fBar.innerHTML=fam+badge+'<div class="ws-fever-track"><i style="width:'+pct+'%"></i></div>'+btn;
   $('grid')?.classList.toggle('is-fever',active);
  }
 }
 const kBar=$('kitchenFeverBar');
 if(kBar){
  const showKitchen=day>0&&!!kitchen;
  kBar.hidden=!showKitchen;
  if(showKitchen){
   const active=m.kitchenFeverTurns>0,ready=!active&&m.kitchenFever>=100,pct=active?Math.round((m.kitchenFeverTurns/contractBonuses().feverDuration)*100):m.kitchenFever;
   const badge='<button type="button" class="'+chipClass+'" onclick="openTownChronicle()" title="查看本季契約與城鎮大工程">'+chipLabel+(contracts.length<limit?' +':'')+'</button>';
   const fam=famArt?'<span class="ws-familiar'+(active?' is-fever':'')+'" title="橘貓主廚 · 陪伴烹飪"><img src="'+famArt.kitchen+'" alt="橘貓主廚" decoding="async"><em class="ws-fam-tip" hidden></em></span>':'';
   const btn=active?'<span class="ws-fever-state is-active">'+pxIcon('flame')+' 狂熱剩 '+m.kitchenFeverTurns+' 步</span>'
    :ready?'<button type="button" class="ws-fever-btn is-ready" onclick="activateWorkshopFever(\'kitchen\')">'+pxIcon('flame')+' 開啟狂熱！</button>'
    :'<span class="ws-fever-state">'+pxIcon('flame')+' 狂熱 '+m.kitchenFever+'%</span>';
   kBar.classList.toggle('is-fever',active);
   kBar.classList.toggle('is-ready',ready);
   kBar.innerHTML=fam+badge+'<div class="ws-fever-track"><i style="width:'+pct+'%"></i></div>'+btn;
   $('kitchenGrid')?.classList.toggle('is-fever',active);
  }
 }
}

function updateTownDailyBadge(){
 const btn=$('townDailyBtn');
 if(!btn)return;
 if(day<1){btn.hidden=true;return;}
 syncWorkshopMomentumDay(false);
 const m=ensureWorkshopMomentum(),contracts=activeContracts(),limit=contractLimit(),hl=activeDailyHeadline();
 const unreadContract=contracts.length<limit,unreadHeadline=!m.dailyChoice;
 const modeInfo=m.mode!=='normal'?RUN_MODES[m.mode]:null;
 const canLandmark=Object.values(TOWN_LANDMARKS).some(lm=>{const lv=m.landmarks[lm.key]||0;return lv<lm.max&&(sandboxSession||coins>=lm.costs[lv]);});
 btn.hidden=false;
 btn.classList.toggle('has-unread',unreadContract||unreadHeadline);
 btn.innerHTML=(modeInfo?'<span class="town-mode-tag">'+pxIconFor(modeInfo.icon)+(m.mode==='sprint9'?' '+day+'/9天':'')+'</span> ':'')
  +(unreadContract?pxIcon('scroll')+' 選契約('+(contracts.length)+'/'+limit+')':contracts.map(c=>pxIconFor(c.icon)+c.name).join('＋'))
  +' · '+(unreadHeadline?pxIcon('news')+' 今日頭條！':canLandmark?pxIcon('landmark')+' 可建工程':hl?pxIconFor(hl.icon)+' 頭條':pxIcon('news')+' 頭條')
  +((unreadContract||unreadHeadline)?'<i class="town-daily-dot" aria-hidden="true"></i>':'');
}

function pickSeasonContract(id){
 if(day<1)return false;
 const m=ensureWorkshopMomentum(),limit=contractLimit();
 if(m.contractIds.length>=limit||m.contractIds.includes(id)||!m.seasonOffers.includes(id))return false;
 const c=SEASON_CONTRACTS.find(x=>x.id===id);
 if(!c)return false;
 m.contractIds.push(id);
 toast('📜 已簽署本季契約：「'+c.name+'」'+(m.contractIds.length<limit?'（還可再選 1 張！）':''));
 renderTownChronicle();updateTownDailyBadge();renderWorkshopMomentumBars();saveNow();
 return true;
}

function pickDailyHeadline(choice){
 if(day<1||!['a','b'].includes(choice))return false;
 syncWorkshopMomentumDay(false);
 const m=ensureWorkshopMomentum(),hl=activeDailyHeadline(),bellBonus=landmarkBonuses().headlineGold;
 if(!hl||m.dailyChoice)return false;
 if(hl.id==='gem_caravan'&&choice==='a'){
  if(!sandboxSession&&coins<120){toast('金幣不足 120，無法簽訂商隊特約。');return false;}
  if(!sandboxSession)coins-=120;
  bag.push({k:'d',t:day>=6?2:1});
  toast('💎 商隊特約成立！獲得鑽石入道具箱，今日武器 +12%！');
 }else if(hl.id==='gem_caravan'&&choice==='b'){
  coins+=80;addWorkshopFever('forge',35);
  toast('💰 收到商隊過路禮 +80 金幣，冶煉狂熱 +35%！');
 }else if(hl.id==='food_critic'&&choice==='a'){
  if(!kitchen)kitchen=freshKitchen();
  kitchen.bag.push({k:'spice',spice:'spicy'});
  toast('🌶 迎戰食評！獲贈辛香調味包，今晚出餐 +22%！');
 }else if(hl.id==='food_critic'&&choice==='b'){
  if(!kitchen)kitchen=freshKitchen();
  kitchen.bag.push({k:'m',s:rnd(3)});addWorkshopFever('kitchen',40);
  toast('🥣 提前備料！獲贈工序卡，今晚餐廳狂熱 +40%！');
 }else if(hl.id==='leyline_heat'&&choice==='a'){
  bag.push({k:'f'});
  toast('🔥 順勢借火！今日冶煉過熱 -8 步，獲贈焚燒工具！');
 }else if(hl.id==='leyline_heat'&&choice==='b'){
  bag.push({k:'z'});
  toast('❄️ 冰霜儲備！免費獲贈暴風雪入道具箱！');
 }else if(hl.id==='wandering_florist'&&choice==='a'){
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];
  bag.push({k:'ess',element:e});
  toast('✨ 獲得「'+ELEMENTS[e].name+'之精華」入道具箱！');
 }else if(hl.id==='wandering_florist'&&choice==='b'){
  const e1=ELEMENT_IDS[rnd(ELEMENT_IDS.length)],e2=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];
  seedStock[e1]=(seedStock[e1]||0)+1;seedStock[e2]=(seedStock[e2]||0)+1;
  toast('🌱 獲得 2 顆元素花種送入溫室！');
 }else if(hl.id==='guild_bounty'&&choice==='a'){
  toast('⚔ 承接遠征軍令！今日遠征攻擊 +15%、金幣 +20%！');
 }else if(hl.id==='guild_bounty'&&choice==='b'){
  coins+=120;bag.push({k:'u'});
  toast('⬆️ 獲得後勤補助 +120 金幣與礦石升級道具！');
 }else if(hl.id==='harvest_fair'&&choice==='a'){
  toast('🎊 全城豐收市集！今日冶煉與餐廳成交一律 +15%！');
 }else if(hl.id==='harvest_fair'&&choice==='b'){
  const got=[];
  if(isForgeEnabled()){bag.push({k:'u'});got.push('冶煉廠獲礦石升級');}
  if(isKitchenEnabled()){if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'z'});got.push('餐廳獲冰水桶');}
  toast('🎒 工坊補給送達：'+got.join('、')+'！');
 }
 if(bellBonus){coins+=bellBonus;toast('🔔 星盾鐘樓繁榮津貼 +'+bellBonus+' 金幣！');}
 m.dailyChoice=choice;
 renderTownChronicle();updateTownDailyBadge();render();if(kitchen&&!$('kitchenP').hidden)renderKitchen();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function upgradeLandmark(key){
 const lm=TOWN_LANDMARKS[key];
 if(day<1||!lm||!isLandmarkEnabled(key))return false;
 const m=ensureWorkshopMomentum(),lv=m.landmarks[key]||0;
 if(lv>=lm.max)return false;
 const cost=lm.costs[lv];
 if(!sandboxSession&&coins<cost){toast('金幣不足，升級需要 '+cost+' 金幣。');return false;}
 if(!sandboxSession)coins-=cost;
 m.landmarks[key]=lv+1;
 if(key==='training'){
  const startF=landmarkBonuses().startFever;
  m.forgeFever=Math.max(m.forgeFever,Math.min(100,startF));
  m.kitchenFever=Math.max(m.kitchenFever,Math.min(100,startF));
 }
 workshopToolSound('upgrade');
 const tierName=lm.tierNames?.[lv]||('Lv '+(lv+1));
 toast('🏛 '+lm.buildingName+'進階「'+lm.name+' · '+tierName+'」(Lv '+(lv+1)+')！');
 renderTownChronicle();updateTownDailyBadge();render();if(kitchen&&!$('kitchenP').hidden)renderKitchen();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function bestMonumentWeapon(){
 let top=null,bestRank=-1;
 (best||[]).forEach((w,c)=>{if(!w)return;const r=rankOf({...w,c});if(r>bestRank){bestRank=r;top={...w,k:'w',c};}});
 return top;
}

function openTownChronicle(tab){
 if(day<1)return;
 syncWorkshopMomentumDay(false);
 if(tab==='daily'||tab==='landmarks')chronicleTab=tab;
 renderTownChronicle();
 $('townContractP').style.display='flex';
}

function renderTownChronicle(){
 const body=$('townContractBody');if(!body)return;
 const m=ensureWorkshopMomentum(),s=SEASONS[seasonIndex()],remDays=4-seasonDay();
 const contracts=activeContracts(),limit=contractLimit(),hl=activeDailyHeadline();
 const modeInfo=RUN_MODES[m.mode]||RUN_MODES.normal;
 const tabs='<div class="tc-tabs" role="tablist">'
  +'<button type="button" data-tc-tab="daily" aria-pressed="'+(chronicleTab==='daily')+'">📜 契約與頭條</button>'
  +'<button type="button" data-tc-tab="landmarks" aria-pressed="'+(chronicleTab==='landmarks')+'">🏛 城鎮大工程</button>'
  +'</div>';

 if(chronicleTab==='landmarks'){
  const heroW=isForgeEnabled()?bestMonumentWeapon():null;
  const visibleLandmarks=Object.values(TOWN_LANDMARKS).filter(lm=>isLandmarkEnabled(lm.key));
  const totalLv=visibleLandmarks.reduce((sum,lm)=>sum+(m.landmarks[lm.key]||0),0),maxLv=visibleLandmarks.length*3,pct=maxLv?Math.round((totalLv/maxLv)*100):0;
  const cards=visibleLandmarks.map(lm=>{
   const lv=m.landmarks[lm.key]||0,maxed=lv>=lm.max,cost=maxed?0:lm.costs[lv],canAfford=sandboxSession||coins>=cost;
   const stars=[0,1,2].map(i=>'<span class="lm-star'+(i<lv?' is-on':'')+'">★</span>').join('');
   const heroPreview=lm.key==='expedition'&&heroW?'<div class="lm-hero-showcase"><span class="lm-hero-art">'+hex(heroW.c,bands(heroW),'',heroW.t,heroW)+'</span><span><small>本局城門陳列代表作</small><b>'+esc(itemName(heroW))+'</b></span></div>':'';
   const curTier=lv>0?lm.tierNames[lv-1]:'初始建築';
   return '<div class="lm-card'+(maxed?' is-max':lv>0?' is-built':'')+'" data-lm-kind="'+lm.key+'" data-lm-lv="'+lv+'">'
    +'<div class="lm-head"><span class="lm-emblem">'+lm.icon+'</span><div class="lm-title"><div class="lm-title-row"><b>'+lm.name+'</b><span class="lm-building-tag">'+lm.buildingName+'</span></div><div class="lm-sub-row"><span class="lm-stars">'+stars+'</span><span class="lm-tier-label">'+curTier+'</span></div></div></div>'
    +heroPreview
    +'<div class="lm-tiers">'+lm.effects.map((txt,i)=>'<div class="lm-tier'+(i<lv?' is-done':i===lv?' is-next':'')+'"><b>'+(i<lv?'✓':'Lv'+(i+1))+'</b><span>'+txt+'</span></div>').join('')+'</div>'
    +'<button type="button" class="lm-btn'+(canAfford&&!maxed?' is-ready':'')+'" data-upgrade-landmark="'+lm.key+'"'+(!canAfford||maxed?' disabled':'')+'>'+(maxed?'✦ 傳奇殿堂已竣工（滿級）':'🏛 擴建至 Lv '+(lv+1)+' · '+lm.tierNames[lv]+'（💰'+cost.toLocaleString()+'）')+'</button>'
    +'</div>';
  }).join('');
  body.innerHTML=tabs
   +'<div class="lm-summary"><div class="lm-summary-top"><span>🏛 城鎮建築進階 <b>'+totalLv+' / '+maxLv+'</b></span><span class="lm-wallet">💰 '+(sandboxSession?'∞':coins.toLocaleString())+'</span></div><div class="lm-progress"><i style="width:'+pct+'%"></i></div><small>每階段擴建皆會永久強化工坊，並同步升級城鎮地圖上的建築樣式與招牌！</small></div>'
   +'<div class="lm-list">'+cards+'</div>';
  return;
 }

 let html=tabs;
 if(m.mode!=='normal'||activeRunScope()!=='both'){
  html+='<div class="tc-mode-banner"><span>'+modeInfo.icon+'</span><div><b>'+runModeSummaryText(m)+(m.mode==='sprint9'?'（第 '+day+' / 9 天）':'')+'</b><small>'+(m.mode!=='normal'?modeInfo.desc:(RUN_SCOPES[activeRunScope()]?.desc||''))+'</small></div></div>';
 }
 html+='<section class="tc-section"><div class="tc-sec-head"><h3>📜 本季工坊契約（'+s.icon+' '+s.name+(activeRunMode()==='eternal_winter'?' · 永冬鎖定':' · 剩 '+remDays+' 天')+'）</h3><span class="tc-pill">'+(contracts.length>=limit?'已簽 '+contracts.length+'/'+limit:'可選 '+contracts.length+'/'+limit)+'</span></div>';
 if(contracts.length){
  html+='<div class="tc-active-list">'+contracts.map(c=>'<div class="tc-active-card"><div class="tc-card-top"><span class="tc-icon is-px">'+(typeof pixelEmblemArt==='function'?pixelEmblemArt(c.id,c.name+c.tag):c.icon)+'</span><div><b>'+c.name+'</b><span class="tc-tag">'+c.tag+'</span></div></div><p>'+c.desc+'</p></div>').join('')+'</div>';
 }
 if(contracts.length<limit){
  html+='<p class="tc-intro">每季可從隨機契約中挑選 '+limit+' 張生效，換季重抽，為這一季打造專屬策略！</p><div class="tc-offer-grid">'
   +m.seasonOffers.filter(id=>!m.contractIds.includes(id)).map(id=>{const c=SEASON_CONTRACTS.find(x=>x.id===id);return c?'<button type="button" class="tc-offer-card" data-pick-contract="'+c.id+'"><div class="tc-card-top"><span class="tc-icon is-px">'+(typeof pixelEmblemArt==='function'?pixelEmblemArt(c.id,c.name+c.tag):c.icon)+'</span><div><b>'+c.name+'</b><span class="tc-tag">'+c.tag+'</span></div></div><small>'+c.desc+'</small><span class="tc-choose">簽署此契約 ✦</span></button>':'';}).join('')
   +'</div>';
 }
 html+='</section>';

 html+='<section class="tc-section"><div class="tc-sec-head"><h3>📰 今日城鎮頭條（第 '+day+' 天）</h3><span class="tc-pill">'+(m.dailyChoice?'今日已抉擇':'二選一')+'</span></div>';
 if(hl){
  html+='<div class="tc-headline-box"><div class="tc-hl-title"><span>'+hl.icon+'</span><b>'+hl.title+'</b></div><p class="tc-hl-lead">'+hl.lead+'</p><div class="tc-choices">'
   +hl.choices.map(ch=>{
    const picked=m.dailyChoice===ch.id,disabled=!!m.dailyChoice;
    return '<button type="button" class="tc-choice-btn'+(picked?' is-picked':'')+'" data-pick-headline="'+ch.id+'"'+(disabled?' disabled':'')+'><b>'+ch.label+(picked?' ✓':'')+'</b><small>'+ch.desc+'</small></button>';
   }).join('')+'</div></div>';
 }
 html+='</section>';
 body.innerHTML=html;
}

function settlementNextHookHTML(phase){
 if(day<1)return '';
 const m=ensureWorkshopMomentum(),hooks=[];
 if(m.mode==='sprint9'&&phase==='kitchen'){
  if(day>=9)hooks.push('🏆 第 9 天完成！點擊下方按鈕即可進行「9 天極速衝分」總結算！');
  else hooks.push('⚡ 9 天衝分賽倒數：還剩 '+(9-day)+' 天衝刺最高分！');
 }
 const ripe=isForgeEnabled()?greenhouseBeds.filter(p=>p&&plantAge(p)>=3).length:0;
 const tomorrowRipe=isForgeEnabled()?greenhouseBeds.filter(p=>p&&plantAge(p)===2).length:0;
 if(ripe)hooks.push('🌱 溫室已有 '+ripe+' 盆屬性花成熟，回城鎮即可收成精華！');
 else if(tomorrowRipe&&phase==='kitchen')hooks.push('🌱 溫室有 '+tomorrowRipe+' 盆屬性花明天開花，記得收成！');
 if(m.contractIds.length<contractLimit())hooks.push('📜 本季工坊契約尚未選滿，回城鎮可免費簽署強力增益！');
 const readyWeapons=isForgeEnabled()&&typeof expeditionWeapons==='function'?expeditionWeapons().filter(x=>!x.w.protected&&x.w.t>=Math.min(3,Math.floor(expeditionState.unlocked/3))).length:0;
 if(readyWeapons&&expeditionState.unlocked<20)hooks.push('⚔ 已備妥高階武器，可前往城門挑戰第 '+(expeditionState.unlocked+1)+' 關遠征 Boss！');
 const affordLandmark=Object.values(TOWN_LANDMARKS).find(lm=>{
  if(!isKitchenEnabled()&&lm.key==='kitchen')return false;
  if(!isForgeEnabled()&&['forge','expedition','greenhouse'].includes(lm.key))return false;
  const lv=m.landmarks[lm.key]||0;return lv<lm.max&&coins>=lm.costs[lv];
 });
 if(affordLandmark)hooks.push('🏛 金幣已足夠升級城鎮大工程「'+affordLandmark.name+'」！');
 const wg=m.wings;
 if(wg?.shipment){
  if(day>=wg.shipment.returnDay)hooks.push('📦 東側跨城商隊已滿載返航，回城鎮右滑即可領取豐厚收益！');
  else if(phase==='kitchen'&&day+1>=wg.shipment.returnDay)hooks.push('📦 東側跨城商隊明天早上返航，記得去領取收益！');
 }
 const todayWest=wg?.westDay===day?wg:null;
 const remainingFish=Math.max(0,westFishingLimit()-(todayWest?.westFished||0));
 const remainingDigs=Math.max(0,WEST_DAILY_DIGS-(todayWest?.westDigs||0));
 if(phase==='forge'&&remainingFish+remainingDigs>0)hooks.push('🎣 西側溪畔今日剩餘釣魚 '+remainingFish+' 次、挖掘 '+remainingDigs+' 次。');
 if(!hooks.length)hooks.push(phase==='forge'?(isKitchenEnabled()?'🍲 晚餐時段即將開啟，準備好料理與主打菜大賺一筆！':'🌅 明天將刷新全新「今日城鎮頭條」與新一批鍛造訂單！'):'🌅 明天將刷新全新「今日城鎮頭條」與新一批客人！');
 return '<div class="settle-hooks"><b>✨ 下一步預告</b>'+hooks.slice(0,2).map(h=>'<p>'+h+'</p>').join('')+'</div>';
}

let selectedTrialScope='both';

function openStartModeModal(){
 const body=$('runModeBody'),title=$('runModeP')?.querySelector('h2');
 if(!body)return;
 if(title)title.innerHTML=pxIcon('play')+' 選擇開始模式';
 body.innerHTML='<p class="tc-intro">選擇這局要體驗的工坊模式。角色外觀、圖鑑與紀念章紀錄會保留。</p><div class="mode-list">'
  +Object.values(RUN_SCOPES).map(sc=>'<button type="button" class="mode-card" data-start-scope="'+sc.id+'"><div class="tc-card-top"><span class="tc-icon is-px">'+pxIconFor(sc.icon)+'</span><div><b>'+sc.name+'</b><span class="tc-tag">'+sc.tag+'</span></div></div><small>'+sc.desc+'</small><span class="tc-choose">以此模式開局 ▶</span></button>').join('')
  +'</div>';
 $('runModeP').style.display='flex';
}

function openRunModes(){
 const body=$('runModeBody'),title=$('runModeP')?.querySelector('h2');
 if(!body)return;
 if(title)title.innerHTML=pxIcon('flame')+' 選擇試煉模式';
 const scopeTabs='<div class="tc-tabs is-3col" role="tablist" style="margin-bottom:10px">'
  +Object.values(RUN_SCOPES).map(sc=>'<button type="button" data-trial-scope="'+sc.id+'" aria-pressed="'+(selectedTrialScope===sc.id)+'">'+pxIconFor(sc.icon)+' '+sc.name+'</button>').join('')
  +'</div>';
 body.innerHTML='<p class="tc-intro">先選擇工坊模式，再挑選試煉規則開始新局。角色外觀、武器與料理圖鑑、紀念章紀錄會保留。</p>'
  +scopeTabs
  +'<div class="mode-list">'
  +Object.values(RUN_MODES).map(md=>'<button type="button" class="mode-card" data-start-mode="'+md.id+'"><div class="tc-card-top"><span class="tc-icon is-px">'+(typeof pixelEmblemArt==='function'?pixelEmblemArt(md.id,md.name):md.icon)+'</span><div><b>'+md.name+'</b><span class="tc-tag">'+md.tag+'</span></div></div><small>'+md.desc+'</small><span class="tc-choose">以此模式開局 ▶</span></button>').join('')
  +'</div>';
 $('runModeP').style.display='flex';
}

function startTrialRun(mode,scope){
 pendingRunMode=RUN_MODES[mode]?mode:'normal';
 pendingRunScope=RUN_SCOPES[scope]?scope:'both';
 $('runModeP').style.display='none';
 beginNewCharacter();
}

$('townContractBody')?.addEventListener('click',e=>{
 const tabBtn=e.target.closest('[data-tc-tab]');
 if(tabBtn){chronicleTab=tabBtn.dataset.tcTab;renderTownChronicle();return;}
 const cBtn=e.target.closest('[data-pick-contract]');
 if(cBtn){pickSeasonContract(cBtn.dataset.pickContract);return;}
 const hBtn=e.target.closest('[data-pick-headline]');
 if(hBtn&&!hBtn.disabled){pickDailyHeadline(hBtn.dataset.pickHeadline);return;}
 const lBtn=e.target.closest('[data-upgrade-landmark]');
 if(lBtn&&!lBtn.disabled){upgradeLandmark(lBtn.dataset.upgradeLandmark);}
});

$('runModeBody')?.addEventListener('click',e=>{
 const tBtn=e.target.closest('[data-trial-scope]');
 if(tBtn){selectedTrialScope=tBtn.dataset.trialScope;openRunModes();return;}
 const sBtn=e.target.closest('[data-start-scope]');
 if(sBtn){startTrialRun('normal',sBtn.dataset.startScope);return;}
 const mBtn=e.target.closest('[data-start-mode]');
 if(mBtn)startTrialRun(mBtn.dataset.startMode,selectedTrialScope);
});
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
/* ==========================================================================
   West & East Town Outskirts Wings:
   - West: Interactive Timing-Bar Fishing, 3x3 Ruin Dig Grid & 3-Tab Museum
   - East: Traveling Caravan + Barter, Regulars' Affinity + Daily Quests & Trade Depot
   - Navigation: Road Arrow Buttons, Zone Pill Bar, & Left/Right Swipe Gesture
   ========================================================================== */

const TOWN_WING_ART={"west_0":"assets/town/west_0.0ae9465d4e62.jpg","west_1":"assets/town/west_1.88521da6c69c.jpg","west_2":"assets/town/west_2.380e2a2157ae.jpg","west_3":"assets/town/west_3.e1b896303b80.jpg","west_4":"assets/town/west_4.8ac8eac803bd.jpg","west_5":"assets/town/west_5.ddde06675336.jpg","west_6":"assets/town/west_6.eacc401f7d25.jpg","west_7":"assets/town/west_7.6dffbec24930.jpg","east_0":"assets/town/east_0.6140f77eabf7.jpg","east_1":"assets/town/east_1.362c74d1efac.jpg","east_2":"assets/town/east_2.096f09a54b6c.jpg","east_3":"assets/town/east_3.0a46f761098d.jpg","east_4":"assets/town/east_4.9b2a308c7028.jpg","east_5":"assets/town/east_5.4a903d4c1ca0.jpg","east_6":"assets/town/east_6.2b4909b284ef.jpg","east_7":"assets/town/east_7.2c4bad31e44a.jpg","east_windmill_sails":"assets/town/east_windmill_sails.ca9d356a4f8b.png"};
const TOWN_WING_SANDBOX_ART={"west_0":"assets/town/west_sb_0.be068c0e1c1e.jpg","west_1":"assets/town/west_sb_1.25b4b07317ea.jpg","west_2":"assets/town/west_sb_2.b6ba2fabda42.jpg","west_3":"assets/town/west_sb_3.01762cb7c3b9.jpg","west_4":"assets/town/west_sb_4.3ec5b5fec19a.jpg","west_5":"assets/town/west_sb_5.19c0cd19ad09.jpg","west_6":"assets/town/west_sb_6.df444da7a6d0.jpg","west_7":"assets/town/west_sb_7.dd15f2c72fc3.jpg","east_0":"assets/town/east_sb_0.da040977cc7c.jpg","east_1":"assets/town/east_sb_1.c632cf2966ef.jpg","east_2":"assets/town/east_sb_2.d111ebe62534.jpg","east_3":"assets/town/east_sb_3.02eef8d03195.jpg","east_4":"assets/town/east_sb_4.8ccf94839a8c.jpg","east_5":"assets/town/east_sb_5.7d159bc4cf63.jpg","east_6":"assets/town/east_sb_6.c4a79c281623.jpg","east_7":"assets/town/east_sb_7.d0f60258539d.jpg"};
const TOWN_WING_BUILDING_ART={"west_camp_0":"assets/town/b_west_camp_0.93e31d1901f4.png","west_camp_1":"assets/town/b_west_camp_1.9f7b527e352d.png","west_camp_2":"assets/town/b_west_camp_2.02e8ef46a09f.png","west_camp_3":"assets/town/b_west_camp_3.e38aeb0b5887.png","east_post_0":"assets/town/b_east_post_0.5bac6a60278b.png","east_post_1":"assets/town/b_east_post_1.e1db9a2a4ae3.png","east_post_2":"assets/town/b_east_post_2.f14815eed865.png","east_post_3":"assets/town/b_east_post_3.6cdddcb27135.png"};

const FISH_CATALOG=[
 {id:'spring_trout',icon:'🐟',name:'晨露溪鱒',season:0,night:false,rarity:0,gold:55,desc:'棲息在春季清澈溪流的銀青溪鱒，肉質細嫩甘甜，是暖爐餐廳春季招牌湯品的上選。'},
 {id:'sakura_carp',icon:'🎏',name:'櫻花錦鯉',season:0,night:false,rarity:1,gold:110,desc:'背脊帶著粉嫩櫻花斑紋的稀有錦鯉，常在花瓣飄落水面時躍出溪潭。'},
 {id:'spring_eel',icon:'🐍',name:'星光鰻魚',season:0,night:true,rarity:1,gold:125,desc:'只在春夜出沒的微光青藍長鰻，蒲燒後散發令人回味無窮的焦香。'},
 {id:'moon_koi',icon:'✨',name:'月光神鯉',season:0,night:true,rarity:2,gold:220,desc:'傳說中額頭印有金月紋章的靈魚，在滿月春夜現身，象徵餐廳來年大吉。'},
 {id:'sun_perch',icon:'🐠',name:'珊瑚鱸魚',season:1,night:false,rarity:0,gold:60,desc:'夏日陽光下閃耀橘紅條紋的肥美溪鱸，清蒸或香煎皆風味絕佳。'},
 {id:'summer_crab',icon:'🦀',name:'金殼溪蟹',season:1,night:false,rarity:1,gold:115,desc:'藏身瀑布岩縫的黃金甲殼河蟹，蟹膏飽滿濃郁，深受饕客追捧。'},
 {id:'tide_squid',icon:'🦑',name:'螢光夜魷',season:1,night:true,rarity:1,gold:130,desc:'夏夜裡散發紫藍螢光的神祕溪魷，彈性十足，適合搭配辛香快炒。'},
 {id:'sun_marlin',icon:'🐬',name:'碧海旗魚王',season:1,night:false,rarity:2,gold:230,desc:'沿著盛夏暖流逆游而上的王者旗魚，生魚片與炙燒料理皆為王國頂級饗宴。'},
 {id:'maple_salmon',icon:'🐟',name:'楓紅鮭魚',season:2,night:false,rarity:0,gold:65,desc:'秋季洄游的緋紅鮭魚，油脂豐厚，烤過後香氣四溢。'},
 {id:'amber_catfish',icon:'🐡',name:'琥珀鬍鯰',season:2,night:false,rarity:1,gold:120,desc:'棲息在秋溪深潭底部的金色大鯰魚，燉煮濃湯時能釋放極致鮮味。'},
 {id:'harvest_shrimp',icon:'🦐',name:'秋月金蝦',season:2,night:true,rarity:1,gold:135,desc:'秋夜水面泛金光時現身的晶瑩金蝦，甜脆多汁。'},
 {id:'golden_sturgeon',icon:'👑',name:'黃金皇鱘',season:2,night:true,rarity:2,gold:240,desc:'頭戴天然金冠紋的傳說皇鱘，其魚子醬被譽為王室晚宴的夢幻極品。'},
 {id:'frost_smelt',icon:'🐟',name:'寒冰香魚',season:3,night:false,rarity:0,gold:70,desc:'冬日冰溪中通體剔透的小型香魚，酥炸後外酥內嫩、清香不膩。'},
 {id:'snow_pike',icon:'🦈',name:'雪紋冰梭',season:3,night:false,rarity:1,gold:125,desc:'身披銀白雪紋的敏捷冬魚，肉質緊實彈牙，適合冬季熱鍋料理。'},
 {id:'crystal_jelly',icon:'🪼',name:'星晶水母',season:3,night:true,rarity:1,gold:140,desc:'冬夜冰潭中漂浮的藍晶水母，冰涼爽脆，是罕見的宮廷冷盤珍饈。'},
 {id:'aurora_dragonfish',icon:'🐉',name:'極光冰龍魚',season:3,night:true,rarity:2,gold:260,desc:'只有在寒冬星夜瀑布下才會現身的幻獸級魚王，鱗片折射著極光色彩。'}
];

const RELIC_CATALOG=[
 {id:'old_tongs',icon:'🔧',name:'古代鍛造火鉗',rarity:0,gold:65,desc:'遠古鐵匠留下的青銅火鉗。',perk:'冶煉售價 +2% · 釣魚與挖掘金幣 +4%',fx:{forge:.02,westGold:.04}},
 {id:'clay_pot',icon:'🏺',name:'彩紋陶罐碎片',rarity:0,gold:70,desc:'繪有四季稻穗的古老陶片。',perk:'冶煉售價 +2% · 餐廳售價額外 +2%',fx:{forge:.02,kitchen:.02}},
 {id:'bronze_coin',icon:'🪙',name:'星盾古銀幣',rarity:0,gold:80,desc:'建鎮初期流通的銀質紀念幣。',perk:'冶煉售價 +2% · 東側跨城商隊收益 +6%',fx:{forge:.02,trade:.06}},
 {id:'ember_fossil',icon:'🪨',name:'熔火琥珀化石',rarity:0,gold:85,desc:'封存著微弱地脈火花的礦石。',perk:'冶煉售價 +2% · 遠征攻擊 +3%',fx:{forge:.02,atk:.03}},
 {id:'spice_mortar',icon:'🥣',name:'御廚石臼',rarity:1,gold:130,desc:'散發著百年香料氣息的研磨臼。',perk:'冶煉售價 +2% · 餐廳售價額外 +3%',fx:{forge:.02,kitchen:.03}},
 {id:'rune_tablet',icon:'📜',name:'失落符文石板',rarity:1,gold:145,desc:'刻著遠古鍛造口訣的石碑殘頁。',perk:'冶煉售價 +3.5%（遠古符文共鳴）',fx:{forge:.035}},
 {id:'star_compass',icon:'🧭',name:'星辰航海羅盤',rarity:1,gold:155,desc:'指針永遠指向星輝噴泉的奇物。',perk:'冶煉售價 +2% · 東側跨城商隊收益 +8%',fx:{forge:.02,trade:.08}},
 {id:'crystal_lens',icon:'🔮',name:'觀星水晶鏡片',rarity:1,gold:165,desc:'能映出四季星象的打磨水晶。',perk:'冶煉售價 +2% · 西側稀有魚與古物率 +8%',fx:{forge:.02,rare:.08}},
 {id:'dwarf_hammer',icon:'🔨',name:'矮人秘銀聖錘',rarity:2,gold:250,desc:'傳說中打造神兵的矮人王族鍛錘。',perk:'冶煉售價 +4%（神匠鍛錘加持）',fx:{forge:.04}},
 {id:'royal_cookbook',icon:'📖',name:'失落皇家食譜',rarity:2,gold:260,desc:'記載夢幻料理秘訣的金裝古籍。',perk:'冶煉售價 +2% · 餐廳售價額外 +4%',fx:{forge:.02,kitchen:.04}},
 {id:'dragon_scale',icon:'🐲',name:'赤龍淬火鱗片',rarity:2,gold:280,desc:'觸感溫熱、永不熄滅的龍鱗古物。',perk:'冶煉售價 +2.5% · 遠征攻防 +4%',fx:{forge:.025,atk:.04,def:.04}},
 {id:'crown_seal',icon:'👑',name:'星露古王印璽',rarity:2,gold:320,desc:'象徵城鎮黃金年代的傳奇王印。',perk:'冶煉售價 +3% · 東側旅商全品項 -5% 折扣',fx:{forge:.03,disc:.05}}
];

const CARAVAN_THEMES=[
 {id:'spice',icon:'🌶',name:'東方香料馬車',desc:'帶來異國辛香調味與高階食材補給！',items:[
  {id:'spice_pack',icon:'🌶',name:'異國辛香包',cost:140,desc:'加入廚房道具箱（辛香調味格）',grant:()=>{if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'spice',spice:'spicy'});}},
  {id:'fresh_ice',icon:'🧊',name:'雪山冰水桶',cost:160,desc:'加入廚房道具箱（消除廚房餘熱）',grant:()=>{if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'z'});}},
  {id:'kitchen_fever',icon:'🔥',name:'秘製提神茶',cost:150,desc:'立即為餐廳狂熱充能 +50%',grant:()=>{addWorkshopFever('kitchen',50);}},
  {id:'spice_rare',icon:'✨',name:'星露秘傳香料組',cost:240,desc:'獲贈 2 包隨機調味包入廚房道具箱',rare:true,grant:()=>{if(!kitchen)kitchen=freshKitchen();const sp=['spicy','herb','honey','truffle'];kitchen.bag.push({k:'spice',spice:sp[rnd(sp.length)]},{k:'spice',spice:sp[rnd(sp.length)]});}}
 ]},
 {id:'dwarf',icon:'⚒',name:'矮人符文馬車',desc:'專賣鍛造神具、礦石升級與降溫暴雪！',items:[
  {id:'forge_upg',icon:'⬆️',name:'矮人淬鍊石',cost:160,desc:'加入冶煉廠道具箱（礦石升級）',grant:()=>{bag.push({k:'u'});}},
  {id:'forge_blizz',icon:'❄️',name:'極地暴風雪卷軸',cost:480,desc:'特價暴風雪道具入冶煉廠道具箱',grant:()=>{bag.push({k:'z'});}},
  {id:'forge_fever',icon:'🔥',name:'矮人烈酒桶',cost:150,desc:'立即為冶煉廠狂熱充能 +50%',grant:()=>{addWorkshopFever('forge',50);}},
  {id:'dwarf_diamond',icon:'💎',name:'地脈高階原鑽',cost:290,desc:'直接獲得高階鑽石入冶煉廠道具箱',rare:true,grant:()=>{bag.push({k:'d',t:day>=6?2:1});}}
 ]},
 {id:'elf',icon:'🌸',name:'精靈花藝馬車',desc:'攜帶珍稀元素花種與純粹元素精華！',items:[
  {id:'seed_pack',icon:'🌱',name:'精靈花種袋',cost:220,desc:'隨機獲得 2 顆元素花種入溫室庫存',grant:()=>{const e1=ELEMENT_IDS[rnd(ELEMENT_IDS.length)],e2=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e1]=(seedStock[e1]||0)+1;seedStock[e2]=(seedStock[e2]||0)+1;}},
  {id:'ess_bottle',icon:'✨',name:'純淨元素精華',cost:260,desc:'隨機獲得 1 份元素精華入冶煉廠道具箱',grant:()=>{bag.push({k:'ess',element:ELEMENT_IDS[rnd(ELEMENT_IDS.length)]});}},
  {id:'dual_fever',icon:'⚡',name:'晨露共鳴瓶',cost:190,desc:'雙工坊狂熱同時 +35% 充能',grant:()=>{addWorkshopFever('forge',35);addWorkshopFever('kitchen',35);}},
  {id:'elf_bundle',icon:'🌿',name:'精靈雙精華禮盒',cost:420,desc:'隨機獲得 2 份元素精華入道具箱',rare:true,grant:()=>{bag.push({k:'ess',element:ELEMENT_IDS[rnd(ELEMENT_IDS.length)]},{k:'ess',element:ELEMENT_IDS[rnd(ELEMENT_IDS.length)]});}}
 ]},
 {id:'royal',icon:'💎',name:'皇家珍寶商隊',desc:'高階工坊補給與罕見稀有寶物限時特賣！',items:[
  {id:'royal_burn',icon:'🔥',name:'煉金淨化火鉗',cost:130,desc:'獲得 1 個焚燒工具入冶煉廠道具箱',grant:()=>{bag.push({k:'f'});}},
  {id:'royal_upg',icon:'⬆️',name:'皇家精鍛升級',cost:165,desc:'獲得 1 個礦石升級入冶煉廠道具箱',grant:()=>{bag.push({k:'u'});}},
  {id:'royal_prep',icon:'🥣',name:'宮廷工序組',cost:150,desc:'獲得 2 張隨機工序入廚房道具箱',grant:()=>{if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'m',s:rnd(3)},{k:'m',s:rnd(3)});}},
  {id:'royal_chest',icon:'🎁',name:'皇家秘寶箱',cost:340,desc:'立刻多獲得 1 次營業寶箱抽獎機會！',rare:true,grant:()=>{pendingChests++;}}
 ]}
];

const TOWN_REGULARS=[
 {id:'renn',guestId:0,icon:'⚔',name:'雷恩團長',role:'遠征軍先鋒',giftCost:110,stat:'atk',
  quotes:['先來一杯麥酒暖身，明天還得巡守城門呢。','你的武器讓我這支小隊所向披靡！','只要有你在這座小鎮，魔物根本不足為懼！'],
  perk:'Lv3：遠征攻擊 +4% · Lv5：遠征攻擊 +8%',
  quest:{text:'今日在冶煉廠成交至少 1 筆訂單',check:()=>dEarn>0||all>0,rewardGold:90}},
 {id:'freya',guestId:1,icon:'🗡',name:'芙蕾雅騎士',role:'銀翼劍士',giftCost:110,stat:'atk',
  quotes:['出征前總習慣來酒館擦亮長劍。','這把星露鍛造的刃口真是無可挑剔！','能與你並肩守護小鎮，是銀翼騎士團的榮耀！'],
  perk:'Lv3：遠征攻擊 +4% · Lv5：遠征攻擊 +8%',
  quest:{text:'今日進行至少 1 次西側探索',check:hasExploredWestToday,rewardGold:90}},
 {id:'austin',guestId:2,icon:'✨',name:'奧斯汀導師',role:'符文魔導師',giftCost:105,stat:'forge',
  quotes:['你的鍛爐火候裡藏著迷人的魔力流動。','這件附魔武器的共鳴度簡直像藝術品！','你對元素鍛造的領悟已超越王立學院！'],
  perk:'Lv3：冶煉售價 +4% · Lv5：冶煉售價 +8%',
  quest:{text:'本季已簽署至少 1 張工坊契約',check:()=>activeContracts().length>=1,rewardGold:90}},
 {id:'luna',guestId:3,icon:'🔮',name:'露娜占星師',role:'星頁館常客',giftCost:100,stat:'dual',
  quotes:['今晚的星象很平靜，適合去溪畔散步。','星軌交會於你的工坊，財運正在上升喔！','我從沒見過如此耀眼的星運，你注定名留青史！'],
  perk:'Lv3：雙工坊售價 +3% · Lv5：雙工坊售價 +6%',
  quest:{text:'今日已完成城鎮頭條抉擇',check:()=>!!ensureWorkshopMomentum().dailyChoice,rewardGold:85}},
 {id:'parker',guestId:4,icon:'🌿',name:'帕克花藝師',role:'溫室愛好者',giftCost:100,stat:'def',
  quotes:['晨露溫室的土質真棒，記得多看看花盆喔！','你照料的花朵比王室花園還香甜！','精靈們都在傳頌你的溫室與溪畔聖園呢！'],
  perk:'Lv3：遠征防禦 +4% · Lv5：遠征防禦 +8%',
  quest:{text:'今日在西側進行至少 1 次探索',check:hasExploredWestToday,rewardGold:85}},
 {id:'lia',guestId:5,icon:'🏹',name:'莉亞獵手',role:'溪畔巡林客',giftCost:100,stat:'def',
  quotes:['西側瀑布那邊今天水色特別清澈呢。','你釣魚的架勢越來越有老手的風範了！','整片森林的精靈都把你當成最信任的朋友！'],
  perk:'Lv3：遠征防禦 +4% · Lv5：遠征防禦 +8%',
  quest:{text:'今日在西側溪畔釣起 1 條鮮魚',check:()=>ensureTownWings().westFished>=1,rewardGold:95}},
 {id:'marcus',guestId:6,icon:'🛡',name:'馬庫斯修士',role:'聖堂守護者',giftCost:105,stat:'def',
  quotes:['願星輝保佑這座安寧的鍛造小鎮。','你的堅盾與熱湯救了無數冒險者的性命！','這座城鎮因你的善意而閃耀著聖光！'],
  perk:'Lv3：遠征防禦 +4% · Lv5：遠征防禦 +8%',
  quest:{text:'今日累積獲得金幣達 150💰',check:()=>dEarn>=150||coins>=300,rewardGold:90}},
 {id:'claire',guestId:7,icon:'💐',name:'克萊兒修女',role:'晨露治癒師',giftCost:100,stat:'kitchen',
  quotes:['剛出爐的熱湯香氣總是能撫慰人心。','你端出的料理讓旅人們都露出了笑容！','願暖爐餐廳的燈火永遠溫暖每一位旅人！'],
  perk:'Lv3：餐廳售價 +4% · Lv5：餐廳售價 +8%',
  quest:{text:'今日已完成城鎮頭條抉擇',check:()=>!!ensureWorkshopMomentum().dailyChoice,rewardGold:85}},
 {id:'kevin',guestId:8,icon:'🗝',name:'凱文影客',role:'遺跡尋寶人',giftCost:105,stat:'forge',
  quotes:['西側古物遺跡底下可藏著不少好貨色喔。','眼光不錯嘛！那件古物的成色我一眼就看出來了！','以後有什麼秘寶情報，我一定第一個告訴你！'],
  perk:'Lv3：冶煉售價 +4% · Lv5：冶煉售價 +8%',
  quest:{text:'今日在西側進行至少 1 次探索',check:hasExploredWestToday,rewardGold:95}},
 {id:'vivian',guestId:9,icon:'💎',name:'薇薇安怪盜',role:'夜行鑑賞家',giftCost:110,stat:'dual',
  quotes:['真正稀有的珍品，只會落在懂行的人手裡。','這座小鎮的藏品連王宮寶庫都相形見絀呢！','算我輸了，你的傑作我只願堂堂正正買下！'],
  perk:'Lv3：雙工坊售價 +3% · Lv5：雙工坊售價 +6%',
  quest:{text:'今日在冶煉廠成交至少 1 筆訂單',check:()=>dEarn>0||all>0,rewardGold:95}},
 {id:'bard',guestId:10,icon:'🎸',name:'巴德吟遊詩人',role:'酒館駐唱',giftCost:95,stat:'bard',
  quotes:['請我喝一杯麥酒，我就幫你唱首小調！','你的名聲已經傳到隔壁城鎮啦！','這首《星露神匠之歌》將永遠在酒館流傳！'],
  perk:'Lv3：每日贈送 +15% 雙狂熱 · Lv5：全工坊 +6%',
  quest:{text:'今日已完成城鎮頭條抉擇',check:()=>!!ensureWorkshopMomentum().dailyChoice,rewardGold:85}},
 {id:'serena',guestId:11,icon:'🎵',name:'賽琳娜歌姬',role:'星夜豎琴手',giftCost:100,stat:'kitchen',
  quotes:['夜晚的酒館最適合配上輕柔的豎琴聲。','伴著美食與星光歌唱，真是最幸福的時刻！','我要為你的暖爐餐廳譜寫一首專屬夜曲！'],
  perk:'Lv3：餐廳售價 +4% · Lv5：餐廳售價 +8%',
  quest:{text:'本季已簽署至少 1 張工坊契約',check:()=>activeContracts().length>=1,rewardGold:90}},
 {id:'thorin',guestId:12,icon:'⚒',name:'托爾老鐵匠',role:'退隱神匠',giftCost:110,stat:'forge',
  quotes:['年輕人，打鐵要聽火聲，別急著收錘。','好手藝！這鍛爐的節奏讓我想起當年！','你已經超越老頭子我了，這座小鎮以你為榮！'],
  perk:'Lv3：冶煉售價 +5% · Lv5：冶煉售價 +10%',
  quest:{text:'今日累積獲得金幣達 150💰',check:()=>dEarn>=150||coins>=300,rewardGold:95}},
 {id:'martha',guestId:13,icon:'📦',name:'瑪莎掌櫃',role:'遠洋商會會長',giftCost:110,stat:'dual',
  quotes:['東側碼頭的貨船剛靠岸，今天就該大賺一筆！','你的經營頭腦連商會長老都讚不絕口！','只要你點頭，整個王國的商路都為你敞開！'],
  perk:'Lv3：雙工坊售價 +3% · Lv5：雙工坊售價 +6%',
  quest:{text:'今日累積獲得金幣達 150💰',check:()=>dEarn>=150||coins>=300,rewardGold:100}},
 {id:'bruno',guestId:14,icon:'🍖',name:'布魯諾美食家',role:'環球老饕',giftCost:105,stat:'kitchen',
  quotes:['我走遍七大王國，就為了尋找極致的香氣！','哇啊！這口鮮甜差點讓我把盤子也吞下去！','這裡就是我夢寐以求的美食聖地，我定居了！'],
  perk:'Lv3：餐廳售價 +4% · Lv5：餐廳售價 +8%',
  quest:{text:'今日在西側溪畔釣起 1 條鮮魚',check:()=>ensureTownWings().westFished>=1,rewardGold:95}},
 {id:'elena',guestId:15,icon:'👑',name:'艾琳食評家',role:'皇家美食評論',giftCost:110,stat:'kitchen',
  quotes:['聽說暖爐餐廳的晚間料理頗有口碑，我會仔細品嚐的。','火候與調味恰到好處，我已把你寫進推薦名錄！','這絕對是王國數一數二的夢幻星級餐桌！'],
  perk:'Lv3：餐廳售價 +5% · Lv5：餐廳售價 +10%',
  quest:{text:'今日在西側溪畔釣起 1 條鮮魚',check:()=>ensureTownWings().westFished>=1,rewardGold:100}}
];

const TRADE_ROUTES=[
 {id:'local',icon:'🐴',name:'鄰鎮商隊線',cost:200,days:1,baseMult:1.45,minLv:0,desc:'隔天返航，穩定賺取約 1.45 倍金幣＋隨機工坊物資。'},
 {id:'harbor',icon:'⛵',name:'海港遠洋線',cost:500,days:1,baseMult:1.58,minLv:1,desc:'隔天返航，賺取約 1.58 倍金幣＋元素花種或升級道具。'},
 {id:'imperial',icon:'👑',name:'皇都黃金商隊',cost:1000,days:2,baseMult:1.85,minLv:2,desc:'2 天後返航，賺取約 1.85 倍暴利＋稀有元素精華與寶箱！'}
];

const LEGACY_TOWN_MUSEUM_KEY='forgeTownMuseumV1';
const FISH_BAITS=[
 {id:'worm',icon:'🪱',name:'免費蚯蚓',cost:0,desc:'標準範圍'},
 {id:'star',icon:'✨',name:'星露香餌',cost:30,desc:'完美區加大＋高稀有率'},
 {id:'magnet',icon:'🧲',name:'磁力誘餌',cost:45,desc:'軌道出現🎁漂流寶箱區'}
];
let townZone='center',townWingModalMode=null,museumTab='fish',tavernTab='today',tavernSelectedId=null,tavernLastDialogue='',lastFishBanner=null,fishBait='worm',digTool='pick';
let fishGame={active:false,phase:'idle',biteReady:false,biteTimer:0,missTimer:0,holding:false,barPos:35,barVel:0,barSize:28,fishPos:50,fishVel:22,fishDir:1,fishTimer:0,dashLeft:0,progress:28,inZoneMs:0,totalMs:0,chestActive:false,chestPos:72,chestTimer:2200,chestHoldMs:0,targetFish:null,raf:0,lastTs:0};
const newMuseumFish=new Set();

let relicPuzzle={active:false,id:null,tiles:[],selected:-1,moves:0};

function fishStarLevel(count){return count>=9?3:count>=6?2:count>=3?1:0;}

function freshTownMuseum(){return {fish:[],relics:[],fishCounts:{},relicShards:{},fishMax:{}};}
function cleanTownMuseum(raw){
 const museum=freshTownMuseum();
 if(!raw||typeof raw!=='object')return museum;
 const caught=new Set(Array.isArray(raw.fish)?raw.fish:[]),restored=new Set(Array.isArray(raw.relics)?raw.relics:[]);
 const safeCount=(n,max)=>Number.isFinite(n)?Math.max(0,Math.min(max,Math.floor(n))):0;
 for(const {id} of FISH_CATALOG){
  const count=Math.max(caught.has(id)?1:0,safeCount(raw.fishCounts?.[id],Number.MAX_SAFE_INTEGER));
  if(!count)continue;
  museum.fish.push(id);museum.fishCounts[id]=count;
  const longest=safeCount(raw.fishMax?.[id],1000);
  if(longest)museum.fishMax[id]=longest;
 }
 for(const {id} of RELIC_CATALOG){
  const repaired=restored.has(id),shards=repaired?9:safeCount(raw.relicShards?.[id],9);
  if(repaired)museum.relics.push(id);
  if(shards)museum.relicShards[id]=shards;
 }
 return museum;
}
function readLegacyTownMuseum(){
 try{return JSON.parse(localStorage.getItem(LEGACY_TOWN_MUSEUM_KEY)||'null');}catch{return null;}
}
function loadTownMuseum(){return day>0?ensureWorkshopMomentum().wings.museum:freshTownMuseum();}
function registerMuseumItem(kind,id,cm=0){
 const m=loadTownMuseum(),arr=kind==='fish'?m.fish:m.relics;
 const isNew=!arr.includes(id);
 let isRecord=false,starUp=0;
 if(isNew)arr.push(id);
 if(kind==='fish'){
  if(isNew)newMuseumFish.add(id);
  const prevC=Number(m.fishCounts[id]||0),nextC=prevC+1;
  m.fishCounts[id]=nextC;
  if(fishStarLevel(nextC)>fishStarLevel(prevC))starUp=fishStarLevel(nextC);
  if(cm>0){
   const prev=Number(m.fishMax[id]||0);
   if(cm>prev){m.fishMax[id]=cm;if(!isNew)isRecord=true;}
  }
 }
 return {isNew,isRecord,starUp,count:kind==='fish'?m.fishCounts[id]:1,total:m.fish.length+m.relics.length};
}
function registerRelicShard(id,gain=1){
 const m=loadTownMuseum();
 const prev=Math.min(9,Number(m.relicShards[id]||0));
 const next=Math.min(9,prev+gain);
 m.relicShards[id]=next;
 return {prev,next,readyToAssemble:next>=9&&!m.relics.includes(id),completed:m.relics.includes(id)};
}
function museumFishKitchenBonus(mus){
 const m=mus||loadTownMuseum();
 let stars=0;
 for(const f of FISH_CATALOG)stars+=fishStarLevel(m.fishCounts?.[f.id]||0);
 return {stars,bonus:Math.min(.42,stars*.015)};
}
function relicPassiveBonuses(mus){
 const m=mus||loadTownMuseum();
 const out={forge:0,kitchen:0,atk:0,def:0,trade:0,rare:0,disc:0,westGold:0};
 for(const id of m.relics){
  const r=RELIC_CATALOG.find(x=>x.id===id);
  if(!r||!r.fx)continue;
  for(const [k,v] of Object.entries(r.fx))out[k]=(out[k]||0)+v;
 }
 return out;
}
function museumRelicForgeBonus(mus){
 const m=mus||loadTownMuseum();
 const fx=relicPassiveBonuses(m);
 return {count:m.relics.length,bonus:Math.min(.40,fx.forge),fx};
}
function checkNightlyFishKitchenSupply(){
 if(day<1||!kitchen)return;
 const w=ensureTownWings();
 if(w.fishSupplyDay===day)return;
 const mus=loadTownMuseum(),si=townVisualSeason();
 const seasonStars=FISH_CATALOG.filter(f=>f.season===si).reduce((mx,f)=>Math.max(mx,fishStarLevel(mus.fishCounts?.[f.id]||0)),0);
 const totalStars=museumFishKitchenBonus(mus).stars;
 if(seasonStars<2&&totalStars<4)return;
 w.fishSupplyDay=day;
 const tier=seasonStars>=3||totalStars>=8?3:2;
 kitchen.bag.push({k:'o',t:tier});
 addWorkshopFever('kitchen',20);
 toast('🐟 博物鮮魚直送（'+SEASONS[si].name+'魚圖鑑 2★+）！獲贈高階食材入廚房道具箱＋餐廳狂熱 +20%！');
}

function createDailyDigBoard(){
 const pool=['relic','relic','relic','relic','gold','gold','seed','chest','gold'];
 for(let i=pool.length-1;i>0;i--){const j=rnd(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}
 return pool.map(t=>({t,open:false,v:null}));
}

function rollDockMarket(){
 const opts=[1.25,1,0.8];
 return {local:opts[rnd(3)],harbor:opts[rnd(3)],imperial:opts[rnd(3)]};
}
function ensureTownWings(){
 const m=ensureWorkshopMomentum();
 if(!m.wings)m.wings=freshTownWings();
 const w=m.wings;
 if(day>0&&w.westDay!==day){w.westDay=day;w.westDigs=0;w.westFished=0;w.fishStreak=0;w.crossUsed=false;w.fishKingDone=false;w.digBoard=createDailyDigBoard();}
 if(!Array.isArray(w.digBoard)||w.digBoard.length!==9)w.digBoard=createDailyDigBoard();
 if(day>0&&w.eastDay!==day){w.eastDay=day;w.eastBought=[];w.barterDone=false;w.haggleDone=false;w.haggleDisc=0;w.haggleRound=0;w.hagglePatience=100;w.reqDone=false;w.dockMarket=rollDockMarket();}
 if(!w.dockMarket)w.dockMarket=rollDockMarket();
 if(w.haggleRound===undefined)w.haggleRound=w.haggleDone?3:0;
 if(w.hagglePatience===undefined)w.hagglePatience=w.haggleDone?0:100;
 if(day>0&&w.regularDay!==day){
  w.regularDay=day;w.regularGifted=[];w.regularQuestDone=[];w.tavernChatted=[];w.tavernDiceDone=false;w.tavernVipDone=false;
  if((w.regulars?.bard||0)>=3){addWorkshopFever('forge',15);addWorkshopFever('kitchen',15);}
 }
 if(!Array.isArray(w.tavernChatted))w.tavernChatted=[];
 return w;
}

function westFishingLimit(bonuses=landmarkBonuses()){return WEST_BASE_FISH_CASTS+bonuses.westFishingBonus;}
function hasExploredWestToday(){const w=ensureTownWings();return w.westDigs+w.westFished>0;}

function todayTavernRegulars(){
 const n=TOWN_REGULARS.length,count=5;
 const start=((Math.max(1,day)-1)*count+(Math.floor((runId||0)/1000)%n))%n;
 const list=[];
 for(let i=0;i<count;i++)list.push(TOWN_REGULARS[(start+i*3)%n]);
 // Ensure unique entries
 const seen=new Set();
 return list.filter(r=>{if(seen.has(r.id))return false;seen.add(r.id);return true;});
}

const TAVERN_DRINKS=[
 {id:'beer',icon:'🍺',name:'麥芽啤酒',cost:40},
 {id:'tea',icon:'🍵',name:'星露花茶',cost:55},
 {id:'wine',icon:'🍷',name:'秘釀果酒',cost:70}
];
function selectTavernGuest(regId){tavernSelectedId=regId;tavernLastDialogue='';renderTownWingModal();}
function tavernTownIntel(){
 const w=ensureTownWings(),mkt=w.dockMarket||{};
 const hot=TRADE_ROUTES.find(rt=>(mkt[rt.id]||1)>1);
 const si=townVisualSeason(),night=isSandboxNight();
 const rareF=FISH_CATALOG.find(f=>f.season===si&&f.night===night&&f.rarity>=1);
 if(hot&&Math.random()<.55)return '⛵ 情報：今天「'+hot.name+'」行情暢銷（×1.25），碼頭出航超賺！';
 if(rareF)return '🎣 情報：'+(night?'今晚':'今天白天')+'西側溪畔容易遇見「'+rareF.name+'」！';
 return '⚒ 情報：高連擊合成能快速充能狂熱條，別忘了常來領取寵物小禮物！';
}
function chatTavernRegular(regId){
 const w=ensureTownWings(),r=TOWN_REGULARS.find(x=>x.id===regId);
 if(!r)return false;
 if(w.tavernChatted.includes(regId)){toast('今天已經和 '+r.name+' 聊過天了！');return false;}
 w.tavernChatted.push(regId);
 const intel=tavernTownIntel();
 coins+=15;
 tavernLastDialogue='「'+r.quotes[0]+'」<br><em>'+intel+'（獲得小費 💰15）</em>';
 workshopToolSound('clean');
 if(typeof hapticPulse==='function')hapticPulse(10);
 renderTownWingModal();render();saveNow();
 return true;
}
function treatTavernRegular(regId,drinkId){
 const w=ensureTownWings(),lm=landmarkBonuses(),r=TOWN_REGULARS.find(x=>x.id===regId),dr=TAVERN_DRINKS.find(d=>d.id===drinkId);
 if(!r||!dr)return false;
 if(w.regularGifted.includes(regId)){toast('今天已經招待過 '+r.name+' 了！');return false;}
 if(!sandboxSession&&coins<dr.cost){toast('金幣不足 '+dr.cost+'。');return false;}
 if(!sandboxSession)coins-=dr.cost;
 w.regularGifted.push(regId);
 const fav=TAVERN_DRINKS[TOWN_REGULARS.indexOf(r)%TAVERN_DRINKS.length].id===drinkId;
 const cur=w.regulars[regId]||0,gain=(lm.eastHeartStep||1)+(fav?1:0);
 w.regulars[regId]=Math.min(5,cur+gain);
 if(fav){
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;
  tavernLastDialogue='✨「哇！'+dr.name+'正是我的最愛！」好感度 +'+gain+' ❤️（回贈 '+ELEMENTS[e].name+'花種）';
  if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('townWingBody'));
 }else{
  tavernLastDialogue=dr.icon+'「謝謝你的'+dr.name+'，真暖胃！」好感度 +'+gain+' ❤️';
 }
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse(fav?20:10);
 renderTownWingModal();render();saveNow();
 return true;
}
function playTavernDice(regId){
 const w=ensureTownWings(),r=TOWN_REGULARS.find(x=>x.id===regId);
 if(!r||w.tavernDiceDone){toast('今日酒館擲骰乾杯已完成，明天再來！');return false;}
 w.tavernDiceDone=true;
 const pRoll=1+rnd(6),gRoll=1+rnd(6);
 if(pRoll>gRoll){
  coins+=80;
  tavernLastDialogue='🎲 你擲出 <b>'+pRoll+'</b> vs '+r.name+' <b>'+gRoll+'</b>！乾杯大勝 💰+80！';
  workshopToolSound('upgrade');
 }else if(pRoll===gRoll){
  coins+=30;
  tavernLastDialogue='🎲 雙方同為 <b>'+pRoll+'</b> 點！平手乾杯 💰+30！';
  workshopToolSound('clean');
 }else{
  coins+=15;
  tavernLastDialogue='🎲 你擲出 <b>'+pRoll+'</b> vs '+r.name+' <b>'+gRoll+'</b>，笑著乾杯 💰+15！';
  workshopToolSound('clean');
 }
 if(typeof hapticPulse==='function')hapticPulse(15);
 renderTownWingModal();render();saveNow();
 return true;
}
function claimTavernVip(regId){
 const w=ensureTownWings(),r=TOWN_REGULARS.find(x=>x.id===regId);
 if(!sandboxSession||!r||(w.regulars[regId]||0)<5||w.tavernVipDone)return false;
 w.tavernVipDone=true;
 const bonus=Math.round(180*1.5);
 coins+=bonus;
 let gift='';
 if(typeof isForgeEnabled!=='function'||isForgeEnabled()){
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];
  bag.push({k:'ess',element:e});
  gift=ELEMENTS[e].name+'精華';
 }else{
  if(!kitchen)kitchen=freshKitchen();
  kitchen.bag.push({k:'spice',spice:'spicy'});
  gift='辛香調味包';
 }
 tavernLastDialogue=pxIcon('star')+' '+r.name+' 獻上 5 心秘傳委託謝禮：'+pxIcon('coin')+bonus+'＋'+gift+'！';
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse([18,35,24]);
 if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('townWingBody'));
 toast('🌟 領取 '+r.name+' 5心秘傳委託：💰'+bonus+'＋'+gift+'！');
 renderTownWingModal();render();saveNow();
 return true;
}

function setTavernTab(t){tavernTab=t;renderTownWingModal();}

function townWingBonuses(){
 if(day<1)return {forgeSale:0,kitchenSale:0,battleAtk:0,battleDef:0};
 const w=ensureTownWings(),reg=w.regulars||{},mus=loadTownMuseum();
 const fishK=museumFishKitchenBonus(mus).bonus;
 const rFx=relicPassiveBonuses(mus);
 let forgeSale=rFx.forge,kitchenSale=fishK+rFx.kitchen,battleAtk=rFx.atk,battleDef=rFx.def;
 for(const r of TOWN_REGULARS){
  const lv=reg[r.id]||0;
  if(lv<3)continue;
  const hi=lv>=5;
  if(r.stat==='forge')forgeSale+=(r.id==='thorin'?(hi?.10:.05):(hi?.08:.04));
  else if(r.stat==='kitchen')kitchenSale+=(r.id==='elena'?(hi?.10:.05):(hi?.08:.04));
  else if(r.stat==='dual'){const v=hi?.06:.03;forgeSale+=v;kitchenSale+=v;}
  else if(r.stat==='bard'&&hi){forgeSale+=.06;kitchenSale+=.06;}
  else if(r.stat==='atk')battleAtk+=(hi?.08:.04);
  else if(r.stat==='def')battleDef+=(hi?.08:.04);
 }
 return {forgeSale:Math.min(.60,forgeSale),kitchenSale:Math.min(.60,kitchenSale),battleAtk:Math.min(.32,battleAtk),battleDef:Math.min(.32,battleDef)};
}

let townZoneTransition=null;
function winterNightHorizonSVG(){
 return '<div class="tw-winter-night-sky" aria-hidden="true"><svg viewBox="0 0 360 88" preserveAspectRatio="none"><defs><linearGradient id="wnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1730"/><stop offset=".68" stop-color="#193055"/><stop offset="1" stop-color="#223b62" stop-opacity="0"/></linearGradient><linearGradient id="wnAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#45f0b8" stop-opacity="0"/><stop offset=".32" stop-color="#58ffc4" stop-opacity=".34"/><stop offset=".62" stop-color="#8b7dff" stop-opacity=".32"/><stop offset="1" stop-color="#45f0b8" stop-opacity="0"/></linearGradient></defs><rect width="360" height="88" fill="url(#wnSky)"/><path d="M10 38 Q95 8 180 26 T350 20 L350 50 Q260 36 180 48 T10 56 Z" fill="url(#wnAur)"/><circle cx="268" cy="22" r="10" fill="#e6f2ff" opacity=".92"/><circle cx="272" cy="19" r="9" fill="#102140"/><g fill="#eef6ff" opacity=".88"><circle cx="28" cy="14" r="1.2"/><circle cx="64" cy="24" r="1"/><circle cx="108" cy="12" r="1.3"/><circle cx="152" cy="20" r="1"/><circle cx="204" cy="13" r="1.2"/><circle cx="316" cy="16" r="1.3"/><circle cx="340" cy="26" r="1"/></g><path d="M0 78 L34 42 L68 62 L112 34 L156 58 L208 38 L254 60 L304 32 L344 54 L360 46 L360 88 L0 88 Z" fill="#2c4972"/><path d="M0 80 L34 44 L54 58 L38 56 L34 48 L18 68 Z M112 36 L136 52 L120 50 L112 41 L92 56 Z M208 40 L232 54 L216 52 L208 45 L188 58 Z M304 34 L330 50 L312 49 L304 40 L282 54 Z" fill="#8bb4dc" opacity=".55"/><path d="M0 82 L52 62 L106 74 L168 58 L224 72 L286 58 L360 74 L360 88 L0 88 Z" fill="#1f3557" opacity=".85"/></svg></div>';
}
function setTownZone(zone){
 if(!['west','center','east'].includes(zone))return;
 if(architect?.active&&zone!=='center'){toast('請先結束城鎮佈置模式，再前往左右道路區域。');return;}
 const map=$('townMap');
 townZoneTransition?.skipTransition();
 townZoneTransition=null;
 map?.classList.remove('is-zone-transitioning');
 if(townZone===zone)return;
 const changeZone=()=>{
  townZone=zone;
  renderTownWing();
  if(typeof syncAmbientSound==='function')syncAmbientSound();
 };
 const reduced=lowEffects||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(reduced||!map||typeof document.startViewTransition!=='function'){
  changeZone();
  return;
 }
 map.classList.add('is-zone-transitioning');
 const transition=document.startViewTransition(()=>{
  if(townZoneTransition!==transition)return;
  changeZone();
  const image=zone==='center'?null:$('townWingLayer').querySelector('.town-wing-bg');
  if(!image?.decode||image.complete)return;
  // Give an uncached map time to decode without holding up navigation indefinitely.
  let timeout;
  return Promise.race([
   image.decode().catch(()=>{}),
   new Promise(resolve=>{timeout=setTimeout(resolve,200);})
  ]).finally(()=>clearTimeout(timeout));
 });
 townZoneTransition=transition;
 const cleanup=()=>{
  if(townZoneTransition!==transition)return;
  townZoneTransition=null;
  map.classList.remove('is-zone-transitioning');
 };
 transition.ready.catch(()=>{});
 transition.finished.then(cleanup,cleanup);
}

function renderTownWing(){
 const layer=$('townWingLayer'),goW=$('townGoWest'),goE=$('townGoEast'),dots=$('townZoneDots');
 if(!layer||!goW||!goE||!dots)return;
 const enabled=expandedGameEnabled()&&day>0;
 const archBtn=$('townArchitectBtn');
 if(!enabled){layer.hidden=true;goW.hidden=true;goE.hidden=true;dots.hidden=true;townZone='center';if(archBtn)archBtn.disabled=false;return;}
 if(archBtn){archBtn.disabled=townZone!=='center';archBtn.title=townZone==='center'?'建築師':'建築師僅限中央主城鎮使用';}
 const si=townVisualSeason(),night=isSandboxNight(),mapIdx=si+(night?4:0);
 const w=ensureTownWings(),lm=landmarkBonuses(),mus=loadTownMuseum();
 const fishMax=westFishingLimit(lm),fishRemaining=Math.max(0,fishMax-w.westFished);
 const digsRemaining=Math.max(0,WEST_DAILY_DIGS-w.westDigs),westRemaining=fishRemaining+digsRemaining;
 const puzzleReady=RELIC_CATALOG.some(r=>(mus.relicShards?.[r.id]||0)>=9&&!mus.relics.includes(r.id));
 const shipReady=!!(w.shipment&&day>=w.shipment.returnDay);
 const visitors=todayTavernRegulars(),qIds=[visitors[0]?.id,visitors[2]?.id].filter(Boolean);
 const questReady=visitors.some(r=>qIds.includes(r.id)&&!w.regularQuestDone.includes(r.id)&&r.quest.check());
 const westDotBadge=puzzleReady?'<em>'+pxIcon('puzzle')+'拼圖</em>':westRemaining>0?'<em>'+westRemaining+'</em>':'';
 const eastDotBadge=shipReady?'<em>領取</em>':questReady?'<em>✦委託</em>':'';
 goW.hidden=townZone!=='center';
 goE.hidden=townZone!=='center';
 dots.hidden=false;
 dots.innerHTML=[['west',pxIcon('fishing')+' 西側營地'+westDotBadge],['center',pxIcon('town')+' 主城鎮'],['east',pxIcon('shop')+' 東側驛站'+eastDotBadge]].map(([z,lbl])=>'<button type="button" class="'+(townZone===z?'is-active':'')+'" onclick="setTownZone(\''+z+'\')">'+lbl+'</button>').join('');
 if(townZone==='center'){layer.hidden=true;layer.dataset.zone='center';return;}
 layer.hidden=false;
 layer.dataset.zone=townZone;
 layer.dataset.season=SEASONS[si].id;
 layer.dataset.time=night?'night':'day';
 const artSet=sandboxSession?TOWN_WING_SANDBOX_ART:TOWN_WING_ART,bgUrl=artSet[townZone+'_'+mapIdx]||artSet[townZone+'_'+si]||'';
 const winterSky=(si===3&&night)?winterNightHorizonSVG():'';
 const westLv=Math.min(3,Math.max(0,buildingLandmarkTier('west_camp')));
 const eastLv=Math.min(3,Math.max(0,buildingLandmarkTier('east_post')));
 if(townZone==='west'){
  const tierBadge=westLv>0?'<div class="tw-tier-banner">'+pxIcon('fishing')+' '+TOWN_LANDMARKS.west_camp.tierNames[westLv-1]+' '+'★'.repeat(westLv)+'</div>':'';
  const museumSprite=TOWN_WING_BUILDING_ART['west_camp_'+westLv]||TOWN_WING_BUILDING_ART.west_camp_0;
  layer.innerHTML='<img class="town-wing-bg" src="'+bgUrl+'" alt="西側星露溪畔營地" decoding="async">'
   +winterSky
   +tierBadge
   +'<div class="town-wing-fx is-west" aria-hidden="true">'
   +'<span class="tw-sunbeam b1"></span><span class="tw-sunbeam b2"></span>'
   +'<div class="wf-campfire"><span class="cf-flame"></span><span class="cf-flame f2"></span><i class="cf-smoke s1"></i><i class="cf-smoke s2"></i></div>'
   +'<div class="wf-leap-fish"><span class="lf-fish">'+pxIcon('fish')+'</span><span class="lf-ring"></span></div>'
   +'<span class="tw-night-halo is-pier"></span><span class="tw-night-halo is-camp"></span>'
   +'</div>'
   +'<button type="button" class="town-wing-spot" style="left:44%;top:17%;width:48%;height:23%" onclick="openTownWingModal(\'excavate\')"><span class="tw-plaque">'+pxIcon('pickaxe')+' 古物遺跡營地<small>3×3 探勘 · 剩 '+(sandboxSession?'∞':digsRemaining+'/'+WEST_DAILY_DIGS)+' 次</small></span></button>'
   +'<button type="button" class="town-wing-spot" style="left:17%;top:43%;width:38%;height:16%" onclick="openTownWingModal(\'fishing\')"><span class="tw-plaque">'+pxIcon('fishing')+' 星露釣魚棧橋<small>'+(night?pxIcon('moon')+' 夜間魚群':pxIcon('sun')+' 白天魚群')+' · 剩 '+(sandboxSession?'∞':fishRemaining+'/'+fishMax)+'</small></span></button>'
   +'<button type="button" class="town-wing-spot is-building" data-landmark-tier="'+westLv+'" style="left:45%;top:59%;width:48%;height:29%" onclick="openTownWingModal(\'museum\')"><img class="tw-building-sprite" src="'+museumSprite+'" alt="星露博物小屋" decoding="async"><span class="tw-plaque">'+pxIcon('landmark')+' 星露博物小屋<small>大工程 Lv '+westLv+'/3</small></span></button>'
   +'<button type="button" class="town-road-arrow is-east" onclick="setTownZone(\'center\')" aria-label="返回主城鎮"></button>';
 }else{
  const theme=activeCaravanTheme();
  const tierBadge=eastLv>0?'<div class="tw-tier-banner">'+pxIcon('shop')+' '+TOWN_LANDMARKS.east_post.tierNames[eastLv-1]+' '+'★'.repeat(eastLv)+'</div>':'';
  const postSprite=TOWN_WING_BUILDING_ART['east_post_'+eastLv]||TOWN_WING_BUILDING_ART.east_post_0;
  const bubbles=['🍻','🎵','💰'];
  const npcsHtml=visitors.slice(0,3).map((g,idx)=>g&&typeof TOWN_GUEST_ART!=='undefined'&&TOWN_GUEST_ART[g.guestId]?'<button type="button" class="es-guest-npc is-n'+(idx+1)+'" onclick="openTownWingModal(\'tavern\')" title="'+g.name+'（今日在店）"><span class="npc-bubble">'+bubbles[idx%bubbles.length]+'</span><span class="npc-body"><img src="'+TOWN_GUEST_ART[g.guestId]+'" alt="'+g.name+'" decoding="async"></span></button>':'').join('');
  layer.innerHTML='<img class="town-wing-bg" src="'+bgUrl+'" alt="東側旅商大道" decoding="async">'
   +winterSky
   +tierBadge
   +'<div class="town-wing-fx is-east" aria-hidden="true">'
   +'<span class="tw-sunbeam b1"></span>'
   +'<div class="es-windmill"><img class="wm-sails-img" src="'+TOWN_WING_ART.east_windmill_sails+'" alt="" decoding="async"></div>'
   +'<span class="es-stream-glint g1"></span><span class="es-stream-glint g2"></span>'
   +'<span class="tw-night-halo is-tavern"></span><span class="tw-night-halo is-dock"></span>'
   +'</div>'
   +npcsHtml
   +'<button type="button" class="town-wing-spot is-building" data-landmark-tier="'+eastLv+'" style="left:52%;top:13%;width:46%;height:29%" onclick="openTownWingModal(\'caravan\')"><img class="tw-building-sprite" src="'+postSprite+'" alt="皇家旅商驛站" decoding="async"><span class="tw-plaque">'+theme.icon+' '+theme.name+'<small>特賣＋以物易物 · Lv '+eastLv+'/3</small></span></button>'
   +'<button type="button" class="town-wing-spot" style="left:54%;top:43%;width:38%;height:20%" onclick="openTownWingModal(\'depot\')"><span class="tw-plaque">📦 跨城商隊碼頭<small>'+(shipReady?'✨ 商隊已返航！':w.shipment?'🚢 航行中':'投資賺翻倍')+'</small></span></button>'
   +'<button type="button" class="town-wing-spot" style="left:6%;top:61%;width:48%;height:27%" onclick="openTownWingModal(\'tavern\')"><span class="tw-plaque">🍺 旅人常客酒館<small>常客委託與好感度</small></span></button>'
   +'<button type="button" class="town-road-arrow is-west" onclick="setTownZone(\'center\')" aria-label="返回主城鎮"></button>';
 }
}

function stopFishGame(){
 if(fishGame.raf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(fishGame.raf);
 if(fishGame.biteTimer)clearTimeout(fishGame.biteTimer);
 if(fishGame.missTimer)clearTimeout(fishGame.missTimer);
 fishGame.active=false;fishGame.phase='idle';fishGame.biteReady=false;fishGame.holding=false;fishGame.isKing=false;fishGame.raf=0;fishGame.biteTimer=0;fishGame.missTimer=0;
}

function resetTownWingSession(){
 townZoneTransition?.skipTransition();townZoneTransition=null;
 $('townMap').classList.remove('is-zone-transitioning');
 townZone='center';townWingModalMode=null;lastFishBanner=null;
 newMuseumFish.clear();
 fishBait='worm';digTool='pick';museumTab='fish';tavernTab='today';
 stopFishGame();closeMuseumInspect();$('townWingP').style.display='none';
}

function openTownWingModal(mode){
 if(day<1)return;
 stopFishGame();
 townWingModalMode=mode;
 renderTownWingModal();
 $('townWingP').style.display='flex';
 if(typeof syncAmbientSound==='function')syncAmbientSound();
}
function closeTownWingModal(){
 stopFishGame();
 $('townWingP').style.display='none';
 townWingModalMode=null;
 if(typeof syncAmbientSound==='function')syncAmbientSound();
}

function setFishBait(id){fishBait=id;renderTownWingModal();}
function setDigTool(id){digTool=id;renderTownWingModal();}

function pickFishingCandidate(quickOnly=false){
 const w=ensureTownWings(),lm=landmarkBonuses(),rFx=relicPassiveBonuses(),pb=typeof petBonuses==='function'?petBonuses():{fishRare:0};
 const si=townVisualSeason(),night=isSandboxNight();
 const isEternalWinter=typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter';
 const anyTime=isEternalWinter||(typeof activeRunScope==='function'&&activeRunScope()!=='both');
 const pool=FISH_CATALOG.filter(f=>(isEternalWinter||f.season===si)&&(anyTime||f.night===night));
 if(quickOnly){
  const commons=pool.filter(f=>f.rarity===0);
  const list=commons.length?commons:pool;
  return list[rnd(list.length)]||FISH_CATALOG[0];
 }
 const baitBonus=fishBait==='star'?.28:0;
 const roll=Math.random()+lm.westRareBonus*.35+baitBonus+(w.fishStreak||0)*.04+(rFx.rare||0)+(pb.fishRare||0);
 const targetR=roll>.92?2:roll>.56?1:0;
 const cands=pool.filter(f=>f.rarity===targetR);
 const list=cands.length?cands:pool;
 return list[rnd(list.length)]||FISH_CATALOG[0];
}

function setFishHolding(holding){
 if(!fishGame.active||fishGame.phase!=='reel')return;
 fishGame.holding=!!holding;
 const btn=document.querySelector('#townWingBody .fish-hold-btn');
 if(btn)btn.classList.toggle('is-holding',fishGame.holding);
}

function stepFishingFrame(dtMs){
 if(!fishGame.active||fishGame.phase!=='reel')return 'idle';
 const dt=Math.max(1,Math.min(50,dtMs))/1000;
 const r=fishGame.targetFish?.rarity||0;
 fishGame.barVel+=(fishGame.holding?260:-115)*dt;
 fishGame.barVel=Math.max(-95,Math.min(115,fishGame.barVel));
 fishGame.barPos+=fishGame.barVel*dt;
 const maxBar=100-fishGame.barSize;
 if(fishGame.barPos<=0){fishGame.barPos=0;if(fishGame.barVel<0)fishGame.barVel=0;}
 if(fishGame.barPos>=maxBar){fishGame.barPos=maxBar;if(fishGame.barVel>0)fishGame.barVel=0;}
 fishGame.fishTimer-=dtMs;
 if(fishGame.fishTimer<=0){
  fishGame.fishDir=Math.random()<.5?-1:1;
  fishGame.fishTimer=fishGame.isKing?1500+rnd(701):r===0?1900+rnd(600):r===1?1400+rnd(600):1100+rnd(700);
  if(fishGame.isKing&&Math.random()<.55)fishGame.dashLeft=320;
  else if(!fishGame.isKing&&r>=2&&Math.random()<.55)fishGame.dashLeft=450;
 }
 let spd=fishGame.isKing?42:r===0?18:r===1?33:48;
 if(fishGame.dashLeft>0){fishGame.dashLeft=Math.max(0,fishGame.dashLeft-dtMs);spd*=fishGame.isKing?1.35:1.7;}
 fishGame.fishPos+=fishGame.fishDir*spd*dt;
 if(fishGame.fishPos<=4){fishGame.fishPos=4;fishGame.fishDir=1;}
 if(fishGame.fishPos>=96){fishGame.fishPos=96;fishGame.fishDir=-1;}
 const inZone=fishGame.fishPos>=fishGame.barPos&&fishGame.fishPos<=fishGame.barPos+fishGame.barSize;
 fishGame.totalMs+=dtMs;
 if(inZone){fishGame.inZoneMs+=dtMs;fishGame.progress=Math.min(100,fishGame.progress+(fishGame.isKing?25:24)*dt);}
 else{fishGame.progress=Math.max(0,fishGame.progress-(fishGame.isKing?12:18)*dt);}
 if(fishGame.chestActive){
  fishGame.chestTimer-=dtMs;
  if(fishGame.chestPos>=fishGame.barPos&&fishGame.chestPos<=fishGame.barPos+fishGame.barSize)fishGame.chestHoldMs+=dtMs;
  if(fishGame.chestTimer<=0)fishGame.chestActive=false;
 }
 const barEl=document.querySelector('#townWingBody .fish-reel-zone'),fishEl=document.querySelector('#townWingBody .fish-reel-fish'),progEl=document.querySelector('#townWingBody .fish-progress-fill'),chestEl=document.querySelector('#townWingBody .fish-reel-chest'),chestFill=document.querySelector('#townWingBody .fish-chest-fill');
 if(barEl){barEl.style.left=fishGame.barPos.toFixed(1)+'%';barEl.style.width=fishGame.barSize.toFixed(1)+'%';barEl.classList.toggle('is-catching',inZone);}
 if(fishEl){fishEl.style.left=fishGame.fishPos.toFixed(1)+'%';fishEl.classList.toggle('is-dashing',fishGame.dashLeft>0);}
 if(progEl){progEl.style.width=fishGame.progress.toFixed(1)+'%';progEl.classList.toggle('is-low',fishGame.progress<25);}
 if(chestEl)chestEl.classList.toggle('is-gone',!fishGame.chestActive&&fishGame.chestHoldMs<900);
 if(chestFill)chestFill.style.width=Math.min(100,Math.round(fishGame.chestHoldMs/900*100))+'%';
 if(fishGame.progress>=100){
  const cov=fishGame.totalMs>0?fishGame.inZoneMs/fishGame.totalMs:0;
  const quality=cov>=.82?'perfect':cov>=.55?'good':'normal';
  const hitChest=fishGame.chestHoldMs>=900;
  const caughtFish=fishGame.targetFish;
  const impact=fishGame.fishPos;
  const wasKing=!!fishGame.isKing;
  stopFishGame();
  doWestFish(quality,hitChest,impact,false,caughtFish,wasKing);
  return 'caught';
 }
 if(fishGame.progress<=0){
  stopFishGame();
  const w=ensureTownWings(),bait=FISH_BAITS.find(b=>b.id===fishBait)||FISH_BAITS[0];
  if(!sandboxSession){if(bait.cost>0&&coins>=bait.cost)coins-=bait.cost;w.westFished=(w.westFished||0)+1;w.fishStreak=0;}
  toast('💥 魚線斷了！魚兒逃走了…');
  renderTownWingModal();renderTownWing();render();saveNow();
  return 'snapped';
 }
 return 'reeling';
}

function startFishingPhaseB(){
 if(!fishGame.active)return;
 if(fishGame.biteTimer)clearTimeout(fishGame.biteTimer);
 if(fishGame.missTimer)clearTimeout(fishGame.missTimer);
 fishGame.biteTimer=0;fishGame.missTimer=0;fishGame.biteReady=false;
 fishGame.phase='reel';
 const r=fishGame.targetFish?.rarity||0;
 fishGame.barSize=fishGame.isKing?(fishBait==='star'?25:22):(r===0?28:r===1?22:17)+(fishBait==='star'?4:0);
 fishGame.barPos=Math.max(0,Math.min(100-fishGame.barSize,50-fishGame.barSize/2));
 fishGame.barVel=0;fishGame.fishPos=50;fishGame.fishDir=Math.random()<.5?-1:1;fishGame.fishTimer=900;fishGame.dashLeft=0;
 fishGame.progress=fishGame.isKing?35:28;fishGame.inZoneMs=0;fishGame.totalMs=0;
 fishGame.chestActive=fishBait==='magnet'||Math.random()<.25;
 fishGame.chestPos=18+rnd(64);fishGame.chestTimer=2200;fishGame.chestHoldMs=0;
 fishGame.lastTs=0;
 renderTownWingModal();
 if(typeof requestAnimationFrame==='function'){
  const step=ts=>{
   if(!fishGame.active||fishGame.phase!=='reel')return;
   const dt=fishGame.lastTs?Math.min(48,ts-fishGame.lastTs):16;
   fishGame.lastTs=ts;
   const res=stepFishingFrame(dt);
   if(res==='reeling')fishGame.raf=requestAnimationFrame(step);
  };
  fishGame.raf=requestAnimationFrame(step);
 }
}

function startFishKingChallenge(){
 const w=ensureTownWings();
 if(!sandboxSession||w.fishKingDone)return false;
 stopFishGame();
 const si=townVisualSeason(),night=isSandboxNight();
 const kingPool=FISH_CATALOG.filter(f=>f.season===si&&f.rarity===2);
 const kingFish=kingPool.find(f=>f.night===night)||kingPool[0]||FISH_CATALOG.find(f=>f.rarity===2)||FISH_CATALOG[0];
 fishGame.active=true;fishGame.phase='bite';fishGame.biteReady=false;fishGame.isKing=true;
 fishGame.targetFish=kingFish;
 renderTownWingModal();
 const waitMs=900+rnd(900);
 fishGame.biteTimer=setTimeout(()=>{
  if(!fishGame.active||fishGame.phase!=='bite')return;
  fishGame.biteReady=true;
  if(typeof hapticPulse==='function')hapticPulse([30,35,30]);
  workshopToolSound('clean');
  renderTownWingModal();
  fishGame.missTimer=setTimeout(()=>{
   if(!fishGame.active||fishGame.phase!=='bite')return;
   stopFishGame();
   toast('👑 魚王太狡猾，錯過咬鉤時機！（今日可再挑戰）');
   renderTownWingModal();
  },1000);
 },waitMs);
 return true;
}

function startFishingCast(){
 const w=ensureTownWings();
 if(!sandboxSession&&w.westFished>=westFishingLimit()){toast('今日釣魚次數已用完。');return;}
 const bait=FISH_BAITS.find(b=>b.id===fishBait)||FISH_BAITS[0];
 if(!sandboxSession&&bait.cost>0&&coins<bait.cost){toast('金幣不足 '+bait.cost+'，無法使用「'+bait.name+'」。');return;}
 stopFishGame();
 if(!sandboxSession){
  fishGame.active=true;fishGame.phase='classic';fishGame.pos=10;fishGame.dir=1;fishGame.lastTs=0;
  fishGame.chestPos=Math.random()<.5?24:76;
  fishGame.speed=0.125+Math.min(0.045,(w.fishStreak||0)*0.008);
  renderTownWingModal();
  if(typeof requestAnimationFrame==='function'){
   const step=ts=>{
    if(!fishGame.active||fishGame.phase!=='classic')return;
    const dt=fishGame.lastTs?Math.min(48,ts-fishGame.lastTs):16;
    fishGame.lastTs=ts;
    fishGame.pos+=fishGame.dir*dt*fishGame.speed;
    if(fishGame.pos>=96){fishGame.pos=96;fishGame.dir=-1;}
    if(fishGame.pos<=4){fishGame.pos=4;fishGame.dir=1;}
    const bob=document.querySelector('#townWingBody .fish-bobber');
    if(bob)bob.style.left=fishGame.pos.toFixed(1)+'%';
    fishGame.raf=requestAnimationFrame(step);
   };
   fishGame.raf=requestAnimationFrame(step);
  }
  return;
 }
 fishGame.active=true;fishGame.phase='bite';fishGame.biteReady=false;
 fishGame.targetFish=pickFishingCandidate(false);
 renderTownWingModal();
 const waitMs=1100+rnd(1300);
 fishGame.biteTimer=setTimeout(()=>{
  if(!fishGame.active||fishGame.phase!=='bite')return;
  fishGame.biteReady=true;
  if(typeof hapticPulse==='function')hapticPulse([25,30,25]);
  workshopToolSound('clean');
  renderTownWingModal();
  fishGame.missTimer=setTimeout(()=>{
   if(!fishGame.active||fishGame.phase!=='bite')return;
   stopFishGame();
   toast('🐟 錯過咬鉤時機，魚兒脫鉤了！（未消耗魚餌與次數）');
   renderTownWingModal();
  },1100);
 },waitMs);
}

function pullFishingLine(){
 if(!fishGame.active)return;
 if(fishGame.phase==='classic'){
  const p=fishGame.pos,chestPos=fishGame.chestPos;
  stopFishGame();
  const perfW=fishBait==='star'?12:8.5,goodW=fishBait==='star'?27:22;
  const hitChest=fishBait==='magnet'&&Math.abs(p-chestPos)<=9;
  const quality=Math.abs(p-50)<=perfW?'perfect':Math.abs(p-50)<=goodW?'good':'normal';
  doWestFish(quality,hitChest,p,false);
  return;
 }
 if(fishGame.phase!=='bite')return;
 if(!fishGame.biteReady){
  stopFishGame();
  toast('😅 太早拉竿了，魚還沒咬鉤！（未消耗魚餌與次數）');
  renderTownWingModal();
  return;
 }
 startFishingPhaseB();
}

function doQuickFish(){
 doWestFish('normal',false,50,true);
}

function doWestFish(quality='normal',hitChest=false,impact=50,quickOnly=false,forcedFish=null,wasKing=false){
 const w=ensureTownWings(),lm=landmarkBonuses();
 if(!sandboxSession&&w.westFished>=westFishingLimit(lm)){toast('今日釣魚次數已用完。');return;}
 const bait=FISH_BAITS.find(b=>b.id===fishBait)||FISH_BAITS[0];
 if(!wasKing&&!quickOnly&&!sandboxSession&&bait.cost>0){
  if(coins<bait.cost){toast('金幣不足 '+bait.cost+'，已改用免費蚯蚓。');fishBait='worm';}
  else coins-=bait.cost;
 }
 if(!wasKing)w.westFished=(w.westFished||0)+1;
 if(!quickOnly&&(quality==='perfect'||quality==='good'))w.fishStreak=Math.min(5,(w.fishStreak||0)+1);
 else if(!quickOnly)w.fishStreak=0;
 const streakMult=quickOnly?1:1+(w.fishStreak||0)*0.1;
 const rFx=relicPassiveBonuses();
 const fish=forcedFish||pickFishingCandidate(quickOnly);
 const baseCm=22+fish.rarity*28;
 const cm=Math.round(baseCm+rnd(26)+(quality==='perfect'?18:quality==='good'?8:0)+(wasKing?24:0));
 const qMult=quickOnly?1:quality==='perfect'?1.4:quality==='good'?1.15:1;
 let reward=Math.round(fish.gold*lm.westRewardMult*(1+(rFx.westGold||0))*qMult*streakMult);
 if(wasKing){w.fishKingDone=true;reward+=420;}
 coins+=reward;
 const reg=registerMuseumItem('fish',fish.id,cm);
 let extra='';
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 if(wasKing){
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;
  if(kitchenOn){if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'o',t:3});}
  extra='👑 魚王大賞（💰+420＋'+ELEMENTS[e].name+'花種＋特級鮮魚）';
 }else if(!quickOnly&&hitChest){
  const cg=110+rnd(60);coins+=cg;
  if(forgeOn){bag.push({k:'u'});extra='🎁 磁力撈獲漂流寶箱（💰'+cg+'＋礦石升級）';}
  else{if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'u'});extra='🎁 磁力撈獲漂流寶箱（💰'+cg+'＋精選食材券）';}
 }else if(!quickOnly&&(quality==='perfect'||fish.rarity>=2||Math.random()<.22)){
  if(forgeOn&&(!kitchenOn||Math.random()<.5)){const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;extra='＋1 顆'+ELEMENTS[e].name+'花種';}
  else if(kitchenOn){if(!kitchen)kitchen=freshKitchen();kitchen.bag.push({k:'o',t:Math.min(3,1+fish.rarity)});extra='＋高階鮮魚食材入廚房';}
 }
 const qTag=wasKing?'👑 制霸季節魚王！':quickOnly?'⚡ 快速起竿：':quality==='perfect'?'🌟 完美起竿！':quality==='good'?'✨ 漂亮起竿！':'🎣 成功起竿！';
 lastFishBanner={id:fish.id,icon:fish.icon,name:fish.name,cm,qTag,reward,isNew:reg.isNew,isRecord:reg.isRecord,extra,rarity:fish.rarity,streak:w.fishStreak||0};
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse(wasKing||quality==='perfect'?[18,35,24]:20);
 if((wasKing||quality==='perfect')&&typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('townWingBody'));
 toast(qTag+'「'+fish.name+'」'+cm+'cm · 💰'+reward+(reg.isNew?'（✨ 博物館新登錄！）':reg.isRecord?'（👑 刷新最長紀錄！）':'')+(extra?' · '+extra:''));
 renderTownWingModal({perfectCatch:quality==='perfect'?impact:null,newCatch:reg.isNew});renderTownWing();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

function ruinNeighborRelics(board,idx){
 const r=Math.floor(idx/3),c=idx%3,dirs=[[-1,0],[1,0],[0,-1],[0,1]];
 let count=0;
 for(const [dr,dc] of dirs){
  const nr=r+dr,nc=c+dc;
  if(nr>=0&&nr<3&&nc>=0&&nc<3){
   const cell=board[nr*3+nc];
   if(cell&&!cell.open&&(cell.t==='relic'||cell.t==='chest'))count++;
  }
 }
 return count;
}

function openOneRuinCell(w,lm,idx,silent=false){
 const cell=w.digBoard?.[idx];
 if(!cell||cell.open)return null;
 cell.open=true;
 if(cell.t==='relic'){
  const mNow=loadTownMuseum();
  const unfinished=RELIC_CATALOG.filter(r=>(mNow.relicShards?.[r.id]||0)<9);
  const pool=unfinished.length?unfinished:RELIC_CATALOG;
  const roll=Math.random()+lm.westRareBonus*.38;
  const targetR=roll>.90?2:roll>.52?1:0;
  const cands=pool.filter(r=>r.rarity===targetR);
  const relic=(cands.length?cands:pool)[rnd((cands.length?cands:pool).length)];
  const reward=Math.round(relic.gold*lm.westRewardMult);
  coins+=reward;
  const shardGain=sandboxSession?3:(Math.random()<.35?2:1);
  const sh=registerRelicShard(relic.id,shardGain);
  cell.v={relicId:relic.id,icon:relic.icon,label:relic.name,sub:sh.readyToAssemble?'🧩 9/9 可拼圖！':'碎片 '+sh.next+'/9 · 💰'+reward};
  if(!silent)toast('🏺 挖出「'+relic.name+'」碎片 +'+shardGain+'（'+sh.next+'/9）· 💰'+reward+(sh.readyToAssemble?' · ✨ 碎片齊全！快到博物小屋拼圖修復！':''));
  return {kind:'relic',name:relic.name,reward};
 }else if(cell.t==='seed'){
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];
  seedStock[e]=(seedStock[e]||0)+1;
  cell.v={icon:'🌱',label:ELEMENTS[e].name+'花種',sub:'入溫室庫存'};
  if(!silent)toast('🌱 遺跡石縫裡找到 1 顆「'+ELEMENTS[e].name+'花種」！');
  return {kind:'seed',name:ELEMENTS[e].name+'花種',reward:0};
 }else if(cell.t==='chest'){
  const g=Math.round((110+rnd(60))*lm.westRewardMult);
  coins+=g;bag.push({k:'u'});
  cell.v={icon:'🎁',label:'古代寶匣',sub:'💰'+g+'＋升級'};
  if(!silent)toast('🎁 挖到古代寶匣！獲得 💰'+g+'＋礦石升級道具！');
  return {kind:'chest',name:'古代寶匣',reward:g};
 }else{
  const g=Math.round((45+rnd(45))*lm.westRewardMult);
  coins+=g;
  cell.v={icon:'🪙',label:'古幣堆',sub:'💰'+g};
  if(!silent)toast('🪙 挖出埋藏古幣 💰'+g+'！');
  return {kind:'gold',name:'古幣堆',reward:g};
 }
}

function digRuinCell(idx){
 const w=ensureTownWings(),lm=landmarkBonuses();
 const cell=w.digBoard?.[idx];
 if(!cell||cell.open)return;
 if(!sandboxSession&&w.westDigs>=WEST_DAILY_DIGS){toast('今日 '+WEST_DAILY_DIGS+' 次挖掘機會已用完。');return;}
 const digReveal=[],crossDig=digTool==='cross';
 if(crossDig){
  if(!sandboxSession&&w.crossUsed){toast('今日震波十字鏟已使用過，請改用精準小鋤。');digTool='pick';renderTownWingModal();return;}
  if(!sandboxSession&&coins<WEST_CROSS_SHOVEL_COST){toast('金幣不足 '+WEST_CROSS_SHOVEL_COST+'，無法啟動震波十字鏟。');return;}
  if(!sandboxSession){coins-=WEST_CROSS_SHOVEL_COST;w.crossUsed=true;}
  w.westDigs++;
  const r=Math.floor(idx/3),c=idx%3,targets=[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]];
  const hits=[];
  for(const [nr,nc] of targets){
   if(nr>=0&&nr<3&&nc>=0&&nc<3){
    const target=nr*3+nc,res=openOneRuinCell(w,lm,target,true);
    if(res){hits.push(res);digReveal.push(target);}
   }
  }
  digTool='pick';
  const totG=hits.reduce((s,h)=>s+h.reward,0),relN=hits.filter(h=>h.kind==='relic').length;
  toast('💣 震波十字鏟發掘 '+hits.length+' 格！出土 '+relN+' 件古物 · 獲得 💰'+totG+'！');
 }else{
  w.westDigs++;
  openOneRuinCell(w,lm,idx,false);
  digReveal.push(idx);
 }
 if(w.digBoard.every(c=>c.open)){coins+=180;toast('🏆 今日 3×3 遺跡全數發掘完畢！獲得考古清場獎勵 +180💰！');}
 workshopToolSound('upgrade');
 renderTownWingModal({digReveal,crossDig});renderTownWing();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

// Keep backward-compatible doWestExcavate for tests & quick-dig
function doWestExcavate(){
 const w=ensureTownWings();
 const idx=w.digBoard.findIndex(c=>!c.open);
 if(idx>=0){digTool='pick';digRuinCell(idx);return;}
 toast('今日 3×3 遺跡已全數發掘完畢，明天會發現全新遺跡！');
}

function doCaravanHaggle(action='mild'){
 const w=ensureTownWings();
 if(!sandboxSession){
  if(w.haggleDone){toast('今日已經和旅商議價過了！');return false;}
  w.haggleDone=true;
  if(Math.random()<.68){
   w.haggleDisc=.15;
   workshopToolSound('upgrade');
   toast('🤝 殺價成功！旅商爽快給予今日全場額外 -15% 折扣！');
  }else{
   w.haggleDisc=0;
   toast('😅 旅商笑著搖頭：「這已經是成本價啦！」（明天再試試手氣）');
  }
  renderTownWingModal();saveNow();return true;
 }
 if(action==='lock'){
  w.haggleDone=true;
  workshopToolSound('clean');
  toast('🤝 見好就收！鎖定今日全場額外 -'+Math.round((w.haggleDisc||0)*100)+'% 折扣！');
  renderTownWingModal();saveNow();return true;
 }
 w.haggleRound=(w.haggleRound||0)+1;
 const bold=action==='bold',chance=bold?.55:.90,gain=bold?.14:.06,pOk=bold?40:20,pFail=bold?55:30;
 if(Math.random()<chance){
  w.haggleDisc=Math.min(.30,Math.round(((w.haggleDisc||0)+gain)*100)/100);
  w.hagglePatience=Math.max(0,(w.hagglePatience??100)-pOk);
  workshopToolSound('upgrade');
  if(typeof hapticPulse==='function')hapticPulse(15);
  if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('townWingBody'));
  toast('🤝 議價成功！目前折扣 -'+Math.round(w.haggleDisc*100)+'%');
 }else{
  w.hagglePatience=Math.max(0,(w.hagglePatience??100)-pFail);
  toast('😅 旅商皺起眉頭，耐心下降了！');
 }
 if(w.hagglePatience<=0){
  w.haggleDisc=0;w.haggleDone=true;
  toast('💢 旅商失去耐心，今日議價破局（折扣歸零）！');
 }else if(w.haggleRound>=3||w.haggleDisc>=.30){
  w.haggleDone=true;
  toast('✨ 三輪議價完成！今日全場額外 -'+Math.round(w.haggleDisc*100)+'% 折扣生效中！');
 }
 renderTownWingModal();saveNow();
 return true;
}

function dailyCaravanRequisition(){
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 const opts=[];
 const seedKey=ELEMENT_IDS[(Math.max(1,day)-1)%ELEMENT_IDS.length];
 if(forgeOn)opts.push({id:'seed',label:'🌱 1 顆'+ELEMENTS[seedKey].name+'花種',desc:'換取 💰180＋元素精華',check:()=>(seedStock[seedKey]||0)>=1,consume:()=>{seedStock[seedKey]--;},reward:()=>{coins+=180;const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];bag.push({k:'ess',element:e});return '💰180＋'+ELEMENTS[e].name+'精華';}});
 if(forgeOn)opts.push({id:'forge_bag',label:'⚒ 1 件冶煉道具箱物資',desc:'換取 💰190＋雙工坊狂熱 +35%',check:()=>bag.length>=1,consume:()=>{bag.pop();},reward:()=>{coins+=190;addWorkshopFever('forge',35);if(kitchenOn)addWorkshopFever('kitchen',35);return '💰190＋雙狂熱 +35%';}});
 if(kitchenOn)opts.push({id:'kitchen_bag',label:'🍲 1 件廚房道具箱物資',desc:'換取 💰200＋雙工坊狂熱 +35%',check:()=>!!(kitchen&&kitchen.bag.length>=1),consume:()=>{kitchen.bag.pop();},reward:()=>{coins+=200;if(forgeOn)addWorkshopFever('forge',35);addWorkshopFever('kitchen',35);return '💰200＋雙狂熱 +35%';}});
 if(!opts.length)opts.push({id:'gold_order',label:'📜 商隊急件委託（免費登記）',desc:'換取 💰160',check:()=>true,consume:()=>{},reward:()=>{coins+=160;return '💰160';}});
 return opts[(Math.max(1,day)-1)%opts.length];
}

function fulfillCaravanRequisition(){
 const w=ensureTownWings();
 if(w.reqDone){toast('今日急需徵購單已完成！');return false;}
 const req=dailyCaravanRequisition();
 if(!req.check()){toast('目前尚未持有「'+req.label+'」。');return false;}
 req.consume();
 w.reqDone=true;
 const rewardTxt=req.reward();
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse(20);
 toast('📜 完成旅商急需徵購！獲得 '+rewardTxt+'！');
 renderTownWingModal();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function activeCaravanTheme(){
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 const themes=CARAVAN_THEMES.filter(t=>{
  if(!kitchenOn&&t.id==='spice')return false;
  if(!forgeOn&&(t.id==='dwarf'||t.id==='elf'))return false;
  return true;
 });
 const list=themes.length?themes:CARAVAN_THEMES;
 return list[(Math.max(1,day)-1)%list.length];
}
function caravanVisibleItems(theme,extra=0){
 const forgeOn=typeof isForgeEnabled!=='function'||isForgeEnabled();
 const kitchenOn=typeof isKitchenEnabled!=='function'||isKitchenEnabled();
 return theme.items.filter(it=>{
  if(!kitchenOn&&['spice_pack','fresh_ice','kitchen_fever','spice_rare','royal_prep'].includes(it.id))return false;
  if(!forgeOn&&['forge_upg','forge_blizz','forge_fever','dwarf_diamond','seed_pack','ess_bottle','elf_bundle','royal_burn','royal_upg'].includes(it.id))return false;
  return true;
 }).slice(0,3+extra);
}

function buyCaravanItem(itemId){
 const w=ensureTownWings(),lm=landmarkBonuses(),theme=activeCaravanTheme();
 const items=caravanVisibleItems(theme,lm.eastExtraSlots||0);
 const it=items.find(x=>x.id===itemId);
 if(!it||w.eastBought.includes(itemId))return;
 const totalDisc=Math.min(.50,(lm.eastDiscount||0)+(w.haggleDisc||0)+(relicPassiveBonuses().disc||0));
 const price=Math.max(10,Math.round(it.cost*(1-totalDisc)));
 if(!sandboxSession&&coins<price){toast('金幣不足 '+price+'。');return;}
 if(!sandboxSession)coins-=price;
 w.eastBought.push(itemId);
 it.grant();
 workshopToolSound('upgrade');
 if(typeof spawnPixelSparkleBurst==='function')spawnPixelSparkleBurst($('townWingBody'));
 toast(it.icon+' 已購入旅商特產「'+it.name+'」！');
 renderTownWingModal();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

function doCaravanBarter(){
 const w=ensureTownWings();
 if(!sandboxSession&&w.barterDone){toast('今日已經完成以物易物，明天商隊會帶來新貨！');return;}
 let sourceLabel='';
 if(bag.length>0){const removed=bag.pop();sourceLabel='冶煉道具箱物資';}
 else if(kitchen&&kitchen.bag.length>0){kitchen.bag.pop();sourceLabel='廚房道具箱物資';}
 else{
  const seedKey=ELEMENT_IDS.find(e=>(seedStock[e]||0)>0);
  if(seedKey){seedStock[seedKey]--;sourceLabel=ELEMENTS[seedKey].name+'花種';}
 }
 if(!sourceLabel){toast('道具箱與溫室種子目前為空，沒有可交換的多餘物資。');return;}
 w.barterDone=true;
 const goldGain=140+rnd(60);
 coins+=goldGain;
 if(typeof isForgeEnabled==='function'&&!isForgeEnabled()){
  if(!kitchen)kitchen=freshKitchen();
  const sp=['spicy','herb','milk'][rnd(3)];
  kitchen.bag.push({k:'spice',spice:sp});
  addWorkshopFever('kitchen',30);
  workshopToolSound('upgrade');
  toast('🤝 以「'+sourceLabel+'」完成旅商交換！獲得 💰'+goldGain+'＋'+KITCHEN_SPICES[sp].name+'調味包＋餐廳狂熱 +30%！');
 }else{
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];
  bag.push({k:'ess',element:e});
  addWorkshopFever('forge',30);if(typeof isKitchenEnabled!=='function'||isKitchenEnabled())addWorkshopFever('kitchen',30);
  workshopToolSound('upgrade');
  toast('🤝 以「'+sourceLabel+'」完成旅商交換！獲得 💰'+goldGain+'＋'+ELEMENTS[e].name+'精華＋狂熱 +30%！');
 }
 renderTownWingModal();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

function regularGiftCost(r,lv){
 const base=(r?.giftCost||100)+70;
 return Math.round(base*(1+Math.max(0,lv||0)*0.55)/10)*10;
}

function giftTownRegular(regId){
 const w=ensureTownWings(),lm=landmarkBonuses(),r=TOWN_REGULARS.find(x=>x.id===regId);
 if(!r)return;
 const visiting=todayTavernRegulars().some(x=>x.id===regId);
 if(!visiting){toast(r.name+' 今日不在酒館，改天再來招待吧！');return;}
 const cur=w.regulars[regId]||0;
 if(cur>=5){toast(r.name+' 好感度已達滿心！');return;}
 if(w.regularGifted.includes(regId)){toast('今天已經招待過 '+r.name+' 了，明天再來吧！');return;}
 const cost=regularGiftCost(r,cur);
 if(!sandboxSession&&coins<cost){toast('金幣不足 '+cost+'，無法招待 '+r.name+'。');return;}
 if(!sandboxSession)coins-=cost;
 w.regularGifted.push(regId);
 w.regulars[regId]=Math.min(5,cur+(lm.eastHeartStep||1));
 const qIdx=w.regulars[regId]>=5?2:w.regulars[regId]>=3?1:0;
 workshopToolSound('upgrade');
 toast(r.icon+' '+r.name+' 好感度升至 ❤️'+w.regulars[regId]+'/5：「'+r.quotes[qIdx]+'」');
 renderTownWingModal();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

function claimRegularQuest(regId){
 const w=ensureTownWings(),lm=landmarkBonuses(),r=TOWN_REGULARS.find(x=>x.id===regId);
 if(!r||!r.quest||w.regularQuestDone.includes(regId))return;
 if(!r.quest.check()){toast('尚未達成「'+r.name+'」的今日委託條件！');return;}
 w.regularQuestDone.push(regId);
 const cur=w.regulars[regId]||0;
 w.regulars[regId]=Math.min(5,cur+(lm.eastHeartStep||1));
 coins+=r.quest.rewardGold;
 workshopToolSound('upgrade');
 toast('🌟 完成 '+r.name+' 今日委託！免費提升好感至 ❤️'+w.regulars[regId]+'/5 並獲得謝禮 💰'+r.quest.rewardGold+'！');
 renderTownWingModal();render();if($('townP').style.display==='flex')renderTown();saveNow();
}

let dockStrategy='steady';
function setDockStrategy(s){if(['steady','escort','venture'].includes(s)){dockStrategy=s;renderTownWingModal();}}
function dispatchTradeShipment(routeId,strategy=dockStrategy){
 const w=ensureTownWings(),eastLv=buildingLandmarkTier('east_post'),rt=TRADE_ROUTES.find(x=>x.id===routeId);
 if(!rt||w.shipment)return false;
 if(eastLv<rt.minLv){toast('需要東側「皇家旅商驛站」達 Lv '+rt.minLv+' 才能開啟此航線。');return false;}
 const activeStrat=sandboxSession?strategy:'steady';
 const costMult=activeStrat==='escort'?1.2:1,actualCost=Math.round(rt.cost*costMult);
 if(!sandboxSession&&coins<actualCost){toast('金幣不足 '+actualCost+'。');return false;}
 if(!sandboxSession)coins-=actualCost;
 const marketMult=sandboxSession&&w.dockMarket&&w.dockMarket[rt.id]?w.dockMarket[rt.id]:1;
 w.shipment={id:rt.id,baseCost:rt.cost,cost:actualCost,returnDay:day+rt.days,strategy:activeStrat,marketMult,pendingEvent:null,eventResolved:false};
 workshopToolSound('upgrade');
 toast(rt.icon+' 已派遣「'+rt.name+'」出發！第 '+w.shipment.returnDay+' 天可回東側驛站領取暴利回報！');
 renderTownWingModal();renderTownWing();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return true;
}

function finishTradePayout(extraMult=1,extraCoins=0,extraNote=''){
 const w=ensureTownWings(),lm=landmarkBonuses(),rFx=relicPassiveBonuses(),pb=typeof petBonuses==='function'?petBonuses():{trade:0};
 const rt=TRADE_ROUTES.find(x=>x.id===w.shipment.id)||TRADE_ROUTES[0];
 const stratMult=w.shipment.strategy==='escort'?1.20:w.shipment.strategy==='venture'?1.35:1;
 const marketMult=w.shipment.marketMult||1;
 const baseInput=w.shipment.baseCost||w.shipment.cost;
 const payout=Math.round(baseInput*rt.baseMult*stratMult*marketMult*extraMult*(lm.eastTradeMult||1)*(1+(rFx.trade||0)+(pb.trade||0)))+extraCoins;
 coins+=payout;
 let bonusTxt='';
 if(rt.id==='local'){bag.push({k:'u'});bonusTxt='＋礦石升級道具';}
 else if(rt.id==='harbor'){const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+2;bonusTxt='＋2 顆'+ELEMENTS[e].name+'花種';}
 else{bag.push({k:'ess',element:ELEMENT_IDS[rnd(ELEMENT_IDS.length)]});pendingChests++;bonusTxt='＋元素精華＋營業寶箱 ×1';}
 w.shipment=null;
 workshopToolSound('upgrade');
 if(typeof hapticPulse==='function')hapticPulse(20);
 toast('🎉 跨城商隊滿載而歸！獲得 💰'+payout+bonusTxt+(extraNote?'（'+extraNote+'）':'')+'！');
 renderTownWingModal();renderTownWing();render();if($('townP').style.display==='flex')renderTown();saveNow();
 return payout;
}

function resolveShipmentEvent(choice){
 const w=ensureTownWings();
 if(!w.shipment||!w.shipment.pendingEvent)return false;
 const ev=w.shipment.pendingEvent;
 w.shipment.pendingEvent=null;w.shipment.eventResolved=true;
 if(ev==='tailwind'){
  if(choice===0)return finishTradePayout(1.15,0,'海風順行 +15%');
  const e=ELEMENT_IDS[rnd(ELEMENT_IDS.length)];seedStock[e]=(seedStock[e]||0)+1;
  return finishTradePayout(1,0,'順風帶回 '+ELEMENTS[e].name+'花種');
 }
 if(ev==='pirate'){
  if(choice===0)return finishTradePayout(0.80,0,'繳交過路費保底 80%');
  if(Math.random()<0.55){pendingChests++;return finishTradePayout(1,0,'突圍成功＋營業寶箱 ×1');}
  return finishTradePayout(0.65,0,'突圍受損 -35% 貨款');
 }
 if(choice===0){
  const rel=RELIC_CATALOG[rnd(RELIC_CATALOG.length)];const gain=1+rnd(2);registerRelicShard(rel.id,gain);
  return finishTradePayout(1,0,'打撈 '+rel.name+' 碎片 +'+gain);
 }
 return finishTradePayout(1,120,'轉賣漂流古物 +💰120');
}

function claimTradeShipment(){
 const w=ensureTownWings();
 if(!w.shipment||day<w.shipment.returnDay)return false;
 if(w.shipment.pendingEvent){renderTownWingModal();return false;}
 if(w.shipment.strategy==='escort'&&!w.shipment.eventResolved){
  w.shipment.eventResolved=true;
  if(Math.random()<0.25)return finishTradePayout(1,80,'護衛擊退海盜 +💰80');
 }
 if(w.shipment.strategy==='venture'&&!w.shipment.eventResolved&&Math.random()<0.45){
  w.shipment.pendingEvent=['tailwind','pirate','relic'][rnd(3)];
  renderTownWingModal();saveNow();
  return true;
 }
 return finishTradePayout(1,0,'');
}

function closeMuseumInspect(){
 relicPuzzle.active=false;relicPuzzle.selected=-1;
 const el=$('museumInspectP');if(el)el.style.display='none';
}

function openRelicPuzzle(relicId){
 const r=RELIC_CATALOG.find(x=>x.id===relicId),mus=loadTownMuseum();
 if(!r)return;
 const shards=mus.relicShards?.[relicId]||0;
 if(shards<9&&!mus.relics.includes(relicId)){toast('需要集齊 9 片「'+r.name+'」碎片才能進入拼圖修復（目前 '+shards+'/9）。');return;}
 const tiles=[0,1,2,3,4,5,6,7,8];
 // Deterministic non-trivial shuffle
 for(let i=tiles.length-1;i>0;i--){const j=rnd(i+1);[tiles[i],tiles[j]]=[tiles[j],tiles[i]];}
 if(tiles.every((v,i)=>v===i)){[tiles[0],tiles[4]]=[tiles[4],tiles[0]];}
 relicPuzzle={active:true,id:relicId,tiles,selected:-1,moves:0};
 renderMuseumInspect('relic',relicId);
}

function clickPuzzleTile(pos){
 if(!relicPuzzle.active)return;
 if(relicPuzzle.selected<0){
  relicPuzzle.selected=pos;
  renderMuseumInspect('relic',relicPuzzle.id);
  return;
 }
 if(relicPuzzle.selected===pos){
  relicPuzzle.selected=-1;
  renderMuseumInspect('relic',relicPuzzle.id);
  return;
 }
 const a=relicPuzzle.selected,b=pos;
 [relicPuzzle.tiles[a],relicPuzzle.tiles[b]]=[relicPuzzle.tiles[b],relicPuzzle.tiles[a]];
 relicPuzzle.selected=-1;relicPuzzle.moves++;
 const solved=relicPuzzle.tiles.every((v,i)=>v===i);
 let newExhibit=false;
 if(solved){
  const rid=relicPuzzle.id,r=RELIC_CATALOG.find(x=>x.id===rid);
  relicPuzzle.active=false;
  const mus=loadTownMuseum();
  newExhibit=!mus.relics.includes(rid);
  if(newExhibit){
   mus.relics.push(rid);
   mus.relicShards[rid]=9;
   coins+=200;
   toast('🎉 成功拼圖修復古物「'+(r?.name||rid)+'」！獲得修復賞金 💰200 · 本局加成：'+r.perk);
  }else{
   toast('✨ 再次完成「'+(r?.name||rid)+'」拼圖修復（共 '+relicPuzzle.moves+' 步）！');
  }
  workshopToolSound('upgrade');
  renderTownWingModal();
  if($('weaponAlbumP')?.style.display==='flex'&&archiveCategory==='museum')renderWeaponAlbum();
  render();saveNow();
 }
 renderMuseumInspect('relic',relicPuzzle.id,newExhibit);
}

function openMuseumInspect(kind,id){
 relicPuzzle.active=false;relicPuzzle.selected=-1;
 const newExhibit=kind==='fish'&&newMuseumFish.delete(id);
 renderMuseumInspect(kind,id,newExhibit);
 const el=$('museumInspectP');if(el)el.style.display='flex';
 if(newExhibit){
  renderTownWingModal();
  if($('weaponAlbumP').style.display==='flex'&&archiveCategory==='museum')renderWeaponAlbum();
 }
}

function renderMuseumInspect(kind,id,newExhibit=false){
 const title=$('museumInspectTitle'),body=$('museumInspectBody');
 if(!title||!body)return;
 const mus=loadTownMuseum();
 const exhibitClass=newExhibit?' is-new-exhibit':'';
 if(kind==='fish'){
  const f=FISH_CATALOG.find(x=>x.id===id);if(!f)return;
  const count=mus.fishCounts?.[id]||0,got=count>0||mus.fish.includes(id),stars=fishStarLevel(count),maxCm=mus.fishMax?.[id]||0;
  const kBonus=(stars*1.5).toFixed(1);
  title.textContent=got?(f.icon+' '+f.name):'❔ 未知魚種';
  body.innerHTML='<div class="mi-showcase is-fish'+exhibitClass+'"><div class="mi-gallery-frame"><div class="mi-art-stage">'+museumShowcaseArt('fish',id,!got)+'</div><div class="mi-brass-plaque"><span>'+(got?f.name:'未知魚種')+'</span><small>'+(got?'★'.repeat(stars)+'☆'.repeat(3-stars):'未登錄')+'</small></div></div>'
   +'<div class="mi-badges"><span>'+SEASONS[f.season].icon+' '+SEASONS[f.season].name+'</span><span>'+(f.night?'🌙 夜晚出沒':'☀ 白天出沒')+'</span><span>稀有度 '+'★'.repeat(f.rarity+1)+'</span></div></div>'
   +'<p class="mi-desc">'+(got?f.desc:'尚未在西側溪畔釣起過此魚種。請依季節與日夜時段前往星露釣魚棧橋探索！')+'</p>'
   +'<div class="mi-stat-box"><div><b>🍲 廚房餐廳星級加成</b><span>'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'（目前 +'+(stars>0?kBonus:'0')+'% 餐廳售價）</span></div>'
   +'<div class="mi-progress"><i style="width:'+Math.min(100,Math.round(count/9*100))+'%"></i></div>'
   +'<small>累計釣起 <b>'+count+'</b> 隻'+(maxCm?' · 最長紀錄 <b>'+maxCm+' cm</b>':'')+' · 達成 3 隻 1★ (+1.5%) / 6 隻 2★ (+3.0%) / 9 隻 3★ (+4.5%)</small></div>';
 }else{
  const r=RELIC_CATALOG.find(x=>x.id===id);if(!r)return;
  const shards=Math.min(9,mus.relicShards?.[id]||0),completed=mus.relics.includes(id),seen=completed||shards>0;
  title.textContent=seen?(r.icon+' '+r.name):'❔ 未出土古物';
  if(relicPuzzle.active&&relicPuzzle.id===id){
   const rightCount=relicPuzzle.tiles.filter((v,i)=>v===i).length;
   body.innerHTML='<p class="tc-intro">點擊兩塊碎片交換位置，將 9 片古物還原為完整圖案！（已歸位 <b>'+rightCount+'/9</b> · 步數 '+relicPuzzle.moves+'）</p>'
    +'<div class="mi-puzzle-grid">'
    +relicPuzzle.tiles.map((pieceIdx,pos)=>{
     const isSel=relicPuzzle.selected===pos,isRight=pieceIdx===pos;
     return '<button type="button" class="mi-puzzle-tile'+(isSel?' is-sel':'')+(isRight?' is-right':'')+'" style="'+relicPuzzleTileStyle(id,pieceIdx)+'" onclick="clickPuzzleTile('+pos+')" aria-label="拼圖格 '+(pos+1)+'"></button>';
    }).join('')
    +'</div>'
    +'<button type="button" class="tw-link-btn" style="margin-top:10px" onclick="relicPuzzle.active=false;renderMuseumInspect(\'relic\',\''+id+'\')">返回文物介紹</button>';
   return;
  }
  const actionBtn=completed
   ?'<button type="button" class="tw-link-btn" onclick="openRelicPuzzle(\''+id+'\')">🧩 重玩 3×3 古物拼圖</button>'
   :shards>=9
    ?'<button type="button" class="tw-big-btn is-gold" onclick="openRelicPuzzle(\''+id+'\')">🧩 碎片齊全（9/9）！進入 3×3 拼圖修復</button>'
    :'<button type="button" class="tw-big-btn" disabled>⛏ 還差 '+(9-shards)+' 片碎片（於西側遺跡探勘獲得）</button>';
  const relicArtHtml=completed?museumShowcaseArt('relic',id,false):pixelRelicArt(id,!seen);
  body.innerHTML='<div class="mi-showcase is-relic'+exhibitClass+'"><div class="mi-gallery-frame'+(completed?' is-hd':'')+'"><div class="mi-art-stage">'+relicArtHtml+'</div><div class="mi-brass-plaque"><span>'+(seen?r.name:'未出土古物')+'</span><small>'+(completed?'典藏真跡':'碎片 '+shards+'/9')+'</small></div></div>'
   +'<div class="mi-badges"><span>稀有度 '+'★'.repeat(r.rarity+1)+'</span><span>'+(completed?'✓ 已修復完成（高清典藏已解鎖）':'碎片 '+shards+' / 9（修復後解鎖高清圖案）')+'</span></div></div>'
   +'<p class="mi-desc">'+(seen?r.desc:'尚未在西側古物遺跡營地發掘過此古物碎片。')+'</p>'
   +'<div class="mi-stat-box"><div><b>⚒ 冶煉廠與古物專屬加成</b><span>'+(completed?'✓ 已生效':'拼圖修復後啟動')+'</span></div>'
   +'<div class="mi-progress"><i style="width:'+Math.round(shards/9*100)+'%"></i></div>'
   +'<small>專屬效果：<b>'+(r.perk||'冶煉廠成交售價 +2.5%')+'</b><br>碎片進度：<b>'+shards+' / 9 片</b>（集齊 9 片即可拼圖修復並獲得 💰200 賞金）</small></div>'
   +actionBtn;
 }
}

function setMuseumTab(t){museumTab=t;renderTownWingModal();}

function renderTownWingModal({perfectCatch=null,newCatch=false,digReveal=[],crossDig=false}={}){
 const modal=$('townWingP'),title=$('townWingTitle'),body=$('townWingBody');
 if(!title||!body||!townWingModalMode)return;
 if(modal)modal.dataset.mode=townWingModalMode;
 const w=ensureTownWings(),lm=landmarkBonuses(),mus=loadTownMuseum();
 const fishMax=westFishingLimit(lm),fishRemaining=Math.max(0,fishMax-w.westFished);
 const digsRemaining=Math.max(0,WEST_DAILY_DIGS-w.westDigs);
 const si=townVisualSeason(),night=isSandboxNight();
 const sceneHdr=typeof wingModalSceneArt==='function'?wingModalSceneArt(townWingModalMode,night):'';

 if(townWingModalMode==='fishing'){
  title.textContent='🎣 星露釣魚棧橋';
  const isEternalWinter=typeof activeRunMode==='function'&&activeRunMode()==='eternal_winter';
  const anyTime=isEternalWinter||(typeof activeRunScope==='function'&&activeRunScope()!=='both');
  const curFish=isEternalWinter?FISH_CATALOG:FISH_CATALOG.filter(f=>f.season===si);
  const streakBadge=(w.fishStreak||0)>0?' · 🔥 連釣 ×'+w.fishStreak+' (+'+(w.fishStreak*10)+'%金幣)':'';
  const baitBar='<div class="tw-bait-row">'+FISH_BAITS.map(b=>'<button type="button" class="tw-bait-btn'+(fishBait===b.id?' is-on':'')+'" onclick="setFishBait(\''+b.id+'\')" '+(fishGame.active?'disabled':'')+'><span class="tw-mini-px">'+pixelWingItemArt(b.id)+'</span><b>'+b.name+(b.cost?' 💰'+b.cost:'')+'</b><small>'+b.desc+'</small></button>').join('')+'</div>';
  const caught=lastFishBanner;
  const exhibitLink=caught&&newMuseumFish.has(caught.id)?`<button type="button" class="tw-link-btn" onclick="openMuseumInspect('fish','${caught.id}')">查看新入藏</button>`:'';
  const banner=caught?`<div class="tw-catch-banner${newCatch?' is-new-catch':''}"><div class="tw-px-badge">${pixelFishArt(caught.id)}</div><div><b>${caught.qTag} ${caught.name} (${caught.cm}cm) ${'★'.repeat(caught.rarity+1)}</b><small>獲得 💰${caught.reward}${caught.isNew?' · ✨ 博物館新登錄！':caught.isRecord?' · 👑 刷新最長紀錄！':''}${caught.extra?' · '+caught.extra:''}</small>${exhibitLink}</div></div>`:'';
  let miniGame='';
  if(!sandboxSession){
   const perfCls=fishBait==='star'?' is-wide':'';
   const chestEl=fishBait==='magnet'?'<span class="fish-zone-chest" style="left:'+(fishGame.active?fishGame.chestPos:74)+'%">🎁</span>':'';
   const bobLeft=fishGame.active?fishGame.pos:50;
   const splash=perfectCatch!==null?`<span class="fish-perfect-effect" style="left:${perfectCatch.toFixed(1)}%" aria-hidden="true">${'<i></i>'.repeat(6)}</span>`:'';
   const meterHint=fishGame.active
    ?'瞄準 <b>金色中心</b> · 金幣 ×1.4'+(fishBait==='magnet'?' · 或瞄準寶箱':'')
    :'瞄準 <b>金色中心</b>，拿高倍率獎勵！';
   const meterBtns=fishGame.active
    ?'<button type="button" class="tw-big-btn is-gold" onclick="pullFishingLine()">⚡ 立即拉竿起魚！</button>'
    :'<div class="tw-btn-row"><button type="button" class="tw-big-btn" onclick="startFishingCast()" '+(!sandboxSession&&fishRemaining<=0?'disabled':'')+'>🎣 精準拋竿（開始）</button><button type="button" class="tw-big-btn is-gold" onclick="doWestFish(\'normal\')" '+(!sandboxSession&&fishRemaining<=0?'disabled':'')+'>⚡ 快速拋竿（用 1 次）</button></div>';
   miniGame='<div class="fish-meter-box'+(fishGame.active?' is-live':' is-idle')+'"><p class="fish-hint">'+meterHint+'</p><div class="fish-track'+(splash?' has-perfect-catch':'')+'"><span class="fish-zone-good'+perfCls+'"></span><span class="fish-zone-perfect'+perfCls+'"></span>'+chestEl+'<span class="fish-bobber" style="left:'+bobLeft+'%">🎣</span>'+splash+'</div>'+meterBtns+'</div>';
  }else if(fishGame.active&&fishGame.phase==='bite'){
   miniGame='<div class="fish-meter-box is-live"><div class="fish-reel-stage">'
    +(fishGame.biteReady
     ?'<div class="fish-bite-alert">❗ 魚兒咬鉤了！快拉竿！</div><button type="button" class="fish-bite-btn tw-big-btn is-gold" onclick="pullFishingLine()">⚡ 立即拉竿進入收線！</button>'
     :'<p class="fish-hint">浮標晃動中…等待咬鉤閃光再拉竿！</p><button type="button" class="fish-bite-btn tw-big-btn" onclick="pullFishingLine()">🎣 準備中…（提早拉會脫鉤）</button>')
    +'</div></div>';
  }else if(fishGame.active&&fishGame.phase==='reel'){
   const chestLeft=fishGame.chestPos.toFixed(1),chestPct=Math.min(100,Math.round(fishGame.chestHoldMs/900*100));
   const chestTrack=fishGame.chestActive||fishGame.chestHoldMs>0?'<div class="fish-chest-track"><div class="fish-chest-fill" style="width:'+chestPct+'%"></div></div><small class="fish-hint">🎁 漂流寶箱鎖定進度 '+chestPct+'%</small>':'';
   miniGame='<div class="fish-meter-box is-live">'
    +'<p class="fish-hint">長按下方按鈕讓<b>綠區追住魚影</b>！綠區越準越稀有！</p>'
    +'<div class="fish-reel-stage">'
    +'<div class="fish-tension-track">'
    +'<span class="fish-reel-zone" style="left:'+fishGame.barPos.toFixed(1)+'%;width:'+fishGame.barSize.toFixed(1)+'%"></span>'
    +(fishGame.chestActive?'<span class="fish-reel-chest" style="left:'+chestLeft+'%">🎁</span>':'')
    +'<span class="fish-reel-fish" style="left:'+fishGame.fishPos.toFixed(1)+'%">🐟</span>'
    +'</div>'
    +'<div class="fish-progress-track"><div class="fish-progress-fill" style="width:'+fishGame.progress.toFixed(1)+'%"></div></div>'
    +chestTrack
    +'<button type="button" class="fish-hold-btn" onpointerdown="setFishHolding(true)" onpointerup="setFishHolding(false)" onpointercancel="setFishHolding(false)" onpointerleave="setFishHolding(false)">🎣 長按收線（放開下降）</button>'
    +'</div>'
    +'</div>';
  }else{
   miniGame='<div class="fish-meter-box is-idle"><p class="fish-hint">技巧拋竿：咬鉤反應＋長按收線可釣稀有魚與漂流寶箱！</p>'
    +'<div class="fish-cast-actions">'
    +'<button type="button" class="fish-cast-btn tw-big-btn" onclick="startFishingCast()" '+(!sandboxSession&&fishRemaining<=0?'disabled':'')+'>'+pxIcon('fishing')+' 技巧拋竿（咬鉤＋收線）</button>'
    +'<button type="button" class="fish-quick-btn tw-big-btn is-gold" onclick="doQuickFish()" '+(!sandboxSession&&fishRemaining<=0?'disabled':'')+'>'+pxIcon('bolt')+' 快速拋竿（保底普通魚）</button>'
    +'</div></div>';
  }
  const kingCard=sandboxSession&&!fishGame.active?'<div class="fish-king-card">'
   +'<div class="fish-king-card-head"><b>'+pxIcon('trophy')+' 季節魚王挑戰</b><span class="fish-king-badge">'+(w.fishKingDone?'今日已領賞':'每日限領 1 次')+'</span></div>'
   +'<p>綠區 22%・急衝挑戰（×1.35）！成功制霸獎勵 '+pxIcon('coin')+'+420＋稀有花種與高階鮮魚！</p>'
   +'<button type="button" class="tw-big-btn is-gold" onclick="startFishKingChallenge()" '+(w.fishKingDone?'disabled':'')+'>'+(w.fishKingDone?'✓ 今日魚王已制霸':pxIcon('fishing')+' 挑戰季節魚王')+'</button>'
   +'</div>':'';
  body.innerHTML=sceneHdr
   +'<p class="tc-intro">今日剩餘釣魚 <b>'+(sandboxSession?'∞':fishRemaining+' / '+fishMax)+'</b> 次 · '+SEASONS[si].icon+' '+SEASONS[si].name+(night?' 🌙夜晚':' ☀白天')+' · 💰'+(sandboxSession?'∞':coins)+streakBadge+'</p>'
   +baitBar+banner+miniGame+kingCard
   +'<h4 class="tw-sub">'+(isEternalWinter?'永冬全水域出沒魚種（非冬季魚類日夜皆可釣獲）':anyTime?'本季出沒魚種（全時段皆可釣獲）':'本季出沒魚種')+'</h4><div class="tw-grid">'
   +curFish.map(f=>{const got=mus.fish.includes(f.id),maxCm=mus.fishMax?.[f.id];return '<div class="tw-item'+(got?' is-got':'')+'"><div class="tw-px-frame">'+pixelFishArt(f.id,!got)+'</div><b>'+(got?f.name:'未知魚種')+'</b><small>'+(anyTime?'☀🌙 全時段':(f.night?'🌙 夜晚':'☀ 白天'))+' · '+'★'.repeat(f.rarity+1)+(got&&maxCm?' · '+maxCm+'cm':'')+'</small></div>';}).join('')
   +'</div>';
 }else if(townWingModalMode==='excavate'){
  title.textContent='⛏ 古物遺跡探勘（3×3）';
  const opened=w.digBoard.filter(c=>c.open).length;
  const toolBar='<div class="tw-bait-row">'
   +'<button type="button" class="tw-bait-btn'+(digTool==='pick'?' is-on':'')+'" onclick="setDigTool(\'pick\')"><span class="tw-mini-px">'+pixelWingItemArt('rock')+'</span><b>精準小鋤</b><small>免費挖 1 格，使用 1 次挖掘機會</small></button>'
   +'<button type="button" class="tw-bait-btn'+(digTool==='cross'?' is-on':'')+'" onclick="setDigTool(\'cross\')" '+(!sandboxSession&&(w.crossUsed||digsRemaining<=0)?'disabled':'')+'><span class="tw-mini-px">'+pixelWingItemArt('cross')+'</span><b>震波十字鏟 💰'+WEST_CROSS_SHOVEL_COST+'</b><small>'+(w.crossUsed&&!sandboxSession?'今日已使用':'最多震開 5 格，佔 1 次挖掘機會（每日限用 1 次）')+'</small></button>'
   +'</div>';
  body.innerHTML=sceneHdr
   +'<p class="tc-intro">今日剩餘挖掘 <b>'+(sandboxSession?'∞':digsRemaining+' / '+WEST_DAILY_DIGS)+'</b> 次 · 進度 <b>'+opened+'/9</b><br>🧭 已開地格會感應周圍未挖掘的<b>古物／寶匣數量</b>，推理再下鏟！</p>'
   +toolBar
   +'<div class="dig-grid'+(crossDig?' is-cross-reveal':'')+'">'
   +w.digBoard.map((c,i)=>{
    if(c.open){
     const near=ruinNeighborRelics(w.digBoard,i);
     const art=c.v?.relicId?'<div class="dig-px">'+pixelRelicArt(c.v.relicId)+'</div>':'<div class="dig-px">'+pixelWingItemArt(c.t==='seed'?'seed':c.t==='chest'?'chest':'gold')+'</div>';
     const reveal=digReveal.indexOf(i),revealing=reveal>=0;
     const effects=revealing?'<span class="dig-crust" aria-hidden="true"></span>':'';
     const timing=revealing?` style="--dig-delay:${reveal*72}ms"`:'';
     return `<div class="dig-cell is-open${revealing?' is-revealing':''}"${timing}>`+art+'<b>'+(c.v?.label||'已發掘')+'</b><small>'+(c.v?.sub||'')+'</small>'+(near>0?'<em class="dig-radar">🧭 周圍 '+near+' 寶</em>':'<em class="dig-radar is-clear">✓ 周圍空</em>')+effects+'</div>';
    }
    const disabled=!sandboxSession&&(digsRemaining<=0||digTool==='cross'&&(w.crossUsed||coins<WEST_CROSS_SHOVEL_COST));
    return '<button type="button" class="dig-cell'+(digTool==='cross'?' is-cross':'')+'" onclick="digRuinCell('+i+')" '+(disabled?'disabled':'')+'><div class="dig-px">'+pixelWingItemArt(digTool==='cross'?'cross':'rock')+'</div><b>'+(digTool==='cross'?'十字震波':'點擊探勘')+'</b><small>'+(digTool==='cross'?'💰'+WEST_CROSS_SHOVEL_COST:'免費挖掘')+'</small><em class="dig-radar is-unopened">🧭 待探測</em></button>';
   }).join('')
   +'</div>'
   +'<p class="tc-intro" style="margin-top:8px">博物館古物進度：<b>'+mus.relics.length+' / '+RELIC_CATALOG.length+'</b></p>';
  }else if(townWingModalMode==='museum'){
  const fishB=museumFishKitchenBonus(mus),relicB=museumRelicForgeBonus(mus);
  const tot=mus.fish.length+mus.relics.length,maxTot=FISH_CATALOG.length+RELIC_CATALOG.length;
  const readyRelics=RELIC_CATALOG.filter(r=>(mus.relicShards?.[r.id]||0)>=9&&!mus.relics.includes(r.id)).length;
  title.textContent='🏛 星露博物小屋';
  const tabs='<div class="tc-tabs is-3col"><button type="button" aria-pressed="'+(museumTab==='fish')+'" onclick="setMuseumTab(\'fish\')">'+pxIcon('fish')+' 魚類 '+mus.fish.length+'/'+FISH_CATALOG.length+'</button><button type="button" aria-pressed="'+(museumTab==='relic')+'" onclick="setMuseumTab(\'relic\')">'+pxIcon('pickaxe')+' 古物 '+mus.relics.length+'/'+RELIC_CATALOG.length+(readyRelics?' '+pxIcon('puzzle'):'')+'</button><button type="button" aria-pressed="'+(museumTab==='milestone')+'" onclick="setMuseumTab(\'milestone\')">'+pxIcon('trophy')+' 加成總覽</button></div>';
  let content='';
  if(museumTab==='fish'){
   content='<div class="tw-grid">'+FISH_CATALOG.map(f=>museumFishCardHTML(f,mus)).join('')+'</div>';
  }else if(museumTab==='relic'){
   content='<div class="tw-list">'+RELIC_CATALOG.map(r=>{const sh=Math.min(9,mus.relicShards?.[r.id]||0),done=mus.relics.includes(r.id),seen=done||sh>0,canPuz=!done&&sh>=9;return '<button type="button" class="tw-row is-click'+(done?' is-got-row':canPuz?' is-ready-row':'')+'" onclick="openMuseumInspect(\'relic\',\''+r.id+'\')"><div class="tw-px-badge">'+pixelRelicArt(r.id,!seen)+'</div><div class="tw-info"><b>'+(seen?r.name:'未出土古物')+' <small class="tw-role">'+(done?'✓ 已修復':canPuz?'🧩 可拼圖！':'碎片 '+sh+'/9')+'</small></b><small>'+(done?'⚒ '+(r.perk||'冶煉售價 +2.5%'):canPuz?'✨ 9 片碎片已集齊！點擊立即進入 3×3 拼圖修復':seen?r.desc:'在西側古物遺跡營地探勘收集 9 片碎片。')+'</small></div></button>';}).join('')+'</div>';
  }else{
   content='<div class="tw-list">'
    +'<div class="tw-row is-got-row"><span class="tw-ico">🍲</span><div class="tw-info"><b>魚類星級 · 廚房餐廳加成</b><small>目前累計 <b>'+fishB.stars+' ★</b>（每種魚 3/6/9 隻升 1/2/3★）→ 餐廳成交售價 <b>+'+(fishB.bonus*100).toFixed(1)+'%</b></small></div></div>'
    +'<div class="tw-row is-got-row"><span class="tw-ico">⚒</span><div class="tw-info"><b>古物修復 · 冶煉廠加成</b><small>已拼圖修復 <b>'+relicB.count+' / '+RELIC_CATALOG.length+'</b> 件古物 → 冶煉廠成交售價 <b>+'+(relicB.bonus*100).toFixed(1)+'%</b></small></div></div>'
    +'</div>';
  }
  body.innerHTML=sceneHdr
   +'<div class="lm-summary"><div class="lm-summary-top"><span>🏛 博物典藏 <b>'+tot+' / '+maxTot+'</b></span><span class="lm-wallet">⚒+'+(relicB.bonus*100).toFixed(1)+'% · 🍲+'+(fishB.bonus*100).toFixed(1)+'%</span></div><div class="lm-progress"><i style="width:'+Math.round(tot/maxTot*100)+'%"></i></div><small>點擊任意魚類或文物查看詳細介紹；古物集齊 9 碎片可拼圖修復！</small></div>'
   +'<button type="button" class="tw-big-btn is-gold" onclick="closeTownWingModal();openTownChronicle(\'landmarks\')">🏛 升級「星露棧橋與博物館」大工程（目前 Lv '+buildingLandmarkTier('west_camp')+'/3）</button>'
   +tabs+content;
 }else if(townWingModalMode==='caravan'){
  const theme=activeCaravanTheme(),items=caravanVisibleItems(theme,lm.eastExtraSlots||0);
  const totalDisc=Math.min(.50,(lm.eastDiscount||0)+(w.haggleDisc||0)+(relicPassiveBonuses().disc||0)),disc=Math.round(totalDisc*100);
  const barterCount=bag.length+(kitchen?kitchen.bag.length:0)+ELEMENT_IDS.reduce((s,e)=>s+(seedStock[e]||0),0);
  let topCaravan='';
  if(sandboxSession){
   const hRound=w.haggleRound||0,hPat=w.hagglePatience??100,hDisc=Math.round((w.haggleDisc||0)*100);
   const roundPills=[1,2,3].map(r=>'<span class="caravan-round-pill'+(hRound>=r?' is-active':'')+'">第'+r+'輪</span>').join('');
   const haggleCard='<div class="caravan-haggle-card">'
    +'<div class="caravan-round-pills"><b>🎲 三輪策略議價</b><div>'+roundPills+'</div></div>'
    +'<div class="caravan-patience-wrap"><small>商人耐心 '+hPat+'% · 目前議價折扣 -'+hDisc+'%</small><div class="caravan-patience-bar"><div class="caravan-patience-fill" style="width:'+hPat+'%"></div></div></div>'
    +(w.haggleDone&&!sandboxSession?'<small>今日議價已鎖定（- '+hDisc+'% 折扣生效中）</small>'
     :'<div class="caravan-tactics">'
      +'<button type="button" class="tw-act" onclick="doCaravanHaggle(\'mild\')">溫和試探<small>90% +6%</small></button>'
      +'<button type="button" class="tw-act" onclick="doCaravanHaggle(\'bold\')">大膽砍價<small>55% +14%</small></button>'
      +'<button type="button" class="tw-act" onclick="doCaravanHaggle(\'lock\')" '+(hRound===0?'disabled':'')+'>見好就收<small>鎖定 -'+hDisc+'%</small></button>'
      +'</div>')
    +'</div>';
   const req=dailyCaravanRequisition();
   const reqCard='<div class="caravan-urgent-card"><div><b>📜 今日急需徵購單</b><small>需求：'+req.label+' → 獎勵：'+req.desc+'</small></div><button type="button" class="tw-act" onclick="fulfillCaravanRequisition()" '+(w.reqDone&&!sandboxSession||!req.check()?'disabled':'')+'>'+(w.reqDone&&!sandboxSession?'已完成':'立即繳交')+'</button></div>';
   topCaravan=haggleCard+reqCard;
  }else{
   topCaravan='<div class="tw-barter-box" style="margin-bottom:8px"><div><b>🎲 旅商殺價交涉（每日 1 次）</b><small>'+(w.haggleDone?(w.haggleDisc>0?'✨ 今日殺價成功！全場額外 -15% 折扣生效中！':'今日已交涉過，明天再試手氣。'):'試著與商隊掌櫃議價，68% 機率獲得今日全場額外 -15% 折扣！')+'</small></div><button type="button" class="tw-act" onclick="doCaravanHaggle()" '+(w.haggleDone?'disabled':'')+'>'+(w.haggleDone?(w.haggleDisc>0?'已折 15%':'已交涉'):'🎲 試著殺價')+'</button></div>';
  }
  title.textContent=theme.icon+' '+theme.name;
  body.innerHTML=sceneHdr
   +'<p class="tc-intro">'+theme.desc+(disc?' · 🏷 總折扣 -'+disc+'%':'')+' · 持有 💰'+(sandboxSession?'∞':coins)+'</p>'
   +topCaravan
   +'<div class="tw-list">'
   +items.map(it=>{const sold=w.eastBought.includes(it.id),price=Math.max(10,Math.round(it.cost*(1-totalDisc)));return '<div class="tw-row"><div class="tw-px-badge is-sm">'+pixelWingItemArt(it.id==='royal_chest'?'royal_chest_item':it.id)+'</div><div class="tw-info"><b>'+it.name+(it.rare?' ✦':'')+'</b><small>'+it.desc+'</small></div><button type="button" class="tw-act" onclick="buyCaravanItem(\''+it.id+'\')" '+(sold||(!sandboxSession&&coins<price)?'disabled':'')+'>'+(sold?'已售出':'💰'+price)+'</button></div>';}).join('')
   +'</div>'
   +'<div class="tw-barter-box"><div><b>🤝 旅商以物易物（每日 1 次）</b><small>交付 1 件多餘道具箱物資或花種（目前可用：'+barterCount+' 件），換取 💰140～200＋隨機元素精華＋雙狂熱 +30%！</small></div><button type="button" class="tw-act" onclick="doCaravanBarter()" '+(w.barterDone||barterCount<=0?'disabled':'')+'>'+(w.barterDone?'今日已換':'立即交換')+'</button></div>'
   +'<button type="button" class="tw-link-btn" onclick="closeTownWingModal();openTownChronicle(\'landmarks\')">🏛 升級「皇家旅商驛站」解鎖稀有格與折扣（Lv '+buildingLandmarkTier('east_post')+'/3）</button>';
 }else if(townWingModalMode==='tavern'){
  title.textContent='🍺 旅人酒館與常客名冊';
  const visitors=todayTavernRegulars(),visitorIds=new Set(visitors.map(v=>v.id));
  const qIds=[visitors[0]?.id,visitors[2]?.id].filter(Boolean);
  const tabs='<div class="tc-tabs"><button type="button" aria-pressed="'+(tavernTab==='today')+'" onclick="setTavernTab(\'today\')">🍺 今日到訪 ('+visitors.length+'位)</button><button type="button" aria-pressed="'+(tavernTab==='all')+'" onclick="setTavernTab(\'all\')">📖 全部常客 ('+TOWN_REGULARS.length+'位)</button></div>';
  const list=tavernTab==='today'?visitors:TOWN_REGULARS;
  let stageHtml='';
  if(sandboxSession&&visitors.length){
   const activeG=visitors.find(v=>v.id===tavernSelectedId)||visitors[0];
   const chips=visitors.map(v=>{
    const pUrl=typeof TOWN_GUEST_ART!=='undefined'?TOWN_GUEST_ART[v.guestId]:'';
    return '<button type="button" class="tavern-guest-chip'+(v.id===activeG.id?' is-active':'')+'" onclick="selectTavernGuest(\''+v.id+'\')">'+(pUrl?'<img src="'+pUrl+'" alt="'+v.name+'" decoding="async">':v.icon)+'<span>'+v.name+'</span></button>';
   }).join('');
   const chatted=w.tavernChatted?.includes(activeG.id),gifted=w.regularGifted.includes(activeG.id);
   const drinksHtml=TAVERN_DRINKS.map(dr=>'<button type="button" class="tavern-drink-btn tw-act" onclick="treatTavernRegular(\''+activeG.id+'\',\''+dr.id+'\')" '+(gifted?'disabled':'')+'>'+pxIconFor(dr.icon)+' '+dr.name+'<small>'+pxIcon('coin')+dr.cost+'</small></button>').join('');
   const vipGuest=visitors.find(v=>(w.regulars[v.id]||0)>=5);
   const vipCard=vipGuest?'<div class="tavern-vip-card">'
    +'<div class="tavern-vip-card-head"><b>'+pxIcon('star')+' '+vipGuest.name+' · 5心秘傳委託</b><span>'+(w.tavernVipDone?'今日已領':'1.5倍 VIP 賞金')+'</span></div>'
    +'<p>滿心摯友專屬彩蛋！每日領取 '+pxIcon('coin')+'270＋'+pxIcon('chest')+' 稀有工坊物資！</p>'
    +'<button type="button" class="tw-act" onclick="claimTavernVip(\''+vipGuest.id+'\')" '+(w.tavernVipDone?'disabled':'')+'>'+(w.tavernVipDone?pxIcon('check')+' 今日已領取':pxIcon('star')+' 領取 VIP 秘傳賞金')+'</button>'
    +'</div>':'';
   stageHtml='<div class="tavern-stage">'
    +'<div class="tavern-guest-row">'+chips+'</div>'
    +'<div class="tavern-dialogue-box"><b>'+activeG.name+' · '+activeG.role+'</b><p>'+(tavernLastDialogue||'「'+activeG.quotes[(w.regulars[activeG.id]||0)>=3?1:0]+'」')+'</p></div>'
    +'<div class="tavern-action-row"><button type="button" class="tw-act" onclick="chatTavernRegular(\''+activeG.id+'\')" '+(chatted?'disabled':'')+'>'+(chatted?pxIcon('check')+' 今日已閒聊':pxIcon('chat')+' 閒聊打聽（免費）')+'</button></div>'
    +'<div class="tavern-drink-row">'+drinksHtml+'</div>'
    +'<div class="tavern-dice-box"><span>'+pxIcon('dice')+' 酒館擲骰乾杯（每日 1 次）</span><button type="button" class="tw-act" onclick="playTavernDice(\''+activeG.id+'\')" '+(w.tavernDiceDone?'disabled':'')+'>'+(w.tavernDiceDone?'今日已乾杯':pxIcon('dice')+' 擲骰乾杯')+'</button></div>'
    +vipCard
    +'</div>';
  }
  body.innerHTML=sceneHdr
   +'<p class="tc-intro">每日輪替 <b>5 位常客</b>光臨酒館（共 16 位角色輪流出場），每位常客每日限招待 1 次！'+(lm.eastHeartStep>1?' · 🏛 驛站雙倍好感生效中！':'')+'</p>'
   +stageHtml+tabs+'<div class="tw-list">'
   +list.map(r=>{
    const inToday=visitorIds.has(r.id),lv=w.regulars[r.id]||0,gifted=w.regularGifted.includes(r.id),qIdx=lv>=5?2:lv>=3?1:0;
    const cost=regularGiftCost(r,lv);
    const hasQ=inToday&&qIds.includes(r.id),qDone=w.regularQuestDone.includes(r.id),qReady=hasQ&&!qDone&&r.quest.check();
    const portraitUrl=typeof TOWN_GUEST_ART!=='undefined'?TOWN_GUEST_ART[r.guestId]:'';
    const portraitHtml=portraitUrl?'<div class="tw-portrait"><img src="'+portraitUrl+'" alt="'+r.name+'" decoding="async"></div>':'<span class="tw-ico">'+r.icon+'</span>';
    const qBlock=hasQ?'<div class="tw-quest-bar"><span>📜 今日委託：'+r.quest.text+'（免費升心＋💰'+r.quest.rewardGold+'）</span><button type="button" class="tw-qbtn" onclick="claimRegularQuest(\''+r.id+'\')" '+(qDone||!qReady?'disabled':'')+'>'+(qDone?'已領取 ✓':qReady?'領取謝禮 ✦':'進行中')+'</button></div>':'';
    const actBtn=!inToday
     ?'<button type="button" class="tw-act" disabled>🚶 今日未到</button>'
     :'<button type="button" class="tw-act" onclick="giftTownRegular(\''+r.id+'\')" '+(lv>=5||gifted||(!sandboxSession&&coins<cost)?'disabled':'')+'>'+(lv>=5?'滿心':gifted?'✓ 已招待':'🍻 💰'+cost)+'</button>';
    return '<div class="tw-reg-card"><div class="tw-row is-dialogue">'+portraitHtml+'<div class="tw-info"><div class="tw-reg-top"><div><b>'+r.name+' <small class="tw-role">'+r.role+(tavernTab==='all'&&inToday?' · 🍺在店':'')+'</small></b><div class="tw-hearts">'+'❤️'.repeat(lv)+'🤍'.repeat(5-lv)+'</div></div>'+actBtn+'</div><div class="tw-speech">「'+r.quotes[qIdx]+'」</div><small class="tw-perk">'+r.perk+'</small></div></div>'+qBlock+'</div>';
   }).join('')
   +'</div>';
 }else if(townWingModalMode==='depot'){
  const eastLv=buildingLandmarkTier('east_post'),mkt=w.dockMarket||rollDockMarket();
  title.textContent='📦 跨城貿易商隊站';
  if(w.shipment){
   const rt=TRADE_ROUTES.find(x=>x.id===w.shipment.id)||TRADE_ROUTES[0],ready=day>=w.shipment.returnDay;
   if(w.shipment.pendingEvent){
    const ev=w.shipment.pendingEvent;
    const evInfo=ev==='tailwind'?{t:'🌊 海風順行',d:'海況極佳，商隊提前靠岸並載回額外收穫！',a:'💰 貨款 +15%',b:'🌱 帶回 1 顆元素花種'}
     :ev==='pirate'?{t:'🏴‍☠️ 海盜攔截',d:'滿載船隻在海峽遭遇海盜，請決定應對方式：',a:'🤝 交 20% 過路費保底',b:'⚔ 強行突圍（55% 拿全額+寶箱 / 45% 損 35%）'}
     :{t:'🏺 漂流古物',d:'水手在返航途中打撈到一只發光的古舊木箱！',a:'🧩 收入博物古物碎片 (+1~2)',b:'💰 當場轉賣 +120 金幣'};
    body.innerHTML=sceneHdr
     +'<div class="dock-event-card"><b>'+evInfo.t+'</b><p>'+evInfo.d+'</p>'
     +'<div class="dock-event-choices"><button type="button" class="tw-act" onclick="resolveShipmentEvent(0)">'+evInfo.a+'</button><button type="button" class="tw-act" onclick="resolveShipmentEvent(1)">'+evInfo.b+'</button></div></div>';
   }else{
    body.innerHTML=sceneHdr
     +'<div class="lm-summary"><div class="lm-summary-top"><span>'+rt.icon+' '+rt.name+'（投入 💰'+w.shipment.cost+'）</span><span class="lm-wallet">'+(ready?'✨ 已返航':'第 '+w.shipment.returnDay+' 天返航')+'</span></div><small>'+(ready?'商隊已滿載珍寶與收益回到東側驛站，快來領取！':'商隊正在跨國貿易途中，隔日即可回來領取高倍數回報！')+'</small></div>'
     +'<button type="button" class="tw-big-btn is-gold" onclick="claimTradeShipment()" '+(ready?'':'disabled')+'>'+(ready?'🎉 領取商隊收益與物資':'⏳ 航行中（還剩 '+(w.shipment.returnDay-day)+' 天）')+'</button>';
   }
  }else if(sandboxSession){
   const forecastHtml='<div class="dock-forecast-grid">'+TRADE_ROUTES.map(rt=>{
    const m=mkt[rt.id]||1,cls=m>1?'trend-up':m<1?'trend-down':'trend-flat',lbl=m>1?'📈 暢銷 ×1.25':m<1?'📉 滯銷 ×0.8':'➖ 平穩 ×1.0';
    return '<div class="dock-forecast-pill '+cls+'"><b>'+rt.icon+' '+rt.name+'</b><span>'+lbl+'</span></div>';
   }).join('')+'</div>';
   const stratHtml='<div class="dock-strategy-grid">'
    +[{id:'steady',n:'🛡 穩健護航',d:'成本+0% · ×1.0 · 無風險'},{id:'escort',n:'⚔ 武裝護衛',d:'成本+20% · ×1.20 · 擊退海盜+80'},{id:'venture',n:'⛵ 滿載冒險',d:'成本+0% · ×1.35 · 45%航海事件'}]
     .map(s=>'<button type="button" class="dock-strategy-btn'+(dockStrategy===s.id?' is-selected':'')+'" aria-pressed="'+(dockStrategy===s.id)+'" onclick="setDockStrategy(\''+s.id+'\')"><b>'+s.n+'</b><small>'+s.d+'</small></button>').join('')
    +'</div>';
   body.innerHTML=sceneHdr
    +'<p class="tc-intro">查看今日航線行情並選擇出航策略！持有 💰'+(sandboxSession?'∞':coins)+'</p>'
    +forecastHtml+stratHtml+'<div class="tw-list">'
    +TRADE_ROUTES.map(rt=>{const locked=eastLv<rt.minLv,cost=Math.round(rt.cost*(dockStrategy==='escort'?1.2:1));return '<div class="tw-row"><div class="tw-px-badge is-sm">'+pixelWingItemArt(rt.id)+'</div><div class="tw-info"><b>'+rt.name+'</b><small>'+rt.desc+(locked?'（需驛站 Lv '+rt.minLv+'）':'')+'</small></div><button type="button" class="tw-act" onclick="dispatchTradeShipment(\''+rt.id+'\')" '+(locked||(!sandboxSession&&coins<cost)?'disabled':'')+'>'+(locked?'🔒 Lv'+rt.minLv:'派遣 💰'+cost)+'</button></div>';}).join('')
    +'</div>';
  }else{
   body.innerHTML=sceneHdr
    +'<p class="tc-intro">投資跨城貿易航線，隔天獲得高倍率金幣與稀有工坊物資！持有 💰'+coins+'</p><div class="tw-list">'
    +TRADE_ROUTES.map(rt=>{const locked=eastLv<rt.minLv;return '<div class="tw-row"><div class="tw-px-badge is-sm">'+pixelWingItemArt(rt.id)+'</div><div class="tw-info"><b>'+rt.name+'</b><small>'+rt.desc+(locked?'（需驛站 Lv '+rt.minLv+'）':'')+'</small></div><button type="button" class="tw-act" onclick="dispatchTradeShipment(\''+rt.id+'\')" '+(locked||coins<rt.cost?'disabled':'')+'>'+(locked?'🔒 Lv'+rt.minLv:'派遣 💰'+rt.cost)+'</button></div>';}).join('')
    +'</div>';
  }
 }
}

function museumFishCardHTML(f,museum){
 const count=museum.fishCounts[f.id]||0,got=count>0||museum.fish.includes(f.id),stars=fishStarLevel(count);
 const unread=got&&newMuseumFish.has(f.id);
 const subtitle=unread?'新入藏 · '+count+' 隻':got?'★'.repeat(stars)+'☆'.repeat(3-stars)+' · '+count+' 隻':SEASONS[f.season].icon+(f.night?'🌙 夜':'☀ 日');
 return `<button type="button" class="tw-item is-click${got?' is-got':''}${unread?' is-new-museum-fish':''}" data-stars="${stars}" onclick="openMuseumInspect('fish','${f.id}')"><div class="tw-px-frame">${pixelFishArt(f.id,!got)}</div><b>${got?f.name:'？？？'}</b><small>${subtitle}</small></button>`;
}

// Horizontal swipe gesture on #townMap (ignored during Architect decoration editing)
(function installTownSwipe(){
 const map=$('townMap');
 if(!map||typeof map.addEventListener!=='function')return;
 let sx=0,sy=0,tracking=false;
 map.addEventListener('pointerdown',e=>{
  if(day<1||!expandedGameEnabled()||architect?.active)return;
  if(e.target.closest('button,input,select'))return;
  sx=e.clientX;sy=e.clientY;tracking=true;
 });
 map.addEventListener('pointerup',e=>{
  if(!tracking)return;tracking=false;
  if(architect?.active)return;
  const dx=e.clientX-sx,dy=e.clientY-sy;
  if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.3)return;
  if(dx>0){if(townZone==='east')setTownZone('center');else if(townZone==='center')setTownZone('west');}
  else{if(townZone==='west')setTownZone('center');else if(townZone==='center')setTownZone('east');}
 });
 map.addEventListener('pointercancel',()=>{tracking=false;});
})();
const MEDAL_DEFS=[
 ...FESTIVAL_BADGE_NAMES.map((name,i)=>({id:'season-'+i,name,max:3,season:i})),
 ...[5,10,15,20].map((stage,i)=>({id:'exp-'+stage,name:['初征勇士章','屠龍英雄章','破界征服章','終極遠征章'][i],max:1,stage})),
 {id:'gold',name:'黃金鑄匠章',max:3,goals:[1,5,10],unit:'把',text:'製作金級武器',tier:3,kind:'weapon'},
 {id:'mithril',name:'秘銀神匠章',max:3,goals:[1,3,5],unit:'把',text:'製作秘銀級武器',tier:4,kind:'weapon'},
 {id:'chef4',name:'星饌主廚章',max:3,goals:[1,5,10],unit:'道',text:'製作四階料理',tier:3,kind:'dish'},
 {id:'chef5',name:'巔峰美饌章',max:3,goals:[1,3,5],unit:'道',text:'製作五階料理',tier:4,kind:'dish'},
 {id:'decor',name:'小鎮造景章',max:3,goals:[10,20,30],unit:'件',text:'擁有裝飾品'},
 {id:'garden',name:'花園培育章',max:3,goals:[5,10,15],unit:'朵',text:'種植並收成花朵'}
];
function medalDefinition(id){return MEDAL_DEFS.find(d=>d.id===id);}
function cleanMedalAchievements(raw){const stars={};for(const d of MEDAL_DEFS.filter(d=>d.season===undefined))stars[d.id]=Math.max(0,Math.min(d.max,Math.floor(Number(raw?.stars?.[d.id])||0)));return {harvests:Math.max(0,Math.min(1000000,Math.floor(Number(raw?.harvests)||0))),stars};}
function medalProgress(d,state=null){
 const k=state?state.restaurant?.kitchen:kitchen;
 if(d.stage){const cleared=(state?state.expedition:expeditionState)?.cleared;return Array.isArray(cleared)&&cleared.includes(d.stage-1)?1:0;}
 if(d.kind==='weapon'){const counts=state?state.weaponMastery?.counts:[...weaponMastery];return (Array.isArray(counts)?counts:[]).filter(row=>Array.isArray(row)&&row.length===2&&typeof row[0]==='string').reduce((sum,[key,n])=>sum+(/^n:[0-9]:[0-4]$/.test(key)&&Number(key.at(-1))===d.tier&&Number.isSafeInteger(n)&&n>0?n:0),0);}
 if(d.kind==='dish')return Object.entries(k?.xp||{}).reduce((sum,[key,n])=>sum+(/^[0-9]:[0-4]$/.test(key)&&Number(key.at(-1))===d.tier&&Number.isSafeInteger(n)&&n>0?n:0),0);
 if(d.id==='decor')return Object.entries((state?state.city:cityState)?.owned||{}).reduce((sum,[id,n])=>sum+(DECOR_BY_ID.has(id)&&Number.isSafeInteger(n)&&n>0?n:0),0);
 if(d.id==='garden')return k?.achievements?.harvests||0;return 0;
}
function stateMedalStars(state=null){
 const k=state?state.restaurant?.kitchen:kitchen,result={};for(const d of MEDAL_DEFS){
  if(d.season!==undefined){result[d.id]=Math.max((k?.festivals?.badges||[]).includes(d.season)?1:0,Math.max(0,Math.min(3,Math.floor(Number(k?.festivals?.badgeStars?.[d.season])||0))));continue;}
  const p=medalProgress(d,state),earned=Math.max(0,Math.min(d.max,Math.floor(Number(k?.achievements?.stars?.[d.id])||0)));result[d.id]=Math.max(earned,d.stage?p:d.goals.filter(n=>p>=n).length);
 }return result;
}
function readMedalCollection(){let raw={};try{raw=JSON.parse(localStorage.getItem('forgeMedalCollectionV2')||'{}');}catch{}const all={};for(const d of MEDAL_DEFS)all[d.id]=Math.max(0,Math.min(d.max,Math.floor(Number(raw?.[d.id])||0)));for(const i of readFestivalBadgeCollection())all['season-'+i]=Math.max(1,all['season-'+i]);return all;}
function persistMedalCollection(onlyFestivals=false){if(sandboxSession||testRun||booting||day<1)return;const all=readMedalCollection(),current=stateMedalStars();for(const d of MEDAL_DEFS)if(!onlyFestivals||d.season!==undefined)all[d.id]=Math.max(all[d.id],current[d.id]);try{localStorage.setItem('forgeMedalCollectionV2',JSON.stringify(all));}catch{}}
function syncAchievementMedals(announce=true){
 if(!kitchen||day<1||booting)return;if(!kitchen.achievements)kitchen.achievements=cleanMedalAchievements(null);const stars=stateMedalStars();for(const d of MEDAL_DEFS.filter(d=>d.season===undefined))if(stars[d.id]>(kitchen.achievements.stars[d.id]||0)){kitchen.achievements.stars[d.id]=stars[d.id];if(announce){const msg='🏅 '+d.name+' '+(d.max===1?'已取得':stars[d.id]+'星達成');toast(msg+'！可到圖鑑館查看。');if(typeof showMicroMilestoneBanner==='function')showMicroMilestoneBanner(msg);}}persistMedalCollection();
}
function recordMedalHarvest(){if(!kitchen||day<1)return;if(!kitchen.achievements)kitchen.achievements=cleanMedalAchievements(null);kitchen.achievements.harvests=Math.min(1000000,kitchen.achievements.harvests+1);syncAchievementMedals();}
function albumMedalStars(){if(!albumFromHome)return stateMedalStars();const all=readMedalCollection(),merge=s=>{for(const d of MEDAL_DEFS)all[d.id]=Math.max(all[d.id],s[d.id]||0);};if(!sandboxSession){for(const entry of saves)merge(stateMedalStars(entry.state));if(!testRun)merge(stateMedalStars());}return all;}
const MEDAL_BONUSES={
 'season-0':['種子購價 -10%，收成 25% 機率返還種子','種子購價 -20%，收成 50% 機率返還種子','種子購價 -30%，收成 75% 機率返還種子，花朵成熟縮短 1 天'],
 'season-1':['所有武器成交價 +4%','所有武器成交價 +8%','所有武器成交價 +12%'],
 'season-2':['所有料理成交價 +4%','所有料理成交價 +8%','所有料理成交價 +12%'],
 'season-3':['冶煉過熱 -3 步、餐廳客人耐心 +3 步','冶煉過熱 -6 步、餐廳客人耐心 +6 步','冶煉過熱 -9 步、餐廳客人耐心 +9 步'],
 'exp-5':['遠征我方攻擊力 +6%'],
 'exp-10':['遠征我方防禦力 +8%（同步提高生命上限）'],
 'exp-15':['遠征我方速度 +8%'],
 'exp-20':['遠征開戰獲最大生命 10% 護盾、遠征勝利金幣 +15%'],
 gold:['冶煉每日任務金幣獎勵 +6%','冶煉每日任務金幣獎勵 +12%','冶煉每日任務金幣獎勵 +18%'],
 mithril:['附魔每層額外 +1 奧術傷害／+1 護盾，遠征攻擊 +2%','附魔每層額外 +2 奧術傷害／+2 護盾，遠征攻擊 +4%','附魔每層額外 +3 奧術傷害／+3 護盾，遠征攻擊 +6%'],
 chef4:['完成料理保鮮延長 +4 步','完成料理保鮮延長 +8 步','完成料理保鮮延長 +12 步'],
 chef5:['遠征攜帶料理補給效果 +8%','遠征攜帶料理補給效果 +16%','遠征攜帶料理補給效果 +25%'],
 decor:['裝飾行與版型補齊購價 -10%','裝飾行與版型補齊購價 -20%','裝飾行與版型補齊購價 -30%'],
 garden:['屬性武器成交價 +4%，收成 20% 機率額外 +1 精華','屬性武器成交價 +8%，收成 40% 機率額外 +1 精華','屬性武器成交價 +12%，收成 60% 機率額外 +1 精華']
};
function medalEffectText(id,tier=1){const list=MEDAL_BONUSES[id];return list?list[Math.max(0,Math.min(list.length-1,(tier||1)-1))]||'':'';}
function medalBonuses(state=null){
 const s=state?stateMedalStars(state):day>0&&kitchen?stateMedalStars():{};
 const l=id=>s[id]||0,spring=l('season-0'),summer=l('season-1'),autumn=l('season-2'),winter=l('season-3');
 const gold=l('gold'),mithril=l('mithril'),chef4=l('chef4'),chef5=l('chef5'),decor=l('decor'),garden=l('garden');
 return {
  seedDiscount:.1*spring,
  seedReturnChance:.25*spring,
  flowerSpeed:spring>=3?1:0,
  weaponSale:.04*summer,
  dishSale:.04*autumn,
  forgeHeatReduce:3*winter,
  kitchenPatienceBonus:3*winter,
  battleAtk:.06*l('exp-5')+.02*mithril,
  battleDef:.08*l('exp-10'),
  battleSpd:.08*l('exp-15'),
  battleStartShield:.1*l('exp-20'),
  expeditionGold:.15*l('exp-20'),
  questGold:.06*gold,
  enchantExtra:mithril,
  dishFreshBonus:4*chef4,
  supplyBoost:[0,.08,.16,.25][chef5],
  decorDiscount:.1*decor,
  elementWeaponSale:.04*garden,
  extraEssenceChance:.2*garden
 };
}
function activeMedalBonusTags(stars){
 const tags=[];
 for(const d of MEDAL_DEFS){const lv=stars[d.id]||0;if(lv>0)tags.push({id:d.id,name:d.name,level:lv,max:d.max,text:medalEffectText(d.id,lv)});}
 return tags;
}
function medalStarsHTML(level,max=3){return max===1?'<span class="medal-completion '+(level?'is-cleared':'is-locked')+'">'+(level?'✦ 已通關':'◇ 尚未通關')+'</span>':'<span class="medal-stars" aria-label="'+level+'星，共'+max+'星"><b>'+'★'.repeat(level)+'</b><i>'+'☆'.repeat(max-level)+'</i></span>';}
function medalCardMeterHTML(d,level){
 const current=medalProgress(d),target=d.goals[Math.min(level,2)],pct=Math.max(0,Math.min(100,Math.round(current/target*100)));
 return '<span class="medal-mini-track" aria-hidden="true"><i style="width:'+pct+'%"></i></span>';
}
function medalCategoryLabel(d){return d.season!==undefined?'四季紀念章 · 三星成就':d.stage?'遠征通關章 · 單次成就':'工藝與生活成就章 · 三星成就';}
function medalSummary(d,level){if(albumFromHome)return level?(d.max===1?'已取得':'最高 '+level+' 星'):'尚未取得';if(d.season!==undefined)return (level===3?'三星已完成':(level+1)+'星：原目標 ×'+(level+1))+' · 三天內完成';if(d.stage)return '打贏遠征第 '+d.stage+' 關';return d.text+' '+Math.min(medalProgress(d),d.goals.at(-1))+'/'+d.goals[Math.min(level,2)]+d.unit;}
function inspectMedal(id){
 const d=medalDefinition(id);if(!d)return;const level=albumMedalStars()[id]||0,maxed=level>=d.max,tier=d.max===1?(level?3:0):level;$('festivalBadgeTitle').textContent=d.name;let body='';
 const activeBuff='<div class="medal-current-buff '+(level?'is-active':'')+'"><small>'+(level?(albumFromHome?'最高星級全局加成（本局取得即生效）':'本局生效中加成'):'取得後全局加成')+'</small><strong>✦ '+medalEffectText(id,Math.max(1,level))+'</strong></div>';
 if(d.season!==undefined){
  const f=SEASON_FESTIVALS[d.season];
  body=activeBuff+'<p class="medal-lead">'+f.name+' · 每次該季三天內完成兩項目標，第三天領獎取得星級。</p>'
   +'<div class="medal-goals">'+[1,2,3].map(t=>'<p class="'+(level>=t?'earned':'')+'"><span class="medal-goal-mark" aria-hidden="true">'+(level>=t?'✓':'◇')+'</span><span class="medal-goal-text"><strong>'+t+'星</strong>：'+f.goals.map((g,i)=>festivalGoalText(d.season,i,t)+' ×'+g.n*t).join('、')+'<span class="medal-goal-reward">✦ '+medalEffectText(id,t)+'</span></span></p>').join('')+'</div>'
   +'<p class="medal-footnote">完成一星後，下次該季挑戰二星；再完成後挑戰三星（夏秋冬料理屬性門檻同步升至 30／40）。失敗維持原難度，三星後維持最高難度。</p>';
 }else if(d.stage){
  body=activeBuff+'<div class="medal-goals"><p class="'+(level?'earned':'')+'"><span class="medal-goal-mark" aria-hidden="true">'+(level?'✓':'◇')+'</span><span class="medal-goal-text">在本局遠征打贏第 '+d.stage+' 關，即可自動取得通關紀念章。<span class="medal-goal-reward">✦ '+medalEffectText(id,1)+'</span></span></p></div>'
   +'<p class="medal-footnote">此章為單次通關成就，沒有二星、三星。</p>';
 }else{
  const current=medalProgress(d),target=d.goals[Math.min(level,2)],pct=Math.max(0,Math.min(100,Math.round(current/target*100)));
  const runMeter=albumFromHome?'<p class="medal-progress-note">首頁保存歷來最高星級；以下數量需在同一局內累計。</p>':'<div class="medal-run-meter"><div class="medal-run-meter-head"><span>本局累計</span><strong>'+current+d.unit+' / '+target+d.unit+'</strong></div><div class="medal-progress-track" aria-hidden="true"><i style="width:'+pct+'%"></i></div></div>';
  body=activeBuff+'<div class="medal-goals">'+d.goals.map((n,i)=>'<p class="'+(level>i?'earned':'')+'"><span class="medal-goal-mark" aria-hidden="true">'+(level>i?'✓':'◇')+'</span><span class="medal-goal-text"><strong>'+(i+1)+'星</strong>：'+d.text+' '+n+d.unit+'<span class="medal-goal-reward">✦ '+medalEffectText(id,i+1)+'</span></span></p>').join('')+'</div>'
   +runMeter
   +'<p class="medal-footnote">'+(d.kind==='weapon'?'只計指定階級的一般武器，合成完成即計數，不必售出；各種武器可一起累計。':d.kind==='dish'?'只計指定階級的完成料理，合成完成即計數，不必售出；各種料理可一起累計。':d.id==='decor'?'計算已擁有的裝飾總件數，包含收藏與已放置、不同季節與日夜款。同款多件各計一件。':'每盆親自種植並收成的成熟花朵計一朵；春天雙倍精華仍只計一朵，寶箱精華不計。')+'</p>';
 }
 $('festivalBadgeBody').innerHTML='<p class="medal-category-pill">'+medalCategoryLabel(d)+'</p><div class="medal-showcase" data-medal-tier="'+tier+'" data-medal-maxed="'+maxed+'"><div class="festival-badge-large '+(level?'collected':'uncollected')+'">'+medalArt(id)+'</div></div>'+medalStarsHTML(level,d.max)+'<p class="medal-status-pill '+(level?'is-earned':'is-pending')+'">'+(level?(maxed&&d.max>1?'✦ 已取得 · 滿星達成':'✦ 已取得'):'尚未取得')+'</p>'+body;$('festivalBadgeP').style.display='flex';
}
function medalArt(id){
 const d=medalDefinition(id);if(!d)return '';if(d.season!==undefined)return festivalBadgeArt(d.season);let symbol='',colors=['#68556f','#d3a6b2','#523d3c','#a8665d'];
 if(d.stage){const i=[5,10,15,20].indexOf(d.stage);colors=[['#4f674c','#a8ca85','#4c3d2d','#9b794a'],['#73463b','#e9a35f','#632d2b','#b84c45'],['#475b85','#a3c8eb','#344269','#5b78b3'],['#5c4174','#e4b9f0','#4f2d5e','#9958b3']][i];symbol='<path fill="#2f3140" d="M18 16h7v-5h5v9h5v-9h5v5h7v30H18z"/><path fill="#d8bf83" d="M20 19h24v25H20zM20 15h4v8h-4zM29 13h5v10h-5zM40 15h4v8h-4z"/><path fill="#665449" d="M29 32h7v12h-7zM23 25h4v5h-4zM38 25h4v5h-4z"/><path fill="'+['#a5ca83','#f4ae5e','#a9d9ed','#e8b9ee'][i]+'" d="M28 23h9v7h-9z"/><path fill="#fff1c1" d="M30 24h4v3h-4z"/>';
  if(i>=1)symbol+='<path fill="#f2d38b" d="M13 41h6v7h26v-7h6v12H13z"/>';if(i>=2)symbol+='<path fill="#d7eafa" d="M11 18h4v19h-4zM49 18h4v19h-4z"/>';if(i===3)symbol+='<path fill="#fff1b2" d="M29 4h6v5h5v4h-5v5h-6v-5h-5V9h5z"/>';
 }else if(d.kind==='weapon'){const myth=d.id==='mithril';colors=myth?['#385578','#b4e9ee','#2d425c','#5884a8']:['#79582b','#f6d782','#63342c','#b85b46'];symbol='<path fill="#343747" d="M29 9h7v29h9v6h-9v11h-7V44h-9v-6h9z"/><path fill="'+(myth?'#a4e4ec':'#e7b857')+'" d="M31 11h3v25h-3zM23 39h19v3H23z"/><path fill="'+(myth?'#e7ffff':'#fff0a0')+'" d="M31 11h1v22h-1z"/><path fill="#98664b" d="M31 44h3v8h-3z"/><path fill="'+(myth?'#bc8ee7':'#ef865a')+'" d="M29 37h7v6h-7z"/><path fill="#fff2b9" d="M31 38h3v2h-3z"/>';
  symbol+='<path fill="'+(myth?'#a1cee9':'#e0aa50')+'" d="M16 19h7v5h-7zM12 23h15v7H12zM15 30h10v4H15zM43 24h6v4h-6zM40 28h12v8H40zM43 36h7v3h-7z"/>';
 }else if(d.kind==='dish'){const top=d.id==='chef5';colors=top?['#6a4563','#e9b5c3','#5c2f46','#ae5979']:['#66583b','#dec797','#633a30','#b3694e'];symbol='<path fill="#383c42" d="M12 34h40v11h-5v5H17v-5h-5z"/><path fill="#f1e3bb" d="M14 34h36v9h-5v4H19v-4h-5z"/><path fill="#bd9c76" d="M18 42h28v3H18z"/><path fill="#c18554" d="M19 25h25v14H19z"/><path fill="#edb764" d="M22 23h19v5H22zM19 29h25v5H19z"/><path fill="#63844f" d="M17 32h7v6h-7zM40 31h7v7h-7z"/><path fill="#db6b4f" d="M28 27h8v6h-8z"/><path fill="#e8e2c5" d="M23 14h3v7h-3zM32 10h3v9h-3zM41 14h3v7h-3z"/>';
  if(top)symbol+='<path fill="#e4c16e" d="M21 8h5v5h4v-5h5v5h4V8h5v9H21z"/><path fill="#fff0b9" d="M29 35h8v3h-8z"/>';
 }else if(d.id==='decor'){colors=['#4b695e','#c1d9af','#4c4632','#948653'];symbol='<path fill="#423b35" d="M14 27h4v-5h5v-5h9v-5h5v5h6v5h5v5h4v6h-5v20H19V33h-5z"/><path fill="#b16d58" d="M17 28h5v-5h6v-5h9v5h6v5h6v3H17z"/><path fill="#e0c68e" d="M22 33h22v17H22z"/><path fill="#6b5747" d="M30 38h7v12h-7z"/><path fill="#8db9b2" d="M24 36h4v7h-4zM39 36h3v7h-3z"/><path fill="#78a45d" d="M10 40h8v9h-8zM47 39h9v10h-9z"/><path fill="#dda15b" d="M11 48h7v5h-7zM48 48h7v5h-7z"/>';
 }else{colors=['#4c6343','#bddb92','#663c4b','#bd7389'];symbol='<path fill="#365343" d="M30 19h4v28h-4zM21 30h9v5h-9zM34 35h10v5H34z"/><path fill="#98bc6d" d="M20 28h8v4h-8zM36 33h8v4h-8z"/><path fill="#d689ab" d="M27 9h10v6h7v10h-7v6H27v-6h-7V15h7z"/><path fill="#f1b8be" d="M29 11h6v7h7v5h-7v6h-6v-6h-7v-5h7z"/><path fill="#ffe3a0" d="M28 18h9v7h-9z"/><path fill="#8b513d" d="M20 44h25v6h-3v6H23v-6h-3z"/><path fill="#c68b5f" d="M22 45h21v3H22zM25 49h14v5H25z"/>';}
 return pixelMedalArt(d.name,colors,symbol);
}


/* 後台設定 */
const ADM_PW="0000";
function askPwd(){
  if($("title").style.display==="none")return;
  $("pwi").value="";$("pwe").textContent="";
  $("pw").style.display="flex";
  gameTimeout(()=>$("pwi").focus(),60);
}
$("pwb").onclick=()=>{
  if($("pwi").value===ADM_PW){$("pw").style.display="none";openAdmin(true)}
  else $("pwe").textContent="密碼錯誤";
};
$("pwi").onkeydown=e=>{if(e.key==="Enter")$("pwb").click()};
$("pwc").onclick=()=>{$("pw").style.display="none"};
function restartSandboxFromScratch(){
 saveReviewProgress();
 const old=localStorage.getItem(REVIEW_SAVE_KEY);if(old)localStorage.setItem(REVIEW_PREVIOUS_KEY,old);
 reviewRestoring=true;
 try{
  enterSandboxSession();
  if(sandboxSession){
   resetRunState('normal',{test:true});
   skills.mm=1;coins=1e12;sp=9999;
   reviewMetrics={activeMs:0,lastActive:Date.now(),crafted:0,served:0,spoiled:0,supplies:0,supplyTypes:{},battles:[],nights:0,nightTurns:0};
   showTown();
   toast('🔄 已為後台模式重新開始全新一局（第 1 天）！');
  }
 }finally{reviewRestoring=false;}
 saveReviewProgress();
}
function enterSandboxSession(){
 if(sandboxSession){showTown();return;}
 sandboxProfile={playerName,avatar:normalizeAvatar(playerAvatar),muted,hi,recs:JSON.parse(JSON.stringify(recs)),saves:JSON.parse(JSON.stringify(saves)),weapons:[...weaponAlbum],blueprints:[...legendBlueprints],legends:[...legendCollection]};sandboxEpoch++;sandboxStorage.clear();sandboxSession=true;document.body.classList.toggle('is-pixel-ui',true);
 $('title').style.display='none';cheat.m=true;cheat.s=true;start('normal',{test:true});
 skills.mm=1;coins=1e12;sp=9999;cityRevision++;seasonNoticePending=false;closeP('seasonP');render();showTown();toast('🧪 後台測試 · 無限金錢與冶煉技能點 · 測試進度獨立保存');
}
function openAdmin(promptRestart=false){
 installKitchenPreviewCatalog(true);
 if(sandboxSession)return enterSandboxSession();
 const saved=readReviewProgress();reviewRestoring=true;
 try{enterSandboxSession();if(saved)restoreReviewProgress(saved,false);}finally{reviewRestoring=false;}
 saveReviewProgress();
 if(promptRestart&&typeof confirmBox==='function'){
  confirmBox('🧪 進入後台測試模式','是否要「重新開始遊戲」，從第 1 天全新開始測試？（按「取消」則繼續保留目前後台進度，正式存檔不受影響）','重新開始遊戲',restartSandboxFromScratch);
 }
}
function nextSandboxDay(){
 if(!sandboxSession)return;setSandboxNight(false);$("kitchenP").hidden=true;$("kitchenModal").hidden=true;stopExpeditionPlayback();closeCityPanels();architect.active=false;architect.selected=null;architect.placing=null;pendingChests++;newDay();seasonNoticePending=false;closeP('seasonP');coins=1e12;sp=9999;lives=3;render();showTown();
}
function finishSandbox(){
 expeditionLabFood=null;if(sandboxSession)saveReviewProgress();
 if(reviewSaveTimer!==null){clearTimeout(reviewSaveTimer);reviewSaveTimer=null;}
 $('reviewProgressP').style.display='none';clearKitchenPreview(false);
 if(!sandboxSession)return;
 sandboxNight=false;kitchen=null;cancelKitchenDrag();$("kitchenP").hidden=true;$("kitchenModal").hidden=true;weaponMastery=new Map();stopCityAnimals();cancelCityPresetSave();sandboxEpoch++;sandboxStorage.clear();cityThumbnailCache.clear();cityPreviewCache.clear();cityPreviewRequest++;sandboxSession=false;document.body.classList.toggle('is-pixel-ui',false);
 if(sandboxProfile){playerName=sandboxProfile.playerName;playerAvatar=normalizeAvatar(sandboxProfile.avatar);muted=sandboxProfile.muted;hi=sandboxProfile.hi;recs=sandboxProfile.recs;saves=sandboxProfile.saves;weaponAlbum.clear();sandboxProfile.weapons.forEach(k=>weaponAlbum.add(k));legendBlueprints.clear();sandboxProfile.blueprints.forEach(k=>legendBlueprints.add(k));legendCollection.clear();sandboxProfile.legends.forEach(k=>legendCollection.add(k));}sandboxProfile=null;
 cheat.m=false;cheat.s=false;testRun=false;active=false;runId=0;day=0;phase='play';coins=0;earned=0;magic=0;all=0;qDone=0;
 best=Array(10).fill(null);g=Array(W*H).fill(null);pack=[];bag=[];hand=null;resetRunCollections();legendDemoBlueprints.clear();legendDemoCollection.clear();legendProjects=[];architect.active=false;architect.placing=null;architect.selected=null;closeCityPanels();
 lowEffects=localStorage.getItem("forgeLowEffectsV1")==="1";document.body.classList.toggle("low-effects",lowEffects);
 installKitchenPreviewCatalog(false);clearKitchenPreviewScene();clearGeminiTown();cityState=freshCity();cityRevision++;
}

function showHelp(){$("help").style.display="flex"}
const townModalIds=['festivalBadgeP','festivalP','architectConfirmP','friendsP','forgeSettlementP','backupP','blueprintGoalP','leaderboardP','leaderboardDetailP','ultimateArtP','chestP','townLootP','townSkillP','weaponStatsP','expeditionP','legendBlueprintP','blueprintProjectP','avatarCreatorP','weaponAlbumP','weaponInspectP','seasonP','help','shopP','qP','colP','sk','bagP','rw','gcP','recP','nm','svP','pw','decorShopP','decorInventoryP','cityLayoutsP','cityLayoutPreviewP','cf','ov','greenhouseP','seedP'];
function dismissModal(id){
 if(id==='forgeSettlementP'){closeP(id);showTown();}
 else if(id==='avatarCreatorP')cancelAvatar();
 else if(id==='expeditionP')closeExpedition();
 else if(id==='townLootP'){if(chestOpening)return;closeP(id);}
 else if(id==='greenhouseP'){closeP('seedP');closeP(id);}
 else if(id==='nm')$('nmq').click();
 else if(id==='pw')$('pwc').click();

 else if(id==='cityLayoutPreviewP'){cityPreviewRequest++;closeP(id);}
 else if(id==='sk')$('skb').click();
 else if(id==='cf')$('cfn').click();
 else if(id==='ov'){closeP(id);goHome();}
 else closeP(id);
 syncTownMotion();
}
function syncTownMotion(){
 const paused=!$('portraitGuard').hidden||$('townP').style.display!=='flex'||!!document.hidden||townModalIds.some(id=>{const d=$(id).style.display;return d==='flex'||d==='block'});
 townMotionPaused=paused;$('townP').classList.toggle('town-motion-paused',paused);
 townVisitorAnimations.forEach(a=>paused?a.pause?.():a.play?.());townPetAnimations.forEach(a=>paused||lowEffects?a.pause?.():a.play?.());townDecorAnimations.forEach(a=>paused||lowEffects?a.pause?.():a.play?.());if(!paused&&!lowEffects){ensureCityPetsMoving();if(typeof ensureTownPetsMoving==='function')ensureTownPetsMoving();}
 if(!paused)scheduleTownBirds();
}
function installTownMotionObserver(){
 if(typeof MutationObserver==='undefined')return;
 const observer=new MutationObserver(syncTownMotion);['townP',...townModalIds].forEach(id=>observer.observe($(id),{attributes:true,attributeFilter:['style','hidden']}));document.addEventListener('visibilitychange',syncTownMotion);syncTownMotion();
}

function openP(id){if((id==='shopP'||id==='greenhouseP')&&typeof isForgeEnabled==='function'&&!isForgeEnabled()){toast('餐廳模式未開放此建築。');return;}$(id).style.display="flex";render();if(id==='greenhouseP')renderGreenhousePanel();}
function closeP(id){$(id).style.display="none"}let sceneTransitionCurrent='遊戲首頁',sceneTransitionRun=null,sceneTransitionApplying=false;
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

let fitQueued=false;
function fit(){
  if(fitQueued)return;
  fitQueued=true;
  requestAnimationFrame(()=>{
    fitQueued=false;
    if(document.documentElement.classList.contains("portrait-guarded"))return;
    const ap=$("app"),pl=$("play"),wb=$("workbench");
    const vv=window.visualViewport;
    if(!vv||Math.abs(vv.scale-1)<.05){
      const h=Math.round(Math.max(window.innerHeight,document.documentElement.clientHeight,vv?vv.height:0));
      const value=h+"px";
      if(document.documentElement.style.getPropertyValue("--viewport-height")!==value)
        document.documentElement.style.setProperty("--viewport-height",value);
    }
    const style=getComputedStyle(ap);
    const usableHeight=ap.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
    const compact=usableHeight<720?"true":"false";
    if(ap.dataset.compact!==compact)ap.dataset.compact=compact;
    const qW=$("q")?.offsetWidth||64;
    const cell=Math.max(24,Math.floor(Math.min((pl.clientWidth-qW-6-36)/5,(pl.clientHeight-40)/6)));
    ap.style.setProperty("--cs",cell+"px");
    ap.style.setProperty("--ch",cell+"px");
    ap.dataset.boardOverflow=Math.max(wb.offsetHeight,$("q").offsetHeight)>pl.clientHeight+1?"true":"false";
    const kp=$("kitchenP"),kMain=kp&&kp.querySelector?kp.querySelector("main"):null;
    if(kMain&&kMain.clientWidth>0&&kMain.clientHeight>0){
      const kqW=$("kitchenQueue")?.offsetWidth||49;
      const kCell=Math.max(18,Math.floor(Math.min((kMain.clientWidth-kqW-6-36)/5,(kMain.clientHeight-40)/6)));
      kp.style.setProperty("--kcs",kCell+"px");
    }
  });
}
// Keep the saved web app at a fixed page scale while preserving single-finger play.
for(const eventName of ["gesturestart","gesturechange","gestureend"])
  document.addEventListener(eventName,e=>e.preventDefault(),{passive:false});
document.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
// Block Safari double-tap zoom while preserving the second game/button tap.
let lastPageTap=null,pageTapStart=null;
document.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){pageTapStart=null;lastPageTap=null;return;}
  const t=e.touches[0];pageTapStart={x:t.clientX,y:t.clientY};
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(!pageTapStart||e.touches.length!==1){pageTapStart=null;return;}
  const t=e.touches[0];if(Math.hypot(t.clientX-pageTapStart.x,t.clientY-pageTapStart.y)>10)pageTapStart=null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!pageTapStart||e.touches.length||!e.changedTouches.length){pageTapStart=null;return;}
  pageTapStart=null;const t=e.changedTouches[0],now=performance.now();
  const doubleTap=lastPageTap&&now-lastPageTap.time<320&&Math.hypot(t.clientX-lastPageTap.x,t.clientY-lastPageTap.y)<24;
  lastPageTap={time:now,x:t.clientX,y:t.clientY};
  if(!doubleTap)return;
  const target=e.target instanceof Element?e.target:null;
  if(target&&target.closest('input,textarea,[contenteditable="true"]'))return;
  e.preventDefault();
  const action=target&&target.closest('button,a,.c,.qc');
  if(action&&!action.closest('[data-drag]')&&!action.classList.contains('wc'))action.click();
},{passive:false});
document.addEventListener('dblclick',e=>{if(!(e.target instanceof Element)||!e.target.closest('input,textarea,[contenteditable="true"]'))e.preventDefault();},{passive:false});
window.addEventListener("resize",fit);
window.addEventListener("load",fit);
window.addEventListener("orientationchange",fit);
if(window.visualViewport){visualViewport.addEventListener("resize",fit);visualViewport.addEventListener("scroll",fit);}
window.addEventListener("pageshow",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
try{
  const ro=new ResizeObserver(fit);
  ro.observe($("play"));ro.observe($("app"));
  const kMain=$("kitchenP")?.querySelector?.("main");
  if(kMain)ro.observe(kMain);
}catch(e){}
$("tl").innerHTML=[0,1,4,9].map((c,k)=>'<button type="button" class="home-admin-icon" onclick="askPwd()" aria-label="開啟後台測試密碼">'+hex(c,C[k+1],"",k+1)+'</button>').join("");
setInterval(()=>{if(!busy)saveNow()},3000);
addEventListener("pagehide",saveNow);
document.addEventListener("visibilitychange",()=>{
  if(document.hidden)saveNow();
});
(()=>{
  const t=document.createElement("div");t.className="emw";$("title").appendChild(t);
  for(let i=0;i<16;i++){
    const e=document.createElement("i");e.className="em2";
    e.style.cssText=`left:${Math.random()*100}%;--d:${5+Math.random()*6}s;--s:${2+Math.random()*3}px;animation-delay:-${Math.random()*8}s`;
    t.appendChild(e);
  }
})();
let friendsRequestVersion=0,friendsRows=[],friendLayouts=[],mySharedLayouts=[],friendsSelected=null,friendsMutating=false;
function socialAllowed(){return !!onlinePlayer&&!sandboxSession&&!testRun&&!booting;}
function friendCanApply(){return active&&day>0&&lives>0&&$('townP').style.display==='flex'&&$('title').style.display==='none';}
function friendCityPreset(id){return friendLayouts.find(p=>p.id===id)||null;}
function socialStatus(text){$('friendsStatus').textContent=text;}
function socialStillCurrent(profile,version){return onlinePlayer?.id===profile.id&&version===friendsRequestVersion;}
async function openFriends(){
 const version=++friendsRequestVersion;friendsRows=[];friendLayouts=[];friendsSelected=null;mySharedLayouts=[];$('friendsP').style.display='flex';$('friendLayoutsSection').hidden=true;
 $('friendsIdentity').textContent=onlinePlayer?'玩家：'+onlinePlayer.name:'先建立或取回排行榜玩家身份，即可使用好友。';$('friendName').disabled=!socialAllowed();$('friendAdd').disabled=!socialAllowed();$('friendsAccount').hidden=!!onlinePlayer;$('friendsList').innerHTML='';$('mySharedLayouts').innerHTML='';
 if(!socialAllowed()){socialStatus(sandboxSession||testRun?'後台與教學不會讀寫好友或分享造景。':'好友清單會跟隨你的玩家身份保存。');return;}
 const profile={...onlinePlayer};socialStatus('正在讀取好友…');
 try{const [data,shared]=await Promise.all([onlineAPI('friends',{profile}),onlineAPI('layouts/mine',{profile})]);if(!socialStillCurrent(profile,version))return;friendsRows=data.friends;mySharedLayouts=shared.layouts;renderFriends();socialStatus('以完整玩家名稱加入好友；每位好友只顯示個人最高成績。');}
 catch(e){if(socialStillCurrent(profile,version))socialStatus(e.status===404?'好友服務尚待更新，請稍後再試。':e.message);}
}
function renderFriends(){
 $('friendsList').innerHTML=friendsRows.length?friendsRows.map((f,i)=>'<article class="friend-row"><span class="player-avatar">'+avatarSVG(normalizeAvatar(f.best?.avatar||AVATAR_DEFAULT))+'</span><div><b>'+esc(f.name)+'</b><small>'+(f.best?'最高 '+f.best.score.toLocaleString()+' 分 · 第 '+f.best.day+' 天':'尚未上傳成績')+'</small></div><button data-friend-layouts="'+i+'">造景</button><button data-friend-remove="'+i+'" aria-label="移除好友'+esc(f.name)+'">×</button></article>').join(''):'<p class="city-note">還沒有好友，輸入玩家名稱來加入。</p>';
 $('mySharedLayouts').innerHTML='<h3>我分享的造景</h3>'+(mySharedLayouts.length?mySharedLayouts.map(p=>'<div class="friend-shared-row"><span>'+esc(p.name)+'<small>'+cityContextLabel(DECOR_SEASONS.indexOf(p.season),p.night)+'</small></span><button data-unshare-layout="'+esc(p.id)+'">取消分享</button></div>').join(''):'<p class="city-note">在建築師的城鎮版型中，按「分享給好友」即可分享；不會自動上傳。</p>');
}
async function addFriendByName(){
 if(!socialAllowed()||friendsMutating)return;const profile={...onlinePlayer},name=$('friendName').value.trim();if(!name){socialStatus('請輸入好友的完整玩家名稱。');return;}friendsMutating=true;$('friendAdd').disabled=true;
 try{await onlineAPI('friends/add',{method:'POST',body:{name},profile});if(onlinePlayer?.id!==profile.id)return;$('friendName').value='';await openFriends();socialStatus('已加入好友「'+name+'」。');}catch(e){socialStatus(e.message);}finally{friendsMutating=false;$('friendAdd').disabled=!socialAllowed();}
}
async function removeFriend(index){
 const friend=friendsRows[index];if(!socialAllowed()||!friend||friendsMutating)return;const profile={...onlinePlayer};friendsMutating=true;
 try{await onlineAPI('friends/remove',{method:'POST',body:{friendId:friend.playerId},profile});if(onlinePlayer?.id===profile.id){await openFriends();socialStatus('已移除好友。');}}catch(e){socialStatus(e.message);}finally{friendsMutating=false;}
}
async function openFriendLayouts(index){
 const friend=friendsRows[index];if(!socialAllowed()||!friend)return;const profile={...onlinePlayer},version=++friendsRequestVersion,season=DECOR_SEASONS[seasonIndex()],night=isSandboxNight();friendsSelected=friend;friendLayouts=[];$('friendLayoutsSection').hidden=false;$('friendLayoutsTitle').textContent=friend.name+' · '+cityContextLabel()+'造景';$('friendLayoutsList').innerHTML='';$('friendLayoutsNote').textContent='正在讀取好友分享的版型…';
 try{const data=await onlineAPI('friends/layouts?friendId='+encodeURIComponent(friend.playerId)+'&season='+season+'&night='+(night?'1':'0'),{profile});if(!socialStillCurrent(profile,version)||season!==DECOR_SEASONS[seasonIndex()]||night!==isSandboxNight())return;
  friendLayouts=data.layouts.map(p=>({...p,id:'friend-'+friend.playerId+'-'+p.id,sourceId:p.id,authorName:friend.name}));$('friendLayoutsNote').textContent='僅顯示目前季節與時段。缺少的裝飾可補齊；套用後仍需按建築師 ✅ 確認儲存。';
  $('friendLayoutsList').innerHTML=friendLayouts.length?friendLayouts.map(p=>{const q=quoteCityPreset(p);return '<article class="friend-layout-card"><b>'+esc(p.name)+'</b><small>'+p.items.length+' 件裝飾 · '+(q.cost?'缺少裝飾共 '+q.cost+' 金幣':'裝飾已備齊')+'</small><button data-friend-preview-layout="'+esc(p.id)+'">預覽造景</button><button class="pri" data-friend-apply-layout="'+esc(p.id)+'" '+(!q.valid||!friendCanApply()||coins<q.cost?'disabled':'')+'>'+(q.cost?'補齊並套用':'套用造景')+'</button></article>';}).join(''):'<p>好友還沒有分享這個季節與時段的造景。</p>';
 }catch(e){if(socialStillCurrent(profile,version))$('friendLayoutsNote').textContent=e.message;}
}
function applyFriendCityLayout(id){
 const p=friendCityPreset(id);if(!socialAllowed()||!friendCanApply()||!p||p.season!==DECOR_SEASONS[seasonIndex()]||!!p.night!==isSandboxNight())return false;
 if(!architect.active){beginCityEdit();renderTown();}const result=applyCityLayout(id,true);if(result)closeP('friendsP');return result;
}
function shareCityPreset(id){
 const p=readCityPresets().find(p=>p.id===id);if(!p)return;if(!socialAllowed()||onlineNameKey(playerName)!==onlineNameKey(onlinePlayer.name)){toast('請使用這局玩家的排行榜身份；後台與教學不分享造景。');return;}
 if(!cityContextEditable()||p.season!==DECOR_SEASONS[seasonIndex()]||!!p.night!==isSandboxNight()){toast('只能分享目前季節與時段的版型。');return;}
 confirmBox('分享造景給好友？','會上傳「'+p.name+'」的擺設、玩家名稱與頭像；加入你為好友的玩家即可預覽及套用。','分享',()=>publishCityPreset(p));
}
async function publishCityPreset(p){
 if(!socialAllowed()||!cityContextEditable()||p.season!==DECOR_SEASONS[seasonIndex()]||!!p.night!==isSandboxNight())return false;const profile={...onlinePlayer};
 try{await onlineAPI('layouts/share',{method:'POST',body:{id:p.id,name:p.name,season:p.season,night:!!p.night,items:p.items,avatar:normalizeAvatar(playerAvatar)},profile});if(onlinePlayer?.id===profile.id)toast('已分享造景；好友可在對應季節與時段套用。');return true;}catch(e){toast('分享未完成：'+e.message);return false;}
}
async function unshareCityPreset(id){if(!socialAllowed())return;const profile={...onlinePlayer};try{await onlineAPI('layouts/remove',{method:'POST',body:{id},profile});if(onlinePlayer?.id===profile.id){await openFriends();socialStatus('已取消分享，自己的儲存版型仍保留。');}}catch(e){socialStatus(e.message);}}
function installFriendsControls(){
 $('friendsList').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.friendLayouts!==undefined)openFriendLayouts(+b.dataset.friendLayouts);else if(b.dataset.friendRemove!==undefined)removeFriend(+b.dataset.friendRemove);};
 $('mySharedLayouts').onclick=e=>{const b=e.target.closest('[data-unshare-layout]');if(b&&!b.disabled)unshareCityPreset(b.dataset.unshareLayout);};
 $('friendLayoutsList').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.friendPreviewLayout)openCityLayoutPreview(b.dataset.friendPreviewLayout).catch(()=>toast('暫時無法產生預覽，請再試一次。'));else if(b.dataset.friendApplyLayout)applyFriendCityLayout(b.dataset.friendApplyLayout);};
}
installFriendsControls();

const LEADERBOARD_ORIGIN='https://forge-master-leaderboard.adeption.chatgpt.site';
const LB_PROFILE_KEY='forgeOnlinePlayerV1',LB_PENDING_KEY='forgeOnlinePendingV1';
let onlinePlayer=null,onlineRows=[],onlineMine=null,onlineBusy=false,onlineTimer=null,onlineNameCallback=null;
let onlineRequestVersion=0,onlineNameRequestVersion=0,onlineLastUpload=0,leaderboardSearchQuery='';
function readOnline(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')||fallback;}catch{return fallback;}}
function onlineNameKey(name){return String(name||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();}
function onlineAllowed(){return !sandboxSession&&!testRun&&!booting&&day>0&&onlinePlayer&&onlineNameKey(playerName)===onlineNameKey(onlinePlayer.name);}
function loadOnlinePlayer(){const p=readOnline(LB_PROFILE_KEY,null);onlinePlayer=p&&typeof p.id==='string'&&typeof p.name==='string'&&/^[a-f0-9]{64}$/.test(p.key)?p:null;}
loadOnlinePlayer();
async function onlineAPI(route,{method='GET',body,profile=onlinePlayer,signal}={}){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 const abort=()=>controller.abort();signal?.addEventListener('abort',abort,{once:true});
 try{
  const headers={};if(body!==undefined)headers['Content-Type']='application/json';if(profile?.key)headers.Authorization='Bearer '+profile.key;
  const response=await fetch(LEADERBOARD_ORIGIN+'/api/'+route,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,credentials:'omit',cache:'no-store',keepalive:route==='submit'});
  const data=await response.json();if(!response.ok)throw Object.assign(new Error(data.error||'排行榜暫時無法使用'),{status:response.status});return data;
 }catch(e){if(e.name==='AbortError')throw new Error('連線逾時，請確認網路後重試');throw e;}
 finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
function createOnlineKey(){if(!globalThis.crypto?.getRandomValues)throw new Error('此瀏覽器無法建立玩家識別碼');return Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');}
function storeOnlinePlayer(p,key){onlinePlayer={id:p.id,name:p.name,key};localStorage.setItem(LB_PROFILE_KEY,JSON.stringify(onlinePlayer));onlineMine=null;renderOnlineAccount();}
async function claimOnlineName(name){
 if(sandboxSession||testRun)throw new Error('後台與教學不使用排行榜身份');
 if(onlinePlayer){if(onlineNameKey(name)!==onlineNameKey(onlinePlayer.name))throw new Error('目前使用「'+onlinePlayer.name+'」。若是另一位玩家，請先在排行榜選擇「切換玩家」。');return onlinePlayer;}
 let draft=readOnline('forgeOnlineClaimV1',null);
 if(draft&&onlineNameKey(draft.name)===onlineNameKey(name)){try{const own=await onlineAPI('me',{profile:{key:draft.key}});storeOnlinePlayer(own.player,draft.key);localStorage.removeItem('forgeOnlineClaimV1');return onlinePlayer;}catch(e){if(e.status!==401)throw e;}}
 const checking=await onlineAPI('name-check?name='+encodeURIComponent(name),{profile:null});if(!checking.available)throw new Error('這個名稱已被使用，請換一個名稱；若是你本人，可用玩家識別碼取回。');
 // Persist an unlisted claim key before the request so an interrupted response can be retried safely.
 if(!draft||onlineNameKey(draft.name)!==onlineNameKey(checking.name)){draft={name:checking.name,key:createOnlineKey()};localStorage.setItem('forgeOnlineClaimV1',JSON.stringify(draft));}
 const result=await onlineAPI('register',{method:'POST',body:{name:draft.name,ownerKey:draft.key},profile:null});storeOnlinePlayer(result.player,draft.key);localStorage.removeItem('forgeOnlineClaimV1');return onlinePlayer;
}
function onlineWeapon(w,c){if(!w)return null;const out={k:'w',c,t:w.t,m:w.m||0,b:w.b||0};for(const k of ['cs','parts','dts','element','legendId','legendCore','legendPrice','stars','starXp'])if(w[k]!==undefined)out[k]=JSON.parse(JSON.stringify(w[k]));return out;}
function captureOnlineRecord(){
 if(!onlineAllowed()||score()<=0)return null;
 return {mode:'normal',runMode:typeof activeRunMode==='function'?activeRunMode():'normal',runScope:typeof activeRunScope==='function'?activeRunScope():'both',testRun:false,sandbox:false,runId:String(runId),score:score(),earned,magic,day,served:all,quests:qDone,expedition:expeditionState.cleared.length,avatar:normalizeAvatar(playerAvatar),weapons:best.map((w,c)=>onlineWeapon(w,c)),skills:{...skills}};
}
function historicalOnlineRecord(r){
 if(!onlinePlayer||onlineNameKey(r.name)!==onlineNameKey(onlinePlayer.name)||!Number.isSafeInteger(r.score)||r.score<=0)return null;
 const legacy=!Number.isSafeInteger(r.earned)||!Number.isSafeInteger(r.magic);
 return {mode:'normal',runMode:r.runMode||'normal',runScope:r.runScope||'both',testRun:false,sandbox:false,legacy,runId:String(r.id),score:r.score,earned:legacy?0:r.earned,magic:legacy?0:r.magic,day:legacy?0:r.day,served:r.served||0,quests:r.quests||0,expedition:r.expedition||0,avatar:normalizeAvatar(r.avatar||AVATAR_DEFAULT),weapons:Array.from({length:10},(_,c)=>onlineWeapon(r.best?.[c],c)),skills:r.skills||{}};
}
function queueOnlineRecord(immediate=false){
 if(sandboxSession||testRun||booting||!onlinePlayer)return;
 const record=[captureOnlineRecord(),...recs.map(historicalOnlineRecord)].filter(Boolean).sort((a,b)=>b.score-a.score)[0];if(!record)return;
 const records=readOnline(LB_PENDING_KEY,{}),previous=records[onlinePlayer.id];if(onlineMine&&record.score<=onlineMine.score&&!previous)return;
 if(!previous||record.score>previous.score){records[onlinePlayer.id]=record;localStorage.setItem(LB_PENDING_KEY,JSON.stringify(records));}
 if(onlineTimer!==null)clearTimeout(onlineTimer);onlineTimer=setTimeout(()=>{onlineTimer=null;flushOnlineRecord(false);},immediate?0:Math.max(1800,15000-(Date.now()-onlineLastUpload)));
}
async function flushOnlineRecord(manual=false){
 if(sandboxSession||testRun||!onlinePlayer||onlineBusy)return false;
 const profile={...onlinePlayer},pending=readOnline(LB_PENDING_KEY,{})[profile.id];
 if(!pending){if(manual)$('leaderboardStatus').textContent=onlineMine?'目前已是最高紀錄。':'還沒有可上傳的正式遊戲成績。';return false;}
 onlineBusy=true;if(manual)$('leaderboardStatus').textContent='正在同步最高紀錄…';
 try{
  const result=await onlineAPI('submit',{method:'POST',body:pending,profile});
  const records=readOnline(LB_PENDING_KEY,{});if(records[profile.id]?.score<=pending.score){delete records[profile.id];localStorage.setItem(LB_PENDING_KEY,JSON.stringify(records));}
  if(onlinePlayer?.id===profile.id){onlineMine=result.best;if($('leaderboardP').style.display==='flex'){renderOnlineAccount();$('leaderboardStatus').textContent=result.improved?'最高紀錄已更新！':'已同步，保留原本較高的成績。';}}
  onlineLastUpload=Date.now();return true;
 }catch(e){if(manual)$('leaderboardStatus').textContent=e.message+'；紀錄已保留，連線後可重試。';return false;}
 finally{onlineBusy=false;}
}
function renderOnlineAccount(){
 const p=onlinePlayer;
 const pending=p?readOnline(LB_PENDING_KEY,{})[p.id]:null;
 const pendingNote=pending?'（待同步 '+pending.score.toLocaleString()+' 分）':'';
 $('leaderboardIdentity').innerHTML=p?pxIcon('trophy')+' 玩家：<b>'+esc(p.name)+'</b> · '+(onlineMine?'目前第 <b>'+onlineMine.rank+'</b> 名 · 最高 <b>'+onlineMine.score.toLocaleString()+'</b> 分':'尚未上傳成績')+pendingNote:'建立唯一玩家名稱，即可加入排行榜。';
 $('leaderboardRegisterForm').hidden=!!p;$('leaderboardAccountActions').hidden=!p;$('leaderboardKeyBox').hidden=true;
 $('leaderboardSwitch').hidden=!p;$('leaderboardSync').disabled=!p||sandboxSession||testRun;
 $('leaderboardLocalOnly').hidden=!(sandboxSession||testRun);
}
async function openLeaderboard(){
 const version=++onlineRequestVersion;$('leaderboardP').style.display='flex';renderOnlineAccount();$('leaderboardStatus').textContent='讀取排行榜中…';$('leaderboardList').innerHTML='';
 try{
  const data=await onlineAPI('leaderboard',{profile:null});if(version!==onlineRequestVersion)return;onlineRows=data.entries;
  $('leaderboardTotal').textContent='共 '+data.total+' 位玩家 · 顯示前 100 名';renderLeaderboardRows();
  if(onlinePlayer&&!sandboxSession&&!testRun){try{const profileId=onlinePlayer.id,mine=await onlineAPI('me');if(version===onlineRequestVersion&&onlinePlayer?.id===profileId){onlineMine=mine.best;renderOnlineAccount();}}catch(e){if(version===onlineRequestVersion)$('leaderboardStatus').textContent=e.message;return;}}
  if(version===onlineRequestVersion)$('leaderboardStatus').textContent='每位玩家只保留最高分，點擊紀錄可查看最佳武器。';
 }catch(e){if(version===onlineRequestVersion)$('leaderboardStatus').textContent='無法讀取排行榜：'+e.message+'，請稍後重新整理。';}
}
function leaderboardModeLabel(r){
 if(!r)return '';
 const scope=r.runScope&&typeof RUN_SCOPES!=='undefined'?RUN_SCOPES[r.runScope]?.name:'';
 const mode=r.runMode&&r.runMode!=='normal'&&typeof RUN_MODES!=='undefined'?RUN_MODES[r.runMode]?.name:'';
 return [scope,mode].filter(Boolean).join(' · ');
}
function jumpToMyLeaderboardRank(){
 const me=$('leaderboardList')?.querySelector('.leaderboard-row.is-me');
 if(!me){toast('目前前 100 名榜單中尚未找到你的紀錄。');return;}
 me.scrollIntoView({behavior:'smooth',block:'center'});
 me.classList.remove('is-pulse');void me.offsetWidth;me.classList.add('is-pulse');
}
function renderLeaderboardRows(){
 const list=$('leaderboardList');if(!list)return;
 if(!onlineRows.length){
  list.innerHTML='<div class="lb-empty">第一個傳奇故事，等待你來寫下。<p>目前還沒有上傳的紀錄。</p></div>';
  return;
 }
 const q=onlineNameKey(leaderboardSearchQuery);
 const indexed=onlineRows.map((r,i)=>({r,i})).filter(({r})=>!q||onlineNameKey(r.name).includes(q));
 const hasMe=onlineRows.some(r=>r.playerId===onlinePlayer?.id);
 const toolbar='<div class="lb-toolbar"><input id="leaderboardSearchInput" type="search" maxlength="20" placeholder="搜尋玩家名稱…" value="'+esc(leaderboardSearchQuery)+'" aria-label="搜尋排行榜玩家">'+(hasMe?'<button type="button" class="lb-jump-me" onclick="jumpToMyLeaderboardRank()">定位我的名次</button>':'')+'</div>';
 const rowsHtml=indexed.length?indexed.map(({r,i})=>{
  const rankCls=r.rank===1?' is-top1':r.rank===2?' is-top2':r.rank===3?' is-top3':'';
  const rankBadge=r.rank<=3?pxIcon('trophy'):'#'+r.rank;
  const modeTag=leaderboardModeLabel(r);
  const sub=r.day?'第 '+r.day+' 天 · 遠征 '+r.expedition+'/20'+(modeTag?' · '+modeTag:''):'舊版最高紀錄';
  return '<button class="leaderboard-row'+(r.playerId===onlinePlayer?.id?' is-me':'')+rankCls+'" data-online-row="'+i+'"><b class="lb-rank">'+rankBadge+'</b><span class="lb-avatar">'+avatarSVG(normalizeAvatar(r.avatar))+'</span><span class="lb-name"><em>'+esc(r.name)+'</em><small>'+esc(sub)+'</small></span><strong>'+r.score.toLocaleString()+'<small>分</small></strong></button>';
 }).join(''):'<div class="lb-empty">找不到符合「'+esc(leaderboardSearchQuery)+'」的玩家。</div>';
 list.innerHTML=toolbar+rowsHtml;
 const inp=$('leaderboardSearchInput');
 if(inp){
  inp.oninput=e=>{
   leaderboardSearchQuery=e.target.value||'';
   const pos=e.target.selectionStart||leaderboardSearchQuery.length;
   renderLeaderboardRows();
   const next=$('leaderboardSearchInput');
   if(next){next.focus();try{next.setSelectionRange(pos,pos);}catch{}}
  };
 }
}
function openLeaderboardRecord(index){
 const r=onlineRows[index];if(!r)return;
 const modeTag=leaderboardModeLabel(r);
 $('leaderboardDetailTitle').textContent='第 '+r.rank+' 名 · '+r.name;
 $('leaderboardDetailProfile').innerHTML='<span class="lb-detail-avatar">'+avatarSVG(normalizeAvatar(r.avatar))+'</span><div><strong>'+r.score.toLocaleString()+' 分</strong>'+(modeTag?'<p class="lb-detail-mode">'+esc(modeTag)+'</p>':'')+'<p>'+(r.day?'第 '+r.day+' 天':'天數未記錄')+' · 服務 '+r.served+' 位客人 · 完成 '+r.quests+' 個任務</p><p>'+(r.day?'遠征 '+r.expedition+'/20':'舊版紀錄，未保存遠征與技能資訊')+' · '+new Date(r.updatedAt).toLocaleString('zh-TW')+'</p></div>';
 $('leaderboardDetailWeapons').innerHTML=r.weapons.map((w,c)=>'<button class="lb-weapon" data-online-weapon="'+c+'" '+(!w?'disabled':'')+'>'+(w?hex(c,bands(w),'',w.t,w):'<span class="lb-unknown">?</span>')+'<small>'+esc(w?itemName(w):WN[c])+'</small></button>').join('');
 $('leaderboardDetailSkills').textContent='技能：'+(Object.keys(SK).filter(k=>r.skills[k]).map(k=>SK[k].n+' Lv'+r.skills[k]).join('、')||'無記錄');
 $('leaderboardDetailP').dataset.row=String(index);$('leaderboardDetailP').style.display='flex';
}
async function registerLeaderboardPlayer(){
 if(sandboxSession||testRun)return;$('leaderboardRegister').disabled=true;
 try{await claimOnlineName($('leaderboardName').value);$('leaderboardStatus').textContent='玩家名稱已建立。請保管玩家識別碼，換手機時可用它取回身份。';$('leaderboardKeyBox').hidden=false;$('leaderboardKey').value=onlinePlayer.key;queueOnlineRecord(true);}
 catch(e){$('leaderboardStatus').textContent=e.message;}finally{$('leaderboardRegister').disabled=false;}
}
async function restoreLeaderboardPlayer(){
 if(sandboxSession||testRun)return;const key=$('leaderboardRestoreKey').value.trim().toLowerCase();if(!/^[a-f0-9]{64}$/.test(key)){$('leaderboardStatus').textContent='請貼上完整的玩家識別碼。';return;}
 $('leaderboardRestore').disabled=true;try{const result=await onlineAPI('me',{profile:{key}});storeOnlinePlayer(result.player,key);onlineMine=result.best;$('leaderboardRestoreKey').value='';renderOnlineAccount();$('leaderboardStatus').textContent='已取回「'+onlinePlayer.name+'」的排行榜身份。';queueOnlineRecord(true);}catch(e){$('leaderboardStatus').textContent=e.message;}finally{$('leaderboardRestore').disabled=false;}
}
function switchLeaderboardPlayer(){
 confirmBox('切換排行榜玩家','請先保管目前玩家的識別碼。切換後，雲端最高紀錄仍會保留；可以建立新玩家，或用識別碼取回原玩家。','切換玩家',()=>{onlinePlayer=null;onlineMine=null;localStorage.removeItem(LB_PROFILE_KEY);renderOnlineAccount();$('leaderboardName').value='';$('leaderboardStatus').textContent='請建立另一位玩家，或貼上識別碼取回身份。';});
}
async function syncLeaderboardNow(){queueOnlineRecord(false);if(await flushOnlineRecord(true)){await openLeaderboard();$('leaderboardStatus').textContent='最高紀錄已同步。';}}
function installLeaderboard(){
 $('leaderboardList').onclick=e=>{const b=e.target.closest('[data-online-row]');if(b)openLeaderboardRecord(+b.dataset.onlineRow);};
 $('leaderboardDetailWeapons').onclick=e=>{const b=e.target.closest('[data-online-weapon]'),r=onlineRows[+$('leaderboardDetailP').dataset.row],w=r?.weapons[+b?.dataset.onlineWeapon];if(w)openCraftedWeapon(w,'排行榜 · '+r.name);};
 addEventListener('online',()=>{if(!sandboxSession&&!testRun)flushOnlineRecord(false);});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&onlineAllowed()){queueOnlineRecord(true);}});
 setTimeout(()=>{if(onlinePlayer&&!sandboxSession&&!testRun)flushOnlineRecord(false);},1500);
}

document.body.classList.toggle("low-effects",lowEffects);
installLeaderboard();
installCityControls();importLegendProgress();start();fit();booting=false;render();installTownMotionObserver();installSeasonMusic();
// Native orientation lock is best-effort; unsupported browsers retain the portrait canvas under a landscape guard.
let portraitLockPending=false,portraitLockDone=false;
function phoneLandscape(width,height,coarse){return !!coarse&&width>height&&Math.min(width,height)<=600;}
function requestPortraitLock(){
 const orientation=window.screen?.orientation;
 if(!orientation?.lock||portraitLockPending||portraitLockDone)return;
 portraitLockPending=true;
 try{Promise.resolve(orientation.lock('portrait')).then(()=>{portraitLockDone=true;},()=>{}).finally(()=>{portraitLockPending=false;});}catch(e){portraitLockPending=false;}
}
function syncPortraitGuard(){
 const vv=window.visualViewport,w=Math.round(vv?.width||window.innerWidth),h=Math.round(vv?.height||window.innerHeight),coarse=window.matchMedia?.('(pointer: coarse)').matches;
 // Keyboard opening in portrait must not trigger the landscape guard.
 const type=window.screen?.orientation?.type,angle=window.orientation;
 const physicallyPortrait=type?.startsWith('portrait')||(typeof angle==='number'&&angle%180===0);
 const guarded=phoneLandscape(w,h,coarse)&&!physicallyPortrait;
 const guard=$('portraitGuard');guard.hidden=!guarded;guard.setAttribute('aria-hidden',String(!guarded));
 document.documentElement.classList.toggle('portrait-guarded',guarded);
 if(!guarded&&w<=h)document.documentElement.style.setProperty('--portrait-canvas-width',w+'px');
 syncTownMotion();
}
window.addEventListener('resize',syncPortraitGuard);
window.addEventListener('orientationchange',()=>{portraitLockDone=false;syncPortraitGuard();requestPortraitLock();});
document.addEventListener('fullscreenchange',()=>{portraitLockDone=false;requestPortraitLock();syncPortraitGuard();});
document.addEventListener('pointerup',requestPortraitLock,{passive:true});
if(window.visualViewport)window.visualViewport.addEventListener('resize',syncPortraitGuard);
// The public catalog is unchanged. Preview-only decorations live inside sandbox sessions.
const PUBLIC_DECOR_CATALOG=DECOR_CATALOG.slice();
function installKitchenPreviewCatalog(){const rows=buildContextDecorCatalog(PUBLIC_DECOR_CATALOG,NIGHT_DECOR_ROWS);DECOR_CATALOG.splice(0,DECOR_CATALOG.length,...rows);DECOR_BY_ID.clear();DECOR_CATALOG.forEach(d=>DECOR_BY_ID.set(d.id,d));}
function clearKitchenPreviewScene(){
 trainingReadOnly=false;trainingBranch='forge';$('sk').classList.remove('training-readonly');cozyItemSnapshotAssets.clear();clearKitchenIngredientFlights();syncWorkshopLook();cancelKitchenDrag();clearKitchenDepartures();for(const id of ['townKitchen','sandboxNightToggle','kitchenP','kitchenModal'])$(id).hidden=true;
 $('townP').dataset.previewKitchen='false';$('townP').dataset.time='day';$('townNightSky').innerHTML='';$('townNightSky').dataset.key='';
 $('townScenery').dataset.season='';$('townWeather').dataset.season='';$('townQueue').dataset.visitors='';$('townDecorFront').dataset.key='';
 for(const id of ['townArchive','townForge','townShop','townTraining','townDecorShop','townGreenhouse']){const el=$(id);el.dataset.artSeason='';el.dataset.greenhouseArt='';el.dataset.harvestKey='';el.querySelector('.night-house-glow')?.remove();}
}

window.addEventListener('resize',clearKitchenIngredientFlights);
installKitchenPreviewCatalog(true);
installKitchenControls();window.addEventListener('resize',()=>{if(!$('kitchenP').hidden)requestAnimationFrame(fitKitchen);});
syncPortraitGuard();requestPortraitLock();

const HOME_ART={"welcome":"assets/home/welcome.7a5efc768b9e.webp"};
function syncHomeArt(){$('title').style.setProperty('--home-art','url("'+HOME_ART.welcome+'")');}
function workshopChestSVG(open=false){
 const shadow='<ellipse cx="40" cy="68" rx="31" ry="6" fill="#0f1d1b" opacity=".46"/>';
 const glow=open
  ?'<g class="town-chest-light">'
   +'<defs><radialGradient id="chest-aura" cx="50%" cy="62%" r="55%"><stop offset="0%" stop-color="#fff8c9" stop-opacity=".95"/><stop offset="45%" stop-color="#ffd56b" stop-opacity=".48"/><stop offset="100%" stop-color="#ffb83d" stop-opacity="0"/></radialGradient></defs>'
   +'<ellipse cx="40" cy="34" rx="35" ry="26" fill="url(#chest-aura)"/>'
   +'<path fill="#ffe899" opacity=".55" d="M21 38L10 8l17 16L40 2l13 22L70 8 59 38z"/>'
   +'<path fill="#fffbe0" d="M18 14h2v6h-2zM16 16h6v2h-6zM60 12h2v6h-2zM58 14h6v2h-6zM39 5h2v7h-2zM36 8h8v2h-8z"/>'
   +'</g>'
  :'<g class="town-chest-shimmer" opacity=".75"><path fill="#ffe9a3" d="M14 39h52v2H14z"/></g>';
 const lidClosed='<g class="town-chest-lid">'
  +'<path fill="#271d18" d="M9 39V24h3v-6h5v-5h46v5h5v6h3v15z"/>'
  +'<path fill="#9d6438" d="M12 37V25h3v-5h4v-4h42v4h4v5h3v12z"/>'
  +'<path fill="#bd7d47" d="M15 24h50v6H15zM18 18h44v5H18z"/>'
  +'<path fill="#d99d5c" d="M20 17h40v3H20zM16 25h48v2H16z"/>'
  +'<path fill="#7c4b28" d="M12 31h56v2H12zM16 22h48v1H16zM12 36h56v2H12z"/>'
  +'<path fill="#533d28" d="M12 24h7v14h-7zM61 24h7v14h-7zM25 16h6v22h-6zM49 16h6v22h-6z"/>'
  +'<path fill="#d8a84e" d="M13 25h5v12h-5zM62 25h5v12h-5zM26 16h4v21h-4zM50 16h4v21h-4zM10 36h60v4H10z"/>'
  +'<path fill="#fae08c" d="M14 26h2v10h-2zM63 26h2v10h-2zM27 17h2v19h-2zM51 17h2v19h-2zM12 37h56v1H12z"/>'
  +'<path fill="#fff3c4" d="M14 28h2v2h-2zM64 28h2v2h-2zM27 21h2v2h-2zM51 21h2v2h-2z"/>'
  +'</g>';
 const lidOpen='<g class="town-chest-lid is-open">'
  +'<path fill="#271d18" d="M11 31V11h4V7h50v4h4v20z"/>'
  +'<path fill="#734525" d="M14 29V13h3v-3h46v3h3v16z"/>'
  +'<path fill="#4b2a1c" d="M16 14h48v15H16z"/>'
  +'<path fill="#8f5830" d="M16 11h48v3H16z"/>'
  +'<path fill="#d8a84e" d="M13 11h4v18h-4zM63 11h4v18h-4zM26 10h4v19h-4zM50 10h4v19h-4zM12 9h56v3H12z"/>'
  +'<path fill="#fae08c" d="M14 10h52v1H14z"/>'
  +'<path fill="#251a16" d="M13 30h54v11H13z"/>'
  +'<path fill="#d99a2e" d="M17 38v-5h6v-3h9v-2h16v2h9v3h6v5z"/>'
  +'<path fill="#f7cf63" d="M19 37v-4h5v-2h8v-2h16v2h8v2h5v4z"/>'
  +'<path fill="#fff3b5" d="M24 33h4v3h-4zM35 30h5v4h-5zM47 32h4v3h-4zM55 34h3v2h-3z"/>'
  +'<path fill="#5ee0b0" d="M31 32h4v4h-4z"/><path fill="#ff7c98" d="M44 33h4v4h-4z"/><path fill="#7fd8ff" d="M38 34h4v3h-4z"/>'
  +'</g>';
 const body='<path fill="#271d18" d="M10 38h60v29H10z"/>'
  +'<path fill="#8e5830" d="M13 40h54v24H13z"/>'
  +'<path fill="#a96c3c" d="M15 41h50v7H15zM15 51h50v7H15z"/>'
  +'<path fill="#714323" d="M13 48h54v2H13zM13 58h54v2H13z"/>'
  +'<path fill="#c4874d" d="M18 42h14v1H18zM46 43h14v1H46zM20 53h12v1H20zM48 54h13v1H48z"/>'
  +'<path fill="#533d28" d="M12 39h7v26h-7zM61 39h7v26h-7zM25 39h6v26h-6zM49 39h6v26h-6z"/>'
  +'<path fill="#d8a84e" d="M13 40h5v24h-5zM62 40h5v24h-5zM26 40h4v24h-4zM50 40h4v24h-4zM11 61h58v5H11zM11 39h58v3H11z"/>'
  +'<path fill="#f7dc84" d="M14 41h2v22h-2zM63 41h2v22h-2zM27 41h2v21h-2zM51 41h2v21h-2zM13 62h54v1H13z"/>'
  +'<path fill="#fff3c4" d="M14 44h2v2h-2zM64 44h2v2h-2zM14 56h2v2h-2zM64 56h2v2h-2z"/>'
  +'<path fill="#382c21" d="M33 36h14v17l-7 4-7-4z"/>'
  +'<path fill="#e3b558" d="M35 38h10v13l-5 3-5-3z"/>'
  +'<path fill="#fff0b0" d="M36 39h8v2h-8z"/>'
  +'<path fill="#2d6e5c" d="M37 42h6v7l-3 2-3-2z"/>'
  +'<path fill="#7ee8bc" d="M38 43h4v4h-4z"/>'
  +'<path fill="#e0fff0" d="M38 43h2v2h-2z"/>';
 return '<svg viewBox="0 0 80 76" shape-rendering="crispEdges" aria-hidden="true" data-chest-art="cozy-oak">'+shadow+glow+(open?lidOpen:lidClosed)+body+'</svg>';
}
syncHomeArt();
// Background preparation never blocks navigation. Reuse the previous release's media cache.
const gameAssetLoading={active:false,complete:false,running:null,entries:null,loaded:new Set(),failed:[],cache:null,networkFailures:0,objectURLs:new Map(),retryTimer:null};
function collectGameAssets(){
 const groups={REVIEW_MONSTER_ART,SEASON_MUSIC_DATA,ULTIMATE_ART,EXPEDITION_ARENA_ART,WORKSHOP_FAMILIAR_ART,GEMINI_TOWN_ART,GEMINI_SANDBOX_TOWN_ART,TOWN_BUILDING_ART,TOWN_BUILDING_SANDBOX_ART,TOWN_WING_ART,TOWN_WING_SANDBOX_ART,TOWN_WING_BUILDING_ART,WING_MODAL_ART,WING_MODAL_SANDBOX_ART,MUSEUM_REALISTIC_ART,WORKSHOP_ART,WORKSHOP_SANDBOX_ART,COZY_ITEM_ART,TOWN_GUEST_ART,GREENHOUSE_ART,GREENHOUSE_SANDBOX_ART,PET_SANDBOX_ART,PREP_BOARD_ART,HOME_ART};
 return Object.values(groups).flatMap(group=>Object.entries(group).map(([id,url])=>({group,id,url,audio:group===SEASON_MUSIC_DATA})));
}
function gameAssetPriority(entry){
 if(entry.group===HOME_ART)return -1;
 if(entry.group===GEMINI_TOWN_ART&&(+entry.id%4)===seasonIndex())return 0;
 if(entry.group===TOWN_BUILDING_ART&&/_0$/.test(entry.id))return 0;
 if(entry.group===TOWN_BUILDING_ART)return 4;
 if(entry.group===WORKSHOP_ART)return 1;
 if(entry.group===COZY_ITEM_ART&&/^(ore|ingredient)-/.test(entry.id))return 2;
 if(entry.group===PREP_BOARD_ART||entry.group===GREENHOUSE_ART)return 3;
 if(entry.audio)return 90;
 if(entry.group===ULTIMATE_ART)return 80;
 if(entry.group===REVIEW_MONSTER_ART)return 60;
 return 10;
}
function paintGameAssetProgress(){
 const s=gameAssetLoading,total=s.entries?.length||0,done=s.loaded.size,percent=total?Math.floor(done/total*100):0;
 document.documentElement.dataset.assetCacheLoaded=String(done);document.documentElement.dataset.assetCacheTotal=String(total);
 document.documentElement.dataset.assetCacheState=s.complete?'complete':s.active?'background':'paused';
 $('assetCacheStatus').textContent=s.complete?'✓ 素材已備妥':s.active?'背景準備素材 · '+percent+'%':'素材稍後會繼續準備';
}
async function openGameAssetCache(){try{return await window.caches?.open('forge-master-media-v1')||null;}catch(e){return null;}}
async function decodeGameAssetImage(url){
 const image=new Image();image.decoding='async';
 if(typeof image.decode==='function'){image.src=url;await image.decode();}
 else await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('image'));image.src=url;});
}
async function fetchGameAsset(entry){
 const s=gameAssetLoading;if(s.networkFailures>=4)throw new Error('connection');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),entry.audio?60000:20000);
 try{const response=await fetch(entry.url,{signal:controller.signal,priority:'low'});if(!response.ok)throw new Error('http');s.networkFailures=0;return response;}
 catch(error){s.networkFailures++;throw error;}finally{clearTimeout(timer);}
}
async function loadGameAsset(entry){
 const s=gameAssetLoading;if(s.loaded.has(entry))return false;
 // Downloadable single files already contain everything; no eager image decoding needed.
 if(entry.url.startsWith('data:')){s.loaded.add(entry);paintGameAssetProgress();return false;}
 let response=null,fromCache=false;try{response=await s.cache?.match(entry.url);fromCache=!!response;}catch(e){}
 for(let attempt=0;attempt<2;attempt++){
  if(!response)response=await fetchGameAsset(entry);let objectURL;
  try{
   const blob=await response.clone().blob();if(!blob.size)throw new Error('empty');
   const mime=response.headers.get('content-type')||blob.type;if(entry.audio&&!/audio\//i.test(mime))throw new Error('audio');
   objectURL=URL.createObjectURL(blob);if(!entry.audio)await decodeGameAssetImage(objectURL);
   if(!fromCache&&s.cache)try{await s.cache.put(entry.url,response);}catch(e){s.cache=null;}
   s.objectURLs.set(entry.url,objectURL);entry.group[entry.id]=objectURL;s.loaded.add(entry);paintGameAssetProgress();return !fromCache;
  }catch(error){if(objectURL)URL.revokeObjectURL(objectURL);if(!fromCache)throw error;try{await s.cache?.delete(entry.url);}catch(e){}response=null;fromCache=false;}
 }
 throw new Error('asset');
}
async function pruneGameAssetCache(){
 const s=gameAssetLoading;
 try{
  if(typeof window.caches?.keys==='function'){
   for(const name of await window.caches.keys())if(name.startsWith('forge-master-')&&name!=='forge-master-media-v1')await window.caches.delete(name);
  }
 }catch(e){}
 if(!s.cache)return;
 try{const keep=new Set(s.entries.filter(e=>!e.url.startsWith('data:')).map(e=>new URL(e.url,document.baseURI).href)),prefix=new URL('assets/',document.baseURI).href;
  for(const request of await s.cache.keys())if(request.url.startsWith(prefix)&&!keep.has(request.url))await s.cache.delete(request);
 }catch(e){}
}
function gameAssetYield(){return new Promise(resolve=>setTimeout(resolve,350));}
function beginGameAssetLoading(){
 const s=gameAssetLoading;if(s.running)return s.running;if(s.complete)return Promise.resolve();
 clearTimeout(s.retryTimer);s.retryTimer=null;s.entries=s.entries||collectGameAssets();s.active=true;s.failed=[];s.networkFailures=0;paintGameAssetProgress();
 const job=(async()=>{
  s.cache=await openGameAssetCache();
  await pruneGameAssetCache();
  const pending=s.entries.filter(e=>!s.loaded.has(e));
  async function worker(){while(pending.length&&!document.hidden&&window.navigator?.onLine!==false&&s.networkFailures<4){
   pending.sort((a,b)=>gameAssetPriority(a)-gameAssetPriority(b));const entry=pending.shift();
   let downloaded=true;try{downloaded=await loadGameAsset(entry);}catch(e){s.failed.push(entry);}
   if(downloaded)await gameAssetYield();
  }}
  await Promise.all(Array.from({length:Math.min(2,pending.length)},worker));
  s.complete=s.loaded.size===s.entries.length;if(s.complete)await pruneGameAssetCache();
 })();s.running=job;
 return job.catch(()=>{}).finally(()=>{s.running=null;s.active=false;paintGameAssetProgress();
  if(!s.complete&&!document.hidden&&window.navigator?.onLine!==false)s.retryTimer=setTimeout(beginGameAssetLoading,30000);
 });
}
function installGameMediaCache(){
 const sw=window.navigator?.serviceWorker;
 // The worker only handles hashed media. HTML, scripts, saves and leaderboard stay untouched.
 if(!sw||!window.isSecureContext||collectGameAssets().every(e=>e.url.startsWith('data:')))return;
 const status=()=>{document.documentElement.dataset.mediaCacheWorker=sw.controller?'active':'starting';};status();sw.addEventListener?.('controllerchange',status);
 sw.register(new URL('media-cache.js',document.baseURI).href,{scope:new URL('./',document.baseURI).href,updateViaCache:'none'}).then(reg=>{reg?.update?.().catch?.(()=>{});status();}).catch(()=>{document.documentElement.dataset.mediaCacheWorker='unavailable';});
}
installGameMediaCache();
window.addEventListener('load',()=>setTimeout(beginGameAssetLoading,800),{once:true});
window.addEventListener('online',beginGameAssetLoading);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)beginGameAssetLoading();});
