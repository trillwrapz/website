{
/* ---------- real wrap films ----------
   [brand, series, code, name, finish, hex, hex2]
   finish: gloss | satin | matte | gm (gloss metallic) | sm (satin metallic) | mm (matte metallic) | flip | chrome
   Hex values are on-screen approximations of each film. */
const FILMS = [
 ["3M","2080","2080-G12","Gloss Black","gloss","#0a0a0b"],
 ["3M","2080","2080-S12","Satin Black","satin","#17171a"],
 ["3M","2080","2080-M12","Matte Black","matte","#1d1d20"],
 ["3M","2080","2080-M22","Deep Matte Black","matte","#121214"],
 ["3M","2080","2080-G10","Gloss White","gloss","#f2f2ef"],
 ["3M","2080","2080-M10","Matte White","matte","#e6e6e1"],
 ["3M","2080","2080-G212","Gloss Black Metallic","gm","#1d1e22"],
 ["3M","2080","2080-G211","Gloss Charcoal Metallic","gm","#3c3e44"],
 ["3M","2080","2080-M211","Matte Charcoal Metallic","mm","#3b3d42"],
 ["3M","2080","2080-G31","Gloss Storm Gray","gloss","#5d6268"],
 ["3M","2080","2080-HG81","High Gloss Meteor Gray","gloss","#6a6e74"],
 ["3M","2080","2080-G13","Gloss Hot Rod Red","gloss","#c8102e"],
 ["3M","2080","2080-G53","Gloss Flame Red","gloss","#d6261f"],
 ["3M","2080","2080-M13","Matte Red","matte","#b0141f"],
 ["3M","2080","2080-M203","Matte Red Metallic","mm","#7a1119"],
 ["3M","2080","2080-G24","Gloss Deep Orange","gloss","#f05a14"],
 ["3M","2080","2080-G15","Gloss Bright Yellow","gloss","#ffd100"],
 ["3M","2080","2080-G336","Gloss Green Envy","gloss","#1e8a42"],
 ["3M","2080","2080-M26","Matte Military Green","matte","#4b5338"],
 ["3M","2080","2080-M206","Matte Pine Green Metallic","mm","#213d2e"],
 ["3M","2080","2080-G77","Gloss Sky Blue","gloss","#4db3e4"],
 ["3M","2080","2080-G47","Gloss Intense Blue","gloss","#0049b8"],
 ["3M","2080","2080-S347","Satin Perfect Blue","satin","#2160c0"],
 ["3M","2080","2080-G217","Gloss Deep Blue Metallic","gm","#112c5e"],
 ["3M","2080","2080-M227","Matte Blue Metallic","mm","#1f4e8f"],
 ["3M","2080","2080-M27","Matte Indigo","matte","#2b304f"],
 ["3M","2080","2080-M217","Matte Slate Blue Metallic","mm","#46566a"],
 ["3M","2080","2080-M209","Matte Brown Metallic","mm","#4a3628"],
 ["3M","2080","2080-GP278","Gloss Flip Deep Space","flip","#1b2b6e","#5b1b70"],
 ["3M","2080","2080-SP281","Satin Flip Psychedelic","flip","#18a06c","#6a30b6"],
 ["3M","2080","2080-GP280","Gloss Flip Ghost Pearl","flip","#f2f2f4","#bfe0ee"],
 ["3M","2080","2080-SP236","Satin Flip Volcanic Flare","flip","#b2132f","#d88a14"],
 ["3M","2080","2080-GC451","Gloss Silver Chrome","chrome","#d6d9de"],

 ["Avery Dennison","SW900","SW900-197-O","Satin Black","satin","#161618"],
 ["Avery Dennison","SW900","SW900-180-O","Matte Black","matte","#1e1e20"],
 ["Avery Dennison","SW900","SW900-117-S","Satin White Pearl","flip","#f3f1eb","#dce6ee"],
 ["Avery Dennison","SW900","SW900-833-O","Satin Gray","satin","#6e7276"],
 ["Avery Dennison","SW900","SW900-871-S","Dark Basalt","sm","#2f3236"],
 ["Avery Dennison","SW900","SW900-845-M","Matte Charcoal Metallic","mm","#3e4044"],
 ["Avery Dennison","SW900","SW900-854-M","Satin Metallic Dark Grey","sm","#46494e"],
 ["Avery Dennison","SW900","SW900-682-O","Satin Dark Blue","satin","#1c2b4b"],
 ["Avery Dennison","SW900","SW900-671-M","Matte Metallic Brilliant Blue","mm","#205bb8"],

 ["KPMF","K75500","K75553","Metro Satin Nero","satin","#1c1c1e"],
 ["KPMF","K75800","K75804","Metro Matte Stealth Nero","matte","#2c2d30"],
 ["KPMF","K75400","K75454","Metro Ultra Gloss Dynamic Lime","gloss","#b4e51d"],
 ["KPMF","K75500","K75503","Metro Matte Dynamic Lime","matte","#a8d31c"],
 ["KPMF","K75500","K75457","Metro Ultra Gloss Desert Storm","gloss","#c8b18b"],
 ["KPMF","K75800","K75805","Metro Matte Stealth Dynamic Teal","mm","#1f6e78"],
 ["KPMF","K75800","K75801","Absolute Matte Mythos Red","mm","#5b1521"],
 ["KPMF","K75400","K75514","Matte Sterling Blue","mm","#8ea2b4"],
 ["KPMF","K75400","K75544","Matte Trenton Blue Metallic","mm","#3b5f8b"],
 ["KPMF","K75400","K75516","Matte Dune Metallic","mm","#a7936d"],
 ["KPMF","K75400","K75408","Gloss Red Black Iridescent","flip","#1b0a0b","#9c1121"],
 ["KPMF","K75400","K75470","Gloss Morpheus Black Starlight Iridescent","flip","#131315","#2b3e6b"],
 ["KPMF","K75500","K75584","Matte White Blue Pearlescent Iridescent","flip","#eef1f4","#b8d2ef"],
 ["KPMF","K75400","K75478","Gloss Interstellar Pink","flip","#e1569d","#8b4dc8"],
];
const FIN = {gloss:"Gloss",satin:"Satin",matte:"Matte",gm:"Gloss metallic",sm:"Satin metallic",mm:"Matte metallic",flip:"Color shift",chrome:"Chrome"};

/* ---------- vehicles ---------- */
const MAKES = {
 "Toyota":{Camry:"sedan",Corolla:"sedan",Supra:"coupe","GR86":"coupe",RAV4:"suv",Highlander:"suv","4Runner":"suv",Sequoia:"suv",Tacoma:"truck",Tundra:"truck",Sienna:"van"},
 "Ford":{Mustang:"coupe",Bronco:"suv",Explorer:"suv",Expedition:"suv","F-150":"truck","F-250":"truck","F-350":"truck",Ranger:"truck",Maverick:"truck",Transit:"van"},
 "Chevrolet":{Malibu:"sedan",Camaro:"coupe",Corvette:"coupe",Equinox:"suv",Tahoe:"suv",Suburban:"suv",Silverado:"truck","Silverado HD":"truck",Colorado:"truck",Express:"van"},
 "GMC":{Terrain:"suv",Yukon:"suv","Yukon Denali":"suv",Sierra:"truck","Sierra HD":"truck",Canyon:"truck",Savana:"van"},
 "Ram":{"1500":"truck","2500":"truck","3500":"truck",ProMaster:"van"},
 "Dodge":{Charger:"sedan",Challenger:"coupe",Durango:"suv"},
 "Jeep":{Wrangler:"suv","Grand Cherokee":"suv",Cherokee:"suv",Gladiator:"truck"},
 "Tesla":{"Model 3":"sedan","Model S":"sedan","Model Y":"suv","Model X":"suv",Cybertruck:"truck"},
 "Honda":{Civic:"sedan",Accord:"sedan","CR-V":"suv",Pilot:"suv",Ridgeline:"truck",Odyssey:"van"},
 "Nissan":{Altima:"sedan",Maxima:"sedan",Z:"coupe","GT-R":"coupe",Rogue:"suv",Armada:"suv",Frontier:"truck",Titan:"truck"},
 "Hyundai":{Elantra:"sedan",Sonata:"sedan",Tucson:"suv","Santa Fe":"suv",Palisade:"suv"},
 "Kia":{K5:"sedan",Stinger:"sedan",Sportage:"suv",Telluride:"suv"},
 "BMW":{"3 Series":"sedan","5 Series":"sedan",M4:"coupe",X3:"suv",X5:"suv"},
 "Mercedes-Benz":{"C-Class":"sedan","E-Class":"sedan","G-Class":"suv",GLE:"suv",Sprinter:"van"},
 "Audi":{A4:"sedan",A5:"coupe",R8:"coupe",Q5:"suv",Q7:"suv"},
 "Lexus":{IS:"sedan",ES:"sedan",RC:"coupe",RX:"suv",GX:"suv"},
 "Porsche":{"911":"coupe",Cayman:"coupe",Cayenne:"suv",Macan:"suv"},
 "Cadillac":{CT5:"sedan",Escalade:"suv"},
 "Subaru":{WRX:"sedan",Outback:"suv",Crosstrek:"suv"},
 "Volkswagen":{Jetta:"sedan","GTI":"sedan",Atlas:"suv"},
};
const BODY = {
 truck:{ar:54,b:"M22 116Q22 106 34 105L168 98Q176 97 182 92L236 60Q242 56 252 56L366 56Q378 56 380 66L382 108L572 108Q578 108 578 114L578 196L509 196A54 54 0 0 0 401 196L184 196A54 54 0 0 0 76 196L30 196Q22 196 22 188Z",
  w:["M192 98L238 66Q242 63 248 63L298 63L298 98Z","M308 63L362 63Q370 63 370 71L370 98L308 98Z"],
  seams:["M186 100L186 190","M303 63L303 192","M376 100L376 190","M384 110L384 196"],handles:[[278,114],[356,114]],
  mirror:"M186 96L172 94Q166 94 166 100L168 108L186 106Z",wh:[[130,194,48],[455,194,48]],
  hl:"M23 112L50 110Q54 110 54 114L54 124L23 126Z",tl:"M572 112L578 112L578 146L572 146Z",shoulder:128,top:56,bot:200,
  trim:"M22 176L578 176L578 196L509 196A54 54 0 0 0 401 196L184 196A54 54 0 0 0 76 196L22 196Z"},
 suv:{ar:52,b:"M24 128Q24 116 36 114L140 106Q150 104 158 98L204 62Q210 58 220 58L530 56Q546 56 552 66L572 108Q578 116 578 130L578 196L514 196A52 52 0 0 0 410 196L180 196A52 52 0 0 0 76 196L32 196Q24 196 24 188Z",
  w:["M172 102L212 68Q215 66 220 66L280 66L280 102Z","M290 66L390 66L390 102L290 102Z","M400 66L520 64Q532 64 538 74L552 102L400 102Z"],
  seams:["M168 106L168 190","M285 66L285 192","M395 66L395 190"],handles:[[262,116],[376,116]],
  mirror:"M168 100L154 98Q148 98 148 104L150 112L168 110Z",wh:[[128,194,46],[462,194,46]],
  hl:"M25 120L52 116Q56 116 56 120L56 130L25 134Z",tl:"M570 112L578 120L578 150L570 150Z",shoulder:132,top:56,bot:200,
  trim:"M24 180L578 180L578 196L514 196A52 52 0 0 0 410 196L180 196A52 52 0 0 0 76 196L24 196Z"},
 sedan:{ar:46,b:"M28 168Q26 150 40 146L150 132Q170 130 186 118L236 86Q250 78 268 78L370 78Q392 78 410 92L462 128L548 136Q574 140 574 160L574 190Q574 200 564 200L506 200A46 46 0 0 0 414 200L182 200A46 46 0 0 0 90 200L38 200Q28 200 28 190Z",
  w:["M200 124L244 92Q252 86 262 86L310 86L310 124Z","M320 86L368 86Q386 86 400 96L436 124L320 124Z"],
  seams:["M196 126L196 194","M315 86L315 196","M440 128L440 194"],handles:[[292,140],[414,140]],
  mirror:"M196 122L184 120Q178 120 178 126L180 132L196 130Z",wh:[[136,200,42],[460,200,42]],
  hl:"M30 152L60 146Q64 146 64 150L62 158L30 162Z",tl:"M562 140L574 144L574 158L562 156Z",shoulder:150,top:78,bot:204,
  trim:"M28 188L574 188L574 190Q574 200 564 200L506 200A46 46 0 0 0 414 200L182 200A46 46 0 0 0 90 200L38 200Q28 200 28 190Z"},
 coupe:{ar:46,b:"M26 172Q26 156 42 152L170 138Q196 134 216 120L262 92Q276 84 296 84L352 84Q380 86 410 104L470 134L548 142Q574 146 574 166L574 190Q574 200 564 200L504 200A46 46 0 0 0 412 200L186 200A46 46 0 0 0 94 200L36 200Q26 200 26 190Z",
  w:["M230 128L268 100Q280 92 296 92L346 92Q370 94 394 108L426 128Z"],
  seams:["M224 130L224 196","M404 112L432 132L432 196"],handles:[[372,146]],
  mirror:"M226 126L214 124Q208 124 208 130L210 136L226 134Z",wh:[[140,200,42],[458,200,42]],
  hl:"M28 156L66 148Q70 148 70 152L66 160L28 166Z",tl:"M560 146L574 150L574 164L560 160Z",shoulder:154,top:84,bot:204,
  trim:"M26 190L574 190Q574 200 564 200L504 200A46 46 0 0 0 412 200L186 200A46 46 0 0 0 94 200L36 200Q26 200 26 190Z"},
 van:{ar:52,b:"M24 140Q24 124 40 118L88 102Q104 96 112 84L140 46Q148 36 162 36L556 34Q574 34 576 52L578 196L522 196A52 52 0 0 0 418 196L178 196A52 52 0 0 0 74 196L32 196Q24 196 24 188Z",
  w:["M112 98L146 52Q150 46 158 46L200 46L200 98Z"],
  seams:["M206 48L206 190","M300 40L300 192","M412 40L412 190","M570 40L570 190"],handles:[[236,114],[310,114]],
  mirror:"M110 96L94 92Q88 92 88 98L90 108L110 106Z",wh:[[126,194,46],[470,194,46]],
  hl:"M26 128L56 124Q60 124 60 128L60 138L26 142Z",tl:"M572 118L578 118L578 162L572 162Z",shoulder:120,top:34,bot:200,
  trim:"M24 182L578 182L578 196L522 196A52 52 0 0 0 418 196L178 196A52 52 0 0 0 74 196L24 196Z"},
};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let uid=0;
function wheel(x,y,r,id){
  const sp=[];for(let i=0;i<10;i++){const a=i*36*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    sp.push(`<line x1="${(x+c*r*.16).toFixed(1)}" y1="${(y+s*r*.16).toFixed(1)}" x2="${(x+c*r*.6).toFixed(1)}" y2="${(y+s*r*.6).toFixed(1)}" stroke="url(#${id}rim)" stroke-width="${(r*.085).toFixed(1)}" stroke-linecap="round"/>`)}
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}tire)"/><circle cx="${x}" cy="${y}" r="${r-2}" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="3 2" opacity=".6"/><circle cx="${x}" cy="${y}" r="${r*.71}" fill="none" stroke="#000" stroke-width="${r*.06}" opacity=".7"/>
   <circle cx="${x}" cy="${y}" r="${r*.68}" fill="#141518"/>
   <circle cx="${x}" cy="${y}" r="${r*.46}" fill="#3a3d42"/><circle cx="${x}" cy="${y}" r="${r*.46}" fill="none" stroke="#24262a" stroke-width="2" stroke-dasharray="2 3"/>
   <path d="M${x-r*.36} ${y-r*.22}A${r*.42} ${r*.42} 0 0 1 ${x-r*.08} ${y-r*.42}" stroke="#c4121f" stroke-width="${r*.14}" fill="none"/>
   ${sp.join("")}
   <circle cx="${x}" cy="${y}" r="${r*.66}" fill="none" stroke="url(#${id}rim)" stroke-width="${r*.05}"/>
   <circle cx="${x}" cy="${y}" r="${r*.15}" fill="url(#${id}rim)"/><circle cx="${x}" cy="${y}" r="${r*.06}" fill="#222"/>`;
}
function car(type,f){
  const B=BODY[type]||BODY.sedan, id="c"+(++uid), fin=f[4], c=f[5], c2=f[6]||c;
  const gloss=/gloss|gm|chrome|flip/.test(fin), satin=/satin|sm/.test(fin), metal=/gm|sm|mm|chrome/.test(fin);
  const sh=B.shoulder, T=B.top, Bt=B.bot, hz=(sh-T)/(Bt-T);
  const k=gloss?1:satin?.55:.25;
  const base = fin==="flip"
    ? `<linearGradient id="${id}b" x1="0" x2="1" y1="0" y2=".4"><stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${c2}"/><stop offset="1" stop-color="${c}"/></linearGradient>`
    : fin==="chrome"
    ? `<linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="0" y1="${T}" x2="0" y2="${Bt}"><stop offset="0" stop-color="#fdfdfd"/><stop offset="${hz-.02}" stop-color="${c}"/><stop offset="${hz}" stop-color="#4a4f57"/><stop offset="${hz+.18}" stop-color="#e9ecef"/><stop offset="1" stop-color="#6d727a"/></linearGradient>`
    : `<linearGradient id="${id}b"><stop stop-color="${c}"/></linearGradient>`;
  const shade=`<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" y1="${T}" x2="0" y2="${Bt}">
     <stop offset="0" stop-color="#fff" stop-opacity="${.5*k+.08}"/>
     <stop offset="${(hz*.7).toFixed(3)}" stop-color="#fff" stop-opacity="${.22*k+.04}"/>
     <stop offset="${(hz-.01).toFixed(3)}" stop-color="#fff" stop-opacity="${.32*k}"/>
     <stop offset="${(hz+.01).toFixed(3)}" stop-color="#000" stop-opacity="${gloss?.32:satin?.12:.04}"/>
     <stop offset="${Math.min(.98,hz+.22).toFixed(3)}" stop-color="#000" stop-opacity="${.06}"/>
     <stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
   <linearGradient id="${id}h" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="${.12*k}"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>`;
  const panes=B.w.map(p=>`<path d="${p}" fill="url(#${id}g)" stroke="#0a0a0b" stroke-width="3.5" stroke-linejoin="round"/>`).join("");
  return `<svg viewBox="0 20 600 230" role="img" aria-label="${type} preview"><defs>${base}${shade}
   <linearGradient id="${id}g" x1="0" x2=".6" y1="0" y2="1"><stop offset="0" stop-color="#3b4a5c"/><stop offset=".45" stop-color="#121821"/><stop offset="1" stop-color="#05070a"/></linearGradient>
   <radialGradient id="${id}tire"><stop offset=".62" stop-color="#2b2c2f"/><stop offset=".8" stop-color="#151517"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <linearGradient id="${id}rim" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset=".5" stop-color="#9aa0a8"/><stop offset="1" stop-color="#dfe2e6"/></linearGradient>
   <linearGradient id="${id}hl" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a9d8ff"/></linearGradient>
   <linearGradient id="${id}tl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff4a5a"/><stop offset="1" stop-color="#7a0010"/></linearGradient>
   <clipPath id="${id}c"><path d="${B.b}"/></clipPath>
   <clipPath id="${id}w"><rect x="0" y="0" width="600" height="${B.wh[0][1]+2}"/></clipPath>
   <filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency="2.6" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.5 -.6"/></filter>
   <filter id="${id}bl" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="7"/></filter><filter id="${id}sb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter><linearGradient id="${id}fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a2a34" stop-opacity=".55"/><stop offset="1" stop-color="#0b0b10" stop-opacity="0"/></linearGradient><linearGradient id="${id}mg" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1="${B.wh[0][1]+B.wh[0][2]}" y2="${B.wh[0][1]+B.wh[0][2]+55}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="300"><rect x="0" y="${B.wh[0][1]+B.wh[0][2]}" width="600" height="60" fill="url(#${id}mg)"/></mask></defs>
   <rect x="0" y="${B.wh[0][1]+B.wh[0][2]}" width="600" height="60" fill="url(#${id}fl)"/>
   <use href="#${id}car" transform="translate(0 ${2*(B.wh[0][1]+B.wh[0][2])}) scale(1 -1)" opacity="${gloss?.22:.12}" mask="url(#${id}m)"/>
   <g id="${id}car">
   <ellipse cx="300" cy="${B.wh[0][1]+B.wh[0][2]+2}" rx="275" ry="11" fill="#000" opacity=".7" filter="url(#${id}bl)"/>
   <g clip-path="url(#${id}w)">${B.wh.map(([x,y,r])=>`<circle cx="${x}" cy="${y+2}" r="${r+5}" fill="#050506"/>`).join("")}</g>
   <path d="${B.b}" fill="url(#${id}b)"/>
   <g clip-path="url(#${id}c)">
    <rect y="0" width="600" height="260" fill="url(#${id}s)"/>
    <rect y="0" width="600" height="260" fill="url(#${id}h)"/>
    ${metal?`<rect width="600" height="260" filter="url(#${id}n)" opacity=".12"/>`:""}
    ${gloss||satin?`<g filter="url(#${id}sb)" opacity="${gloss?.35:.18}"><path d="M150 ${T}L205 ${T}L165 ${Bt}L110 ${Bt}Z" fill="#fff"/><path d="M380 ${T}L400 ${T}L360 ${Bt}L340 ${Bt}Z" fill="#fff" opacity=".7"/></g>`:""}
    ${B.wh.map(([x,y])=>`<path d="M${x-B.ar-5} ${y+2}A${B.ar+5} ${B.ar+5} 0 0 1 ${x+B.ar+5} ${y+2}" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="7"/><path d="M${x-B.ar-9} ${y+2}A${B.ar+9} ${B.ar+9} 0 0 1 ${x+B.ar+9} ${y+2}" fill="none" stroke="#fff" stroke-opacity="${.12*k}" stroke-width="1.5"/>`).join("")}
    <path d="M20 ${sh-1}L580 ${sh-3}" stroke="#fff" stroke-opacity="${.25+.35*k}" stroke-width="1.6"/>
    <path d="M20 ${sh+1.5}L580 ${sh-.5}" stroke="#000" stroke-opacity=".25" stroke-width="1.4"/>
    <path d="${B.trim}" fill="#000" opacity=".28"/>
    ${B.seams.map(p=>`<path d="${p}" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/>`).join("")}
   </g>
   <path d="${B.b}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>
   ${panes}
   ${B.w.map(p=>`<path d="${p}" fill="#fff" opacity=".07" clip-path="url(#${id}c)" transform="translate(6 0)"/>`).join("")}
   ${B.handles.map(([x,y])=>`<rect x="${x}" y="${y}" width="20" height="5" rx="2.5" fill="#000" opacity=".45"/><rect x="${x}" y="${y}" width="20" height="2" rx="1" fill="#fff" opacity=".25"/>`).join("")}
   <path d="${B.mirror}" fill="url(#${id}b)" stroke="#000" stroke-opacity=".4"/><path d="${B.mirror}" fill="url(#${id}s)"/>
   <path d="${B.hl}" fill="url(#${id}hl)" stroke="#333" stroke-width="1"/>
   <path d="${B.tl}" fill="url(#${id}tl)"/>
   ${B.wh.map(([x,y,r])=>wheel(x,y,r,id)).join("")}
   </g>
  </svg>`;
}

/* ---------- fleet illustration ---------- */
const fa=document.getElementById("fleetArt");
if(fa){fa.innerHTML=car("van",["","","","","gloss","#f2f2ef"]).replace("</svg>",`<rect x="214" y="126" width="350" height="9" fill="#fb0378"/><rect x="214" y="139" width="290" height="5" fill="#00e2fd"/><text x="390" y="104" text-anchor="middle" font-family="Saira Semi Condensed,Impact,sans-serif" font-style="italic" font-weight="800" font-size="40" fill="#111">YOUR BRAND</text><text x="390" y="166" text-anchor="middle" font-family="Saira,sans-serif" font-weight="700" font-size="15" fill="#333">YOUR PHONE · YOURSITE.COM</text></svg>`)}
document.querySelectorAll("a[data-fb]").forEach(a=>{if(a.getAttribute("href")==="FACEBOOK_URL")a.remove()});

/* ---------- visualizer ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if($("vizCar")){
  const st={make:"Ford",model:"F-150",body:"truck",brand:"All",fin:"All",film:FILMS.find(f=>f[2]==="K75553")};
  const mk=$("make"),md=$("model"),bd=$("body");
  mk.innerHTML=Object.keys(MAKES).map(m=>`<option>${esc(m)}</option>`).join("")+`<option value="Other">Other</option>`;
  mk.value=st.make;
  const fillModels=()=>{
    const ms=MAKES[mk.value];
    md.innerHTML=ms?Object.keys(ms).map(m=>`<option>${esc(m)}</option>`).join("")+`<option value="Other">Other</option>`:`<option value="Other">Other</option>`;
  };
  fillModels(); md.value=st.model;
  const syncBody=()=>{const t=(MAKES[mk.value]||{})[md.value]; if(t){bd.value=t}};
  mk.onchange=()=>{fillModels();syncBody();draw()};
  md.onchange=()=>{syncBody();draw()};
  bd.onchange=draw;
  bd.value=st.body;

  const mkTabs=(el,list,key)=>{
    el.innerHTML=list.map(v=>`<button type="button" data-v="${esc(v)}" aria-pressed="${st[key]===v}">${esc(v==="All"?"All":FIN[v]||v)}</button>`).join("");
    el.onclick=e=>{const b=e.target.closest("button");if(!b)return;st[key]=b.dataset.v;[...el.children].forEach(x=>x.setAttribute("aria-pressed",x===b));swatches()};
  };
  mkTabs($("brandTabs"),["All","3M","Avery Dennison","KPMF"],"brand");
  mkTabs($("finTabs"),["All","gloss","satin","matte","gm","sm","mm","flip","chrome"],"fin");

  function swatches(){
    const list=FILMS.filter(f=>(st.brand==="All"||f[0]===st.brand)&&(st.fin==="All"||f[4]===st.fin));
    $("sw").innerHTML=list.map(f=>{
      const bg=f[4]==="flip"?`linear-gradient(135deg,${f[5]},${f[6]})`:f[4]==="chrome"?`linear-gradient(160deg,#fff,${f[5]} 40%,#5a5f66 55%,#eee)`:f[5];
      return `<button type="button" title="${esc(f[0]+" "+f[3]+" ("+f[2]+")")}" aria-label="${esc(f[0]+" "+f[3])}" aria-pressed="${f===st.film}" data-c="${esc(f[2])}" style="background:${bg}"></button>`}).join("");
    $("count").textContent=list.length+" films shown";
  }
  $("sw").onclick=e=>{const b=e.target.closest("button");if(!b)return;st.film=FILMS.find(f=>f[2]===b.dataset.c);[...$("sw").children].forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  function draw(){
    const f=st.film;
    $("vizCar").innerHTML=car(bd.value,f);
    $("filmName").textContent=f[0]+" "+f[3];
    $("filmCode").textContent=f[0]+" "+f[1]+" · "+f[2]+" · "+FIN[f[4]];
    const veh=[$("year").value.trim(),mk.value==="Other"?"":mk.value,md.value==="Other"?"":md.value].filter(Boolean).join(" ");
    $("vehName").textContent=veh||"Your vehicle";
  }
  $("year").oninput=draw;
  $("useColor").onclick=()=>{
    const f=st.film;
    $("q-vehicle").value=[$("year").value.trim(),mk.value==="Other"?"":mk.value,md.value==="Other"?"":md.value].filter(Boolean).join(" ");
    $("q-color").value=`${f[0]} ${f[3]} (${f[2]})`;
    const v=document.querySelector('input[name="services"][value="Vinyl color change wrap"]'); if(v) v.checked=true;
    $("quote").scrollIntoView();
    setTimeout(()=>$("q-name").focus({preventScroll:true}),400);
  };
  swatches(); draw();
}

/* ---------- menu ---------- */
const mb=document.querySelector(".menu"),nl=document.querySelector("nav.links");
if(mb){mb.onclick=()=>{const o=nl.classList.toggle("open");mb.setAttribute("aria-expanded",o)};nl.onclick=e=>{if(e.target.tagName==="A"){nl.classList.remove("open");mb.setAttribute("aria-expanded",false)}}}
document.querySelectorAll("a[data-svc]").forEach(a=>a.addEventListener("click",e=>{
  const f=document.getElementById("quoteForm");if(!f)return;
  f.querySelectorAll('input[name="services"]').forEach(i=>{i.checked=i.value===a.dataset.svc||i.value===a.dataset.svc2});
  if(a.dataset.note){const m=document.getElementById("q-msg");if(m&&!m.value.includes(a.dataset.note))m.value=(a.dataset.note+(m.value?"\n"+m.value:""))}
  f.dispatchEvent(new Event("change",{bubbles:true}));
  setTimeout(()=>document.getElementById("q-name")?.focus({preventScroll:true}),500);
}));

/* ---------- GoHighLevel text alert ---------- */
const GHL_HOOK="https://services.leadconnectorhq.com/hooks/R0pxgSYS4YGN3ri7cXsX/webhook-trigger/5552d4a0-f027-4ed0-a01c-c4ad623f35ba";
function formObj(f){const d={};for(const [k,v] of new FormData(f)){if(v instanceof File)continue;d[k]=k in d?d[k]+", "+v:v}return d}
function ghlNotify(d){
  try{
    const full=(d.name||"").trim(),parts=full.split(/\s+/);
    const p={full_name:full,first_name:parts[0]||"",last_name:parts.slice(1).join(" "),phone:d.phone||"",email:d.email||"",
      vehicle:d.vehicle||(d.business?("FLEET: "+d.business+(d.fleet?" ("+d.fleet+")":"")):""),
      services:d.services||d.fleet_types||d.coverage||(d.business?"Fleet branding":""),
      wrap_color:d.wrap_color||"",timeline:d.timeline_text||d.timeline||"",lead_score:d.lead_score||(d.business?"FLEET":""),
      vehicle_text:d.business?(d.business+" fleet"):(d.vehicle||"vehicle"),
      lead_emoji:({HOT:"🔥🚗🚗🔥",WARM:"✅🚗🚗✅",COLD:"🧊🚗🚗🧊",FLEET:"⚡🚚🚚⚡"})[d.lead_score||(d.business?"FLEET":"")]||"🚗",
      budget:d.budget||"",message:d.message||d.description||"",form:d.business?"Fleet form":"Quote form",page_url:location.href,source:"Website"};
    fetch(GHL_HOOK,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p),keepalive:true}).catch(()=>{});
  }catch(_){}
}
/* ---------- fleet form ---------- */
async function w3f(f){
  const d={};for(const [k,v] of new FormData(f)){if(k==="botcheck"||v instanceof File)continue;d[k]=k in d?d[k]+", "+v:v}
  if(f.querySelector('[name=botcheck]').checked)return;
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),20000);
  const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d),signal:ctl.signal});
  clearTimeout(t);const j=await r.json().catch(()=>({}));if(!r.ok||!j.success)throw 0;
  ghlNotify(d);
}
async function shrinkFiles(fi){
  const out=new DataTransfer();
  for(const f of fi.files){
    if(!/^image\/(jpeg|png|webp|heic|heif)/.test(f.type)||f.size<600*1024){out.items.add(f);continue}
    try{const bm=await createImageBitmap(f);const sc=Math.min(1,1800/Math.max(bm.width,bm.height));
      const c=document.createElement("canvas");c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
      const bl=await new Promise(r=>c.toBlob(r,"image/jpeg",.82));out.items.add(new File([bl],f.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"}))}
    catch(_){out.items.add(f)}
  }
  fi.files=out.files;
}
const ff=document.getElementById("fleetForm");
if(ff){
  const fi0=document.getElementById("f-files"),fl=document.getElementById("f-filelist");
  if(fi0&&fl)fi0.addEventListener("change",()=>{fl.innerHTML="";[...fi0.files].forEach(f=>{const li=document.createElement("li");li.textContent=f.name+" ("+(f.size/1048576).toFixed(1)+"MB)";fl.appendChild(li)})});
  if(/[?&]sent=1/.test(location.search)){ff.hidden=false;[...ff.children].forEach(c=>{if(c.id!=="fleetSent")c.hidden=true});const s=document.getElementById("fleetSent");s.hidden=false;s.textContent="Got it! Your fleet request and photos were sent to the Trill Wrapz team. We'll reach out soon.";setTimeout(()=>s.scrollIntoView({block:"center"}),300)}
  const vl=document.getElementById("vehList");let vn=0;
  const addV=()=>{vn++;const d=document.createElement("div");d.className="row vrow";
    d.innerHTML=`<div><input name="vehicle_${vn}" placeholder="Vehicle ${vn}: 2022 Ford Transit 250" ${vn===1?"required":""} aria-label="Vehicle ${vn} year, make and model"></div><div><input name="vehicle_${vn}_qty" inputmode="numeric" placeholder="How many of these?" aria-label="How many of vehicle ${vn}"></div>`;vl.appendChild(d)};
  addV();document.getElementById("addVeh").onclick=addV;
  
  ff.addEventListener("submit",async e=>{
    e.preventDefault();
    const m=document.getElementById("fleetMsg");m.className="msg";
    const err=t=>{m.className="msg err";m.textContent=t};
    if(!document.getElementById("f-agree").checked)return err("Please confirm you've read and agree to the Terms and Conditions before sending.");
    if(!ff.checkValidity()){ff.reportValidity();return}
    const biz=document.getElementById("f-biz").value,n=[...ff.querySelectorAll('.vrow')].length;
    document.getElementById("f-subject").value=`⚡ FLEET LEAD ⚡ ${biz.toUpperCase()} (${n} vehicle type${n>1?"s":""})`;
    const fn=ff.querySelector("[name=from_name]");if(fn)fn.value="⚡🚚🚚⚡ FLEET LEAD";
    const b=document.getElementById("fleetBtn");b.disabled=true;b.textContent="Sending…";
    const fi=document.getElementById("f-files");
    let photoFD=null;
    if(fi&&fi.files.length){
      if(ff.querySelector('[name=botcheck]').checked)return;
      b.textContent="Preparing photos…";
      try{await shrinkFiles(fi)}catch(_){}
      const tot=[...fi.files].reduce((s,f)=>s+f.size,0);
      if(tot>10*1024*1024){b.disabled=false;b.textContent="Send fleet request";return err("Those files add up to more than 10MB. Remove a few, or text them to 737-373-3409 after sending.")}
      photoFD=new FormData(ff);["access_key","from_name","botcheck"].forEach(n=>photoFD.delete(n));
      photoFD.set("_subject",`⚡🚚🚚⚡ FLEET PHOTOS 📸 ${biz.toUpperCase()} (${n} vehicle type${n>1?"s":""})`);photoFD.set("_captcha","false");photoFD.set("_template","table");
      let pn=ff.querySelector('[name=photos]');if(!pn){pn=document.createElement("input");pn.type="hidden";pn.name="photos";ff.appendChild(pn)}
      pn.value=fi.files.length+" file(s) attached - they come in a separate email marked FLEET PHOTOS";
    }
    if(photoFD){
      try{await w3f(ff)}catch(_){b.disabled=false;b.textContent="Send fleet request";return err("Your request didn't go through. Please call or text 737-373-3409, or email wrapteam@trillwrapz.com.")}
      b.textContent="Uploading photos…";
      await Promise.race([fetch("https://formsubmit.co/wrapteam@trillwrapz.com",{method:"POST",mode:"no-cors",body:photoFD}).catch(()=>{}),new Promise(r=>setTimeout(r,45000))]);
      ff.reset();ff.hidden=true;const s=document.getElementById("fleetSent");s.hidden=false;s.textContent="Got it! Your fleet request and photos were sent to the Trill Wrapz team. We'll reach out soon.";s.scrollIntoView({behavior:"smooth",block:"center"});
      b.disabled=false;b.textContent="Send fleet request";return;
    }
    try{await w3f(ff);ff.reset();ff.hidden=true;document.getElementById("fleetSent").hidden=false;document.getElementById("fleetSent").scrollIntoView({behavior:"smooth",block:"center"})}
    catch(_){err("Your request didn't go through. Please call or text 737-373-3409, or email wrapteam@trillwrapz.com.")}
    b.disabled=false;b.textContent="Send fleet request";
  });
}
const yr=document.getElementById("yr"); if(yr) yr.textContent=new Date().getFullYear();

/* ---------- quote form -> wrapteam@trillwrapz.com ---------- */
const form=$("quoteForm");
if(form){
  const MIN={"Vinyl color change wrap":3200,"PPF":6500,"Ceramic window tint":275,"Ceramic coating 2-year ($800)":800,"Ceramic coating 3-5 year ($1,200)":1200};
  const picked=()=>[...form.querySelectorAll('input[name="services"]:checked')].map(i=>i.value);
  const need=()=>picked().reduce((s,v)=>s+(MIN[v]||0),0);
  const budgetMax=()=>{const o=$("q-budget").selectedOptions[0];return o&&o.dataset.max?+o.dataset.max:null};
  const update=()=>{
    const fleet=picked().includes("Fleet branding");
    $("fleetRow").hidden=!fleet; if($("fleetHint"))$("fleetHint").hidden=!fleet; $("q-fleetn").required=fleet; $("q-fleett").required=fleet;
    const n=need(),m=budgetMax(),note=$("budgetNote");
    if(m!==null&&m>=0&&n>m){note.hidden=false;note.textContent=`Heads up: what you picked starts at about $${n.toLocaleString()}. We want to be upfront so nobody's time gets wasted.`}else note.hidden=true;
  };
  form.addEventListener("change",e=>{const t=e.target;if(t.name==="services"&&t.checked&&t.value.startsWith("Ceramic coating"))form.querySelectorAll('input[name="services"]').forEach(i=>{if(i!==t&&i.value.startsWith("Ceramic coating"))i.checked=false});update()});
  const score=()=>{
    let s=+($("q-when").value||0);
    const dep=form.querySelector('input[name="deposit"]:checked');
    if(dep&&dep.value.startsWith("Yes"))s+=2;
    const m=budgetMax(),n=need();
    if(m===-1||(m!==null&&m>=n&&m>500))s+=2;
    return s>=6?"HOT":s>=3?"WARM":"COLD";
  };
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const msg=$("formMsg"); msg.className="msg";
    if(!$("agree").checked){msg.className="msg err";msg.textContent="Please confirm you've read and agree to the Terms and Conditions before sending.";$("agree").focus();return}
    if(!picked().length){msg.className="msg err";msg.textContent="Pick at least one service.";return}
    if(!form.reportValidity()) return;
    const lead=score();
    $("q-score").value=lead; $("q-tl").value=$("q-when").selectedOptions[0].text;
    const tag={HOT:["🔥","❗ HOT LEAD ❗"],WARM:["✅","✅ WARM LEAD ✅"],COLD:["🧊","❄️ COLD LEAD ❄️"]}[lead];
    form.querySelector("[name=from_name]").value=`${tag[0]}🚗🚗${tag[0]} ${lead} LEAD`;
    $("q-subject").value=`${tag[1]} ${$("q-vehicle").value.toUpperCase()} | ${picked().join(", ")}`;
    const btn=$("sendBtn"); btn.disabled=true; btn.textContent="Sending…";
    try{
      await w3f(form);
      form.reset(); update(); msg.className="msg ok";
      msg.textContent="Got it! Your quote request was sent to the Trill Wrapz team. We'll reach out soon.";
    }catch(_){
      msg.className="msg err";
      msg.textContent="Your request didn't go through. Please call or text 737-373-3409, or email wrapteam@trillwrapz.com.";
    }
    btn.disabled=false; btn.textContent="Send quote request";
  });
}
}
/* ---------- gallery filter ---------- */
document.querySelectorAll(".gfilter button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".gfilter button").forEach(x=>x.classList.toggle("on",x===b));
  const f=b.dataset.f;document.querySelectorAll(".gallery figure[data-cat]").forEach(fg=>fg.classList.toggle("hide",f!=="all"&&!fg.dataset.cat.split(" ").includes(f)));
}));
/* ---------- photo + video viewer ---------- */
(()=>{const figs=document.querySelectorAll(".gallery figure,.shopgrid figure,.feat-vid");if(!figs.length)return;
const lb=document.createElement("div");lb.className="lb";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
lb.innerHTML='<img alt=""><video controls playsinline loop></video><div class="cap"></div><button class="pv" aria-label="Previous">&#8249;</button><button class="nx" aria-label="Next">&#8250;</button><button class="x" aria-label="Close">&times;</button>';
document.body.appendChild(lb);const im=lb.querySelector("img"),vd=lb.querySelector("video"),cap=lb.querySelector(".cap"),pv=lb.querySelector(".pv"),nx=lb.querySelector(".nx");let list=[],i=0,name="";
vd.volume=0.35;const show=()=>{const s=list[i],isV=/\.mp4$/.test(s);im.hidden=isV;vd.hidden=!isV;
 if(isV){vd.src=s;vd.volume=0.35;vd.play().catch(()=>{})}else{vd.pause();vd.removeAttribute("src");im.src=s;im.alt=name+" photo "+(i+1)}
 const many=list.length>1;pv.hidden=nx.hidden=!many;cap.textContent=many?`${name} · ${i+1} of ${list.length}`:name};
const go=d=>{i=(i+d+list.length)%list.length;show()};
figs.forEach(f=>{const m=f.querySelector("video")?.getAttribute("src")||f.querySelector("img")?.getAttribute("src");
 const v=f.querySelector("video")?.getAttribute("src"),ph=f.dataset.photos?f.dataset.photos.split(","):null;const p=ph?(v?[v,...ph]:ph):[m];
 if(f.dataset.photos){const n=p.length-1,nv=p.slice(1).filter(u=>/\.mp4$/.test(u)).length,np=n-nv;f.dataset.count="+"+[np?np+(np==1?" photo":" photos"):"",nv?nv+(nv==1?" video":" videos"):""].filter(Boolean).join(", ");}f.tabIndex=0;f.setAttribute("role","button");
 const open=()=>{list=p;i=0;name=f.querySelector("figcaption b")?.textContent||f.querySelector("figcaption")?.textContent||f.querySelector("video")?.getAttribute("aria-label")||"";show();lb.hidden=false;document.body.style.overflow="hidden"};
 f.addEventListener("click",open);f.addEventListener("keydown",e=>{if(e.key==="Enter")open()})});
const close=()=>{lb.hidden=true;vd.pause();document.body.style.overflow=""};
lb.querySelector(".x").onclick=close;pv.onclick=e=>{e.stopPropagation();go(-1)};nx.onclick=e=>{e.stopPropagation();go(1)};
lb.addEventListener("click",e=>{if(e.target===lb)close()});
document.addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)});
/* other photos on the page open the same viewer */
const key=u=>(u||"").split("?")[0].split("/").pop().replace(/\.(webp|jpg|png|mp4)$/,"").replace(/-\d+$/,"");
const byKey={};figs.forEach(f=>{[f.querySelector("img")?.getAttribute("src"),f.querySelector("video")?.getAttribute("src"),f.querySelector("video")?.getAttribute("poster"),...(f.dataset.photos||"").split(",")].forEach(u=>{const k=key(u);if(k&&!byKey[k])byKey[k]=f})});
document.querySelectorAll(".card img").forEach(img=>{const f=byKey[key(img.getAttribute("src"))];if(!f)return;img.style.cursor="zoom-in";img.addEventListener("click",()=>f.click())});
const sh=document.querySelector(".show");if(sh){sh.style.cursor="zoom-in";sh.addEventListener("click",()=>{let best=null,o=-1;sh.querySelectorAll("img").forEach(im=>{const v=+getComputedStyle(im).opacity;if(v>o){o=v;best=im}});const f=best&&byKey[key(best.getAttribute("src"))];if(f)f.click()})}
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40&&list.length>1)go(dx<0?1:-1)});
})();

/* analytics events */
(function(){function ev(n,p){try{window.gtag&&gtag('event',n,p||{})}catch(e){}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('tel:')===0)ev('phone_call_click',{link_url:h,page_path:location.pathname});
else if(h.indexOf('#quote')>-1)ev('quote_button_click',{page_path:location.pathname});
else if(/tiktok|instagram|facebook|youtube/i.test(h))ev('social_click',{link_url:h});},true);
document.addEventListener('submit',function(e){var f=e.target;ev('generate_lead',{form_id:f.id||'',page_path:location.pathname});},true);})();
