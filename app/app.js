// TFT Bunny Coach - main page logic. Data: data.json (BunnyMuffins) + catalog.json (icons, item names).
{
const T={sr:{tabs:["Coach","Openeri","Kompovi","Kalkulator","Lobi","Plan","Čet","BunnyMuffins"],drop:"Nalepi snimak ekrana (Ctrl+V)",drop2:"ili ga prevuci ovde · Win+Shift+S pa Ctrl+V",file:"Izaberi sliku",shotnote:"Slika je opciona ako izabereš šampione i iteme ispod.",stage:"Faza",gold:"Zlato",level:"Level",units:"Moji šampioni",starhint:"Klik na izabranog šampiona menja zvezdice (1★ → 2★ → 3★ → ukloni).",items:"Moji itemi i komponente",augs:"Moji augmenti",qunits:"Traži šampiona…",qitems:"Traži item…",qaugs:"Traži augment…",ask:"Detaljna AI analiza (sporije)",coachhint:"Opciono: AI čita snimak ekrana i daje detaljniji savet. Traje duže; instant savet iznad radi bez AI-ja.",closest:"Najbliži MetaTFT kompovi",closest2:"Odmah, bez AI-ja, po šampionima i itemima koje si izabrao.",nopick:"Izaberi šampione ili iteme da vidiš najbliže kompove.",qcomps:"Traži komp ili šampiona…",planh:"Plan po fazama",plantext:"Izaberi komp ili pusti AI da ga izabere po tvom stanju iz taba Coach. Plan koristi MetaTFT levelovanje, boardove po levelima, iteme i pozicije, a BunnyMuffins vodič kao drugo mišljenje.",plancomp:"Komp",auto:"AI bira po mom stanju (tab Coach)",mkplan:"Napravi plan",planempty:"Plan će se pojaviti ovde.",chathello:"Pitaj bilo šta o kompovima (MetaTFT i BunnyMuffins): šta igrati sa Vayne itemima, kako levelovati za reroll, koji augment uzeti…",chatin:"Tvoje pitanje…",chatnote:"AI odgovara samo iz MetaTFT i BunnyMuffins podataka.",thinking:"AI razmišlja…",noai:"AI nije dostupan na ovoj stranici. Otvori je u Claude aplikaciji.",denied:"Nisi dozvolio AI pristup. Klikni ponovo i dozvoli.",rate:"Previše zahteva za kratko vreme. Sačekaj malo pa probaj opet.",needin:"Nalepi snimak ili izaberi bar jednog šampiona ili item.",target:"Ciljani komp",alts:"Alternative",econ:"Ekonomija",shop:"Šop",slams:"Itemi",pos:"Pozicija",read:"Pročitano sa ekrana",nogold:"Nema dovoljno zlata",open:"Otvori vodič",copy:"Kopiraj kod tima",copied:"Kopirano!",lev:"Leveling",cond:"Uslovi",how:"Kako igrati",itm:"Itemi",aug:"Augmenti",notes:"Beleške",board:"Finalni board",src:"Izvor",upd:"ažurirano",tierWord:"tier",special:"Special · traži određeni augment",keys:"Ključne stvari",lang:"Respond in Serbian (Latin script). Keep champion, item, trait and augment names in English exactly as in the data.",foot:"Podaci: BunnyMuffins (bunnymuffins.lol). Nazivi, cene i ikonice šampiona i itema: podaci o igri. Predlog kompa je računanje po BunnyMuffins vodiču, bez AI-ja.",err:"Greška",front:"Napred",yourboard:"Tvoj raspored",comps:"Komponente",citems:"Itemi",emblems:"Embleme",artifacts:"Artefakti",bench:"klupa",noboard:"BunnyMuffins nema raspored za ovaj komp.",install:"Instaliraj kao aplikaciju",openapp:"Otvori aplikaciju",mini:"Mini prozor",full:"Veliki prozor",capture:"Snimi ekran i analiziraj",monitor:"Monitor igre",oh:"Predlog openera",otext:"AI koristi šampione, iteme, augmente i snimak iz taba Coach (Ctrl+V radi i ovde), MetaTFT early boardove i prelaze, a BunnyMuffins vodič za openere kao drugo mišljenje: šta da držiš, win ili lose streak, šta dodaješ na svakom levelu i u koji komp ideš.",oask:"Predloži opener",oedit:"Izmeni izbor u Coach tabu",ostate:"Tvoje stanje",onone:"Još ništa nije izabrano. Izaberi šampione i iteme u Coach tabu ili nalepi snimak (Ctrl+V).",oclosest:"Najbliži BunnyMuffins openeri",oclosest2:"Odmah, bez AI-ja, po tvojim šampionima i itemima.",onopick:"Izaberi šampione ili iteme da vidiš najbliže openere.",obroken:"Broken openeri i brze provere",ohave:"imaš",oholds:"Prioritet držanja (stage 1–2)",oholdhint:"Zelenim okvirom su obeleženi šampioni koje već imaš.",olib:"Svi BunnyMuffins openeri",oleads:"Vodi u",otips:"Augmenti na početku igre",qtips:"Traži augment…",hold:"DRŽI",sell:"PRODAJ",look:"TRAŽI",lholdsec:"Šta da držiš",lsell:"Šta da prodaš",llook:"Šta da tražiš u šopu",ocomps:"U koje kompove ide",onext:"Sledeće runde",oaug:"Augment",oname:"Predloženi opener",nodataop:"Ova verzija podataka nema vodič za openere. Osveži podatke.",when:"kad",oboard:"Raspored openera",odesc:"Opis",mavg:"prosečno mesto",mpick:"igra se",mwr:"win rate",mplace:"konačno mesto",munits:"jedinica",mstage:"Stage",madd:"Šta dodati na sledećem levelu (% igrača · win rate)",mnext:"Sledeći korak",mgo:"igrača ide ovde",mend:"Kraj puta: završni komp",mback:"Nazad",mstart:"Najbliže tvojim šampionima",mstart2:"Najjači stage 2 boardovi",mpick1:"Izaberi početni board.",mnodata:"Nema MetaTFT podataka. Osveži podatke.",mwin:"1. mesto",mh:"Put do kompa po levelima (MetaTFT)",mhint:"Kako igrači na Diamond+ nastavljaju od tvog boarda: šta dodaju na levelu 5, 6, 7 i 8, koliko često (%), win rate i konačno mesto, i u koji MetaTFT komp to vodi (i isti na BunnyMuffins). Klikni na sledeći korak da ideš dalje. Rozi okvir = nova jedinica, zeleni = već je imaš.",mpath:"Put (MetaTFT)",levelsh:"Plan po levelima",lvl:"Level",mstat:"MetaTFT statistika",mbest:"najbolje mesto",final:"Finalni",mtlist:"BunnyMuffins tier lista. Klikni komp za plan, iteme, uslove i board.",bh:"BunnyMuffins",btext:"Vodiči sa bunnymuffins.lol: tier lista sa rasporedima, openeri, prioritet držanja i augmenti. AI ovo koristi kao drugo mišljenje uz MetaTFT.",btiers:"BunnyMuffins tier lista",bopen:"BunnyMuffins openeri",bequiv:"Isti komp na BunnyMuffins",mtequiv:"Isti komp na MetaTFT",bylevel:"Po levelima (MetaTFT)",rwr:"round win rate",mearly:"MetaTFT early boardovi",mearly2:"Klikni na board da vidiš put dalje. Sortirano po konačnom mestu.",mclose:"Najbliži MetaTFT boardovi",games:"partija",augtier:"MetaTFT tier augmenta",qbcomps:"Traži BunnyMuffins komp…",lvlat:"Level po stage-u"},
en:{tabs:["Coach","Openers","Comps","Calculator","Lobby","Plan","Chat","BunnyMuffins"],drop:"Paste a screenshot (Ctrl+V)",drop2:"or drop it here · Win+Shift+S then Ctrl+V",file:"Choose image",shotnote:"The image is optional if you pick champions and items below.",stage:"Stage",gold:"Gold",level:"Level",units:"My champions",starhint:"Click a picked champion to change stars (1★ → 2★ → 3★ → remove).",items:"My items and components",augs:"My augments",qunits:"Search champion…",qitems:"Search item…",qaugs:"Search augment…",ask:"Detailed AI analysis (slower)",coachhint:"Optional: the AI reads a screenshot and gives more detailed advice. It takes longer; the instant advice above needs no AI.",closest:"Closest MetaTFT comps",closest2:"Instant, no AI, from the champions and items you picked.",nopick:"Pick champions or items to see the closest comps.",qcomps:"Search comp or champion…",planh:"Stage-by-stage plan",plantext:"Pick a comp or let the AI choose from your Coach tab state. The plan uses MetaTFT levelling, boards by level, items and positioning, with the BunnyMuffins guide as a second opinion.",plancomp:"Comp",auto:"AI picks from my state (Coach tab)",mkplan:"Make plan",planempty:"Your plan will appear here.",chathello:"Ask anything about comps (MetaTFT and BunnyMuffins): what to play with Vayne items, how to level for reroll, which augment to take…",chatin:"Your question…",chatnote:"The AI answers only from MetaTFT and BunnyMuffins data.",thinking:"AI is thinking…",noai:"AI isn't available on this page. Open it in the Claude app.",denied:"AI access wasn't allowed. Click again and allow it.",rate:"Too many requests in a short time. Wait a bit and try again.",needin:"Paste a screenshot or pick at least one champion or item.",target:"Target comp",alts:"Alternatives",econ:"Economy",shop:"Shop",slams:"Items",pos:"Positioning",read:"Read from screen",nogold:"Not enough gold",open:"Open guide",copy:"Copy team code",copied:"Copied!",lev:"Leveling",cond:"Conditions",how:"How to play",itm:"Items",aug:"Augments",notes:"Notes",board:"Final board",src:"Source",upd:"updated",tierWord:"tier",special:"Special · needs a specific augment",keys:"Key points",lang:"Respond in English.",foot:"Data: BunnyMuffins (bunnymuffins.lol). Champion and item names, costs and icons: game data. Comp suggestions are computed from the BunnyMuffins guide, no AI.",err:"Error",front:"Front",yourboard:"Your board",comps:"Components",citems:"Items",emblems:"Emblems",artifacts:"Artifacts",bench:"bench",noboard:"BunnyMuffins has no board for this comp.",install:"Install as app",openapp:"Open app",mini:"Mini window",full:"Full window",capture:"Capture screen and analyze",monitor:"Game monitor",oh:"Opener suggestion",otext:"The AI uses the champions, items, augments and screenshot from the Coach tab (Ctrl+V works here too), MetaTFT early boards and transitions, and the BunnyMuffins openers guide as a second opinion: what to hold, win or lose streak, what to add at each level and which comp to go.",oask:"Suggest an opener",oedit:"Edit picks in the Coach tab",ostate:"Your state",onone:"Nothing picked yet. Pick champions and items in the Coach tab or paste a screenshot (Ctrl+V).",oclosest:"Closest BunnyMuffins openers",oclosest2:"Instant, no AI, from your champions and items.",onopick:"Pick champions or items to see the closest openers.",obroken:"Broken openers and quick checks",ohave:"you have",oholds:"Hold priority (stage 1–2)",oholdhint:"Champions you already own have a green outline.",olib:"All BunnyMuffins openers",oleads:"Leads to",otips:"Early-game augments",qtips:"Search augment…",hold:"HOLD",sell:"SELL",look:"LOOK",lholdsec:"What to hold",lsell:"What to sell",llook:"What to look for in shop",ocomps:"Comps it leads to",onext:"Next rounds",oaug:"Augment",oname:"Suggested opener",nodataop:"This data version has no openers guide. Refresh the data.",when:"when",oboard:"Opener board",odesc:"Description",mavg:"avg place",mpick:"play rate",mwr:"win rate",mplace:"final place",munits:"units",mstage:"Stage",madd:"What to add at the next level (% of players · win rate)",mnext:"Next step",mgo:"of players go here",mend:"End of the path: final comp",mback:"Back",mstart:"Closest to your champions",mstart2:"Strongest stage 2 boards",mpick1:"Pick a starting board.",mnodata:"No MetaTFT data. Refresh the data.",mwin:"win",mh:"Path to a comp, level by level (MetaTFT)",mhint:"How Diamond+ players continue from your board: what they add at levels 5, 6, 7 and 8, how often (%), win rate and final place, and which MetaTFT comp it leads to (and the same on BunnyMuffins). Click a next step to go further. Pink outline = new unit, green = you already own it.",mpath:"Path (MetaTFT)",levelsh:"Level-by-level plan",lvl:"Level",mstat:"MetaTFT stats",mbest:"best place",final:"Final",mtlist:"BunnyMuffins tier list. Click a comp for its plan, items, conditions and board.",bh:"BunnyMuffins",btext:"Guides from bunnymuffins.lol: tier list with boards, openers, hold priority and augments. The AI uses this as a second opinion next to MetaTFT.",btiers:"BunnyMuffins tier list",bopen:"BunnyMuffins openers",bequiv:"Same comp on BunnyMuffins",mtequiv:"Same comp on MetaTFT",bylevel:"Level by level (MetaTFT)",rwr:"round win rate",mearly:"MetaTFT early boards",mearly2:"Click a board to see the path forward. Sorted by final place.",mclose:"Closest MetaTFT boards",games:"games",augtier:"MetaTFT augment tier",qbcomps:"Search BunnyMuffins comp…",lvlat:"Level by stage"}};
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("tbc-"+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem("tbc-"+k,JSON.stringify(v))}catch{}}};
const NATIVE=!!window.TBC_NATIVE;if(NATIVE)document.body.classList.add("native");
const S=Object.assign({lang:"sr",tab:0,units:[],items:[],augs:[],shop:[],addmode:"own",target:null,stage:"",gold:"",level:"",hp:"",chat:[],planComp:"auto"},store.get("state",{}));S.shop=S.shop||[];
S.units=(S.units||[]).map(u=>typeof u==="string"?{name:u,stars:1}:u);
let D=null,CAT=null,img=null,sample=null,canImages=false,advice=null,plan=null,openAdvice=null;
const t=k=>T[S.lang][k];
const save=()=>store.set("state",S);
const TIERS=["S","A","B","C","D","Special"];
const norm=s=>String(s??"").toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]/g,"");

/* ---------- catalog: champions and items ---------- */
let UNIT={},ITEM={},ITEMS=[],UAPI={},IAPI={};
const ALIAS={spirits:"Spirit Visage",ie:"Infinity Edge",bt:"Bloodthirster",qss:"Quicksilver",jg:"Jeweled Gauntlet",jeweled:"Jeweled Gauntlet",guinsoo:"Guinsoo's Rageblade",guinsoos:"Guinsoo's Rageblade",rageblade:"Guinsoo's Rageblade",rb:"Guinsoo's Rageblade",shojin:"Spear of Shojin",sos:"Spear of Shojin",morello:"Morellonomicon",morellos:"Morellonomicon",nashor:"Nashor's Tooth",nashors:"Nashor's Tooth",titan:"Titan's Resolve",titans:"Titan's Resolve",sterak:"Sterak's Gage",steraks:"Sterak's Gage",striker:"Striker's Flail",strikers:"Striker's Flail",kraken:"Kraken's Fury",krakens:"Kraken's Fury",deathcap:"Rabadon's Deathcap",rabadon:"Rabadon's Deathcap",rabadons:"Rabadon's Deathcap",dcap:"Rabadon's Deathcap",archangel:"Archangel's Staff",archangels:"Archangel's Staff",aa:"Archangel's Staff",gargoyle:"Gargoyle Stoneplate",gargoyles:"Gargoyle Stoneplate",stoneplate:"Gargoyle Stoneplate",warmog:"Warmog's Armor",warmogs:"Warmog's Armor",hoj:"Hand Of Justice",eon:"Edge of Night",lw:"Last Whisper",db:"Deathblade",dclaw:"Dragon's Claw",dragonsclaw:"Dragon's Claw",gs:"Giant Slayer",gunblade:"Hextech Gunblade",hextech:"Hextech Gunblade",visage:"Spirit Visage",sv:"Spirit Visage",sunfire:"Sunfire Cape",bramble:"Bramble Vest",redbuff:"Red Buff",red:"Red Buff",bluebuff:"Blue Buff",blue:"Blue Buff",thiefs:"Thief's Gloves",tg:"Thief's Gloves",vow:"Protector's Vow",protectors:"Protector's Vow",zekes:"Zeke's Herald",randuin:"Randuin's Omen",randuins:"Randuin's Omen",chalice:"Chalice of Power",zzrot:"Zz'Rot Portal",ionic:"Ionic Spark",collector:"Gold Collector",goldcollector:"Gold Collector",statikk:"Statikk Shiv",shiv:"Statikk Shiv",titanic:"Titanic Hydra",hydra:"Titanic Hydra",void:"Void Staff",adaptive:"Adaptive Helm",cg:"Crownguard",steadfast:"Steadfast Heart",sword:"B.F. Sword",bfsword:"B.F. Sword",bf:"B.F. Sword",bow:"Recurve Bow",rod:"Needlessly Large Rod",nlr:"Needlessly Large Rod",tear:"Tear of the Goddess",vest:"Chain Vest",chainvest:"Chain Vest",cloak:"Negatron Cloak",belt:"Giant's Belt",glove:"Sparring Gloves",gloves:"Sparring Gloves",spat:"Spatula",pan:"Frying Pan"};
const JUNK=/Lucky Item Chest|Masterwork|Salvager|Bias Selector|Scroll of|Prismatic Quest|Tactician|Reforger|Remover|Duplicator|Training Dummy/i;
function buildCatalog(cat){
  CAT=cat;UNIT={};ITEM={};
  for(const u of cat.units){if(!u.name)continue;const k=norm(u.name);if(!UNIT[k]||(u.code&&!UNIT[k].code))UNIT[k]=u}
  for(const it of cat.items){const k=norm(it.name);if(!ITEM[k]||ITEM[k].kind==="radiant")ITEM[k]=it}
  ITEMS=cat.items.filter(i=>i.kind!=="radiant"&&!JUNK.test(i.name));
  UAPI={};IAPI={};for(const u of cat.units)if(u.api&&u.name)UAPI[u.api.toLowerCase()]=u;for(const it of cat.items)if(it.api&&it.name)IAPI[it.api.toLowerCase()]=it;
}
// game API names (Overwolf: DA_Malzahar19, DA_Component_BFSword) or plain names -> catalog entries
function unitApi(n){if(!n)return null;const s=String(n).trim();return UAPI[s.toLowerCase()]||unitOf(s)||unitOf(s.replace(/^(TFT\d*|DA)_/i,"").replace(/\d+$/,"").replace(/_/g," "))||null}
function itemApi(n){if(!n)return null;const s=String(n).trim();return IAPI[s.toLowerCase()]||itemOf(s)||itemOf(s.replace(/^(TFT\d*_Item_|TFT_Item_|DA_Component_|DA_Item_|DA_)/i,"").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," "))||null}
function unitOf(name,ctx){
  const k=norm(name);if(k==="akali"&&/true ?damage/i.test(ctx||""))return CAT.units.find(u=>u.api==="DA_Akali_TrueDamage19")||UNIT[k];
  return UNIT[k]||UNIT[norm(String(name).replace(/^k\/?da\s*/i,""))]||null;
}
function itemOf(text){
  let s=String(text??"").replace(/^\d+x\s*/i,"").replace(/\(.*?\)/g,"").trim();const k=norm(s);if(!k)return null;
  if(ITEM[k])return ITEM[k];
  if(ALIAS[k])return ITEM[norm(ALIAS[k])]||null;
  if(ALIAS[k.replace(/s$/,"")])return ITEM[norm(ALIAS[k.replace(/s$/,"")])]||null;
  const c=ITEMS.filter(i=>norm(i.name).startsWith(k)&&k.length>=4);if(c.length===1)return c[0];
  const e=ITEMS.find(i=>k.endsWith("emblem")&&norm(i.name)===k);return e||null;
}
const costOf=n=>{const u=unitOf(n);if(u)return u.cost;const c=D?.champions?.find(x=>norm(x.name)===norm(n));return c?c.cost:0};
const cc=n=>[1,2,3,4,5,7].includes(+n)?+n:0;
const CC={0:"#6b6478",1:"#8c93a1",2:"#2fae63",3:"#2f86d6",4:"#a34fd9",5:"#e0a21b",7:"#e8577f"};
const avatar=(name,size=40,ctx)=>{const u=unitOf(name,ctx);const c=CC[cc(u?u.cost:costOf(name))];return `<span class="av" title="${esc(name)}" style="width:${size}px;height:${size}px;border-color:${c};${u&&u.icon?`background-image:url('${esc(u.icon)}')`:""}"></span>`};
const itemIcon=(text,size=24)=>{const it=itemOf(text);return it&&it.icon?`<img class="ii" src="${esc(it.icon)}" alt="${esc(it.name)}" title="${esc(it.name)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px">`:""};
const itemLabel=text=>{const it=itemOf(text);return `${itemIcon(text)} <span>${esc(it?it.name:text)}</span>`};
const unitChip=(u,ctx)=>`<span class="cp">${avatar(u.name,28,ctx)}<span style="font-size:13px">${esc(u.name)}</span></span>`;
/* ---------- comp lists: MetaTFT (main) + BunnyMuffins ---------- */
let MCL=null;
const isMt=c=>c&&c.src==="mt";
function mtComps(){const m=D?.metatft;if(!m)return [];if(MCL&&MCL.src===m)return MCL.list;
  const list=(m.finals||[]).map(f=>({id:"mt-"+f.id,src:"mt",mt:f,name:f.name,tier:f.tier,style:f.levelling||"",
    units:((f.boards&&f.boards[0]&&f.boards[0].cells)||f.units.map(n=>({name:n}))).map(c=>({name:c.name,cost:costOf(c.name),stars:c.stars||1})),
    boards:(f.boards||[]).map(b=>({name:b.name,cells:b.cells,avg:b.avg})),codes:[],
    carries:(f.carries||f.builds||[]).map(x=>({unit:x.unit,items:x.items})),
    items:(f.carries||f.builds||[]).map(x=>`${x.unit}: ${x.items.join(", ")}${x.alt?` (alt: ${x.alt.join(", ")})`:""}`),
    leveling:(f.levels||[]).map(l=>`Lvl ${l.level}: ${l.stage}`),conditions:[],augments:[],notes:[],
    how_to_play:Object.entries(f.early||{}).map(([lv,l])=>l[0]?`Lvl ${lv}: ${l[0].units.join(", ")} (round win rate ${Math.round(l[0].win*100)}%, avg place ${l[0].avg})`:"").filter(Boolean)}));
  list.sort((a,b)=>a.mt.avg-b.mt.avg);MCL={src:m,list};return list}
const mainComps=()=>{const l=mtComps();return l.length?l:(D?.comps||[])};
const compAny=id=>mtComps().find(c=>c.id===id)||(D?.comps||[]).find(c=>c.id===id)||null;
const bunnyOf=c=>isMt(c)&&c.mt.bm?(D.comps||[]).find(x=>x.id===c.mt.bm):null;
const mtOf=c=>{if(!c||isMt(c))return null;const f=mtFinalFor(c.id);return f?compAny("mt-"+f.id):null};
const boardName=b=>b.name==="Final"?t("final"):b.name;
function itemsForUnit(comp,name){
  for(const ca of comp?.carries||[]){const us=ca.unit.split(/\bor\b|\/|,/).map(x=>norm(x));if(us.includes(norm(name)))return ca.items}
  return [];
}

/* ---------- texts ---------- */
function texts(){try{renderLive()}catch{}
  const set=(id,k)=>{const e=$(id);if(e)e.textContent=t(k)};
  [["t-drop","drop"],["t-drop2","drop2"],["t-file","file"],["t-shotnote","shotnote"],["t-stage","stage"],["t-gold","gold"],["t-level","level"],["t-units","units"],["t-starhint","starhint"],["t-items","items"],["t-augs","augs"],["ask-coach","ask"],["t-closest","closest"],["t-closest2","closest2"],["t-planh","planh"],["t-plantext","plantext"],["t-plancomp","plancomp"],["ask-plan","mkplan"],["t-chatnote","chatnote"],["foot","foot"],["capture","capture"],["capture2","capture"],["t-monitor","monitor"],["t-oh","oh"],["t-otext","otext"],["ask-open","oask"],["t-oedit","oedit"],["t-oclosest","oclosest"],["t-oclosest2","oclosest2"],["t-obroken","obroken"],["t-oholds","oholds"],["t-oholdhint","oholdhint"],["t-olib","olib"],["t-otips","otips"],["t-mh","mh"],["t-mhint","mhint"],["t-mtlist","mtlist"],["t-bh","bh"],["t-btext","btext"],["t-btiers","btiers"],["t-bopen","bopen"],["t-mearly","mearly"],["t-mearly2","mearly2"],["t-mclose","mclose"]].forEach(([i,k])=>set(i,k));
  if(!advice)set("t-coachhint","coachhint");if(!plan&&$("t-planempty"))set("t-planempty","planempty");
  [["t-ch","h"],["t-csub","sub"],["t-cstage","stage"],["t-clevel","level"],["t-cxp","xp"],["t-cgold","gold"],["t-cstreak","streak"],["t-cassume","assume"],["t-cplan","plan"],["t-rh","rh"],["t-rsub","rsub"],["t-cunit","unit"],["t-chave","have"],["t-cgoal","goal"],["t-cothers","others"],["t-crgold","rgold"],["t-crlevel","level"],["t-oh2","oh"]].forEach(([i,k])=>{const e=$(i);if(e)e.textContent=ct(k)});
  if($("c-assume"))$("c-assume").innerHTML=[["mix","aMix"],["win","aWin"],["loss","aLoss"]].map(([v,k])=>`<option value="${v}"${C.assume===v?" selected":""}>${esc(ct(k))}</option>`).join("");
  if($("c-goal"))$("c-goal").innerHTML=[["3","star2"],["9","star3"]].map(([v,k])=>`<option value="${v}"${String(C.goal)===v?" selected":""}>${esc(ct(k))}</option>`).join("");
  if($("c-streak"))$("c-streak").placeholder=ct("streakHint");
  [["t-lh","h"],["t-lsub","sub"],["t-loh","oh"],["t-losub","osub"],["lob-clear","clear"]].forEach(([i,k])=>{const e=$(i);if(e)e.textContent=lt(k)});if($("lob-q"))$("lob-q").placeholder=lt("q");
  if($("t-lhint2"))$("t-lhint2").textContent=ht("hint");
  if($("t-lme"))$("t-lme").textContent=sc("me");if($("l-me")&&document.activeElement!==$("l-me"))$("l-me").value=S.myName||"";if($("t-lhint"))$("t-lhint").textContent=sc("autoHint");if($("scout-now"))$("scout-now").textContent=sc("scoutNow");
  $("t-ih").textContent=it("h");$("t-isub").textContent=it("sub");$("t-shopslots").textContent=it("shopSlots");$("newround").textContent=it("newRound");
  $("addmode").innerHTML=[["own","modeOwn"],["shop","modeShop"]].map(([k,l])=>`<button data-addmode="${k}" class="${(S.addmode||"own")===k?"on":""}">${esc(it(l))}</button>`).join("");
  $("q-units").placeholder=t("qunits");$("q-items").placeholder=t("qitems");$("q-augs").placeholder=t("qaugs");$("q-comps").placeholder=t("qcomps");$("chat-in").placeholder=t("chatin");$("q-tips").placeholder=t("qtips");$("q-bcomps").placeholder=t("qbcomps");
  $("lang-sr").classList.toggle("on",S.lang==="sr");$("lang-en").classList.toggle("on",S.lang==="en");document.documentElement.lang=S.lang;
  $("tabs").innerHTML=t("tabs").map((n,i)=>`<button data-tab="${i}" class="${i===S.tab?"on":""}">${esc(n)}</button>`).join("");
  document.dispatchEvent(new CustomEvent("tbc:texts"));
}
function showTab(i){if([4,5,6,7].includes(i))i=0;S.tab=i;save();if(i===3&&D)setTimeout(()=>{calcSync();renderCalc()});if(i===4&&D)setTimeout(renderLobby);["v-coach","v-open","v-tiers","v-calc","v-lobby","v-plan","v-chat","v-bunny"].forEach((id,j)=>$(id).classList.toggle("hide",j!==i));texts()}

/* ---------- board ---------- */
let uid=0;
function boardSVG(cells,mini,ctx,comp){
  const id="b"+(++uid),R=mini?16:34,W=Math.sqrt(3)*R,P=mini?4:10,top=mini?0:12;
  const at=(r,c)=>[P+W/2+c*W+(r%2?W/2:0),P+top+R+r*1.5*R];
  const vw=P*2+W*7.5,vh=P*2+top+R*2+1.5*R*3;
  const hex=(x,y,rr)=>Array.from({length:6},(_,i)=>{const a=Math.PI/180*(60*i-30);return (x+rr*Math.cos(a)).toFixed(1)+","+(y+rr*Math.sin(a)).toFixed(1)}).join(" ");
  const occ={};(cells||[]).forEach(c=>{if(c&&c.r>=0&&c.r<4&&c.c>=0&&c.c<7)occ[c.r+"-"+c.c]=c});
  let defs="",g="",over="";
  for(let r=0;r<4;r++)for(let c=0;c<7;c++){
    const [x,y]=at(r,c),u=occ[r+"-"+c];
    if(!u){g+=`<polygon class="hx" points="${hex(x,y,R-1.5)}"/>`;continue}
    const un=unitOf(u.name,ctx),col=CC[cc(un?un.cost:costOf(u.name))]||CC[0];
    const items=(u.items&&u.items.length?u.items:itemsForUnit(comp,u.name)).slice(0,3);
    const cid=`${id}-${r}-${c}`;defs+=`<clipPath id="${cid}"><polygon points="${hex(x,y,R-3)}"/></clipPath>`;
    g+=`<g><title>${esc(u.name)}${items.length?" · "+esc(items.map(i=>itemOf(i)?.name||i).join(", ")):""}</title>`;
    g+=`<polygon points="${hex(x,y,R-1.5)}" fill="${col}"/>`;
    if(un&&un.icon)g+=`<image href="${esc(un.icon)}" x="${x-R}" y="${y-R}" width="${R*2}" height="${R*2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/>`;
    g+=`<polygon points="${hex(x,y,R-2.5)}" fill="none" stroke="${col}" stroke-width="${mini?2:3.5}"/>`;
    if(!mini){
      g+=`<rect x="${x-W/2+5}" y="${y+R*.08}" width="${W-10}" height="12" rx="3" fill="rgb(0 0 0/.62)"/><text x="${x}" y="${y+R*.08+9}">${esc(String(u.name).length>12?String(u.name).slice(0,11)+"…":u.name)}</text>`;
      if(u.stars>1)g+=`<text x="${x}" y="${y-R*.62}" style="fill:#ffd24a;font-size:10px">${"★".repeat(Math.min(3,u.stars))}</text>`;
      items.forEach((it,i)=>{const o=itemOf(it),s=14,ix=x-(items.length*s+(items.length-1)*2)/2+i*(s+2);if(o&&o.icon)over+=`<image href="${esc(o.icon)}" x="${ix}" y="${y+R*.5}" width="${s}" height="${s}"/>`;else over+=`<rect x="${ix}" y="${y+R*.5}" width="${s}" height="${s}" rx="2" fill="#fff" fill-opacity=".85"/>`});
    }
    g+="</g>";
  }
  g+=over;
  if(!mini)g+=`<text class="lbl" x="${vw/2}" y="${P+8}">${esc(t("front"))} ▲</text>`;
  return `<svg class="board" viewBox="0 0 ${vw.toFixed(0)} ${vh.toFixed(0)}" role="img" aria-label="${esc(t("board"))}"><defs>${defs}</defs>${g}</svg>`;
}
function carryList(cells,comp,ctx){
  const rows=(cells||[]).map(c=>({name:c.name,items:c.items&&c.items.length?c.items:itemsForUnit(comp,c.name)})).filter(x=>x.items.length);
  return rows.length?`<div class="carry">${rows.map(x=>`<div>${avatar(x.name,30,ctx)}<b>${esc(x.name)}</b>${x.items.map(i=>`<span class="cp">${itemLabel(i)}</span>`).join("")}</div>`).join("")}</div>`:"";
}
function boardBlock(c,vi){
  const bs=(c.boards||[]).filter(b=>b.cells&&b.cells.length);
  if(!bs.length)return `${(c.boards||[]).filter(b=>b.image).map(b=>`<img src="${esc(b.image)}" alt="${esc(b.name)}" style="max-width:100%;border-radius:12px;display:block;margin-bottom:8px" onerror="this.remove()">`).join("")||`<p class="mute">${esc(t("noboard"))}</p>`}<div class="cp">${c.units.map(u=>unitChip(u,c.name)).join("")}</div>${c.codes[0]?`<div class="row" style="margin-top:10px"><button class="btn" data-code="${esc(c.codes[0])}">${esc(t("copy"))}</button></div>`:""}`;
  vi=Math.min(vi||0,bs.length-1);const b=bs[vi];const code=c.codes[c.boards.indexOf(b)]||c.codes[0];
  return `${bs.length>1?`<div class="vtabs">${bs.map((x,i)=>`<button data-variant="${i}" data-cid="${esc(c.id)}" class="${i===vi?"on":""}">${esc(boardName(x))}</button>`).join("")}</div>`:""}${boardSVG(b.cells,false,c.name,c)}${carryList(b.cells,c,c.name)}${code?`<div class="row" style="margin-top:10px"><button class="btn" data-code="${esc(code)}">${esc(t("copy"))}</button></div>`:""}`;
}
const firstBoard=c=>(c.boards||[]).find(b=>b.cells&&b.cells.length);

/* ---------- picker ---------- */
function renderPick(){
  const qu=$("q-units").value.trim().toLowerCase();
  $("sel-units").innerHTML=S.units.map((u,i)=>{const un=unitOf(u.name);return `<button class="ic unit" data-sel-unit="${i}" title="${esc(u.name)}" style="border-color:${CC[cc(un?un.cost:0)]};${un&&un.icon?`background-image:url('${esc(un.icon)}')`:""}"><b class="st">${"★".repeat(u.stars||1)}</b><span>${esc(u.name)}</span></button>`}).join("");
  $("sel-shop").innerHTML=Array.from({length:5},(_,i)=>{const n=S.shop[i];if(!n)return `<span class="ic shop" style="opacity:.35"></span>`;const un=unitOf(n);return `<button class="ic unit shop" data-delshop="${i}" title="${esc(n)} ✕" style="${un&&un.icon?`background-image:url('${esc(un.icon)}')`:""}"><span>${esc(n)}</span></button>`}).join("");
  const seenU=new Set();const units=(CAT?.units||[]).filter(u=>u.code&&u.name&&!seenU.has(u.name)&&seenU.add(u.name)&&(!qu||u.name.toLowerCase().includes(qu))).sort((a,b)=>a.cost-b.cost||a.name.localeCompare(b.name));
  $("ch-units").innerHTML=units.map(u=>`<button class="ic unit" data-add-unit="${esc(u.name)}" title="${esc(u.name)}" style="border-color:${CC[cc(u.cost)]};${u.icon?`background-image:url('${esc(u.icon)}')`:""}"><span>${esc(u.name)}</span></button>`).join("");
  const qi=$("q-items").value.trim().toLowerCase();
  $("sel-items").innerHTML=S.items.map((n,i)=>{const it=itemOf(n);return it&&it.icon?`<button class="ic" data-del-item="${i}" title="${esc(it.name)} ✕" style="background-image:url('${esc(it.icon)}')"></button>`:`<button class="ic txt" data-del-item="${i}">${esc(n)} ✕</button>`}).join("");
  const groups=[["component","comps"],["item","citems"],["emblem","emblems"],["artifact","artifacts"]];
  $("ch-items").innerHTML=groups.map(([k,lab])=>{const list=ITEMS.filter(i=>i.kind===k&&(!qi||i.name.toLowerCase().includes(qi)));return list.length?`<div class="grp">${esc(t(lab))}</div><div class="icons">${list.map(i=>`<button class="ic" data-add-item="${esc(i.name)}" title="${esc(i.name)}" style="background-image:url('${esc(i.icon)}')"></button>`).join("")}</div>`:""}).join("");
  const qa=$("q-augs").value.trim().toLowerCase();
  $("sel-augs").innerHTML=S.augs.map((n,i)=>{const tr=MT()?.augments?.[n];return `<button class="chip" data-del-aug="${i}">${tr?`<span class="tb t${esc(tr)}" style="width:20px;height:20px;font-size:11px;border-radius:5px">${esc(tr)}</span>`:""}${esc(n)} ✕</button>`}).join("");
  const mta=MT()?.augments||{};const names=[...new Set([...Object.keys(mta),...(D?.augments||[]).map(a=>a.name)])];const bmA=Object.fromEntries((D?.augments||[]).map(a=>[a.name,a]));const rank={S:0,A:1,B:2,C:3,D:4};
  const augs=names.filter(n=>!S.augs.includes(n)&&(!qa||n.toLowerCase().includes(qa))).sort((a,b)=>(rank[mta[a]]??5)-(rank[mta[b]]??5)).slice(0,qa?40:16).map(n=>({name:n,tier:mta[n],guide:bmA[n]?.guide||""}));
  $("ch-augs").innerHTML=augs.map(a=>`<button class="chip" data-add-aug="${esc(a.name)}" title="${esc(a.guide||"")}">${a.tier?`<span class="tb t${esc(a.tier)}" style="width:20px;height:20px;font-size:11px;border-radius:5px">${esc(a.tier)}</span>`:""}${esc(a.name)}</button>`).join("")+(qa&&!augs.some(a=>a.name.toLowerCase()===qa)?`<button class="chip" data-add-aug="${esc($("q-augs").value.trim())}">+ ${esc($("q-augs").value.trim())}</button>`:"");
  renderMatch();if(D){renderOpenDyn();renderInstant()}
}

/* ---------- local match (no AI) ---------- */
function localMatch(){
  const mine=S.units.map(u=>norm(u.name)),its=S.items.map(i=>itemOf(i)?.name||i).map(norm),augs=S.augs.map(norm);
  return mainComps().map(c=>{
    let score=0;const hit=[];
    for(const u of c.units){const i=mine.indexOf(norm(u.name));if(i>=0){score+=1+u.cost*.4+(S.units[i].stars>1?1.2:0);hit.push(u.name)}}
    const carry=c.carries.flatMap(x=>x.items.map(i=>norm(itemOf(i)?.name||i)));
    for(const i of its)if(carry.includes(i))score+=1.2;
    const at=norm(c.augments.join(" ")+" "+c.conditions.join(" "));for(const a of augs)if(a&&at.includes(a))score+=2;
    score+={S:.6,A:.4,B:.2}[c.tier]||0;if(isMt(c))score+=Math.min(.4,c.mt.pick*4)+Math.max(0,4.7-c.mt.avg)*1.5;
    return {c,score,hit};
  }).filter(x=>x.score>.8).sort((a,b)=>b.score-a.score).slice(0,5);
}
function renderMatch(){
  if(!S.units.length&&!S.items.length&&!S.augs.length){$("match").innerHTML=`<p class="mute" style="margin:0;font-size:14px">${esc(t("nopick"))}</p>`;return}
  $("match").innerHTML=localMatch().map(({c,hit})=>`<button data-comp="${esc(c.id)}"><span class="tb t${esc(c.tier)}" style="width:34px;height:34px;font-size:16px">${c.tier==="Special"?"★":esc(c.tier)}</span><span><b>${esc(c.name)}</b><br><span class="cp" style="margin-top:4px">${(hit.length?hit:c.units.slice(0,4).map(u=>u.name)).map(n=>avatar(n,24,c.name)).join("")}</span></span><span class="mute">›</span></button>`).join("")||`<p class="mute">—</p>`;
}

/* ---------- tier list + detail ---------- */
function tierCards(list,elId,q){
  list=list.filter(c=>!q||(c.name+" "+c.style+" "+c.units.map(u=>u.name).join(" ")).toLowerCase().includes(q));
  const tiers=[...TIERS,...new Set(list.map(c=>c.tier).filter(x=>!TIERS.includes(x)))];
  $(elId).innerHTML=tiers.map(tr=>{const cs=list.filter(c=>c.tier===tr);if(!cs.length)return"";
    return `<div><div class="tierhead"><span class="tb t${esc(tr)}">${tr==="Special"?"★":esc(tr)}</span><h2>${tr==="Special"?esc(t("special")):esc(tr)+" "+esc(t("tierWord"))}</h2></div><div class="cards">${cs.map(c=>{const b=firstBoard(c);const st=isMt(c)?`${t("mavg")} ${c.mt.avg.toFixed(2)} · top4 ${pc(c.mt.top4)} · ${t("mpick")} ${pc(c.mt.pick)}`:(mtFinalFor(c.id)?mtStatLine(c.id):"");return `<button class="comp" data-comp="${esc(c.id)}"><h3>${esc(c.name)}</h3>${c.style?`<span class="tag" style="justify-self:start">${esc(c.style)}</span>`:""}${b?boardSVG(b.cells,false,c.name,c):`<div class="cp">${c.units.map(u=>avatar(u.name,30,c.name)).join("")}</div>`}${st?`<p>${esc(st)}</p>`:""}<div class="cp">${c.carries.slice(0,3).map(ca=>`${avatar(ca.unit.split(/\bor\b|\//)[0].trim(),26,c.name)}${ca.items.map(i=>itemIcon(i,22)).join("")}`).join('<span style="width:8px"></span>')}</div></button>`}).join("")}</div></div>`}).join("");
}
function renderTiers(){tierCards(mainComps(),"tiers",$("q-comps").value.trim().toLowerCase())}
function renderBunnyTiers(){tierCards(D.comps||[],"b-tiers",$("q-bcomps").value.trim().toLowerCase())}
function lines(title,arr){return arr&&arr.length?`<div class="sec"><h3>${esc(title)}</h3><ul class="lines">${arr.map(l=>String(l).startsWith("– ")?`<li class="sub">${esc(String(l).slice(2))}</li>`:`<li>${esc(l)}</li>`).join("")}</ul></div>`:""}
function earlyBlock(f){
  const lv=Object.keys(f.early||{}).sort((a,b)=>a-b);if(!lv.length)return "";
  return `<div class="sec"><h3>${esc(t("bylevel"))}</h3><div style="display:grid;gap:8px">${lv.map((L,i)=>{const prev=i?f.early[lv[i-1]][0]:null;return `<div class="mnode"><b>${esc(t("lvl"))} ${esc(L)}${(f.levels||[]).find(x=>x.level==L)?` · ${esc(f.levels.find(x=>x.level==L).stage)}`:""}</b>${f.early[L].map((o,j)=>{const add=prev?o.units.filter(u=>!prev.units.includes(u)):[];return `<div class="row" style="gap:10px;${j?"opacity:.8":""}"><span class="cp">${o.units.map(n=>`<span class="mu${add.includes(n)?" new":""}${owned(n)?" own":""}">${avatar(n,j?28:34)}</span>`).join("")}</span><span class="mstat">${pc(o.win)} ${esc(t("rwr"))} · ${o.avg.toFixed(2)} ${esc(t("mplace"))} · ${o.count} ${esc(t("games"))}</span></div>`}).join("")}</div>`}).join("")}</div></div>`;
}
function openComp(id){
  const c=compAny(id);if(!c)return;
  let body="";
  if(isMt(c)){const f=c.mt,bc=bunnyOf(c);
    body=`<div class="sec"><h3>MetaTFT</h3><p style="margin:0">${esc(t("mavg"))} <b>${f.avg.toFixed(2)}</b> · top4 <b>${pc(f.top4)}</b> · ${esc(t("mwin"))} ${pc(f.win)} · ${esc(t("mpick"))} ${pc(f.pick)} · ${f.games} ${esc(t("games"))}</p></div>
    <div class="sec"><h3>${esc(it("lvlh"))}</h3><div class="lvh">${lvBlock(c)}</div></div>
    ${(f.carries||[]).length?`<div class="sec"><h3>${esc(t("itm"))}</h3><div class="carry">${f.carries.map(x=>`<div>${avatar(x.unit,30)}<b>${esc(x.unit)}</b>${x.items.map(i=>`<span class="cp">${itemLabel(i)}</span>`).join("")}<span class="mute" style="font-size:13px">${x.avg?x.avg.toFixed(2):""}</span>${x.alt?`<span class="mute" style="font-size:13px">alt:</span>${x.alt.map(i=>itemIcon(i,22)).join("")}`:""}</div>`).join("")}</div></div>`:""}
    ${(f.levels||[]).length?`<div class="sec"><h3>${esc(t("lvlat"))}</h3><div class="cp">${f.levels.map(l=>`<span class="chip">Lvl ${esc(l.level)} · ${esc(l.stage)}</span>`).join("")}</div></div>`:""}
    ${flexBlock(f)}
    ${bc?`<div class="sec"><h3>${esc(t("bequiv"))}</h3><div class="cp">${compChip(bc.id,bc.name)}</div></div>`:""}
    <p class="mute" style="font-size:13px;margin-top:18px">${esc(t("src"))}: <a href="https://www.metatft.com/comps" target="_blank" rel="noreferrer">MetaTFT</a> (Platinum+)</p>`;
  }else{const mc=mtOf(c);
    body=`<div class="sec"><h3>${esc(t("board"))}</h3><div class="bbh">${boardBlock(c,0)}</div></div>
    ${renderMtComp(c)}${mc?`<div class="sec"><h3>${esc(t("mtequiv"))}</h3><div class="cp">${compChip(mc.id,mc.name)}</div></div>`:""}${lines(t("itm"),c.items)}${lines(t("lev"),c.leveling)}${lines(t("cond"),c.conditions)}${lines(t("how"),c.how_to_play)}${lines(t("aug"),c.augments)}${lines(t("notes"),c.notes)}
    <p class="mute" style="font-size:13px;margin-top:18px">${esc(t("src"))}: <a href="${esc(D.meta.link)}" target="_blank" rel="noreferrer">BunnyMuffins</a></p>`;
  }
  $("dlg-card").innerHTML=`<button class="x" id="dlg-x" aria-label="Close">✕</button><span class="tb t${esc(c.tier)}">${c.tier==="Special"?"★":esc(c.tier)}</span> <span class="tag">${isMt(c)?"MetaTFT":"BunnyMuffins"}</span><h2>${esc(c.name)}</h2>${c.style?`<span class="tag">${esc(c.style)}</span>`:""}${body}`;
  $("dlg").classList.remove("hide");$("dlg-x").focus();
}

/* ---------- AI ---------- */
const boardTxt=c=>(c.boards||[]).filter(b=>b.cells&&b.cells.length).map(b=>`${b.name}: `+b.cells.map(x=>`${x.name} r${x.r}c${x.c}`).join(", ")).join(" || ");
function compIndex(list){return (list||mainComps()).map(c=>`${c.id} | ${c.name} | tier ${c.tier}${c.style?" ("+c.style+")":""} | units: ${c.units.map(u=>u.name+"("+u.cost+")").join(", ")||"-"} | carries: ${c.carries.map(x=>x.unit+": "+x.items.map(i=>itemOf(i)?.name||i).join(", ")).join("; ")||c.items.slice(0,2).join("; ")}${isMt(c)?` | MetaTFT avg place ${c.mt.avg.toFixed(2)}, top4 ${pc(c.mt.top4)}, play ${pc(c.mt.pick)}${c.mt.bm?" | BunnyMuffins: "+c.mt.bm:""}`:(mtFinalFor(c.id)?" | "+mtStatLine(c.id):"")}`).join("\n")}
function compGuide(c){
  if(isMt(c)){const f=c.mt;return `### MetaTFT: ${c.name} (id ${c.id}, tier ${c.tier} by avg place, ${f.levelling||"?"})
Stats: avg place ${f.avg.toFixed(2)}, top4 ${pc(f.top4)}, win ${pc(f.win)}, play rate ${pc(f.pick)}, ${f.games} games
Units: ${c.units.map(u=>`${u.name}(${u.cost})${u.stars>1?" "+u.stars+"★":""}`).join(", ")}
MetaTFT board positions (r0=front row, r3=back row, c0-c6 left to right; odd rows shifted right): ${boardTxt(c)||"-"}
Items (most played builds, avg place): ${(f.carries||f.builds||[]).map(x=>`${x.unit}: ${x.items.join(", ")}${x.avg?` (${x.avg})`:""}${x.alt?` | alt ${x.alt.join(", ")}`:""}`).join("; ")||"-"}
Level timings: ${(f.levels||[]).map(l=>`lvl ${l.level} at ${l.stage}`).join(", ")||"-"}
Boards by level (most played, round win rate, avg place): ${Object.entries(f.early||{}).map(([lv,l])=>`lvl ${lv}: `+l.map(o=>`[${o.units.join(", ")}] ${pc(o.win)} ${o.avg}`).join(" or ")).join(" | ")||"-"}
Final levels: ${(f.final_levels||[]).map(x=>`lvl ${x.level} ${pc(x.share)} (avg ${x.avg})`).join(", ")||"-"}`}
  return `### BunnyMuffins: ${c.name} (id ${c.id}, tier ${c.tier}${c.style?", "+c.style:""})\nUnits: ${c.units.map(u=>u.name+"("+u.cost+")").join(", ")}\nBunnyMuffins board positions (r0=front row, r3=back row, c0-c6 left to right; odd rows shifted right): ${boardTxt(c)||"-"}\nItems: ${c.items.join(" | ")}\nLeveling: ${c.leveling.join(" | ")}\nConditions: ${c.conditions.join(" | ")}\nHow to play: ${c.how_to_play.join(" | ")}\nAugments: ${c.augments.join(" | ")}\nNotes: ${c.notes.join(" | ")}`}
const guidePair=c=>{const o=isMt(c)?bunnyOf(c):mtOf(c);return compGuide(c)+(o?`\n(second opinion) ${compGuide(o)}`:"")};
const RULES=()=>`You are a Teamfight Tactics coach. Use ONLY the data given here. MetaTFT (Platinum+, last 3 days) is the main source: its comp list, tiers, boards and positions, item builds, level timings, boards by level, early-game transitions and augment tiers. BunnyMuffins (tier list "${D.meta.title}", updated ${D.meta.updated}) is a second opinion: mention its advice when it adds something (openers, conditions, augments), but pick comps, items and positions by MetaTFT. Do not bring in comps, item builds or tier opinions from memory or other sites. Generic game rules (gold, interest at 10/20/30/40/50, reroll 2g, buy XP 4g, shop costs 1-5, item recipes from components) are fine. If the data does not cover something, say so. Use the full official item names. ${t("lang")}`;
function state(){return `Player state (typed by player, may be empty): stage ${S.stage||"?"}, gold ${S.gold||"?"}, level ${S.level||"?"}, HP ${S.hp||"?"}.\nChampions owned: ${S.units.map(u=>u.name+" "+(u.stars||1)+"★").join(", ")||"-"}\nItems / components: ${S.items.join(", ")||"-"}\nAugments: ${S.augs.map(a=>a+(MT()?.augments?.[a]?` (MetaTFT tier ${MT().augments[a]})`:"")).join(", ")||"-"}${lobbyActiveCount()?"\n"+lobbyText()+"\nAvoid comps that several opponents play; prefer open comps.":""}`}
async function ai(){if(sample!==null)return sample;try{sample=await window.claude?.use?.("sample")??null;if(sample){const l=await sample.limits?.();canImages=!!l?.images}}catch{sample=null}return sample}
function aiError(e){if(e?.code==="not_granted")return t("denied");if(e?.code==="rate_limited")return t("rate");return t("err")+": "+(e?.message||e)}
const firstNum=s=>{const m=String(s??"").match(/\d+/);return m?+m[0]:NaN};
function enforceGold(adv){
  let gold=firstNum(S.gold);if(isNaN(gold))gold=firstNum(adv?.read?.gold);
  const buys=(adv.shop||[]).filter(x=>String(x.action).toUpperCase()==="BUY");
  if(isNaN(gold)){buys.slice(1).forEach(x=>{x.action="HOLD";x.reason=t("nogold")+" (?)"});return}
  let spent=0;for(const x of buys){const c=Math.max(1,firstNum(x.cost)||costOf(x.name)||1);if(spent+c<=gold)spent+=c;else{x.action="HOLD";x.reason=`${t("nogold")} (${gold-spent}g / ${c}g)`}}
}
async function askCoach(){
  const out=$("coach-out");
  if(!img&&!S.units.length&&!S.items.length){out.innerHTML=`<p class="err">${esc(t("needin"))}</p>`;return null}
  const s=await ai();if(!s){out.innerHTML=`<p class="err">${esc(t("noai"))}</p>`;return null}
  const btn=$("ask-coach");btn.disabled=true;$("coach-status").innerHTML=`<span class="spin"></span>${esc(t("thinking"))}`;
  const top=localMatch().slice(0,3).map(x=>x.c);const extra=top.length?top:mainComps().filter(c=>c.tier==="S").slice(0,3);
  const prompt=`${RULES()}

METATFT COMPS (id | name | tier | units | carry items | stats):
${compIndex()}

FULL GUIDES OF THE CLOSEST COMPS:
${extra.map(guidePair).join("\n\n")}

${state()}
${early()?`
EARLY GAME: use the BunnyMuffins openers guide below for the board, which units to hold and the streak plan, and the MetaTFT transitions for which units to add next; pick the target comp the opener leads into.
${openerContext(false)}

${mtContext(false)}
`:""}
${img?"A screenshot of the player's current game is attached: read stage, gold, level, HP, streak, the 5 shop cards with their costs, bench, board (with star levels), item components on the item bench and augments. Screen values beat typed values only when typed values are empty. If you also see the opponent's board, use it for positioning.":"No screenshot: use the typed state only and leave shop empty."}

GOLD RULES: the total cost of shop entries with action BUY must not exceed the player's gold. Leave gold for the econ action you recommend. Never buy everything. Mark wanted-but-unaffordable units HOLD. List BUY first, most important first.
ITEMS: say which completed items to build from the components the player has (name the components), and on which unit, following the target comp's BunnyMuffins items.
BOARD: fill "board" with where the player should place their units right now (only units they have, at most their level count), using the target comp's BunnyMuffins board positions as the template (same spots for the same champions; similar roles take the same spots). r0 = front row, r3 = back row, c0..c6 left to right. Put the items you recommend for each unit in its "items". Adjust for threats you can see and explain in "positioning".

Reply with JSON only:
{"read":{"stage":"","gold":"","level":"","hp":"","streak":""},"target_comp_id":"<id from list>","confidence":"e.g. 70%","why":"1-2 sentences","alternatives":[{"id":"","why":""}],"econ":{"action":"LEVEL|ROLL|SLOW_ROLL|SAVE","details":"exact instruction using the comp's BunnyMuffins leveling"},"shop":[{"name":"","cost":1,"action":"BUY|HOLD|SKIP","reason":""}],"items":[{"item":"","from":["",""],"unit":"","why":""}],"board":[{"name":"","r":0,"c":0,"stars":1,"items":[""]}],"positioning":["short notes"],"summary":"two short sentences"}`;
  try{
    const opts={modelTier:"default"};if(img&&canImages)opts.images=[img];
    const adv=await s.json(prompt,opts);enforceGold(adv);advice=adv;renderAdvice();return adv;
  }catch(e){out.innerHTML=`<p class="err">${esc(aiError(e))}</p>`;return null}
  finally{btn.disabled=false;$("coach-status").textContent=""}
}
function renderAdvice(){
  const a=advice;if(!a)return;const c=compAny(a.target_comp_id);const ctx=c?.name;
  const r=a.read||{};const readTxt=[r.stage&&`${t("stage")} ${r.stage}`,r.gold&&`${t("gold")} ${r.gold}`,r.level&&`Lvl ${r.level}`,r.hp&&`HP ${r.hp}`,r.streak].filter(Boolean).join(" · ");
  $("coach-out").innerHTML=`${readTxt?`<p class="mute" style="font-size:13px;margin:0">${esc(t("read"))}: ${esc(readTxt)}</p>`:""}
  <p class="mute" style="margin:10px 0 0;font-size:13px">${esc(t("target"))} ${a.confidence?"· "+esc(a.confidence):""}</p>
  <h2>${esc(c?c.name:a.target_comp_id||"?")}</h2>${c?`<div class="row"><button class="btn sm" data-comp="${esc(c.id)}">${esc(t("open"))}</button></div>`:""}
  <p>${esc(a.why||"")}</p>
  ${a.econ?`<h3>${esc(t("econ"))}</h3><p style="margin:0"><span class="tag">${esc(a.econ.action||"")}</span> ${esc(a.econ.details||"")}</p>`:""}
  ${(a.shop||[]).length?`<h3>${esc(t("shop"))}</h3><div class="shop">${a.shop.map(x=>{const act=String(x.action||"SKIP").toUpperCase();return `<div><span class="act ${["BUY","HOLD","SKIP"].includes(act)?act:"SKIP"}">${esc(act)}</span>${avatar(x.name,40,ctx)}<span><b>${esc(x.name)}</b> <span class="mute">${x.cost?esc(x.cost)+"g":""}</span><br><span class="mute" style="font-size:14px">${esc(x.reason||"")}</span></span></div>`}).join("")}</div>`:""}
  ${(a.items||[]).length?`<h3>${esc(t("slams"))}</h3>${a.items.map(x=>`<div class="slam">${(x.from||[]).map(f=>itemIcon(f,22)).join("")}${(x.from||[]).length?"<span class='mute'>→</span>":""}${itemIcon(x.item,30)}<span><b>${esc(itemOf(x.item)?.name||x.item)}</b> → ${esc(x.unit)}<br><span class="mute" style="font-size:14px">${esc(x.why||"")}</span></span></div>`).join("")}`:""}
  ${(a.board||[]).length?`<h3>${esc(t("yourboard"))}</h3>${boardSVG(a.board,false,ctx,c)}${carryList(a.board,null,ctx)}`:""}
  ${lines(t("pos"),a.positioning||[])}
  ${c&&firstBoard(c)?`<h3>${esc(t("board"))} · ${isMt(c)?"MetaTFT":"BunnyMuffins"}</h3><div class="bbh">${boardBlock(c,0)}</div>`:""}
  ${(a.alternatives||[]).length?`<h3>${esc(t("alts"))}</h3><ul class="lines">${a.alternatives.map(x=>{const ac=compAny(x.id);return `<li><b>${esc(ac?ac.name:x.id)}</b> <span class="mute">${esc(x.why||"")}</span></li>`}).join("")}</ul>`:""}
  ${a.summary?`<p style="margin-top:16px;font-weight:600">${esc(a.summary)}</p>`:""}`;
}
function renderPlanSelect(){const opt=c=>`<option value="${esc(c.id)}"${S.planComp===c.id?" selected":""}>${esc(c.tier)} · ${esc(c.name)}</option>`;$("plan-comp").innerHTML=`<option value="auto">${esc(t("auto"))}</option>${mtComps().length?`<optgroup label="MetaTFT">${mtComps().map(opt).join("")}</optgroup>`:""}<optgroup label="BunnyMuffins">${(D.comps||[]).map(opt).join("")}</optgroup>`}
async function askPlan(){
  const s=await ai();const out=$("plan-out");if(!s){out.innerHTML=`<p class="err">${esc(t("noai"))}</p>`;return}
  const pick=$("plan-comp").value;S.planComp=pick;save();
  const chosen=pick==="auto"?null:compAny(pick);
  const guides=chosen?[chosen]:(localMatch().slice(0,3).map(x=>x.c).concat(mainComps().filter(c=>c.tier==="S"))).filter((c,i,a)=>a.indexOf(c)===i).slice(0,4);
  const openers=openerContext(false)+"\n\n"+mtContext(false);
  const btn=$("ask-plan");btn.disabled=true;$("plan-status").innerHTML=`<span class="spin"></span>${esc(t("thinking"))}`;
  const prompt=`${RULES()}\n\n${chosen?"The player chose this comp.":"Choose the best comp for the player from these guides and the full list."}\nCOMP LIST:\n${compIndex()}\n\nGUIDES:\n${guides.map(guidePair).join("\n\n")}\n${openers?`\n${openers}`:""}\n\n${state()}\n\nMake a stage-by-stage plan for the whole game for this comp, based on its MetaTFT level timings, boards by level, item builds and positions, adding BunnyMuffins advice where it helps. comp_id must be an id from the lists. Reply with JSON only:\n{"comp_id":"","why":"one sentence","stages":[{"stage":"Stage 1-2","goal":"","do":["",""]}],"items_order":["first item to build ..."],"augments":["what to look for"],"key_points":[""]}`;
  try{plan=await s.json(prompt,{modelTier:"default"});renderPlan()}catch(e){out.innerHTML=`<p class="err">${esc(aiError(e))}</p>`}
  finally{btn.disabled=false;$("plan-status").textContent=""}
}
function renderPlan(){
  const p=plan;if(!p)return;const c=compAny(p.comp_id);
  $("plan-out").innerHTML=`<h2>${esc(c?c.name:p.comp_id)}</h2>${c?`<div class="bbh">${boardBlock(c,0)}</div>`:""}<p>${esc(p.why||"")}</p>
  ${(p.stages||[]).map(st=>`<h3>${esc(st.stage)}${st.goal?` · <span style="color:var(--ink)">${esc(st.goal)}</span>`:""}</h3><ul class="lines">${(st.do||[]).map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`).join("")}
  ${(p.items_order||[]).length?`<h3>${esc(t("itm"))}</h3>${p.items_order.map(i=>`<div class="slam">${itemIcon(String(i).split(/ on | → |:|\(/)[0],26)}<span>${esc(i)}</span></div>`).join("")}`:""}${lines(t("aug"),p.augments||[])}${lines(t("keys"),p.key_points||[])}`;
}
function renderChat(){$("chat").innerHTML=`<div class="msg ai">${esc(t("chathello"))}</div>`+S.chat.map(m=>`<div class="msg ${m.role==="user"?"me":"ai"}">${esc(m.content)}</div>`).join("");$("chat").scrollTop=1e9}
async function sendChat(e){
  e.preventDefault();const q=$("chat-in").value.trim();if(!q)return;
  const s=await ai();if(!s){S.chat.push({role:"assistant",content:t("noai")});renderChat();return}
  S.chat.push({role:"user",content:q});$("chat-in").value="";renderChat();
  const box=document.createElement("div");box.className="msg ai";box.innerHTML=`<span class="spin"></span>`;$("chat").appendChild(box);$("chat").scrollTop=1e9;
  const sys=`${RULES()}\n\nMETATFT COMPS (id | name | tier | units | carry items | stats):\n${compIndex()}\n\nBUNNYMUFFINS COMPS (second opinion):\n${(D.comps||[]).map(c=>c.id+" | "+c.name+" | tier "+c.tier).join("\n")}\n\nUse the get_comp tool for a comp's full guide (MetaTFT or BunnyMuffins id or name; returns both sources when they match), find_augment for the augment guide and get_openers for early game, openers, what to hold and win/lose streak, get_metatft for MetaTFT win rates and what to add at each level, before answering about them. Keep answers short and practical. Plain text, no markdown tables.\n\n${state()}`;
  let hist=S.chat.slice(-10);while(hist.length&&hist[0].role!=="user")hist=hist.slice(1);
  const msgs=[{role:"user",content:sys+"\n\nQuestion: "+hist[0].content},...hist.slice(1).map(m=>({role:m.role,content:m.content}))];
  const tools=[{name:"get_comp",description:"Full guide of one comp by id or name: MetaTFT data and the BunnyMuffins guide for the same comp",inputSchema:{type:"object",properties:{id:{type:"string"}},required:["id"]},execute:({id})=>{const k=norm(id);const all=[...mtComps(),...(D.comps||[])];const c=compAny(id)||all.find(x=>norm(x.name)===k)||all.find(x=>norm(x.name).includes(k));if(!c)throw new Error("not found");return guidePair(c)}},
    {name:"find_augment",description:"MetaTFT augment tier and BunnyMuffins augment guide for a name",inputSchema:{type:"object",properties:{name:{type:"string"}},required:["name"]},execute:({name})=>{const k=norm(name);const mta=Object.entries(MT()?.augments||{}).filter(([n])=>norm(n).includes(k)).slice(0,8).map(([n,tr])=>`MetaTFT augment tier: ${n} = ${tr}`);return [...mta,...D.augments.filter(a=>norm(a.name).includes(k)).slice(0,8).map(a=>`BunnyMuffins: ${a.name} | appears ${a.appears} | ${a.guide}`)].join("\n")||"no augment found"}},
    {name:"get_openers",description:"BunnyMuffins openers guide: opener boards with positions and items, broken/conditional openers, hold priority by cost, win/lose streak rules and early augment advice",inputSchema:{type:"object",properties:{}},execute:()=>openerContext(true)||"no openers data"},
    {name:"get_metatft",description:"MetaTFT early boards closest to the given units (or the player's units) and how players continue from them level by level, plus MetaTFT final comp statistics",inputSchema:{type:"object",properties:{units:{type:"array",items:{type:"string"}},stage:{type:"number"}}},execute:({units,stage})=>{if(!MT())return "no MetaTFT data";const u=(units&&units.length)?units:S.units.map(x=>x.name);const st=stage||mtPlayerStage();const ms=[...mtMatches(st,u,2),...(st!==2?mtMatches(2,u,1):[])];return (ms.length?ms.map(c=>mtPathText(c,3)).join("\n\n")+"\n\n":"")+"METATFT FINAL COMPS"+mtContext(true).split("METATFT FINAL COMPS")[1]}}];
  try{const r=await s(msgs,{tools,cache:false,modelTier:"default",onText:({text})=>{box.textContent=text;$("chat").scrollTop=1e9}});S.chat.push({role:"assistant",content:r.text})}
  catch(err){S.chat.push({role:"assistant",content:aiError(err)})}
  save();renderChat();
}

/* ---------- openers (BunnyMuffins openers guide) ---------- */
const OP=()=>D?.opener||{boards:[],holds:[],broken:[],augment_tips:[]};
const owned=n=>S.units.find(u=>norm(u.name)===norm(n));
const itemKey=i=>norm(itemOf(i)?.name||i);
function early(){const m=String(S.stage||"").match(/^\s*(\d)/);if(m)return +m[1]<=2;return !!img||(S.units.length>0&&S.units.length<=5)}
// "Ziggs 2?", "Pentakill Emblem?", "Neeko/Lillia copies?" -> does the player's pick match?
function condHit(text){
  const parts=String(text).split("?");if(parts.length<2)return false;let q=parts[0].trim();if(!q)return false;
  if(/emblem|jewel/i.test(q))return S.items.some(i=>itemKey(i).includes(norm(q)));
  q=q.replace(/\s+(copies|by stage.*|with a .*)$/i,"");
  const m=q.match(/^(.+?)\s+(\d)$/);if(m){const u=owned(m[1]);return !!u&&(u.stars||1)>=+m[2]}
  return q.split("/").some(n=>!!owned(n.trim()));
}
const gBadge=g=>/ad$/i.test(g)?"AD":/ap$/i.test(g)?"AP":String(g)[0]||"O";
const compById=id=>compAny(id);
function compChip(id,name){const c=id&&compById(id);return c?`<button class="chip" data-comp="${esc(c.id)}"><span class="tb t${esc(c.tier)}" style="width:22px;height:22px;font-size:12px;border-radius:6px">${c.tier==="Special"?"★":esc(c.tier)}</span>${esc(name||c.name)}</button>`:`<span class="chip">${esc(name||id)}</span>`}
function openerMatch(){
  const its=S.items.map(itemKey),augs=S.augs.map(norm).filter(x=>x.length>3),comps=myComponents().map(norm);
  const pieces=[...myComponents(),...myCompleted().flatMap(i=>recipeOf(i)||[])],ap=pieces.filter(p=>/Rod|Tear/.test(p)).length,ad=pieces.filter(p=>/B\.?\s?F|Bow/.test(p)).length;
  return OP().boards.map((b,i)=>{
    let score=0;const hit=[];
    for(const c of b.cells||[]){const u=owned(c.name);if(u){score+=1+((u.stars||1)>1?.8:(u.copies||1)>=2?.3:0);hit.push(c.name)}
      for(const x of c.items||[]){if(its.includes(itemKey(x)))score+=1;else score+=(recipeOf(x)||[]).filter(r=>comps.includes(norm(r))).length*.12}}
    if(/ap$/i.test(b.group)&&ap>ad)score+=.5;if(/ad$/i.test(b.group)&&ad>ap)score+=.5;
    for(const tip of OP().augment_tips)if(augs.some(x=>norm(tip.name).includes(x))&&(tip.comp_ids||[]).some(id=>b.comps.some(x=>x.id===id)))score+=.6;
    return {b,i,score,hit};
  }).filter(x=>x.hit.length||x.score>=1).sort((x,y)=>y.score-x.score).slice(0,3);
}
function renderOpenState(){
  const st=[S.stage&&`${t("stage")} ${S.stage}`,S.gold&&`${t("gold")} ${S.gold}`,S.level&&`Lvl ${S.level}`,S.hp&&`HP ${S.hp}`].filter(Boolean).join(" · ");
  const any=S.units.length||S.items.length||S.augs.length||img;
  $("open-state").innerHTML=`<h3 style="font-size:15px;margin:14px 0 8px">${esc(t("ostate"))}</h3>${any?`${img?`<img src="${esc($("shot").src)}" alt="" style="max-width:100%;max-height:150px;border-radius:10px;display:block;margin-bottom:8px">`:""}${st?`<p class="mute" style="font-size:13px;margin:0 0 6px">${esc(st)}</p>`:""}<div class="cp">${S.units.map(u=>`<span class="cp" title="${esc(u.name)}">${avatar(u.name,34)}${(u.stars||1)>1?`<b style="color:#d3a516;font-size:12px">${"★".repeat(u.stars)}</b>`:""}</span>`).join("")}</div><div class="cp" style="margin-top:6px">${S.items.map(i=>itemIcon(i,28)||`<span class="chip">${esc(i)}</span>`).join("")}${S.augs.map(a=>`<span class="chip">${esc(a)}</span>`).join("")}</div>`:`<p class="mute" style="font-size:14px;margin:0">${esc(t("onone"))}</p>`}`;
}
function renderOpenMatch(){
  if(!OP().boards.length){$("open-match").innerHTML=`<p class="mute">${esc(t("nodataop"))}</p>`;return}
  if(!S.units.length&&!S.items.length&&!S.augs.length){$("open-match").innerHTML=`<p class="mute" style="margin:0;font-size:14px">${esc(t("onopick"))}</p>`;return}
  $("open-match").innerHTML=openerMatch().map(({b,i,hit})=>`<button data-opener="${i}"><span class="tb tOp">${esc(gBadge(b.group))}</span><span><b>${esc(b.name)}</b> <span class="mute" style="font-size:13px">${esc(b.group)}</span><br><span class="cp" style="margin-top:4px">${hit.map(n=>avatar(n,24)).join("")}<span class="mute" style="font-size:12px">→ ${esc(b.comps.slice(0,3).map(c=>c.name).join(", "))}</span></span></span><span class="mute">›</span></button>`).join("")||`<p class="mute">—</p>`;
}
function renderBroken(){
  const o=OP();if(!o.broken.length){$("open-broken").innerHTML="";return}
  $("open-broken").innerHTML=o.broken.map(g=>`<div class="bk"><h4>${esc(g.label)}</h4><ul class="lines">${g.lines.map(l=>{const hit=condHit(l.text);const c=l.id&&compById(l.id);
    const arrow=l.text.includes("->"),cond=arrow?l.text.split("->")[0].trim():l.text,target=arrow?l.text.split("->").pop().trim():"";
    return `<li class="${hit?"hit":""}">${hit?`<span class="tag ok">✓ ${esc(t("ohave"))}</span> `:""}${arrow?`${esc(cond)} <span class="mute">→</span> ${c?compChip(c.id,target):esc(target)}`:(c?compChip(c.id,l.text):esc(l.text))}</li>`}).join("")}</ul></div>`).join("");
}
function renderHolds(){
  const o=OP();const order=["S","A","B","C","D","F"];
  $("open-holds").innerHTML=o.holds.filter(h=>h.tiers).map(h=>`<div class="hl"><h3>${esc(h.title)}</h3>${order.filter(k=>(h.tiers[k]||[]).length).map(k=>`<div class="hrow"><span class="tb t${k}">${k}</span><span class="cp">${h.tiers[k].map(n=>`<span class="${owned(n)?"own":""}" title="${esc(n)}">${avatar(n,40)}</span>`).join("")}</span></div>`).join("")}${h.text?`<p class="mute" style="font-size:13px;margin:8px 0 0">${esc(h.text.length>320?h.text.slice(0,317)+"…":h.text)}</p>`:""}</div>`).join("");
}
function opCard(b,i){const carr=(b.cells||[]).filter(c=>(c.items||[]).length);return `<div class="comp opc"><h3>${esc(b.name)}</h3>${b.cells.length?boardSVG(b.cells,false,null,null):b.image?`<img src="${esc(b.image)}" alt="" style="max-width:100%;border-radius:10px" onerror="this.remove()">`:""}${carr.length?`<div class="cp">${carr.map(c=>`${avatar(c.name,26)}${c.items.map(x=>itemIcon(x,22)).join("")}`).join('<span style="width:8px"></span>')}</div>`:""}<p class="clamp">${esc(b.desc)}</p>${b.comps.length?`<div class="cp"><span class="mute" style="font-size:13px">${esc(t("oleads"))}:</span>${b.comps.map(c=>compChip(c.id,c.name)).join("")}</div>`:""}${opMt(b)}<div class="row"><button class="btn sm" data-opener="${i}">${esc(t("open"))}</button>${opMtId(b)?`<button class="btn sm" data-mtstart="${esc(opMtId(b))}">${esc(t("mpath"))}</button>`:""}</div></div>`}
const opMtId=b=>{const c=MT()&&mtStartFor((b.cells||[]).map(x=>x.name).filter(n=>unitOf(n)));return c?c.id:null};
function opMt(b){const id=opMtId(b);const c=id&&mtNode(id);return c?`<p style="margin:0;font-size:13px">${mtStats(c)}</p>`:""}
function renderOpenLib(){
  const o=OP();const groups=[...new Set(o.boards.map(b=>b.group))];
  $("open-lib").innerHTML=groups.map(g=>`<div style="margin-bottom:22px"><div class="tierhead"><span class="tb tOp">${esc(gBadge(g))}</span><h2>${esc(g)}</h2></div><div class="cards opcards">${o.boards.map((b,i)=>b.group===g?opCard(b,i):"").join("")}</div></div>`).join("");
}
function renderTips(){
  const q=$("q-tips").value.trim().toLowerCase(),mine=S.augs.map(norm);
  const tips=OP().augment_tips.map(x=>({x,m:mine.some(a=>a&&norm(x.name).includes(a))})).filter(({x})=>!q||(x.name+" "+x.text).toLowerCase().includes(q)).sort((a,b)=>b.m-a.m);
  $("open-tips").innerHTML=tips.map(({x,m})=>`<div class="${m?"mine":""}"><b>${esc(x.name)}</b>${m?` <span class="tag ok">✓ ${esc(t("ohave"))}</span>`:""}<p style="margin:4px 0 0;font-size:14px">${esc(x.text)}</p>${(x.comp_ids||[]).length?`<div class="cp" style="margin-top:6px">${x.comp_ids.map(id=>compChip(id)).join("")}</div>`:""}</div>`).join("")||`<p class="mute">—</p>`;
}
function mtRow(c){return `<button data-mtstart="${esc(c.id)}"><span class="tb tOp" style="font-size:12px">S${mtStage(c.id)}</span><span>${mtUnits(c)}<br>${mtStats(c)}</span><span class="mute">›</span></button>`}
function renderMtLists(){
  const m=MT();if(!$("mt-close"))return;
  if(!m){$("mt-close").innerHTML=$("mt-early").innerHTML=`<p class="mute">${esc(t("mnodata"))}</p>`;return}
  const st=mtPlayerStage();const close=S.units.length?[...mtMatches(st,null,3),...(st!==2?mtMatches(2,null,2):[])]:[];
  $("mt-close").innerHTML=close.length?close.map(mtRow).join(""):`<p class="mute" style="margin:0;font-size:14px">${esc(t("onopick"))}</p>`;
  const es=S.estage||2;
  $("mt-etabs").innerHTML=Object.keys(m.stages||{}).map(k=>`<button data-estage="${k}" class="${+k===es?"on":""}">${esc(t("mstage"))} ${k}</button>`).join("");
  $("mt-early").innerHTML=(m.stages[es]||[]).filter(c=>c.pick>=.005).slice().sort((a,b)=>a.place-b.place).slice(0,14).map(mtRow).join("");
}
function renderOpenDyn(){renderMtLists();renderOpenState();renderOpenMatch();renderBroken();renderHolds();renderTips();renderPath()}
function renderOpeners(){renderOpenDyn();renderOpenLib()}
function openOpener(i){
  const b=OP().boards[i];if(!b)return;
  $("dlg-card").innerHTML=`<button class="x" id="dlg-x" aria-label="Close">✕</button><span class="tag">${esc(b.group)}</span><h2>${esc(b.name)}</h2>
  <div class="sec"><h3>${esc(t("oboard"))}</h3>${boardSVG(b.cells,false,null,null)}${carryList(b.cells,null)}</div>
  <div class="sec"><h3>${esc(t("odesc"))}</h3><p style="margin:0">${esc(b.desc)}</p></div>
  ${b.comps.length?`<div class="sec"><h3>${esc(t("ocomps"))}</h3><div class="cp">${b.comps.map(c=>compChip(c.id,c.name)).join("")}</div></div>`:""}
  ${opMtId(b)?`<div class="sec"><h3>${esc(t("mstat"))}</h3>${mtNodeCard(mtNode(opMtId(b)))}<div class="row" style="margin-top:8px"><button class="btn sm go" data-mtstart="${esc(opMtId(b))}">${esc(t("mpath"))}</button></div></div>`:""}
  <p class="mute" style="font-size:13px;margin-top:18px">${esc(t("src"))}: <a href="${esc(D.openers_page?.link||"https://bunnymuffins.lol/openers/")}" target="_blank" rel="noreferrer">BunnyMuffins · ${esc(D.openers_page?.title||"Openers")}</a></p>`;
  $("dlg").classList.remove("hide");$("dlg-x").focus();
}
function openerContext(full=true){
  const o=OP();if(!o.boards.length&&!(D.openers||[]).length)return "";
  const boards=o.boards.map((b,i)=>`#${i} ${b.name} [${b.group}] units: ${b.cells.map(c=>`${c.name}${c.stars>1?" "+c.stars+"★":""} r${c.r}c${c.c}${(c.items||[]).length?" ("+c.items.join(", ")+")":""}`).join("; ")} | ${full?b.desc:b.desc.slice(0,260)} | comps to play: ${b.comps.map(c=>c.id?`${c.name} [${c.id}]`:c.name).join(", ")}`).join("\n");
  const broken=o.broken.map(g=>`${g.label}: ${g.lines.map(l=>l.text+(l.id?` [${l.id}]`:"")).join("; ")}`).join("\n");
  const holds=o.holds.filter(h=>h.tiers).map(h=>`${h.title}: ${Object.entries(h.tiers).map(([k,v])=>k+": "+v.join(", ")).join(" | ")}${h.text?" — "+h.text.slice(0,full?600:200):""}`).join("\n");
  const mine=S.augs.map(norm);
  const tips=o.augment_tips.filter(x=>full||mine.some(a=>a&&norm(x.name).includes(a))).map(x=>`${x.name}: ${x.text.slice(0,mine.some(a=>a&&norm(x.name).includes(a))?1500:260)}`).join("\n");
  const skip=/^(broken openers|items|1 costs|2 costs|3 costs|flex|generic ad|generic ap|generic openers)/i;
  const secs=(D.openers||[]).filter(s=>!skip.test(s.title)).map(s=>`- ${s.title}: ${s.text}`).join("\n").slice(0,full?9000:3500);
  return `BUNNYMUFFINS OPENERS GUIDE ("${D.openers_page?.title||"Openers"}"; comp ids in [brackets])\nOPENER BOARDS (r0=front row, r3=back row, c0-c6 left to right):\n${boards}\n\nBROKEN / CONDITIONAL OPENERS:\n${broken}\n\nHOLD PRIORITY (tier lists, S best):\n${holds}${tips?`\n\nEARLY AUGMENT ADVICE:\n${tips}`:""}\n\nGUIDE TEXT:\n${secs}`;
}
async function askOpener(){
  const out=$("open-out");
  if(!img&&!S.units.length&&!S.items.length){out.innerHTML=`<p class="err">${esc(t("needin"))}</p>`;return null}
  const s=await ai();if(!s){out.innerHTML=`<p class="err">${esc(t("noai"))}</p>`;return null}
  const btn=$("ask-open");btn.disabled=true;$("open-status").innerHTML=`<span class="spin"></span>${esc(t("thinking"))}`;
  const prompt=`${RULES()}

You are advising the EARLY GAME (stage 1 to stage 2, sometimes early stage 3). Base it on the MetaTFT early boards and transitions below (what Platinum+ players hold, add and transition into, with win rates and placements) and the MetaTFT comps. Use the BunnyMuffins openers guide as a second opinion: its opener boards, broken and conditional openers, hold priority, win and lose streak rules and early augment advice. Pick the opener that fits the player's units, items and augments best, and say which comps it leads to.

${mtContext(true)}

METATFT COMPS (id | name | tier | units | carry items | stats):
${compIndex()}

(second opinion) ${openerContext(true)}

${state()}
${img?"A screenshot of the player's game is attached: read stage, gold, level, HP, streak, the shop, bench, board (with star levels), item components and augments. Screen values beat typed values only when typed values are empty.":"No screenshot: use the typed state only."}

HOW TO ANSWER: "hold" = units the player owns worth keeping (BunnyMuffins hold priority and the chosen opener). "sell" = owned units to sell when bench space or gold is needed. "look_for" = units to buy from the next shops. "items" = completed items to build now from the player's components (name the components) and on which unit, following the opener's item holders. "board" = where to place the owned units now (at most the player's level count; if unknown: stage 1 level 1-3, 2-1 level 4, 2-5 level 5) using the opener board positions. "comps" = 2-4 comp ids from the METATFT comp list that this opener leads into, best first, with when to go each way. "streak" = WIN, LOSE or FLEX following the guide's win-streak checklist and lose-streak rules. Use the broken/conditional openers when the player matches a condition. Never suggest buying more than the player's gold.
"levels" = the transition plan from now to the target comp, one entry for each level from the player's current level up to 8 (at least levels 5, 6, 7 and 8): which units to add, which to remove and the full board at that level (exactly as many units as the level). Build it from the MetaTFT transitions above (the most played and best placing next boards, and the units most often added) and finish on the target comp's BunnyMuffins board; mention the MetaTFT numbers you used in "why".

Reply with JSON only:
{"read":{"stage":"","gold":"","level":"","hp":"","streak":""},"opener":"<a short name for the opener; use the BunnyMuffins opener name when it is the same board>","confidence":"e.g. 70%","why":"1-2 sentences","streak":"WIN|LOSE|FLEX","streak_why":"","hold":[{"name":"","why":""}],"sell":[{"name":"","why":""}],"look_for":[{"name":"","why":""}],"items":[{"item":"","from":["",""],"unit":"","why":""}],"augment":"what to look for at 2-1 and why","econ":"exact gold and level advice","board":[{"name":"","r":0,"c":0,"stars":1,"items":[""]}],"comps":[{"id":"","why":"","when":""}],"levels":[{"level":5,"stage":"e.g. 2-5","add":[""],"remove":[""],"units":[""],"why":""}],"next":["what to do in the next rounds"],"summary":"two short sentences"}`;
  try{const opts={modelTier:"default"};if(img&&canImages)opts.images=[img];const a=await s.json(prompt,opts);openAdvice=a;renderOpenAdvice();return a}
  catch(e){out.innerHTML=`<p class="err">${esc(aiError(e))}</p>`;return null}
  finally{btn.disabled=false;$("open-status").textContent=""}
}
function unitRows(list,cls,label){return (list||[]).length?`<div class="shop">${list.map(x=>`<div><span class="act ${cls}">${esc(label)}</span>${avatar(x.name,40)}<span><b>${esc(x.name)}</b><br><span class="mute" style="font-size:14px">${esc(x.why||"")}</span></span></div>`).join("")}</div>`:""}
function renderOpenAdvice(){
  const a=openAdvice;if(!a)return;const o=OP();
  const bi=o.boards.findIndex(x=>norm(x.name)===norm(a.opener));const b=o.boards[bi];
  const r=a.read||{};const readTxt=[r.stage&&`${t("stage")} ${r.stage}`,r.gold&&`${t("gold")} ${r.gold}`,r.level&&`Lvl ${r.level}`,r.hp&&`HP ${r.hp}`,r.streak].filter(Boolean).join(" · ");
  const comps=(a.comps||[]).map(x=>({x,c:compById(x.id)||[...mtComps(),...D.comps].find(c=>norm(c.name)===norm(x.id))}));
  $("open-out").innerHTML=`${readTxt?`<p class="mute" style="font-size:13px;margin:14px 0 0">${esc(t("read"))}: ${esc(readTxt)}</p>`:""}
  <p class="mute" style="margin:10px 0 0;font-size:13px">${esc(t("oname"))}${a.confidence?" · "+esc(a.confidence):""}</p>
  <h2>${esc(a.opener||"?")}</h2>${b?`<div class="row"><div class="tag">${esc(b.group)}</div><button class="btn sm" data-opener="${bi}">${esc(t("open"))}</button></div>`:""}
  <p>${esc(a.why||"")}</p>
  ${a.streak?`<h3>Streak</h3><p style="margin:0"><span class="tag">${esc(a.streak)}</span> ${esc(a.streak_why||"")}</p>`:""}
  ${a.econ?`<h3>${esc(t("econ"))}</h3><p style="margin:0">${esc(a.econ)}</p>`:""}
  ${(a.hold||[]).length?`<h3>${esc(t("lholdsec"))}</h3>${unitRows(a.hold,"BUY",t("hold"))}`:""}
  ${(a.sell||[]).length?`<h3>${esc(t("lsell"))}</h3>${unitRows(a.sell,"SKIP",t("sell"))}`:""}
  ${(a.look_for||[]).length?`<h3>${esc(t("llook"))}</h3>${unitRows(a.look_for,"HOLD",t("look"))}`:""}
  ${(a.items||[]).length?`<h3>${esc(t("slams"))}</h3>${a.items.map(x=>`<div class="slam">${(x.from||[]).map(f=>itemIcon(f,22)).join("")}${(x.from||[]).length?"<span class='mute'>→</span>":""}${itemIcon(x.item,30)}<span><b>${esc(itemOf(x.item)?.name||x.item)}</b> → ${esc(x.unit)}<br><span class="mute" style="font-size:14px">${esc(x.why||"")}</span></span></div>`).join("")}`:""}
  ${a.augment?`<h3>${esc(t("oaug"))}</h3><p style="margin:0">${esc(a.augment)}</p>`:""}
  ${(a.board||[]).length?`<h3>${esc(t("yourboard"))}</h3>${boardSVG(a.board,false,null,null)}${carryList(a.board,null)}`:""}
  ${b&&b.cells.length?`<h3>${esc(b.name)} · BunnyMuffins</h3>${boardSVG(b.cells,false,null,null)}${carryList(b.cells,null)}`:""}
  ${comps.length?`<h3>${esc(t("ocomps"))}</h3><div style="display:grid;gap:8px">${comps.map(({x,c})=>`<div class="slam" style="align-items:flex-start">${compChip(c?.id,c?.name||x.id)}<span style="font-size:14px">${esc(x.why||"")}${x.when?`<br><span class="mute">${esc(t("when"))}: ${esc(x.when)}</span>`:""}</span></div>`).join("")}</div>`:""}
  ${(a.levels||[]).length?`<h3>${esc(t("levelsh"))}</h3><div style="display:grid;gap:8px">${a.levels.map(l=>{const units=(l.units||[]);const add=(l.add||[]).map(norm);return `<div class="mnode"><div class="row" style="justify-content:space-between"><b>${esc(t("lvl"))} ${esc(l.level)}${l.stage?` · ${esc(l.stage)}`:""}</b><span class="cp" style="font-size:13px">${(l.add||[]).length?`<span class="tag ok">+ ${esc(l.add.join(", "))}</span>`:""}${(l.remove||[]).length?`<span class="tag">− ${esc(l.remove.join(", "))}</span>`:""}</span></div><span class="cp">${units.map(n=>`<span class="mu${add.includes(norm(n))?" new":""}${owned(n)?" own":""}">${avatar(n,34)}</span>`).join("")}</span>${l.why?`<span class="mute" style="font-size:14px">${esc(l.why)}</span>`:""}</div>`}).join("")}</div>`:""}
  ${lines(t("onext"),a.next||[])}
  ${a.summary?`<p style="margin-top:16px;font-weight:600">${esc(a.summary)}</p>`:""}`;
}

/* ---------- MetaTFT: early boards by stage, transitions, final comp stats ---------- */
const MT=()=>D?.metatft||null;
let MTI=null;
function mtIndex(){const m=MT();if(!m)return {};if(MTI&&MTI.src===m)return MTI;const by={};for(const s of Object.keys(m.stages||{}))for(const c of m.stages[s])by[c.id]=c;const fin={};for(const f of m.finals||[])fin[f.id]=f;MTI={src:m,by,fin};return MTI}
const mtNode=id=>mtIndex().by?.[id]||null;
const mtStage=id=>+String(id).split("-")[0];
const pc=x=>(Math.round((+x||0)*1000)/10).toFixed(1)+"%";
function mtFinalFor(compId){const m=MT();if(!m)return null;return (m.finals||[]).filter(f=>f.bm===compId).sort((a,b)=>b.pick-a.pick)[0]||null}
function mtStatLine(compId){const f=mtFinalFor(compId);return f?`MetaTFT: ${t("mavg")} ${f.avg.toFixed(2)} · top4 ${pc(f.top4)} · ${t("mpick")} ${pc(f.pick)}`:""}
// which stage the player is in: typed stage, else number of owned units
function mtPlayerStage(){const m=String(S.stage||"").match(/^\s*(\d)/);if(m)return Math.min(5,Math.max(2,+m[1]));const n=S.units.length;return n<=4?2:n<=6?3:n<=8?4:5}
function mtMatches(stage,units,n=3){
  const m=MT();if(!m||!m.stages?.[stage])return [];const own=new Set((units||S.units.map(u=>u.name)).map(norm));if(!own.size)return [];
  return m.stages[stage].map(c=>{const inter=c.units.filter(u=>own.has(norm(u))).length;return {c,inter,score:inter/c.units.length+inter*.12+c.wr*.3}}).filter(x=>x.inter>=Math.min(2,own.size)).sort((a,b)=>b.score-a.score).slice(0,n).map(x=>x.c);
}
function mtStartFor(units){const own=units.map(norm);let best=null,bs=-1;for(const c of MT()?.stages?.[2]||[]){const k=c.units.filter(u=>own.includes(norm(u))).length;const s=k/Math.max(c.units.length,own.length)+c.wr*.05;if(s>bs){bs=s;best=c}}return bs>=.74?best:null}
const diff=(a,b)=>({add:b.units.filter(u=>!a.units.includes(u)),drop:a.units.filter(u=>!b.units.includes(u))});
function mtUnits(c,mark){return `<span class="cp">${c.units.map(n=>`<span class="mu${mark&&mark.includes(n)?" new":""}${owned(n)?" own":""}" title="${esc(n)}${c.stars?.[n]>1?" "+c.stars[n]+"★":""}">${avatar(n,34)}${c.stars?.[n]>1?`<b class="st2">${"★".repeat(c.stars[n])}</b>`:""}</span>`).join("")}</span>`}
function mtStats(c){return `<span class="mstat"><b class="${c.wr>=.55?"good":c.wr<.47?"bad":""}">${pc(c.wr)}</b> ${esc(t("mwr"))} · <b>${c.place.toFixed(2)}</b> ${esc(t("mplace"))} · ${c.hp}♥ · ${esc(t("mpick"))} ${pc(c.pick)}</span>`}
function mtLevels(c){return (c.levels||[]).length?`<span class="mute" style="font-size:12px">${c.levels.map(([n,s,w])=>`${n} ${esc(t("munits"))}: ${pc(s)} (${esc(t("mwr"))} ${pc(w)})`).join(" · ")}</span>`:""}
function mtLeads(c){const m=(c.leads_mt||[]).filter(l=>compAny("mt-"+l.id));const b=c.leads||[];if(!m.length&&!b.length)return "";return `<div class="cp" style="margin-top:6px"><span class="mute" style="font-size:13px">${esc(t("oleads"))}:</span>${m.map(l=>`${compChip("mt-"+l.id)}<span class="mute" style="font-size:12px">${pc(l.p)}</span>`).join("")}</div>${b.length?`<div class="cp small" style="margin-top:4px"><span class="mute" style="font-size:12px">BunnyMuffins:</span>${b.map(l=>`${compChip(l.id)}<span class="mute" style="font-size:12px">${pc(l.p)}</span>`).join("")}</div>`:""}`}
function mtNodeCard(c,prev){
  const d=prev?diff(prev,c):null;
  return `<div class="mnode"><div class="row" style="justify-content:space-between"><b>${esc(t("mstage"))} ${mtStage(c.id)} · ${c.units.length} ${esc(t("munits"))}</b>${mtStats(c)}</div>
  ${mtUnits(c,d?.add)}
  ${d&&(d.add.length||d.drop.length)?`<div class="cp" style="font-size:13px">${d.add.length?`<span class="tag ok">+ ${esc(d.add.join(", "))}</span>`:""}${d.drop.length?`<span class="tag">− ${esc(d.drop.join(", "))}</span>`:""}</div>`:""}
  ${(c.adds||[]).length?`<div class="cp" style="margin-top:6px"><span class="mute" style="font-size:13px">${esc(t("madd"))}:</span>${c.adds.slice(0,6).map(a=>`<span class="chip" title="${esc(t("mwr"))} ${pc(a.wr)} · ${esc(t("mplace"))} ${a.place.toFixed(2)}">${avatar(a.name,22)}${esc(a.name)} <span class="mute">${pc(a.share)} · ${esc(t("mwr"))} ${pc(a.wr)}</span></span>`).join("")}</div>`:""}
  ${Object.keys(c.items||{}).length?`<div class="cp" style="margin-top:6px">${Object.entries(c.items).slice(0,4).map(([u,l])=>`${avatar(u,24)}${l.map(i=>itemIcon(i,20)).join("")}`).join('<span style="width:6px"></span>')}</div>`:""}
  ${mtLevels(c)}${mtLeads(c)}</div>`;
}
function renderPath(){
  const box=$("mt-path");if(!box)return;const m=MT();
  if(!m){box.innerHTML=`<p class="mute">${esc(t("mnodata"))}</p>`;return}
  let path=(S.path||[]).filter(mtNode);
  if(!path.length){const st=mtPlayerStage();const best=mtMatches(st)[0]||mtMatches(2)[0];if(best)path=[best.id]}
  const starts=(S.units.length?[...mtMatches(mtPlayerStage(),null,3),...mtMatches(2,null,3)]:[]).filter((c,i,a)=>a.findIndex(x=>x.id===c.id)===i).slice(0,4);
  const top=(m.stages[2]||[]).slice().sort((a,b)=>b.wr-a.wr).slice(0,8);
  let html=`<div class="cp" style="margin-bottom:10px"><span class="mute" style="font-size:13px">${esc(starts.length?t("mstart"):t("mstart2"))}:</span>${(starts.length?starts:top).map(c=>`<button class="chip${path[0]===c.id?" on":""}" data-mtstart="${esc(c.id)}">${c.units.map(n=>avatar(n,20)).join("")}<span class="mute">${esc(t("mstage"))} ${mtStage(c.id)} · ${pc(c.wr)}</span></button>`).join("")}</div>`;
  if(!path.length){box.innerHTML=html+`<p class="mute">${esc(t("mpick1"))}</p>`;return}
  path.forEach((id,i)=>{const c=mtNode(id);html+=(i?`<div class="marrow">↓</div>`:"")+mtNodeCard(c,i?mtNode(path[i-1]):null)});
  const last=mtNode(path[path.length-1]);
  if(last.next?.length){
    html+=`<div class="marrow">↓</div><h4 class="mh">${esc(t("mnext"))} (${esc(t("mstage"))} ${mtStage(last.id)+1})</h4><div class="mopts">${(()=>{const ns=last.next.map(x=>mtNode(x.id)).filter(Boolean);const best=ns.slice().sort((a,b)=>a.place-b.place)[0];return last.next.map(x=>{const n=mtNode(x.id);if(!n)return "";const d=diff(last,n);return `<button class="mopt" data-mtnext="${esc(n.id)}"><span class="row" style="justify-content:space-between"><b>${pc(x.share)} ${esc(t("mgo"))}${n===best&&ns.length>1?` <span class="tag ok">${esc(t("mbest"))}</span>`:""}</b>${mtStats(n)}</span>${mtUnits(n,d.add)}<span class="cp" style="font-size:13px">${d.add.length?`<span class="tag ok">+ ${esc(d.add.join(", "))}</span>`:""}${d.drop.length?`<span class="tag">− ${esc(d.drop.join(", "))}</span>`:""}</span></button>`}).join("")})()}</div>`;
  }else{
    const f=last.final&&mtIndex().fin[last.final];
    html+=`<div class="marrow">↓</div><h4 class="mh">${esc(t("mend"))}</h4>${f?`<p class="mute" style="font-size:13px;margin:6px 0 0">MetaTFT: <b>${esc(f.name)}</b> · ${esc(t("mavg"))} ${f.avg.toFixed(2)} · top4 ${pc(f.top4)}${f.levelling?" · "+esc(f.levelling):""}</p>`:""}`;
  }
  if(path.length>1)html+=`<div class="row" style="margin-top:10px"><button class="btn sm" data-mtback="1">← ${esc(t("mback"))}</button></div>`;
  box.innerHTML=html;
}
function mtPathText(c,depth=3){
  // the most common ways forward from one board, as text for the AI
  const line=n=>`${n.id} [${n.units.map(u=>u+(n.stars?.[u]>1?" "+n.stars[u]+"★":"")).join(", ")}] winrate ${pc(n.wr)}, avg place ${n.place.toFixed(2)}, play ${pc(n.pick)}${n.adds?.length?`; units most often added next: ${n.adds.slice(0,5).map(a=>`${a.name} ${pc(a.share)} (wr ${pc(a.wr)})`).join(", ")}`:""}${Object.keys(n.items||{}).length?`; item holders: ${Object.entries(n.items).map(([u,l])=>u+": "+l.join("/")).join("; ")}`:""}${n.leads_mt?.length?`; ends in MetaTFT comps: ${n.leads_mt.map(l=>"mt-"+l.id+" "+pc(l.p)).join(", ")}`:""}${n.leads?.length?`; BunnyMuffins: ${n.leads.map(l=>l.id+" "+pc(l.p)).join(", ")}`:""}`;
  const out=[`Stage ${mtStage(c.id)}: ${line(c)}`];
  const walk=(n,d,pre)=>{if(d<=0)return;for(const x of (n.next||[]).slice(0,d>=3?3:2)){const k=mtNode(x.id);if(!k)continue;const df=diff(n,k);out.push(`${pre}→ ${pc(x.share)} go to stage ${mtStage(k.id)}: ${line(k)}${df.add.length?` | add ${df.add.join(", ")}`:""}${df.drop.length?` | remove ${df.drop.join(", ")}`:""}`);walk(k,d-1,pre+"  ")}};
  walk(c,depth,"  ");return out.join("\n");
}
function mtContext(full){
  const m=MT();if(!m)return "";
  const st=mtPlayerStage();const starts=[...mtMatches(st,null,2),...(st!==2?mtMatches(2,null,1):[])];
  const finals=(m.finals||[]).slice(0,full?24:14).map(f=>`${f.name} | units ${f.units.join(", ")} | avg place ${f.avg.toFixed(2)} | top4 ${pc(f.top4)} | play ${pc(f.pick)}${f.levelling?" | "+f.levelling:""}${f.bm?" | = BunnyMuffins "+f.bm:""}${f.builds.length?" | builds: "+f.builds.map(b=>b.unit+": "+b.items.join(", ")).join("; "):""}`).join("\n");
  const when=m.updated?new Date(isNaN(+m.updated)?m.updated:+m.updated).toISOString().slice(0,16):"?";
  return `METATFT STATISTICS (Diamond+, current patch; early boards updated ${when}). Stage 2 boards are 4 units (levels 4-5), stage 3 boards 5-7 units (levels 5-7), stage 4 6-9 units (levels 7-8), stage 5 late boards. "→ X% go to" = share of players with this board who move to that next board.
${starts.length?`BOARDS CLOSEST TO THE PLAYER AND HOW PLAYERS CONTINUE FROM THEM:\n${starts.map(c=>mtPathText(c,full?3:2)).join("\n\n")}`:"No owned units given, so no matched early board."}

METATFT FINAL COMPS (best average place first):
${finals}`;
}
function renderMtComp(c){const f=mtFinalFor(c.id);if(!f)return "";return `<div class="sec"><h3>MetaTFT</h3><p style="margin:0">${esc(t("mavg"))} <b>${f.avg.toFixed(2)}</b> · top4 <b>${pc(f.top4)}</b> · ${esc(t("mwin"))} ${pc(f.win)} · ${esc(t("mpick"))} ${pc(f.pick)}${f.levelling?` · ${esc(f.levelling)}`:""} <span class="mute">(${esc(f.name)})</span></p>${f.builds.length?`<div class="carry">${f.builds.map(b=>`<div>${avatar(b.unit,30)}<b>${esc(b.unit)}</b>${b.items.map(i=>`<span class="cp">${itemLabel(i)}</span>`).join("")}</div>`).join("")}</div>`:""}</div>`}

/* ---------- instant advice: computed from MetaTFT data, no AI ---------- */
const RECIPES=[["Adaptive Helm","Tear of the Goddess","Negatron Cloak"],["Archangel's Staff","Needlessly Large Rod","Tear of the Goddess"],["Bloodthirster","B.F. Sword","Negatron Cloak"],["Blue Buff","Tear of the Goddess","Tear of the Goddess"],["Bramble Vest","Chain Vest","Chain Vest"],["Crownguard","Needlessly Large Rod","Chain Vest"],["Deathblade","B.F. Sword","B.F. Sword"],["Dragon's Claw","Negatron Cloak","Negatron Cloak"],["Edge of Night","B.F. Sword","Chain Vest"],["Evenshroud","Negatron Cloak","Giant's Belt"],["Gargoyle Stoneplate","Chain Vest","Negatron Cloak"],["Giant Slayer","Recurve Bow","B.F. Sword"],["Guinsoo's Rageblade","Recurve Bow","Needlessly Large Rod"],["Hand Of Justice","Tear of the Goddess","Sparring Gloves"],["Hextech Gunblade","B.F. Sword","Needlessly Large Rod"],["Infinity Edge","B.F. Sword","Sparring Gloves"],["Ionic Spark","Needlessly Large Rod","Negatron Cloak"],["Jeweled Gauntlet","Sparring Gloves","Needlessly Large Rod"],["Kraken's Fury","Recurve Bow","Negatron Cloak"],["Last Whisper","Recurve Bow","Sparring Gloves"],["Morellonomicon","Giant's Belt","Needlessly Large Rod"],["Nashor's Tooth","Recurve Bow","Giant's Belt"],["Protector's Vow","Chain Vest","Tear of the Goddess"],["Quicksilver","Negatron Cloak","Sparring Gloves"],["Rabadon's Deathcap","Needlessly Large Rod","Needlessly Large Rod"],["Red Buff","Recurve Bow","Recurve Bow"],["Spear of Shojin","Tear of the Goddess","B.F. Sword"],["Spirit Visage","Giant's Belt","Tear of the Goddess"],["Steadfast Heart","Chain Vest","Sparring Gloves"],["Sterak's Gage","B.F. Sword","Giant's Belt"],["Striker's Flail","Giant's Belt","Sparring Gloves"],["Sunfire Cape","Chain Vest","Giant's Belt"],["Thief's Gloves","Sparring Gloves","Sparring Gloves"],["Titan's Resolve","Recurve Bow","Chain Vest"],["Void Staff","Recurve Bow","Tear of the Goddess"],["Warmog's Armor","Giant's Belt","Giant's Belt"]];
const IT={sr:{orH:"Koji opener da igram?",orStart:"Klikni prve jedinice i iteme koje dobiješ. Dok ne vidiš pravac, ovo se najviše isplati držati (BunnyMuffins):",orNone:"Tvoje jedinice još ne liče ni na jedan opener. Najviše se isplati držati:",orMore:"opis",orHave:"Imaš",orLook:"Traži u šopu",orAlt:"Druga opcija",inOpener:"u tvom openeru",rkHero:"imaš hero augment za ovaj komp",rkQuick:"imaš: {q}",rkOpener:"tvoj opener ({o}) vodi ovde",rkAug:"tvoj augment vodi ovde",rkPair:"par: {u}",rkNoPair:"reroll, a nemaš par {n}-cost jedinice",rkForce:"Bez uslova možeš da ciljaš",rkCond:"Kada se igra (BunnyMuffins)",rkNone:"Nijedan komp ti se još ne poklapa. Ne teraj S tier na silu: uzmi onaj za koji prvo dobiješ iteme i 2★ jedinice, a do tada igraj najjači board.",rkLegend:"✓ imaš · ○ još nemaš · ? proceni sam",pkH:"Koji komp da igram?",pkSub:"BunnyMuffins kompovi prema tvojim jedinicama, itemima i augmentima.",pkPlay:"IGRAJ",pkMaybe:"MOŽE",pkNo:"NE",pkEarly:"Rano je (pre 3-2): igraj najjači board, ovo je samo pravac.",pkNow:"Sada je vreme da izabereš (3-2 do 4-1).",pkLate:"Posle 4-1: drži se kompa koji ima itemi i jedinice; menjaj samo ako nemaš carry-ja.",pkItems:"itemi za {u}: {h}/3",pkItemsNone:"nemaš iteme za {u}",pkUnits:"imaš {h}/{n} jedinica",pkStar:"{u} je 2★",pkFree:"niko ga ne igra",pkOne:"igra ga još 1 igrač",pkMany:"igra ga još {n} igrača",pkHpBad:"{s} na {hp} HP je rizično",pkHpOk:"{s}: OK za tvoj HP",pkReroll:"reroll ({s}): treba ti par carry-ja",pkMeta:"MetaTFT {a} prosečno mesto",pkNeed:"Klikni jedinice i iteme koje imaš i dobićeš predlog.",pkOpen:"plan",pkPin:"igram ovo",slH:"Šta da prodaš",slNow:"PRODAJ",slMaybe:"AKO TREBA",slKeep:"ZADRŽI",sold:"✓ prodao",slOff:"nije u kompu",slNext:"ne treba ni za sledeće levele",slBench:"klupa skoro puna ({u}/{m} mesta)",slGold:"+{g}g ka {i} zlata (interest)",slLvl:"+{g}g ti treba za level/roll",slPair:"imaš par",slAlt:"ide u {c}",slLate:"kasno je za ovu jedinicu",slNone:"Nema šta da se prodaje, sve ti treba.",slSpace:"Mesta: {u}/{m} (board {b} + klupa 9)",slHint:"Kad prodaš, klikni ✓ prodao (prodaja se ne vidi sa ekrana).",h:"Instant savet",sub:"Računa se odmah dok klikćeš (BunnyMuffins podaci, bez AI-ja).",target:"Ciljani komp",pin:"zakači",pinned:"zakačen",unpin:"otkači",fit:"poklapanje",econ:"Zlato i level",shop:"Šop",noshop:"Dodaj jedinice iz šopa: izaberi „Šop” iznad šampiona i klikni ih.",items:"Itemi",board:"Postavi ovako",bench:"Na klupi / prodaj",next:"Level {L}: dodaj",sell:"Prodaj kad ti treba zlato ili mesto",buy:"KUPI",hold:"MOŽDA",skip:"PRESKOČI",bought:"✓ kupio",left:"ostaje",spend:"potrošiš",carry:"carry jedinica",inComp:"u kompu",up:"za nadogradnju na",early:"igra se na levelu",pair:"rani par za tempo",holdB:"BunnyMuffins hold",notComp:"nije u kompu",noGold:"nema dovoljno zlata",keepInt:"čuvaš interest",level:"LEVELUJ",roll:"ROLAJ",slow:"SLOW ROLL",save:"ČUVAJ",interest:"interest",toNext:"do sledećeg interesa",lvlAt:"BunnyMuffins: level {L} na {S}",rerollAt:"Reroll komp: rolaj na levelu {L} od {S} i drži 50+ zlata dok ne nađeš 3★ jedinice.",fast:"Fast {L}: čuvaj zlato do 50, leveluj po rasporedu, rolaj na levelu {L} od {S}.",lowhp:"HP je nizak: troši zlato da stabilizuješ board.",make:"Napravi",on:"na",keep:"Čuvaj komponentu za",missing:"fali",noitems:"Dodaj komponente da vidiš šta da napraviš.",slamAny:"Nema itema iz kompa; možeš da napraviš",give:"Daj",modeOwn:"Moje jedinice",modeShop:"Šop",shopSlots:"Šop (do 5)",newRound:"Nova runda",detail:"Detaljna AI analiza (sporije)",need:"Izaberi bar jednog šampiona ili item da dobiješ savet.",stageL:"stage",curLvl:"level",bunny:"BunnyMuffins isti komp",copies:"kopija",nostats:"(nema MetaTFT podataka)",opt:"Opcija",ifno:"Ako ne nađeš:",vsPrev:"U odnosu na level",flexh:"Zamene: koga još ubacuju u ovaj komp",flexcore:"Ove iz finalnog boarda se ne igraju uvek",lvlh:"Board za svaki level (MetaTFT)",alsoOpt:"ili"},
en:{orH:"Which opener should I play?",orStart:"Click the first units and items you get. Until you see a direction, these are the best holds (BunnyMuffins):",orNone:"Your units don't match an opener yet. Best holds:",orMore:"details",orHave:"You have",orLook:"Look for",orAlt:"Other option",inOpener:"in your opener",rkHero:"you have the hero augment for this comp",rkQuick:"you have: {q}",rkOpener:"your opener ({o}) leads here",rkAug:"your augment leads here",rkPair:"pair: {u}",rkNoPair:"reroll, but no {n}-cost pair",rkForce:"You can aim for these without conditions",rkCond:"When to play (BunnyMuffins)",rkNone:"No comp fits yet. Don't force an S tier comp: take the one whose items and 2★ units come first, and play your strongest board until then.",rkLegend:"✓ have it · ○ not yet · ? your call",pkH:"Which comp should I play?",pkSub:"BunnyMuffins comps ranked by your units, items and augments.",pkPlay:"PLAY",pkMaybe:"MAYBE",pkNo:"NO",pkEarly:"Early (before 3-2): play your strongest board, this is just a direction.",pkNow:"Now is the time to choose (3-2 to 4-1).",pkLate:"After 4-1: stick with the comp your items and units fit; switch only if you have no carry.",pkItems:"items for {u}: {h}/3",pkItemsNone:"no items for {u}",pkUnits:"you have {h}/{n} units",pkStar:"{u} is 2★",pkFree:"nobody plays it",pkOne:"1 other player on it",pkMany:"{n} other players on it",pkHpBad:"{s} at {hp} HP is risky",pkHpOk:"{s}: OK for your HP",pkReroll:"reroll ({s}): you need a carry pair",pkMeta:"MetaTFT {a} avg place",pkNeed:"Click the units and items you have to get a suggestion.",pkOpen:"plan",pkPin:"play this",slH:"What to sell",slNow:"SELL",slMaybe:"IF NEEDED",slKeep:"KEEP",sold:"✓ sold",slOff:"not in the comp",slNext:"not needed for the next levels either",slBench:"bench almost full ({u}/{m} spots)",slGold:"+{g}g toward {i} gold (interest)",slLvl:"+{g}g you need to level/roll",slPair:"you have a pair",slAlt:"fits {c}",slLate:"too late for this unit",slNone:"Nothing to sell, you need everything.",slSpace:"Spots: {u}/{m} (board {b} + bench 9)",slHint:"When you sell, click ✓ sold (selling is not visible on screen).",h:"Instant advice",sub:"Computed instantly as you click (BunnyMuffins data, no AI).",target:"Target comp",pin:"pin",pinned:"pinned",unpin:"unpin",fit:"fit",econ:"Gold and level",shop:"Shop",noshop:"Add the shop units: pick “Shop” above the champions and click them.",items:"Items",board:"Place like this",bench:"Bench / sell",next:"Level {L}: add",sell:"Sell when you need gold or space",buy:"BUY",hold:"MAYBE",skip:"SKIP",bought:"✓ bought",left:"left",spend:"you spend",carry:"carry unit",inComp:"in the comp",up:"to upgrade to",early:"played at level",pair:"early pair for tempo",holdB:"BunnyMuffins hold",notComp:"not in the comp",noGold:"not enough gold",keepInt:"keeps interest",level:"LEVEL",roll:"ROLL",slow:"SLOW ROLL",save:"SAVE",interest:"interest",toNext:"to next interest",lvlAt:"BunnyMuffins: level {L} at {S}",rerollAt:"Reroll comp: roll at level {L} from {S} and stay above 50 gold until your units hit 3★.",fast:"Fast {L}: save gold to 50, level on schedule, roll at level {L} from {S}.",lowhp:"HP is low: spend gold to stabilise your board.",make:"Build",on:"on",keep:"Keep component for",missing:"missing",noitems:"Add components to see what to build.",slamAny:"No comp item possible; you can build",give:"Give",modeOwn:"My units",modeShop:"Shop",shopSlots:"Shop (up to 5)",newRound:"New round",detail:"Detailed AI analysis (slower)",need:"Pick at least one champion or item to get advice.",stageL:"stage",curLvl:"level",bunny:"BunnyMuffins same comp",copies:"copies",nostats:"(no MetaTFT data)",opt:"Option",ifno:"If you can't find:",vsPrev:"Compared with level",flexh:"Substitutes: who else players put in this comp",flexcore:"These final-board units are not always played",lvlh:"Board for every level (MetaTFT)",alsoOpt:"or"}};
const it=(k,v)=>{let s=IT[S.lang][k]||k;for(const [a,b] of Object.entries(v||{}))s=s.split("{"+a+"}").join(b);return s};
const stN=s=>{const m=String(s||"").match(/(\d)\s*-\s*(\d)/);return m?+m[1]*10+ +m[2]:0};
const STD_LVL=[[11,3],[21,4],[25,5],[32,6],[41,7],[45,8],[55,9]];
function curLevel(f){const L=parseInt(S.level);if(L)return L;const s=stN(S.stage);if(!s)return Math.max(3,Math.min(9,S.units.length||4));let lv=3;for(const [st,l] of STD_LVL)if(st<=s)lv=Math.max(lv,l);for(const l of ((f&&f.levels)||[]))if(stN(l.stage)<=s)lv=Math.max(lv,l.level);return lv}
const itName=n=>itemOf(n)?.name||n;
function myComponents(){return S.items.map(i=>itemOf(i)).filter(x=>x&&x.kind==="component").map(x=>x.name)}
function myCompleted(){return S.items.map(i=>itemOf(i)).filter(x=>x&&x.kind!=="component").map(x=>x.name)}
const recipeOf=item=>{const n=norm(itName(item));const r=RECIPES.find(x=>norm(x[0])===n);return r?[itName(r[1]),itName(r[2])]:null};
function takeFrom(pool,need){const p=pool.slice();for(const c of need){const i=p.findIndex(x=>norm(x)===norm(c));if(i<0)return null;p.splice(i,1)}return p}
function compUnitsAll(c){const f=c.mt||{};const out=new Set(c.units.map(u=>u.name));for(const l of Object.values(f.early||{}))for(const o of l)for(const u of o.units)out.add(u);return out}
function instantTargets(){return bunnyRank()}
function instantEcon(c,L){
  const f=bInfo(c),G=parseInt(S.gold),st=stN(S.stage),hp=parseInt(S.hp);const lines=[];let action="SAVE";
  const lv=String(f.levelling||c?.style||"");const reroll=lv.match(/lvl\s*(\d+)/i),fast=lv.match(/fast\s*(\d+)/i);
  const levels=f.levels||[];const next=levels.find(l=>l.level>L);
  if(next&&st&&st>=stN(next.stage)){action="LEVEL";lines.push(it("lvlAt",{L:next.level,S:next.stage}))}
  else if(next)lines.push(it("lvlAt",{L:next.level,S:next.stage}));
  if(reroll){const N=+reroll[1];const at=f.rollAt||(levels.find(l=>l.level===N)||{}).stage||"3-2";lines.push(it("rerollAt",{L:N,S:at}));if(L>=N&&st>=stN(at))action=(!isNaN(G)&&G>50)?"ROLL":"SLOW"}
  else if(fast){const N=+fast[1];const at=(levels.find(l=>l.level===N)||{}).stage||"4-2";lines.push(it("fast",{L:N,S:at}));if(L>=N&&st>=stN(at))action="ROLL"}
  if(!isNaN(hp)&&hp<=35&&st>=30){action="ROLL";lines.push(it("lowhp"))}
  let intTxt="";if(!isNaN(G)){const i=Math.min(5,Math.floor(G/10));intTxt=`${it("interest")} +${i}${G<50?` · ${10-(G%10)}g ${it("toNext")}`:""}`}
  return {action,lines,intTxt,G};
}
function instantShop(c,econ,L){
  const f=bInfo(c);const opU=new Set(isEarly()?(openerMatch()[0]?.b.cells||[]).map(x=>norm(x.name)):[]);const shop=S.shop||[];if(!shop.length)return null;
  const own=Object.fromEntries(S.units.map(u=>[norm(u.name),u]));const st=stN(S.stage);
  const target=new Set(c?c.units.map(u=>norm(u.name)):[]),carries=new Set((c?.carries||[]).flatMap(caUnits).map(norm));
  const nearEarly=new Set();for(const [lv,l] of Object.entries(f.early||{}))if(+lv>=L-1&&+lv<=L+1)for(const o of l.slice(0,2))for(const u of o.units)nearEarly.add(norm(u));
  const holdT={};for(const h of (D.opener?.holds||[]))for(const [tr,names] of Object.entries(h.tiers||{}))for(const n of names){const k=norm(n);holdT[k]=Math.max(holdT[k]||0,{S:1.2,A:1}[tr]||0)}
  const rows=shop.map((name,i)=>{const k=norm(name),cost=costOf(name)||1,o=own[k];let p=0;const why=[];
    if(carries.has(k)){p+=5;why.push(it("carry"))}else if(target.has(k)){p+=3+cost/5;why.push(it("inComp"))}
    if(!target.has(k)&&opU.has(k)){p+=2;why.push(it("inOpener"))}
    if(o&&(target.has(k)||nearEarly.has(k)||opU.has(k))){p+=2;why.push(`${it("up")} ${(o.stars||1)+1}★ (${(o.copies||3**((o.stars||1)-1))+1} ${it("copies")})`)}
    if(!target.has(k)&&nearEarly.has(k)){p+=1.5;why.push(`${it("early")} ${L}–${L+1}`)}
    if(st&&st<30&&o&&!target.has(k)&&!nearEarly.has(k)&&!opU.has(k)){p+=.8;why.push(it("pair"))}
    if(st&&st<30&&holdT[k]){p+=holdT[k];why.push(it("holdB"))}else if(st&&st<30&&o&&holdT[k]===undefined){}
    if(!why.length)why.push(it("notComp"));const oc=lobbyActiveCount()?othersCopies(name):0;if(oc)why.push(`${lt("lobbyNote")}: ${lt("held",{n:oc})}`);
    return {i,name,cost,p,why}});
  let G=econ.G;const unknown=isNaN(G);if(unknown)G=99;const reserve=econ.action==="LEVEL"?4:(econ.action==="SAVE"&&st>=22&&!unknown?Math.max(0,(Math.floor(G/10)-1)*10):0);let spent=0;
  for(const r of rows.slice().sort((a,b)=>b.p-a.p)){
    const left=G-spent-r.cost;
    if(r.p>=3&&left>=reserve){r.act="BUY";spent+=r.cost}
    else if(r.p>=1&&left>=Math.max(reserve,(econ.action==="SAVE"||econ.action==="LEVEL")&&st>=22?Math.floor((G-spent)/10)*10:0)){r.act="BUY";spent+=r.cost}
    else if(r.p>=1){r.act="HOLD";r.why.push(left<0?it("noGold"):it("keepInt"))}
    else r.act="SKIP";
  }
  return {rows,spent,left:unknown?null:G-spent};
}
function instantItems(c){
  let pool=myComponents();const done=myCompleted();const out=[],keep=[];if(!pool.length&&!done.length)return null;
  const st=stN(S.stage),ownN=new Set(S.units.map(u=>norm(u.name)));const eb=(MT()&&S.units.length&&(!st||st<40))?mtMatches(mtPlayerStage(),null,1)[0]:null;
  const holder=(item,carry)=>{if(ownN.has(norm(carry)))return carry;if(eb)for(const [u,l] of Object.entries(eb.items||{}))if(ownN.has(norm(u))&&l.some(x=>norm(x)===norm(item)))return u;const tc=(c?.units||[]).find(u=>ownN.has(norm(u.name)));return st&&st<40&&tc?`${tc.name} → ${carry}`:carry};
  const carries=(c?.carries||[]).slice(0,3).map(x=>({unit:caUnits(x)[0]||x.unit,items:caItems(x)}));const assigned=new Set();
  for(const ca of carries)for(const item of ca.items){const nm=itName(item);if(done.some(d=>norm(d)===norm(nm))&&!assigned.has(nm)){assigned.add(nm);out.push({kind:"give",item:nm,unit:holder(nm,ca.unit)})}}
  for(const ca of carries)for(const item of ca.items){const nm=itName(item);if(assigned.has(nm))continue;const r=recipeOf(nm);if(!r)continue;const p=takeFrom(pool,r);if(p){pool=p;assigned.add(nm);out.push({kind:"make",item:nm,from:r,unit:holder(nm,ca.unit)})}}
  for(const comp of pool){let best=null;for(const ca of carries)for(const item of ca.items){if(best)break;const r=recipeOf(item);if(r&&r.some(x=>norm(x)===norm(comp))){best={item:itName(item),unit:ca.unit,miss:r.find(x=>norm(x)!==norm(comp))||comp};break}if(best)break}keep.push({comp,...(best||{})})}
  let any=null;if(!out.some(x=>x.kind==="make")&&pool.length>=2){for(let i=0;i<pool.length&&!any;i++)for(let j=i+1;j<pool.length&&!any;j++){const r=RECIPES.find(x=>[[x[1],x[2]],[x[2],x[1]]].some(([a,b])=>norm(itName(a))===norm(pool[i])&&norm(itName(b))===norm(pool[j])));if(r)any={item:itName(r[0]),from:[pool[i],pool[j]]}}}
  return {out,keep,any};
}
function instantBoard(c,L){
  const f=bInfo(c);const fb=(c?.boards||[]).find(b=>b.cells&&b.cells.length);const cells=[...(isEarly()?openerMatch()[0]?.b.cells||[]:[]),...(fb?fb.cells:[])];
  const nearEarly=new Set();for(const [lv,l] of Object.entries(f.early||{}))if(+lv<=L+1)for(const o of l.slice(0,1))for(const u of o.units)nearEarly.add(norm(u));
  const target=new Set(c?c.units.map(u=>norm(u.name)):[]);const carries=new Set((c?.carries||[]).flatMap(caUnits).map(norm));const op=isEarly()?openerMatch()[0]?.b:null;const opU=new Set((op?.cells||[]).map(x=>norm(x.name)));
  const ranked=S.units.map(u=>({u,score:(carries.has(norm(u.name))?6:0)+(target.has(norm(u.name))?4:0)+(nearEarly.has(norm(u.name))?2:0)+(opU.has(norm(u.name))?4:0)+(u.stars||1)*1.5+(costOf(u.name)||1)*.4})).sort((a,b)=>b.score-a.score);
  const on=ranked.slice(0,L),off=ranked.slice(L);
  const taken=new Set(),board=[];const items=instantItems(c);const giveTo={};
  for(const x of (items?.out||[])){const u=String(x.unit).split(" → ")[0];(giveTo[norm(u)]=giveTo[norm(u)]||[]).push(x.item)}
  if(f.pos){for(const p of placeCells(f,on.map(x=>x.u.name))){const u=on.find(x=>x.u.name===p.name).u;taken.add(p.r+"-"+p.c);board.push({name:u.name,r:p.r,c:p.c,stars:u.stars||1,items:giveTo[norm(u.name)]||[]})}}
  for(const {u} of on){if(board.some(b=>b.name===u.name))continue;const cell=cells.find(x=>norm(x.name)===norm(u.name));if(cell&&!taken.has(cell.r+"-"+cell.c)){taken.add(cell.r+"-"+cell.c);board.push({name:u.name,r:cell.r,c:cell.c,stars:u.stars||1,items:giveTo[norm(u.name)]||[]})}}
  for(const {u} of on){if(board.some(b=>b.name===u.name))continue;let spot=null;for(const r of [0,1,2,3])for(let cc=0;cc<7&&!spot;cc++)if(!taken.has(r+"-"+cc))spot=[r,cc];if(spot){taken.add(spot[0]+"-"+spot[1]);board.push({name:u.name,r:spot[0],c:spot[1],stars:u.stars||1,items:giveTo[norm(u.name)]||[]})}}
  const ownSet=new Set(S.units.map(u=>norm(u.name)));const bo=f.lv?bestOpt(f,L+1):null;
  const nextB=bo?bo.o:((f.early&&f.early[L+1]&&f.early[L+1][0])||null);
  const nextAdd=nextB?nextB.units.filter(u=>!ownSet.has(norm(u))):[...new Set([...(op?.cells||[]).map(x=>x.name).filter(n=>unitOf(n)),...(c?.units||[]).filter(u=>(u.cost||costOf(u.name))<=(L>=8?5:L>=6?4:3)).sort((x,y)=>(carries.has(norm(y.name))-carries.has(norm(x.name)))||(x.cost-y.cost)).map(u=>u.name)])].filter(n=>!ownSet.has(norm(n))).slice(0,3);
  const nextAlt=bo?bo.opts.filter(o=>o!==bo.o).map(o=>({add:o.units.filter(u=>!ownSet.has(norm(u))),avg:o.avg})).filter(a=>a.add.length&&a.add.join()!==nextAdd.join()).slice(0,3):[];
  const sell=off.filter(x=>!target.has(norm(x.u.name))&&!nearEarly.has(norm(x.u.name))).map(x=>x.u.name);
  return {board,bench:off.map(x=>x.u.name),nextAdd,nextB,nextAlt,sell};
}
// sell value: 1★ = cost; starred units sell for 1 less than their total cost (1-cost units sell for full value)
const sellValue=u=>{const c=costOf(u.name)||1,cp=u.copies||3**((u.stars||1)-1);return c===1||cp<3?c*cp:c*cp-Math.floor(cp/3)};
const piecesOf=u=>{const cp=u.copies||3**((u.stars||1)-1);return Math.floor(cp/9)+Math.floor((cp%9)/3)+cp%3};
function sellPlan(c,L,econ,ts,onBoard){
  const f=bInfo(c);const opU=new Set(isEarly()?openerMatch().slice(0,2).flatMap(x=>x.b.cells).map(x=>norm(x.name)):[]);const boardSet=new Set((onBoard||[]).map(norm));const st=stN(S.stage)||0;const G=parseInt(S.gold);
  const inComp=new Set((c?.units||[]).map(u=>norm(u.name)));
  const lv=lvOf(f);const soon=new Set();for(const [l,opts] of Object.entries(lv))if(+l>=L&&+l<=L+2)for(const o of (opts||[]).slice(0,3))for(const u of o.units)soon.add(norm(u));
  const alt={};for(const x of (ts||[]).slice(1,3))for(const u of x.c.units)alt[norm(u.name)]=alt[norm(u.name)]||x.c.name;
  const used=S.units.reduce((s,u)=>s+piecesOf(u),0),max=L+9;
  const rows=[];
  for(const u of S.units){
    const k=norm(u.name);if(inComp.has(k)||soon.has(k)||boardSet.has(k)||opU.has(k))continue; // board fillers stay until replaced
    const cost=costOf(u.name)||1,cp=u.copies||3**((u.stars||1)-1),val=sellValue(u);const why=[it("slOff")];
    if(c?.mt)why.push(it("slNext"));
    let score=3-(u.stars||1)*0.8-(cost>=4?0.6:0);
    if(alt[k]){score-=1.5;why.push(it("slAlt",{c:alt[k]}))}
    if(cp%3===2&&(u.stars||1)<2&&st<41){score-=1;why.push(it("slPair"))}
    if(cost<=2&&st>=41){score+=1;why.push(it("slLate"))}
    rows.push({u,val,why,score});
  }
  rows.sort((a,b)=>b.score-a.score||a.val-b.val);
  const full=used>=max-1;
  let gNeed=0;if(!isNaN(G)){const nextInt=Math.min(50,Math.ceil((G+1)/10)*10);if(econ&&(econ.action==="LEVEL"||econ.action==="ROLL"))gNeed=4;else if(G<50&&nextInt-G<=6)gNeed=nextInt-G}
  for(const r of rows){r.act=r.score>=1.5?"SELL":r.score>=0?"MAYBE":"KEEP";if(full&&r.act!=="SELL"){r.act="SELL";r.why.unshift(it("slBench",{u:used,m:max}))}}
  // gold: sell the cheapest-to-lose units only if together they reach the next interest step (or 4g for level/roll)
  if(gNeed&&!isNaN(G)){
    const pool=rows.filter(r=>r.act!=="KEEP");let acc=pool.filter(r=>r.act==="SELL").reduce((s,r)=>s+r.val,0);
    const roll=econ&&(econ.action==="LEVEL"||econ.action==="ROLL");const goal=roll?G+4:Math.min(50,Math.ceil((G+1)/10)*10);
    if(pool.reduce((s,r)=>s+r.val,0)+G>=goal)for(const r of pool){if(G+acc>=goal)break;if(r.act!=="SELL"){r.act="SELL";acc+=r.val}r.why.push(roll?it("slLvl",{g:r.val}):it("slGold",{g:r.val,i:goal}))}
  }
  return {rows:rows.filter(r=>r.act!=="KEEP"),used,max};
}
function soldUnit(name){const i=S.units.findIndex(u=>u.name===name);if(i<0)return;const v=sellValue(S.units[i]);S.units.splice(i,1);const g=parseInt(S.gold);if(!isNaN(g)){S.gold=String(g+v);const el=$("f-gold");if(el)el.value=S.gold}save();renderPick()}
/* ---------- "Which comp?" decision: items, units, lobby, HP ---------- */
function itemsFor(carry){
  const comps=myComponents().map(norm),done=myCompleted().map(norm);let have=0;const pool=comps.slice();
  for(const i of carry.items||[]){const n=norm(itName(i));if(done.includes(n)){have++;continue}const r=(recipeOf(i)||[]).map(norm);if(r.length===2){const a=pool.indexOf(r[0]);const b=a>=0?pool.findIndex((x,j)=>x===r[1]&&j!==a):-1;if(a>=0&&b>=0){have++;pool.splice(Math.max(a,b),1);pool.splice(Math.min(a,b),1)}}}
  return have;
}
/* ---------- BunnyMuffins: comp info, opener and comp recommendation (no AI, no other source) ---------- */
const BIC=new WeakMap();
// leveling pattern and table of a guide: "2 Cost Reroll", "Other: 2-1 → lvl 4, 4+ → lvl 7"
function bInfo(c){
  if(!c)return {};if(c.mt)return c.mt;if(BIC.has(c))return BIC.get(c);
  const lv=c.leveling||[],pat=lv.find(x=>!/→/.test(x)&&/(cost reroll|fast\s*\d)/i.test(x))||"";
  const rr=pat.match(/(\d)\s*cost reroll/i),reroll=rr?+rr[1]:0;
  const row=lv.find(x=>/^(mixed|other)/i.test(x)&&/→/.test(x))||lv.find(x=>/→/.test(x))||"";
  const levels=[...row.matchAll(/(\d)(?:-(\d)|\+)[^→,]*→\s*lvl\s*(\d+)/gi)].map(m=>({level:+m[3],stage:`${m[1]}-${m[2]||1}`}));
  const roll=reroll?{1:5,2:6,3:7}[reroll]||7:8;
  const r={pattern:pat,reroll,levels,rollAt:{1:"3-1",2:"3-2",3:"3-5"}[reroll]||"4-2",levelling:reroll?`lvl ${roll}`:pat?"Fast 8":""};BIC.set(c,r);return r;
}
const caUnits=ca=>String(ca.unit||"").split(/\s+or\s+|\s+and\s+|\//i).map(x=>x.trim()).filter(Boolean);
const caItems=ca=>(ca.items||[]).map(i=>String(i).replace(/^\d+x\s+/i,"")).filter(i=>itemOf(i)&&itemOf(i).kind!=="component");
const isEarly=()=>{const st=stN(S.stage);return st?st<32:S.units.reduce((n,u)=>n+(costOf(u.name)>=4?1:0),0)===0&&(parseInt(S.level)||4)<6};
const wordIn=(text,name)=>new RegExp("(^|[^A-Za-z])"+name.replace(/[’']/g,"['’]").replace(/[.*+?^${}()|[\]\\]/g,m=>m==="["||m==="]"?m:"\\"+m)+"($|[^A-Za-z])","i").test(text);
// one line of "conditions": yes = you have it, no = you don't yet, null = only you can judge (tempo, unlocks…)
function condState(text){
  const x=String(text).replace(/^–\s*/,"");
  if(S.augs.some(a=>norm(a).length>3&&norm(x).includes(norm(a))))return true;
  const pieces=[...myComponents(),...myCompleted().flatMap(i=>recipeOf(i)||[])];
  if(/sets? of AP/i.test(x))return pieces.filter(p=>/Rod|Tear/.test(p)).length>=4;
  if(/swords/i.test(x))return pieces.filter(p=>/B\.?\s?F/.test(p)).length>=2;
  const special=ITEMS.filter(i=>(i.kind==="emblem"||i.kind==="artifact")&&wordIn(x,i.name));
  if(special.length)return special.some(i=>S.items.some(s=>itemKey(s)===norm(i.name)));
  if(/unlock|augment|emblem|\+1|econ|\bBIS\b|need \d/i.test(x))return null;
  const have=i=>S.items.some(s=>itemKey(s)===norm(i.name))||itemsFor({items:[i.name]})>0;
  const reg=ITEMS.filter(i=>i.kind==="item"&&(wordIn(x,i.name)||wordIn(x,i.name.split(" ")[0])&&/['’]s$/.test(i.name.split(" ")[0])));
  const us=(CAT?.units||[]).filter(u=>u.code&&u.name&&u.cost<=5&&wordIn(x,u.name));
  if(us.length)return us.some(u=>{const o=owned(u.name);const need=x.match(new RegExp(u.name.replace(/[^A-Za-z ]/g,".")+"\\s+([23])(?!\\s*-)","i"));return !!o&&(!need||(o.stars||1)>=+need[1])&&(!/copies|natural/i.test(x)||(o.copies||3**((o.stars||1)-1))>=2)})&&(!reg.length||reg.some(have))&&(!/slam/i.test(x)||myCompleted().length>0||myComponents().length>=2);
  return null;
}
let rankKey="",rankVal=[];
function bunnyRank(){
  const key=JSON.stringify([S.units,S.items,S.augs,S.stage,S.hp,S.level,S.lang]);if(key===rankKey&&rankVal.src===D)return rankVal;
  const own=Object.fromEntries(S.units.map(u=>[norm(u.name),u])),st=stN(S.stage)||0,hp=parseInt(S.hp),late=st>=32;
  const ops=openerMatch(),quick=(OP().broken||[]).flatMap(g=>g.lines).filter(l=>l.id&&condHit(l.text));
  const tips=(OP().augment_tips||[]).filter(x=>S.augs.some(a=>norm(a).length>3&&norm(x.name).includes(norm(a))));
  const out=[];
  for(const c of D?.comps||[]){
    const f=bInfo(c),why=[];let p={S:1.5,A:1,B:0,C:-1,Special:0}[c.tier]??-1;
    const conds=(c.conditions||[]).map(x=>({x:String(x).replace(/^–\s*/,""),s:condState(x)}));
    if(c.tier==="Special"){if(!S.augs.some(a=>norm(a).length>3&&norm(c.name+" "+(c.conditions||[]).join(" ")).includes(norm(a))))continue;p+=3;why.push({g:1,t:it("rkHero")})}
    for(const q of quick.filter(l=>l.id===c.id).slice(0,1)){p+=2;why.push({g:1,t:it("rkQuick",{q:q.text.split("->")[0].replace(/\?\s*$/,"").trim()})})}
    const oi=ops.findIndex(o=>o.b.comps.some(x=>x.id===c.id));if(oi>=0&&oi<2){p+=(oi?0.75:1.5)*(st>=41?0.4:1);if(st<41)why.push({g:1,t:it("rkOpener",{o:ops[oi].b.name})})}
    if(tips.some(x=>(x.comp_ids||[]).includes(c.id))){p+=1.5;why.push({g:1,t:it("rkAug")})}
    let bc=null,bh=-1;for(const ca of (c.carries||[]).slice(0,3)){const n=caItems(ca);if(!n.length)continue;const h=Math.min(3,itemsFor({items:n}));if(h>bh){bh=h;bc=ca}}
    if(bc&&S.items.length){if(bh>=2)p+=2;else if(bh===1)p+=1;else p-=late?1.5:0.25;why.push({g:bh>=2?1:bh?0:-1,t:bh?it("pkItems",{u:bc.unit,h:bh}):it("pkItemsNone",{u:bc.unit})})}
    const hits=c.units.filter(u=>own[norm(u.name)]),ratio=hits.length/Math.max(1,c.units.length);
    if(S.units.length){p+=ratio>=.5?2.5:ratio>=.25?1.25:hits.length?0.4:0;why.push({g:ratio>=.5?1:ratio>=.25?0:late?-1:0,t:it("pkUnits",{h:hits.length,n:c.units.length})})}
    const cu=(c.carries||[]).slice(0,3).flatMap(caUnits),star=cu.find(n=>(own[norm(n)]?.stars||1)>1);
    if(star){p+=1;why.push({g:1,t:it("pkStar",{u:star})})}
    if(f.reroll){const rc=c.units.filter(u=>(u.cost||costOf(u.name))===f.reroll),pair=rc.filter(u=>{const o=own[norm(u.name)];return o&&((o.copies||1)>=2||(o.stars||1)>1)});
      if(pair.length){p+=Math.min(1.5,pair.length*.75);if(!star)why.push({g:1,t:it("rkPair",{u:pair[0].name})})}else if(S.units.length){p-=late?1.5:0.25;if(late)why.push({g:-1,t:it("rkNoPair",{n:f.reroll})})}}
    else if(!isNaN(hp)&&hp>0){if(/fast 9/i.test(c.name)&&hp<50){p-=2;why.push({g:-1,t:it("pkHpBad",{s:"Fast 9",hp})})}else if(hp<=40&&late){p-=1;why.push({g:-1,t:it("pkHpBad",{s:"Fast 8",hp})})}}
    p+=Math.min(2,conds.filter(x=>x.s===true).length);
    out.push({c,score:p,hit:hits.map(u=>u.name),why,conds,verdict:p>=5?"PLAY":p>=2.5?"MAYBE":"NO"});
  }
  out.sort((a,b)=>b.score-a.score);out.src=D;rankKey=key;rankVal=out;return out;
}
function pickComps(){return bunnyRank().slice(0,3)}
// the opener to play now, with the units still missing
function renderOpenRec(){
  const box=$("openrec");if(!box||!D)return;const o=OP();
  const st=stN(S.stage)||0;box.classList.toggle("hide",st>=32||!o.boards.length);if(st>=32)return;
  const head=`<h2 style="font-size:22px;margin:0">${esc(it("orH"))}</h2>`;
  const holds=()=>{const seen=new Set(),row=k=>o.holds.filter(h=>h.tiers&&/^[12] cost/i.test(h.title)).flatMap(h=>h.tiers[k]||[]).filter(n=>!seen.has(n)&&seen.add(n));return [["S",row("S")],["A",row("A")]].filter(x=>x[1].length).map(([k,l])=>`<div class="hrow"><span class="tb t${k}">${k}</span><span class="cp">${l.map(n=>`<span class="${owned(n)?"own":""}" title="${esc(n)}">${avatar(n,34)}</span>`).join("")}</span></div>`).join("")};
  const ms=S.units.length||S.items.length||S.augs.length?openerMatch():[];
  if(!ms.length){box.innerHTML=head+`<p class="mute" style="font-size:14px;margin:4px 0 6px">${esc(it(S.units.length?"orNone":"orStart"))}</p>${holds()}`;return}
  const {b,i,hit}=ms[0],miss=b.cells.filter(c=>unitOf(c.name)&&!owned(c.name)),carr=b.cells.filter(c=>(c.items||[]).length);
  box.innerHTML=head+`<div class="row" style="justify-content:space-between;margin:6px 0 8px"><b style="font-size:18px">${esc(b.name)} <span class="tag">${esc(b.group)}</span></b><button class="btn sm" data-opener="${i}">${esc(it("orMore"))}</button></div>
  ${b.cells.length?boardSVG(b.cells,false,null,null):""}
  <p style="font-size:14px;margin:10px 0 0"><b>${esc(it("orHave"))}:</b> ${hit.length?esc(hit.join(", ")):"—"}</p>
  ${miss.length?`<div class="cp" style="margin-top:6px"><b style="font-size:14px">${esc(it("orLook"))}:</b>${miss.map(c=>`<span class="chip">${avatar(c.name,22)}${esc(c.name)} <span class="mute">${costOf(c.name)||""}g</span></span>`).join("")}</div>`:""}
  ${carr.length?`<div class="cp" style="margin-top:8px"><b style="font-size:14px">${esc(t("itm"))}:</b>${carr.map(c=>`${avatar(c.name,26)}${c.items.map(x=>itemIcon(x,24)).join("")}`).join('<span style="width:6px"></span>')}</div>`:""}
  ${b.comps.some(x=>x.id)?`<div class="cp small" style="margin-top:8px"><b style="font-size:14px">${esc(t("oleads"))}:</b>${b.comps.filter(x=>x.id).slice(0,5).map(x=>compChip(x.id,x.name)).join("")}</div>`:""}
  ${ms.length>1?`<div class="cp" style="margin-top:8px"><span class="mute" style="font-size:13px">${esc(it("orAlt"))}:</span>${ms.slice(1).map(x=>`<button class="chip" data-opener="${x.i}">${esc(x.b.name)} <span class="mute">${x.hit.length}/${x.b.cells.length}</span></button>`).join("")}</div>`:""}`;
}
function renderPickComp(){
  try{renderOpenRec()}catch(e){console.error(e)}
  const box=$("pickcomp");if(!box||!D)return;
  const st=stN(S.stage)||0;const head=`<h2 style="font-size:22px;margin:0">${esc(it("pkH"))}</h2><p class="mute" style="font-size:13px;margin:4px 0 8px">${esc(it("pkSub"))}</p>`;
  if(!S.units.length&&!S.items.length&&!S.augs.length){const g=(OP().broken||[]).find(x=>/hard force/i.test(x.label)),ids=[...new Set((g?.lines||[]).map(l=>l.id).filter(Boolean))];
    box.innerHTML=head+`<p style="margin:0 0 8px;font-size:14px">${esc(it("pkNeed"))}</p>${ids.length?`<div class="cp"><span class="mute" style="font-size:13px">${esc(it("rkForce"))}:</span>${ids.map(id=>compChip(id)).join("")}</div>`:""}`;return}
  const when=!st?"":st<32?it("pkEarly"):st<=41?it("pkNow"):it("pkLate");
  const cls={PLAY:"BUY",MAYBE:"HOLD",NO:"SKIP"},lab={PLAY:"pkPlay",MAYBE:"pkMaybe",NO:"pkNo"};
  const col=g=>g>0?"var(--ok,#2e9e5b)":g<0?"var(--bad,#d0455b)":"inherit";
  box.innerHTML=head+(when?`<p style="font-size:14px;margin:0 0 10px"><b>${esc(when)}</b></p>`:"")+(st>=32&&pickComps().every(p=>p.verdict==="NO")?`<p style="font-size:14px;margin:0 0 10px">${esc(it("rkNone"))}</p>`:"")+`<div class="shop">${pickComps().map(p=>{const f=bInfo(p.c);return `<div style="align-items:flex-start"><span class="act ${cls[p.verdict]}" style="min-width:62px">${esc(it(lab[p.verdict]))}</span><span class="tb t${esc(p.c.tier)}" style="width:30px;height:30px;font-size:15px">${p.c.tier==="Special"?"★":esc(p.c.tier)}</span><span><b>${esc(p.c.name)}</b>${f.pattern?` <span class="tag">${esc(f.pattern)}</span>`:""}<br>
    ${p.why.map(w=>`<span style="font-size:13px;color:${col(w.g)}">${w.g>0?"✓":w.g<0?"✗":"·"} ${esc(w.t)}</span>`).join("<br>")}
    ${p.conds.length?`<br><span class="mute" style="font-size:12px">${esc(it("rkCond"))}:</span><br>${p.conds.map(x=>`<span style="font-size:13px;color:${col(x.s===true?1:0)}">${x.s===true?"✓":x.s===false?"○":"?"} ${esc(x.x)}</span>`).join("<br>")}`:""}
    <span class="cp" style="margin-top:6px"><button class="chip" style="min-height:30px;font-size:12px" data-comp="${esc(p.c.id)}">${esc(it("pkOpen"))}</button><button class="chip${S.target===p.c.id?" on":""}" style="min-height:30px;font-size:12px" data-pin="${esc(p.c.id)}">${esc(it("pkPin"))}</button></span></span></div>`}).join("")}</div>${pickComps().some(p=>p.conds.length)?`<p class="mute" style="font-size:12px;margin:8px 0 0">${esc(it("rkLegend"))}</p>`:""}`;
}
function renderInstant(){
  try{renderPickComp()}catch(e){console.error(e)}
  const box=$("instant");if(!box||!D)return;
  if(!S.units.length&&!S.items.length&&!(S.shop||[]).length){box.innerHTML=`<p class="mute" style="margin:0">${esc(it("need"))}</p>`;return}
  const ts=instantTargets();const pinned=S.target&&compAny(S.target);const c=pinned||ts[0]?.c;if(!c){box.innerHTML="";return}
  const f=bInfo(c);const L=curLevel(f);const econ=instantEcon(c,L);const shop=instantShop(c,econ,L);const items=instantItems(c);const bd=instantBoard(c,L);
  const top=ts.slice(0,4);const maxS=top[0]?.score||1;const bc=bunnyOf(c);
  const actCls={LEVEL:"BUY",ROLL:"BUY",SLOW:"HOLD",SAVE:"SKIP"}[econ.action];const actTxt={LEVEL:it("level"),ROLL:it("roll"),SLOW:it("slow"),SAVE:it("save")}[econ.action];
  box.innerHTML=`<div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="mute" style="font-size:13px">${esc(it("target"))}${pinned?` · ${esc(it("pinned"))}`:""}</span><h2 style="font-size:24px;margin:2px 0 4px"><span class="tb t${esc(c.tier)}" style="width:30px;height:30px;font-size:15px;display:inline-grid;vertical-align:middle;margin-right:6px">${esc(c.tier)}</span>${esc(c.name)}</h2>
    <span class="mstat">${isMt(c)?`${esc(t("mavg"))} <b>${f.avg.toFixed(2)}</b> · top4 ${pc(f.top4)} · ${esc(f.levelling||"")}`:esc(f.pattern||"")}</span></div>
    <div class="row" style="gap:6px"><button class="btn sm" data-comp="${esc(c.id)}">${esc(t("open"))}</button>${pinned?`<button class="btn sm" data-unpin="1">${esc(it("unpin"))}</button>`:""}</div></div>
  <div class="cp" style="margin-top:8px">${top.map(x=>`<button class="chip${x.c===c?" on":""}" data-pin="${esc(x.c.id)}" title="${esc(it("pin"))}">${esc(x.c.tier)} · ${esc(x.c.name)}</button>`).join("")}</div>
  ${bc?`<div class="cp small" style="margin-top:4px"><span class="mute" style="font-size:12px">${esc(it("bunny"))}:</span>${compChip(bc.id,bc.name)}</div>`:""}
  ${isMt(c)&&lobbyActiveCount()?(()=>{const k=contestFor(c);return `<p style="margin:8px 0 0;font-size:14px"><span class="act ${k.who.length?k.who.length>1?"SKIP":"HOLD":"BUY"}" style="padding:3px 8px">${esc(k.who.length?k.who.length>1?lt("many",{n:k.who.length}):lt("one"):lt("open"))}</span> ${esc(lt("carry",{u:k.rp.carry||"?",s:k.rp.goal>=9?"3★":"2★",a:Math.round(k.pNow*100),b:Math.round(k.pOpen*100)}))}</p>`})():""}
  <h3>${esc(it("econ"))}</h3><div class="row" style="gap:10px"><span class="act ${actCls}" style="padding:4px 14px;flex:none;width:auto">${esc(actTxt)}</span><span style="font-size:14px">${S.stage?`${esc(it("stageL"))} ${esc(S.stage)} · `:""}${esc(it("curLvl"))} ${L}${econ.intTxt?` · ${esc(econ.intTxt)}`:""}</span></div>
  ${econ.lines.length?`<ul class="lines" style="margin-top:6px">${econ.lines.map(l=>`<li style="font-size:14px">${esc(l)}</li>`).join("")}</ul>`:""}
  <h3>${esc(it("shop"))}</h3>${shop?`<div class="shop">${shop.rows.map(r=>`<div><span class="act ${r.act}">${esc(it(r.act==="BUY"?"buy":r.act==="HOLD"?"hold":"skip"))}</span>${avatar(r.name,40)}<span><b>${esc(r.name)}</b> <span class="mute">${r.cost}g</span>${r.act==="BUY"?` <button class="chip" style="min-height:28px;font-size:12px" data-bought="${r.i}">${esc(it("bought"))}</button>`:""}<br><span class="mute" style="font-size:13px">${esc(r.why.join(" · "))}</span></span></div>`).join("")}</div><p class="mute" style="font-size:13px;margin:6px 0 0">${esc(it("spend"))} ${shop.spent}g${shop.left!==null?` · ${esc(it("left"))} ${shop.left}g`:""}</p>`:`<p class="mute" style="font-size:14px;margin:0">${esc(it("noshop"))}</p>`}
  <h3>${esc(it("items"))}</h3>${items?`${items.out.map(x=>`<div class="slam">${x.kind==="make"?x.from.map(i=>itemIcon(i,22)).join("")+"<span class='mute'>→</span>":""}${itemIcon(x.item,28)}<span><b>${esc(x.kind==="make"?it("make"):it("give"))} ${esc(x.item)}</b> ${esc(it("on"))} ${esc(x.unit)}</span></div>`).join("")}${items.any?`<div class="slam">${items.any.from.map(i=>itemIcon(i,22)).join("")}<span class='mute'>→</span>${itemIcon(items.any.item,28)}<span class="mute" style="font-size:14px">${esc(it("slamAny"))} ${esc(items.any.item)}</span></div>`:""}${items.keep.map(k=>`<div class="slam">${itemIcon(k.comp,22)}<span class="mute" style="font-size:14px">${k.item?`${esc(it("keep"))} ${esc(k.item)} (${esc(k.unit)}), ${esc(it("missing"))}: ${esc(k.miss)}`:esc(k.comp)}</span></div>`).join("")}`:`<p class="mute" style="font-size:14px;margin:0">${esc(it("noitems"))}</p>`}
  ${bd.board.length?`<h3>${esc(it("board"))} (${L})</h3>${boardSVG(bd.board,false,c.name,c)}`:""}
  ${bd.bench.length?`<p style="font-size:14px;margin:8px 0 0"><span class="mute">${esc(it("bench"))}:</span> ${bd.bench.map(n=>`${avatar(n,24)} ${esc(n)}`).join(" ")}</p>`:""}
  ${bd.nextAdd.length?`<h3>${esc(it("next",{L:L+1}))}</h3><div class="cp">${bd.nextAdd.map(n=>`<span class="chip">${avatar(n,22)}${esc(n)} <span class="mute">${costOf(n)||""}g</span></span>`).join("")}${bd.nextB?`<span class="mstat">MetaTFT: ${bd.nextB.win!=null?pc(bd.nextB.win)+" "+esc(t("rwr"))+" · ":""}${bd.nextB.avg.toFixed(2)} ${esc(t("mplace"))}</span>`:""}</div>${(bd.nextAlt||[]).length?`<div class="cp" style="margin-top:6px"><span class="mute" style="font-size:13px">${esc(it("alsoOpt"))}:</span>${bd.nextAlt.map(a=>`<span class="chip">${a.add.map(n=>avatar(n,20)+esc(n)).join(" + ")} <span class="mute">${a.avg.toFixed(2)}</span></span>`).join("")}</div>`:""}`:""}
  ${(()=>{const sp=sellPlan(c,L,econ,ts,bd.board.map(b=>b.name));if(!S.units.length)return "";const lab={SELL:["SKIP","slNow"],MAYBE:["HOLD","slMaybe"],KEEP:["BUY","slKeep"]};
    return `<h3>${esc(it("slH"))}</h3><p class="mute" style="font-size:13px;margin:0 0 6px">${esc(it("slSpace",{u:sp.used,m:sp.max,b:L}))} · ${esc(it("slHint"))}</p>${sp.rows.length?`<div class="shop">${sp.rows.map(r=>`<div><span class="act ${lab[r.act][0]}">${esc(it(lab[r.act][1]))}</span>${avatar(r.u.name,40)}<span><b>${esc(r.u.name)}</b> ${"★".repeat(r.u.stars||1)} <span class="mute">+${r.val}g</span> <button class="chip" style="min-height:28px;font-size:12px" data-sold="${esc(r.u.name)}">${esc(it("sold"))}</button><br><span class="mute" style="font-size:13px">${esc(r.why.join(" · "))}</span></span></div>`).join("")}</div>`:`<p class="mute" style="font-size:14px;margin:0">${esc(it("slNone"))}</p>`}`})()}`;
}

/* ---------- MetaTFT boards for every level, with options and substitutes ---------- */
function placeCells(f,units,L){
  const pos=f.pos||{},taken=new Set(),out=[];
  const top=u=>((pos[u]||[])[0]||[0,0])[1];
  for(const u of units.slice().sort((a,b)=>top(b)-top(a))){
    let cell=((pos[u]||[]).find(p=>!taken.has(p[0]))||[])[0];
    if(!cell){const pref=((pos[u]||[])[0]||[])[0]||((costOf(u)||1)>=4?4:25);const row=Math.floor((pref-1)/7);
      for(let d=0;d<7&&!cell;d++)for(const n of [pref+d,pref-d])if(n>=row*7+1&&n<=row*7+7&&!taken.has(n)){cell=n;break}
      for(let n=1;n<=28&&!cell;n++)if(!taken.has(n))cell=n}
    taken.add(cell);
    out.push({name:u,r:3-Math.floor((cell-1)/7),c:(cell-1)%7,stars:L&&L<7?1:(f.stars||{})[u]||1,items:L&&L<6?[]:((f.carries||[]).find(x=>x.unit===u)||{}).items||[]});
  }
  return out;
}
// per-level options; if MetaTFT details are missing for a comp, its final board becomes its one level (never a separate "final board")
function lvOf(f){if(f.lv&&Object.values(f.lv).some(l=>(l||[]).length))return f.lv;if(f._lvfb)return f._lvfb;const fl=(f.final_levels||[]).slice().sort((a,b)=>(b.share||0)-(a.share||0))[0];const L=fl?+fl.level:(/9/.test(f.levelling||"")?9:8);const fb={[L]:[{units:(f.units||[]).map(u=>u.name||u),avg:f.avg||0,count:f.games||0}]};try{Object.defineProperty(f,"_lvfb",{value:fb,enumerable:false})}catch{}return fb}
function lvLevels(f){const lv=lvOf(f);return Object.keys(lv).map(Number).filter(l=>(lv[l]||[]).length).sort((a,b)=>a-b)}
function bestOpt(f,L){const opts=lvOf(f)[L]||[];if(!opts.length)return null;const own=new Set(S.units.map(u=>norm(u.name)));let bi=0,bs=-1;opts.forEach((o,i)=>{const k=o.units.filter(u=>own.has(norm(u))).length-i*0.01;if(k>bs){bs=k;bi=i}});return {o:opts[bi],i:bi,opts}}
function lvBlock(c,L,oi){
  const f=c.mt;const lvs=lvLevels(f);if(!lvs.length)return "";
  if(!lvs.includes(+L)){const pl=curLevel(f);L=lvs.find(l=>l>=pl)||lvs[0]}L=+L;
  const opts=lvOf(f)[L];if(oi===undefined||oi===null)oi=(bestOpt(f,L)||{}).i||0;oi=Math.min(+oi||0,opts.length-1);const o=opts[oi];
  const pi=lvs.indexOf(L);const prev=pi>0?(bestOpt(f,lvs[pi-1])||{}).o:null;
  const add=prev?o.units.filter(u=>!prev.units.includes(u)):[],drop=prev?prev.units.filter(u=>!o.units.includes(u)):[];
  const stage=((f.levels||[]).find(x=>x.level===L)||{}).stage;
  const subs=o.units.map(u=>({u,alt:opts.map((x,i)=>({i,x})).filter(({x,i})=>i!==oi&&!x.units.includes(u)).map(({x,i})=>({i,rep:x.units.filter(v=>!o.units.includes(v)),avg:x.avg})).filter(a=>a.rep.length)})).filter(s=>s.alt.length);
  return `<div class="vtabs">${lvs.map(l=>`<button data-lvl="${l}" data-cid="${esc(c.id)}" class="${l===L?"on":""}">Lvl ${l}</button>`).join("")}</div>
  <div class="row" style="justify-content:space-between;margin-bottom:6px"><b>Lvl ${L}${stage?` · ${esc(stage)}`:""}</b><span class="mstat">${o.win!=null?`${pc(o.win)} ${esc(t("rwr"))} · `:""}<b>${o.avg.toFixed(2)}</b> ${esc(t("mplace"))} · ${o.count} ${esc(t("games"))}</span></div>
  ${opts.length>1?`<div class="vtabs">${opts.map((x,i)=>`<button data-lvl="${L}" data-opt="${i}" data-cid="${esc(c.id)}" class="${i===oi?"on":""}">${esc(it("opt"))} ${i+1} · ${x.avg.toFixed(2)}</button>`).join("")}</div>`:""}
  ${boardSVG(placeCells(f,o.units,L),false,c.name,c)}
  ${add.length||drop.length?`<div class="cp" style="margin-top:8px;font-size:13px"><span class="mute">${esc(it("vsPrev"))} ${lvs[pi-1]}:</span>${add.length?`<span class="tag ok">+ ${esc(add.join(", "))}</span>`:""}${drop.length?`<span class="tag">− ${esc(drop.join(", "))}</span>`:""}</div>`:""}
  ${subs.length?`<div style="margin-top:10px"><b style="font-size:14px">${esc(it("ifno"))}</b><ul class="lines" style="margin-top:4px">${subs.map(s=>`<li style="font-size:14px">${avatar(s.u,22)} <b>${esc(s.u)}</b> → ${s.alt.slice(0,3).map(a=>`<button class="chip" style="min-height:28px;font-size:12px" data-lvl="${L}" data-opt="${a.i}" data-cid="${esc(c.id)}">${a.rep.map(n=>avatar(n,18)+esc(n)).join(" + ")} <span class="mute">${a.avg.toFixed(2)}</span></button>`).join(" ")}</li>`).join("")}</ul></div>`:""}`;
}
function flexBlock(f){return (f.flex||[]).length?`<div class="sec"><h3>${esc(it("flexh"))}</h3><div class="cp">${f.flex.map(x=>`<span class="chip">${avatar(x.name,22)}${esc(x.name)} <span class="mute">${pc(x.share)}</span></span>`).join("")}</div>${Object.entries(f.core_share||{}).filter(([,v])=>v<0.75).length?`<p class="mute" style="font-size:13px;margin:6px 0 0">${esc(it("flexcore"))}: ${Object.entries(f.core_share).filter(([,v])=>v<0.75).map(([n,v])=>`${esc(n)} ${pc(v)}`).join(", ")}</p>`:""}</div>`:""}

/* ---------- leveling + roll calculator (Set 19 numbers, no AI) ---------- */
// XP to go from level L to L+1 (Set 19: 7->8 raised to 60 in 19.1, 8->9 and 9->10 = 68 since 18.2b)
const XPNEED={2:2,3:6,4:10,5:20,6:36,7:60,8:68,9:68};
// shop odds by level, 1..5 cost (Set 19)
const ODDS={1:[100,0,0,0,0],2:[100,0,0,0,0],3:[75,25,0,0,0],4:[55,30,15,0,0],5:[45,33,20,2,0],6:[30,40,25,5,0],7:[16,30,43,10,1],8:[15,20,32,30,3],9:[10,17,25,33,15],10:[5,10,20,40,25],11:[1,2,12,50,35]};
const POOL={1:[30,14],2:[25,13],3:[18,14],4:[10,13],5:[9,8]}; // copies of each champion, champions of that cost
const STD_PLAN=[[21,4],[25,5],[32,6],[41,7],[42,8],[52,9]];
const CT={sr:{h:"Leveling kalkulator",sub:"Računa zlato, XP i level runda po rundu (pravila Set 19: 4 zlata = 4 XP, +2 XP po rundi, interest 1 na 10 do 5, streak +1/+2/+3, pobeda +1).",stage:"Stage",level:"Level",xp:"XP sada",gold:"Zlato",streak:"Streak",streakHint:"+ pobede, − porazi",assume:"Sledeće runde",aWin:"pobeđujem",aLoss:"gubim",aMix:"pola-pola",plan:"Plan levela",std:"Standardno (4 na 2-1, 5 na 2-5, 6 na 3-2, 7 na 4-1, 8 na 4-2, 9 na 5-2)",round:"Runda",start:"Zlato na početku",act:"Šta radiš",after:"Posle",inc:"Prihod",buyxp:"kupi XP ×{n} ({g}g)",lvlup:"→ level {L}",miss:"fali {g}g za level {L}",none:"—",sum1:"Level {L} na {S}: ostaje ti {g}g",sum2:"Level {L} na {S}: fali ti {g}g",need:"Do levela {L}: treba {x} XP = {b} kupovina ({g}g), ili {r} rundi bez kupovine",rh:"Kalkulator rolanja",rsub:"Šansa da nađeš kopije jedinice za zlato koje rolaš (svaki rol 2g, 5 jedinica u šopu).",unit:"Jedinica",have:"Imam kopija",goal:"Cilj",others:"Kod drugih igrača",rgold:"Zlato za rolanje",atL:"Na levelu {L} ({r} rolova)",chance:"šansa da nađeš {k}+",exp:"u proseku ~{n} rolova",notPossible:"nema dovoljno kopija u pulu",lvlFirst:"Prvo level {L} ({g}g XP), pa rolaš ostatak",better:"bolje",oh:"Šanse u šopu po levelu (Set 19)",pool:"Pul",copiesEach:"kopija po jedinici",xph:"XP po levelu",star2:"2★ (3 kopije)",star3:"3★ (9 kopija)",perSlot:"po mestu u šopu",target:"Komp",autoPlan:"Po ciljanom kompu iz instant saveta",xpNext:"XP do sledećeg"},
en:{h:"Leveling calculator",sub:"Works out gold, XP and level round by round (Set 19 rules: 4 gold = 4 XP, +2 XP per round, interest 1 per 10 up to 5, streak +1/+2/+3, win +1).",stage:"Stage",level:"Level",xp:"Current XP",gold:"Gold",streak:"Streak",streakHint:"+ wins, − losses",assume:"Next rounds",aWin:"I win",aLoss:"I lose",aMix:"half and half",plan:"Level plan",std:"Standard (4 at 2-1, 5 at 2-5, 6 at 3-2, 7 at 4-1, 8 at 4-2, 9 at 5-2)",round:"Round",start:"Gold at start",act:"What you do",after:"After",inc:"Income",buyxp:"buy XP ×{n} ({g}g)",lvlup:"→ level {L}",miss:"{g}g short of level {L}",none:"—",sum1:"Level {L} at {S}: you keep {g}g",sum2:"Level {L} at {S}: you are {g}g short",need:"To level {L}: {x} XP = {b} buys ({g}g), or {r} rounds without buying",rh:"Roll calculator",rsub:"Chance to find copies of a unit with the gold you roll (2g per roll, 5 units per shop).",unit:"Unit",have:"Copies I have",goal:"Goal",others:"Held by other players",rgold:"Gold to roll",atL:"At level {L} ({r} rolls)",chance:"chance to find {k}+",exp:"about ~{n} rolls on average",notPossible:"not enough copies left in the pool",lvlFirst:"Level {L} first ({g}g XP), then roll the rest",better:"better",oh:"Shop odds by level (Set 19)",pool:"Pool",copiesEach:"copies per unit",xph:"XP per level",star2:"2★ (3 copies)",star3:"3★ (9 copies)",perSlot:"per shop slot",target:"Comp",autoPlan:"By the target comp from instant advice",xpNext:"XP to next"}};
const ct=(k,v)=>{let s=CT[S.lang][k]||k;for(const [a,b] of Object.entries(v||{}))s=s.split("{"+a+"}").join(b);return s};
const C=Object.assign({level:"",xp:"",streak:"0",assume:"mix",plan:"auto",unit:"",have:"1",goal:"3",others:"",rgold:"",rlevel:""},store.get("calc",{}));
const saveC=()=>store.set("calc",C);
const rName=n=>`${Math.floor(n/10)}-${n%10}`;
function nextRound(n){const s=Math.floor(n/10),r=n%10;if(s===1)return r<4?n+1:21;if(r===3)return n+2;if(r>=7)return (s+1)*10+1;return n+1}
const baseIncome=n=>({12:2,13:2,14:3,21:4}[n]??5);
const streakGold=k=>{k=Math.abs(k);return k>=6?3:k===5?2:k>=3?1:0};
function planFor(){
  if(C.plan!=="std"&&C.plan!=="auto"){const c=compAny(C.plan);if(c&&c.mt&&(c.mt.levels||[]).length)return c.mt.levels.map(l=>[stN(l.stage),l.level])}
  if(C.plan==="auto"){const tg=(S.target&&compAny(S.target))||(instantTargets()[0]||{}).c;if(tg&&tg.mt&&(tg.mt.levels||[]).length)return [[21,4],...tg.mt.levels.map(l=>[stN(l.stage),l.level])]}
  return STD_PLAN;
}
function simulate(){
  let n=stN(S.stage)||21;if(n%10===4&&n>20)n++;let L=parseInt(S.level)||curLevel();let X=parseInt(C.xp)||0;let G=parseInt(S.gold);if(isNaN(G))G=0;let st=parseInt(C.streak)||0;
  const plan=planFor().slice().sort((a,b)=>a[0]-b[0]);const rows=[];
  for(let i=0;i<16&&n<=65;i++){
    const start=G;let buys=0;let note="";
    const want=Math.max(0,...plan.filter(p=>p[0]<=n).map(p=>p[1]));
    while(L<Math.min(10,want)&&XPNEED[L]){const needXP=XPNEED[L]-X;const b=Math.ceil(needXP/4);if(G<b*4){note=ct("miss",{g:b*4-G,L:L+1});break}G-=b*4;buys+=b;X+=b*4;while(XPNEED[L]&&X>=XPNEED[L]){X-=XPNEED[L];L++}}
    rows.push({n,start,buys,L,X,G,note,want});
    // end of round -> next planning phase
    const res=C.assume==="win"?1:C.assume==="loss"?-1:(i%2?1:-1);
    st=res>0?(st>0?st+1:1):(st<0?st-1:-1);
    const nn=nextRound(n);const inc=baseIncome(nn)+Math.min(5,Math.floor(G/10))+streakGold(st)+(res>0?1:0);
    G+=inc;rows[rows.length-1].inc=inc;
    if(L>=2&&XPNEED[L]){X+=2;while(XPNEED[L]&&X>=XPNEED[L]){X-=XPNEED[L];L++}}
    n=nn;
  }
  return {rows,plan};
}
function binomAtLeast(trials,p,k){if(k<=0)return 1;if(p<=0)return 0;let q=1-p,term=Math.pow(q,trials),sum=0;for(let i=0;i<k;i++){sum+=term;term=term*(trials-i)/(i+1)*p/q}return Math.max(0,Math.min(1,1-sum))}
function rollChance(unit,L,gold,have,goal,others){
  const cost=costOf(unit)||1;const [copies,champs]=POOL[Math.min(5,cost)]||POOL[1];const left=copies-have-others;const need=goal-have;
  if(need<=0)return {p:1,rolls:0,need:0};if(left<need)return {p:0,rolls:Math.floor(gold/2),need,none:true};
  const tierLeft=Math.max(left,copies*champs-have-others);const pSlot=(ODDS[L]||ODDS[11])[Math.min(5,cost)-1]/100*left/tierLeft;
  const rolls=Math.max(0,Math.floor(gold/2));return {p:binomAtLeast(rolls*5,pSlot,need),rolls,need,pSlot,exp:pSlot>0?Math.ceil(need/(5*pSlot)):Infinity};
}
function renderCalc(){
  if(!$("calc-plan")||!D)return;
  const opts=[["auto",ct("autoPlan")],["std",ct("std")],...mtComps().map(c=>[c.id,`${c.tier} · ${c.name}${c.mt.levelling?" ("+c.mt.levelling+")":""}`])];
  $("c-plan").innerHTML=opts.map(([v,l])=>`<option value="${esc(v)}"${C.plan===v?" selected":""}>${esc(l)}</option>`).join("");
  const {rows,plan}=simulate();
  const L=parseInt(S.level)||curLevel();const X=parseInt(C.xp)||0;
  const needLines=[L+1,L+2].filter(l=>XPNEED[l-1]).map(T=>{let x=-X;for(let l=L;l<T;l++)x+=XPNEED[l]||0;return ct("need",{L:T,x,b:Math.ceil(x/4),g:Math.ceil(x/4)*4,r:Math.ceil(x/2)})});
  const goals=plan.filter(p=>p[0]>=(rows[0]?.n||0)).slice(0,3).map(p=>{const r=rows.find(x=>x.n>=p[0]);if(!r)return "";const ok=r.L>=p[1];const short=ok?0:(()=>{let x=-r.X;for(let l=r.L;l<p[1];l++)x+=XPNEED[l]||0;return Math.ceil(x/4)*4-r.G})();return `<li style="font-size:14px">${esc(ok?ct("sum1",{L:p[1],S:rName(p[0]),g:r.G}):ct("sum2",{L:p[1],S:rName(p[0]),g:short}))}</li>`}).join("");
  $("calc-plan").innerHTML=`<ul class="lines">${needLines.map(l=>`<li style="font-size:14px">${esc(l)}</li>`).join("")}${goals}</ul>
  <div class="ctable"><table><thead><tr><th>${esc(ct("round"))}</th><th>${esc(ct("start"))}</th><th>${esc(ct("act"))}</th><th>${esc(ct("after"))}</th><th>${esc(ct("inc"))}</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.buys?"buy":""}${r.note?" miss":""}"><td><b>${rName(r.n)}</b></td><td>${r.start}g</td><td>${r.buys?esc(ct("buyxp",{n:r.buys,g:r.buys*4})):""}${r.note?`<span class="err" style="font-weight:600">${esc(r.note)}</span>`:""}${!r.buys&&!r.note?esc(ct("none")):""}</td><td>Lvl ${r.L} · ${r.X}/${XPNEED[r.L]||"-"} XP · <b>${r.G}g</b></td><td>+${r.inc}g</td></tr>`).join("")}</tbody></table></div>`;
  // roll calculator
  const lvR=parseInt(C.rlevel||S.level)||curLevel();const gR=C.rgold!==""?parseInt(C.rgold):parseInt(S.gold)||0;const unit=C.unit||"";
  let rh="";
  if(unit&&unitOf(unit)){
    const have=parseInt(C.have)||0,goal=parseInt(C.goal)||3,others=C.others!==""&&C.others!==undefined?parseInt(C.others)||0:othersCopies(unit);if($("c-others"))$("c-others").placeholder=String(othersCopies(unit));
    const a=rollChance(unit,lvR,gR,have,goal,others);
    let xp=-0;let xpCost=0;if(XPNEED[lvR]){const xx=XPNEED[lvR]-(parseInt(C.xp)||0);xpCost=Math.ceil(Math.max(0,xx)/4)*4}
    const b=XPNEED[lvR]&&gR>xpCost?rollChance(unit,lvR+1,gR-xpCost,have,goal,others):null;
    const row=(r,title)=>`<div class="mnode"><b>${esc(title)}</b>${r.none?`<span class="err">${esc(ct("notPossible"))}</span>`:`<span style="font-size:22px;font-weight:800;color:${r.p>=.6?"var(--mint)":r.p<.3?"var(--warn)":"var(--ink)"}">${Math.round(r.p*100)}%</span><span class="mute" style="font-size:13px">${esc(ct("chance",{k:r.need}))}${isFinite(r.exp)?" · "+esc(ct("exp",{n:r.exp})):""} · ${(r.pSlot*100).toFixed(1)}% ${esc(ct("perSlot"))}</span>`}</div>`;
    rh=`<div class="cgrid">${row(a,ct("atL",{L:lvR,r:a.rolls}))}${b?row(b,ct("lvlFirst",{L:lvR+1,g:xpCost})+" · "+ct("atL",{L:lvR+1,r:b.rolls}))+"":""}</div>${b&&!a.none&&!b.none?`<p style="margin:8px 0 0;font-weight:600">${esc(b.p>a.p+0.02?ct("lvlFirst",{L:lvR+1,g:xpCost}):ct("atL",{L:lvR,r:a.rolls}))} — ${esc(ct("better"))}</p>`:""}`;
  }
  $("calc-roll").innerHTML=rh;
  $("calc-odds").innerHTML=`<div class="ctable"><table><thead><tr><th>Lvl</th>${[1,2,3,4,5].map(c=>`<th><span class="cdot" style="background:${CC[c]}"></span>${c}g</th>`).join("")}<th>${esc(ct("xpNext"))}</th></tr></thead><tbody>${Object.entries(ODDS).map(([l,o])=>`<tr class="${+l===lvR?"buy":""}"><td><b>${l}</b></td>${o.map(x=>`<td>${x}%</td>`).join("")}<td>${XPNEED[l]||"-"}</td></tr>`).join("")}</tbody></table></div><p class="mute" style="font-size:13px;margin:8px 0 0">${esc(ct("pool"))}: ${Object.entries(POOL).map(([c,[n,k]])=>`${c}g ${n} ${esc(ct("copiesEach"))} (${k})`).join(" · ")}</p>`;
}
function calcInit(){
  const bind=(id,key,isS)=>{const el=$(id);if(!el)return;el.value=(isS?S[key]:C[key])??"";el.oninput=el.onchange=e=>{if(isS){S[key]=e.target.value;save();const f=$("f-"+key);if(f)f.value=S[key]}else{C[key]=e.target.value;saveC()}renderCalc()}};
  bind("c-stage","stage",true);bind("c-gold","gold",true);bind("c-level","level",true);bind("c-xp","xp");bind("c-streak","streak");bind("c-assume","assume");bind("c-plan","plan");bind("c-unit","unit");bind("c-have","have");bind("c-goal","goal");bind("c-others","others");bind("c-rgold","rgold");bind("c-rlevel","rlevel");
}

function calcSync(){if(!$("c-stage"))return;$("c-stage").value=S.stage||"";$("c-gold").value=S.gold||"";$("c-level").value=S.level||"";if($("c-units-list")&&!$("c-units-list").children.length)$("c-units-list").innerHTML=[...new Set((CAT?.units||[]).filter(u=>u.code&&u.name).map(u=>u.name))].sort().map(n=>`<option value="${esc(n)}">`).join("")}
/* ---------- lobby scouting: who plays what, what is open (no AI) ---------- */
const LT={sr:{h:"Skautiranje lobija",sub:"Radi samo: kad TFT partija počne, instalirana aplikacija učita igrače iz League klijenta i njihove poslednje partije sa MetaTFT-a. Ručno možeš da izabereš komp ili klikneš jedinice (klik menja zvezdice, pa briše).",player:"Igrač",active:"bira se",pick:"izaberi",comp:"Komp",unknown:"— ne znam —",units:"Jedinice",clear:"Nova igra",q:"Traži šampiona…",oh:"Šta je otvoreno u ovom lobiju",osub:"MetaTFT jačina kompa + koliko igrača ga igra + šansa da nađeš carry kad drugi drže kopije.",open:"OTVORENO",one:"1 IGRAČ",many:"{n} IGRAČA",avoid:"izbegavaj",ok:"može",carry:"Carry {u} {s}: šansa {a}% (bez konkurencije {b}%)",who:"Igraju",cont:"Najtraženije jedinice",held:"drže {n} kopija",none:"Unesi bar jednog protivnika da vidiš šta je otvoreno.",note:"Šanse su za ~50g rolanja na levelu kompa. Kazna za konkurenciju je moja procena po tim šansama, ne MetaTFT podatak.",best:"Najbolje za tebe",yours:"tvoj ciljani komp",lobbyNote:"lobi"},
en:{h:"Lobby scouting",sub:"Works by itself: when a TFT game starts, the installed app loads the players from the League client and their recent games from MetaTFT. You can still pick a comp or click units by hand (a click changes stars, then removes).",player:"Player",active:"picking",pick:"pick",comp:"Comp",unknown:"— unknown —",units:"Units",clear:"New game",q:"Search champion…",oh:"What is open in this lobby",osub:"MetaTFT comp strength + how many players play it + chance to find your carry when others hold copies.",open:"OPEN",one:"1 PLAYER",many:"{n} PLAYERS",avoid:"avoid",ok:"playable",carry:"Carry {u} {s}: {a}% chance (uncontested {b}%)",who:"Played by",cont:"Most contested units",held:"held: {n} copies",none:"Add at least one opponent to see what is open.",note:"Chances assume ~50g of rolling at the comp's roll level. The contest penalty is my estimate from those chances, not MetaTFT data.",best:"Best for you",yours:"your target comp",lobbyNote:"lobby"}};
const lt=(k,v)=>{let s=LT[S.lang][k]||k;for(const [a,b] of Object.entries(v||{}))s=s.split("{"+a+"}").join(b);return s};
if(!Array.isArray(S.lobby)||S.lobby.length!==7)S.lobby=Array.from({length:7},()=>({comp:"",units:[]}));
S.lobbyActive=S.lobbyActive||0;
const starCopies=s=>s>=3?9:s===2?3:1;
function oppUnits(p){
  // explicit units, or units implied by the chosen comp (carries 2★, rest 1★), or expected units from match history
  if(p.units&&p.units.length)return p.units.map(u=>({name:u.name,copies:starCopies(u.stars||1)}));
  if(!p.comp&&(p.expUnits||[]).length)return p.expUnits;
  const c=p.comp&&compAny(p.comp);if(!c)return [];
  const carries=new Set((c.carries||[]).map(x=>norm(x.unit)));
  return c.units.map(u=>({name:u.name,copies:carries.has(norm(u.name))?3:1}));
}
function lobbyActiveCount(){return (S.lobby||[]).filter(p=>(p.units||[]).length||p.comp||(p.hist||[]).length).length}
function othersCopies(name){const k=norm(name);let n=0;for(const p of S.lobby||[])for(const u of oppUnits(p))if(norm(u.name)===k)n+=u.copies;return n}
function compRollPlan(c){
  const lv=String(c.mt?.levelling||c.style||"");const rr=lv.match(/lvl\s*(\d+)/i),fa=lv.match(/fast\s*(\d+)/i);
  const carry=(c.carries||[])[0]?.unit||c.units.slice().sort((a,b)=>(b.cost||0)-(a.cost||0))[0]?.name;
  const cost=costOf(carry)||3;const reroll=!!rr&&cost<=3;
  return {carry,level:rr?+rr[1]:fa?+fa[1]:8,goal:reroll?9:3,have:reroll?3:1};
}
function contestFor(c){
  const w={};let tot=0;const carries=new Set((c.carries||[]).map(x=>norm(x.unit)));
  for(const u of c.units){const k=norm(u.name);w[k]=(1+(u.cost||costOf(u.name))*.4)*(carries.has(k)?2:1);tot+=w[k]}
  const who=[];let wsum=0;(S.lobby||[]).forEach((p,i)=>{if(!(p.units||[]).length&&!p.comp&&(p.hist||[]).length){const h=p.hist.find(x=>x.id===c.id);if(h&&h.share>=0.2){who.push(i);wsum+=h.share}return}const us=oppUnits(p);if(!us.length)return;let s=0;for(const u of us)s+=w[norm(u.name)]||0;const same=p.comp===c.id;if(same||s/tot>=0.4||us.some(u=>carries.has(norm(u.name))&&u.copies>=3))who.push(i)});
  const rp=compRollPlan(c);const others=othersCopies(rp.carry);
  const a=rollChance(rp.carry,rp.level,50,rp.have,rp.goal,others),b=rollChance(rp.carry,rp.level,50,rp.have,rp.goal,0);
  const real=who.filter(i=>!((S.lobby[i].hist||[]).length&&!(S.lobby[i].units||[]).length&&!S.lobby[i].comp)).length;
  const penalty=(real+wsum)*0.25+Math.max(0,(b.p||0)-(a.p||0))*1.5;
  return {who,rp,others,pNow:a.p||0,pOpen:b.p||0,penalty};
}
function lobbyRanking(){
  const own=new Set(S.units.map(u=>norm(u.name)));
  return mtComps().map(c=>{const k=contestFor(c);const base=Math.max(0,4.65-c.mt.avg)*1.5;const fit=c.units.filter(u=>own.has(norm(u.name))).length/Math.max(1,c.units.length);return {c,k,score:base-k.penalty+fit*0.8,fit}}).sort((a,b)=>b.score-a.score);
}
function renderLobby(){
  if(!$("lob-players")||!D)return;lobbyAutoComps();
  const comps=mtComps();
  $("lob-players").innerHTML=S.lobby.map((p,i)=>`<div class="lrow${i===S.lobbyActive?" on":""}"><div class="row" style="gap:8px"><input class="search" data-lname="${i}" value="${esc(p.name||"")}" placeholder="${esc(lt("player"))} ${i+2}" style="flex:0 1 150px;min-height:36px;padding:4px 10px"><select class="search lsel" data-lcomp="${i}" style="min-height:36px;flex:1 1 160px"><option value="">${esc(lt("unknown"))}</option>${comps.map(c=>`<option value="${esc(c.id)}"${p.comp===c.id?" selected":""}>${esc(c.tier)} · ${esc(c.name)}</option>`).join("")}</select>${p.auto&&p.comp?`<i class="tag" title="${esc(p.stage||"")}" style="font-style:normal;flex:none">${esc(sc("auto"))}${p.stage?" · "+esc(p.stage):""}</i>`:""}<button class="chip${i===S.lobbyActive?" on":""}" data-lact="${i}">${esc(i===S.lobbyActive?lt("active"):lt("pick"))}</button></div>${(p.hist||[]).length||p.src==="hist"?`<div style="margin-top:6px;font-size:13px">${p.rank?`<span class="mute">${esc(p.rank)} · </span>`:""}<span class="mute">${esc(ht("games",{n:p.games||0}))}:</span> ${(p.hist||[]).length?p.hist.map(h=>`${compChip(h.id)}<span class="mute">${Math.round(h.share*100)}% · ${esc(ht("avgp"))} ${h.avg}</span>`).join(" "):esc(ht("noHist"))}${(p.carries||[]).length?`<div class="cp" style="margin-top:4px"><span class="mute">${esc(ht("carries"))}:</span>${p.carries.map(x=>`${avatar(x.name,22)}<span class="mute">${Math.round(x.share*100)}%</span>`).join("")}</div>`:""}</div>`:""}<div class="sel" style="margin:6px 0 0;min-height:0">${(p.units||[]).map((u,j)=>{const un=unitOf(u.name);return `<button class="ic unit" style="width:38px;height:38px;border-color:${CC[cc(un?un.cost:0)]};${un&&un.icon?`background-image:url('${esc(un.icon)}')`:""}" data-lunit="${i}:${j}" title="${esc(u.name)}"><b class="st">${"★".repeat(u.stars||1)}</b></button>`}).join("")}</div></div>`).join("");
  const q=($("lob-q").value||"").trim().toLowerCase();const seen=new Set();
  $("lob-units").innerHTML=(CAT?.units||[]).filter(u=>u.code&&u.name&&!seen.has(u.name)&&seen.add(u.name)&&(!q||u.name.toLowerCase().includes(q))).sort((a,b)=>a.cost-b.cost||a.name.localeCompare(b.name)).map(u=>`<button class="ic unit" data-ladd="${esc(u.name)}" title="${esc(u.name)}" style="border-color:${CC[cc(u.cost)]};${u.icon?`background-image:url('${esc(u.icon)}')`:""}"><span>${esc(u.name)}</span></button>`).join("");
  const out=$("lob-out");
  if(!lobbyActiveCount()){out.innerHTML=`<p class="mute">${esc(lt("none"))}</p>`;return}
  const rank=lobbyRanking();const tg=(S.target&&compAny(S.target))||(instantTargets()[0]||{}).c;
  const verdict=k=>k.who.length===0?`<span class="act BUY" style="padding:3px 8px">${esc(lt("open"))}</span>`:k.who.length===1?`<span class="act HOLD" style="padding:3px 8px">${esc(lt("one"))}</span>`:`<span class="act SKIP" style="padding:3px 8px;background:var(--warn);color:var(--bg)">${esc(lt("many",{n:k.who.length}))}</span>`;
  const row=({c,k})=>`<button class="lres" data-comp="${esc(c.id)}"><div class="row" style="justify-content:space-between;gap:8px"><span><span class="tb t${esc(c.tier)}" style="width:26px;height:26px;font-size:13px;display:inline-grid;vertical-align:middle;margin-right:6px">${esc(c.tier)}</span><b>${esc(c.name)}</b>${tg&&tg.id===c.id?` <span class="tag">${esc(lt("yours"))}</span>`:""}</span>${verdict(k)}</div>
    <span class="mstat">${esc(t("mavg"))} ${c.mt.avg.toFixed(2)} · ${esc(lt("carry",{u:k.rp.carry||"?",s:k.rp.goal>=9?"3★":"2★",a:Math.round(k.pNow*100),b:Math.round(k.pOpen*100)}))}</span>
    ${k.who.length?`<span class="mute" style="font-size:12px">${esc(lt("who"))}: ${k.who.map(i=>{const p=S.lobby[i]||{};const h=(p.hist||[]).find(x=>x.id===c.id);return (p.name||lt("player")+" "+(i+2))+(h&&!(p.units||[]).length&&!p.comp?` (${Math.round(h.share*100)}%)`:"")}).join(", ")}</span>`:""}</button>`;
  const contested={};for(const p of S.lobby)for(const u of oppUnits(p)){contested[u.name]=(contested[u.name]||0)+u.copies}
  const cl=Object.entries(contested).filter(([,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const mine=tg?rank.find(r=>r.c.id===tg.id):null;
  out.innerHTML=`${mine?`<h3>${esc(lt("yours"))}</h3>${row(mine)}`:""}<h3>${esc(lt("best"))}</h3><div style="display:grid;gap:8px">${rank.slice(0,10).map(row).join("")}</div>
  ${cl.length?`<h3>${esc(lt("cont"))}</h3><div class="cp">${cl.map(([n,k])=>`<span class="chip">${avatar(n,22)}${esc(n)} <span class="mute">${esc(lt("held",{n:k}))}</span></span>`).join("")}</div>`:""}
  <p class="mute" style="font-size:12px;margin:12px 0 0">${esc(lt("note"))}</p>`;
}
function lobbyText(){if(!lobbyActiveCount())return "";return "LOBBY SCOUTING (opponents): "+S.lobby.map((p,i)=>{const us=oppUnits(p);if(!us.length)return "";const c=p.comp&&compAny(p.comp);if(!(p.units||[]).length&&!c&&(p.hist||[]).length)return `${p.name}: recent games ${p.hist.map(h=>(compAny(h.id)||{}).name+" "+Math.round(h.share*100)+"%").join(", ")}`;return `${p.name||"player "+(i+2)}: ${c?c.name+" | ":""}${(p.units||[]).length?p.units.map(u=>u.name+" "+(u.stars||1)+"★").join(", "):""}`}).filter(Boolean).join("; ")}

/* ---------- automatic scouting: read opponent boards from screenshots, match their comp ---------- */
const SC={sr:{autoOn:"Auto skaut: UKLJUČEN",autoOff:"Auto skaut: isključen",autoHint:"Opciono: Alt+Shift+K ili nalepljen snimak (Ctrl+V) upisuje i trenutni board protivnika.",webHint:"U pregledaču: nalepi snimak boarda protivnika (Ctrl+V) dok si u ovom tabu i sam se upiše.",reading:"Čitam board…",noBoard:"Na snimku nije prepoznat board drugog igrača.",got:"Skautiran {p}: {c}",me:"Moje ime u igri (da ne skautira mene)",auto:"auto",scoutNow:"Skautiraj snimak",unknownComp:"komp nije jasan"},
en:{autoOn:"Auto scout: ON",autoOff:"Auto scout: off",autoHint:"Optional: Alt+Shift+K or a pasted screenshot (Ctrl+V) also fills in an opponent's current board.",webHint:"In the browser: paste a screenshot of an opponent's board (Ctrl+V) while on this tab and it fills in by itself.",reading:"Reading board…",noBoard:"No other player's board found in the screenshot.",got:"Scouted {p}: {c}",me:"My in-game name (so it does not scout me)",auto:"auto",scoutNow:"Scout screenshot",unknownComp:"comp unclear"}};
const sc=(k,v)=>{let s=SC[S.lang][k]||k;for(const [a,b] of Object.entries(v||{}))s=s.split("{"+a+"}").join(b);return s};
function playerComp(units){
  const us=(units||[]).map(u=>norm(u.name));if(us.length<2)return null;let best=null,bs=0;
  for(const c of mainComps()){const cu=new Set([...compUnitsAll(c)].map(norm));const k=us.filter(u=>cu.has(u)).length;const carry=(c.carries||[]).filter(x=>us.includes(norm(x.unit))).length;const s=k/us.length+carry*0.2+(isMt(c)?Math.max(0,4.6-c.mt.avg)*0.05:0);if(s>bs){bs=s;best=c}}
  return bs>=0.6?best:null;
}
function lobbyAutoComps(){let ch=false;for(const p of S.lobby){if((p.units||[]).length&&(!p.comp||p.auto)){const c=playerComp(p.units);const id=c?c.id:"";if(p.comp!==id){p.comp=id;p.auto=true;ch=true}}}if(ch)save();return ch}
let scouting=false;
async function scoutImage(blob,quiet){
  if(!blob||scouting)return null;const s=await ai();if(!s)return null;scouting=true;
  const stEl=$("scout-status");if(stEl&&!quiet)stEl.innerHTML=`<span class="spin"></span>${esc(sc("reading"))}`;
  const names=[...new Set((CAT?.units||[]).filter(u=>u.code&&u.name).map(u=>u.name))];
  const known=S.lobby.map(p=>p.name).filter(Boolean);
  const prompt=`This is a Teamfight Tactics screenshot. Task: scouting. Decide whether the board of ANOTHER player (not the viewer${S.myName?`, whose in-game name is "${S.myName}"`:""}) is visible: either the viewer is looking at that player's board, or a combat is shown where the enemy units stand on the upper half of the arena. Read that player's name from the screen (the name shown above or beside the board, the highlighted entry in the player list on the right, or the combat banner). Known player names in this lobby: ${known.join(", ")||"-"}; reuse the same spelling when it is the same player.
List only that player's units (their board, and their bench if visible) with star level. Leave out the viewer's own units.
Allowed unit names: ${names.join(", ")}.
Reply with JSON only: {"visible":true,"player":"","stage":"","units":[{"name":"","stars":1}]} or {"visible":false} if no other player's board is clearly visible.`;
  try{
    const ans=await s.json(prompt,{images:[blob],modelTier:"default"});
    if(!ans||!ans.visible){if(stEl&&!quiet)stEl.textContent=sc("noBoard");return null}
    const byN=Object.fromEntries(names.map(n=>[norm(n),n]));const seen=new Set();
    const units=(ans.units||[]).map(u=>({name:byN[norm(u.name)],stars:Math.min(3,Math.max(1,+u.stars||1))})).filter(u=>u.name&&!seen.has(u.name)&&seen.add(u.name));
    const pname=String(ans.player||"").trim().slice(0,40);
    if(units.length<2||(S.myName&&pname&&norm(pname)===norm(S.myName))){if(stEl&&!quiet)stEl.textContent=sc("noBoard");return null}
    let i=pname?S.lobby.findIndex(p=>p.name&&norm(p.name)===norm(pname)):-1;
    if(i<0)i=S.lobby.findIndex(p=>!(p.units||[]).length&&!p.comp&&!p.name);
    if(i<0){let old=0;S.lobby.forEach((p,j)=>{if((p.ts||0)<(S.lobby[old].ts||0))old=j});i=old}
    const p=S.lobby[i];p.name=pname||p.name||"";p.units=units;p.stage=ans.stage||S.stage||"";p.ts=Date.now();
    const c=playerComp(units);if(!p.comp||p.auto){p.comp=c?c.id:"";p.auto=true}
    save();renderLobby();renderInstant();
    const msg=sc("got",{p:p.name||lt("player")+" "+(i+2),c:c?c.name:sc("unknownComp")});if(stEl&&!quiet)stEl.textContent=msg;
    return {player:p.name,units,comp:c,msg};
  }catch(e){if(stEl&&!quiet)stEl.textContent=aiError(e);return null}
  finally{scouting=false}
}

/* ---------- lobby from the League client + MetaTFT match history (no screen capture) ---------- */
const HT={sr:{autoOn:"Auto lobi: UKLJUČEN",autoOff:"Auto lobi: isključen",hint:"Auto lobi (instalirana aplikacija): kad TFT partija počne, aplikacija iz Riot/TFT klijenta ili same igre na tvom računaru pročita ko je u lobiju, pa sa MetaTFT-a povuče poslednje partije svakog igrača i izračuna šta ko najčešće igra. Bez snimanja ekrana i bez AI-ja.",web:"U pregledaču ovo ne radi: pokreni instaliranu aplikaciju.",loading:"Učitavam lobi…",loaded:"Lobi učitan: {n} igrača",noGame:"Čekam da TFT partija počne…",noClient:"Riot/TFT klijent nije pronađen. Pokreni TFT pa pritisni Proveri sada (ili Dijagnostika i pošalji mi rezultat).",games:"poslednjih {n} partija",likely:"najčešće igra",carries:"carry",noHist:"nema partija u ovom setu",avgp:"pros."},
en:{autoOn:"Auto lobby: ON",autoOff:"Auto lobby: off",hint:"Auto lobby (installed app): when a TFT game starts, the app reads who is in the lobby from the Riot/TFT client or the game itself on your computer, pulls each player's recent games from MetaTFT and works out what each one plays most. No screen capture and no AI.",web:"This does not work in the browser: run the installed app.",loading:"Loading lobby…",loaded:"Lobby loaded: {n} players",noGame:"Waiting for a TFT game to start…",noClient:"No Riot/TFT client found. Start TFT and press Check now (or Diagnostics and send me the result).",games:"last {n} games",likely:"plays most",carries:"carry",noHist:"no games this set",avgp:"avg"}};
const ht=(k,v)=>{let s=HT[S.lang][k]||k;for(const [a,b] of Object.entries(v||{}))s=s.split("{"+a+"}").join(b);return s};
function apiToName(){const m={};for(const u of CAT?.units||[])if(u.api&&u.name)m[u.api.toLowerCase()]=u.name;return m}
// players: [{name, rank, matches:[{placement, units:[{character_id,tier,itemNames}]}]}]
let pendingLobby=null;
function setLobbyFromHistory(players){
  if(!CAT||!D){pendingLobby=players;return players.length}
  const A=apiToName();
  const list=players.slice(0,7).map(pl=>{
    const ms=(pl.matches||[]).slice(0,20);const cnt={},plc={},carry={},copies={};let n=0;
    for(const m of ms){
      const units=(m.units||[]).map(u=>({name:A[String(u.character_id||"").toLowerCase()],stars:u.tier||1,items:(u.itemNames||[]).length})).filter(u=>u.name);
      if(units.length<3)continue;n++;
      const c=playerComp(units);const id=c?c.id:"?";cnt[id]=(cnt[id]||0)+1;plc[id]=(plc[id]||0)+(m.placement||4.5);
      for(const u of units){copies[u.name]=(copies[u.name]||0)+starCopies(u.stars);if(u.items>=2)carry[u.name]=(carry[u.name]||0)+1}
    }
    const hist=Object.entries(cnt).filter(([id])=>id!=="?").map(([id,k])=>({id,share:Math.round(k/n*100)/100,games:k,avg:Math.round(plc[id]/k*10)/10})).sort((a,b)=>b.games-a.games).slice(0,4);
    const carries=Object.entries(carry).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([u,k])=>({name:u,share:Math.round(k/n*100)/100}));
    const expUnits=Object.entries(copies).map(([u,k])=>({name:u,copies:Math.round(k/n*0.5*10)/10})).filter(x=>x.copies>=0.5);
    return {name:pl.name||"",rank:pl.rank||"",hist,carries,expUnits,games:n,src:"hist",units:[],comp:"",auto:true,ts:Date.now()};
  });
  // keep anything scouted by hand for the same player
  for(const p of list){const old=S.lobby.find(o=>o.name&&norm(o.name)===norm(p.name));if(old&&(old.units||[]).length&&old.src!=="hist"){p.units=old.units;p.comp=old.comp}}
  while(list.length<7)list.push({comp:"",units:[]});
  S.lobby=list;S.lobbyActive=0;save();renderLobby();renderInstant();
  return list.filter(p=>p.name).length;
}

/* ---------- image ---------- */
function setImage(file){if(!file||!String(file.type).startsWith("image/"))return;img=file;$("shot").src=URL.createObjectURL(file);$("shot").classList.remove("hide");$("drop-empty").classList.add("hide");$("clearshot").classList.remove("hide");if(D)renderOpenState();ai()}
function clearImage(){img=null;$("shot").classList.add("hide");$("drop-empty").classList.remove("hide");$("clearshot").classList.add("hide");if(D)renderOpenState()}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("button,[data-comp]");if(!b)return;const d=b.dataset;
  if(d.tab){showTab(+d.tab);return}
  if(d.addUnit){if((S.addmode||"own")==="shop"){if(S.shop.length<5)S.shop.push(d.addUnit)}else if(!S.units.some(u=>u.name===d.addUnit))S.units.push({name:d.addUnit,stars:1,copies:1});save();renderPick();return}
  if(d.lact!==undefined){S.lobbyActive=+d.lact;save();renderLobby();return}
  if(d.ladd){const p=S.lobby[S.lobbyActive||0];if(p&&!p.units.some(u=>u.name===d.ladd))p.units.push({name:d.ladd,stars:1});save();renderLobby();renderInstant();return}
  if(d.lunit){const [i,j]=d.lunit.split(":").map(Number);const u=S.lobby[i]?.units[j];if(u){if((u.stars||1)>=3)S.lobby[i].units.splice(j,1);else u.stars=(u.stars||1)+1}save();renderLobby();renderInstant();return}
  if(d.addmode){S.addmode=d.addmode;save();texts();return}
  if(d.delshop!==undefined){S.shop.splice(+d.delshop,1);save();renderPick();return}
  if(d.bought!==undefined){const n=S.shop[+d.bought];if(n){S.shop.splice(+d.bought,1);const u=S.units.find(x=>x.name===n);if(u){u.copies=(u.copies||3**((u.stars||1)-1))+1;u.stars=u.copies>=9?3:u.copies>=3?2:1}else S.units.push({name:n,stars:1,copies:1});const g=parseInt(S.gold);if(!isNaN(g)){S.gold=String(Math.max(0,g-(costOf(n)||1)));$("f-gold").value=S.gold}}save();renderPick();return}
  if(d.sold){soldUnit(d.sold);return}
  if(d.pin){S.target=d.pin;save();renderInstant();return}
  if(d.unpin){S.target=null;save();renderInstant();return}
  if(d.selUnit!==undefined){const u=S.units[+d.selUnit];if(u){if((u.stars||1)>=3)S.units.splice(+d.selUnit,1);else{u.stars=(u.stars||1)+1;u.copies=3**(u.stars-1)}}save();renderPick();return}
  if(d.addItem){S.items.push(d.addItem);save();renderPick();return}
  if(d.delItem!==undefined){S.items.splice(+d.delItem,1);save();renderPick();return}
  if(d.addAug){if(!S.augs.includes(d.addAug))S.augs.push(d.addAug);$("q-augs").value="";save();renderPick();return}
  if(d.delAug!==undefined){S.augs.splice(+d.delAug,1);save();renderPick();return}
  if(d.lvl){const c=compAny(d.cid);const host=b.closest(".lvh");if(c&&host)host.innerHTML=lvBlock(c,+d.lvl,d.opt!==undefined?+d.opt:null);return}
  if(d.variant){const c=compAny(d.cid);const host=b.closest(".bbh");if(c&&host)host.innerHTML=boardBlock(c,+d.variant);return}
  if(d.code){navigator.clipboard?.writeText(d.code).then(()=>{b.textContent=t("copied")}).catch(()=>{b.textContent=d.code});return}
  if(d.mtstart){S.path=[d.mtstart];save();renderPath();if(b.closest(".dlg"))$("dlg").classList.add("hide");if(S.tab!==1)showTab(1);$("mt-card").scrollIntoView({behavior:"smooth",block:"start"});return}
  if(d.mtnext){const p=(S.path||[]).filter(mtNode);const i=p.findIndex(x=>mtStage(x)>=mtStage(d.mtnext));S.path=[...(i>=0?p.slice(0,i):p),d.mtnext];save();renderPath();return}
  if(d.estage){S.estage=+d.estage;save();renderMtLists();return}
  if(d.mtback){S.path=(S.path||[]).slice(0,-1);save();renderPath();return}
  if(d.opener!==undefined){openOpener(+d.opener);return}
  if(d.comp){openComp(d.comp);return}
  if(b.id==="dlg-x"){$("dlg").classList.add("hide");return}
});
$("dlg").addEventListener("click",e=>{if(e.target.id==="dlg")$("dlg").classList.add("hide")});
addEventListener("keydown",e=>{if(e.key==="Escape")$("dlg").classList.add("hide")});
$("lang-sr").onclick=()=>{S.lang="sr";save();refresh()};$("lang-en").onclick=()=>{S.lang="en";save();refresh()};
["units","items","augs"].forEach(k=>{$("q-"+k).oninput=renderPick;$("clr-"+k).onclick=()=>{S[k]=[];save();renderPick()}});
[["f-stage","stage"],["f-gold","gold"],["f-level","level"],["f-hp","hp"]].forEach(([id,k])=>{$(id).value=S[k]||"";$(id).oninput=e=>{S[k]=e.target.value;save();if(D){renderInstant();renderPath();renderMtLists()}}});
document.addEventListener("input",e=>{const el=e.target;if(el.dataset&&el.dataset.lname!==undefined){const p=S.lobby[+el.dataset.lname];if(p){p.name=el.value;save()}}else if(el.id==="l-me"){S.myName=el.value;save()}});
document.addEventListener("change",e=>{const el=e.target;if(el.dataset&&el.dataset.lcomp!==undefined){S.lobby[+el.dataset.lcomp].auto=false;S.lobby[+el.dataset.lcomp].comp=el.value;S.lobbyActive=+el.dataset.lcomp;save();renderLobby();renderInstant()}});
$("scout-now").onclick=()=>{if(img)scoutImage(img)};
$("lob-clear").onclick=()=>{S.lobby=Array.from({length:7},()=>({comp:"",units:[]}));S.lobbyActive=0;save();renderLobby();renderInstant()};$("lob-q").oninput=()=>renderLobby();
$("newround").onclick=()=>{S.shop=[];save();renderPick()};
$("q-units").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const b=$("ch-units").querySelector("[data-add-unit]");if(b){b.click();$("q-units").value="";renderPick()}}});
$("q-comps").oninput=renderTiers;$("ask-coach").onclick=askCoach;$("ask-plan").onclick=askPlan;$("chat-form").onsubmit=sendChat;
$("chat-in").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("chat-form").requestSubmit()}});
$("ask-open").onclick=askOpener;$("q-tips").oninput=renderTips;$("q-bcomps").oninput=renderBunnyTiers;
$("chat-clear").onclick=()=>{S.chat=[];save();renderChat()};
$("file").onchange=e=>setImage(e.target.files[0]);$("clearshot").onclick=clearImage;
addEventListener("paste",e=>{const f=[...(e.clipboardData?.items||[])].find(i=>i.type.startsWith("image/"));if(f){const file=f.getAsFile();if(S.tab===4){scoutImage(file);return}setImage(file);if(S.tab!==1)showTab(0)}});
const dz=$("drop");dz.ondragover=e=>{e.preventDefault();dz.classList.add("on")};dz.ondragleave=()=>dz.classList.remove("on");dz.ondrop=e=>{e.preventDefault();dz.classList.remove("on");setImage(e.dataTransfer.files[0])};

function refresh(){texts();if(!D||!CAT)return;if(pendingLobby){const pl=pendingLobby;pendingLobby=null;setLobbyFromHistory(pl)}renderPick();renderTiers();renderPlanSelect();renderChat();renderOpeners();renderBunnyTiers();renderInstant();calcSync();renderCalc();renderLobby();if(advice)renderAdvice();if(plan)renderPlan();if(openAdvice)renderOpenAdvice();
  $("srcline").textContent=`${MT()?`MetaTFT (Platinum+) · ${t("upd")} ${String(MT().fetched||"").replace("T"," ").slice(0,16)} · `:""}BunnyMuffins · ${D.meta.title}`}
function setData(d){if(d)d.metatft=null;D=d;refresh()}
showTab(S.tab||0);
const getJSON=u=>fetch(u,{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error(u+" HTTP "+r.status);return r.json()});
calcInit();
const ready=Promise.all([getJSON("data.json"),getJSON("catalog.json")]).then(([d,c])=>{buildCatalog(c);S.lobby=Array.from({length:7},()=>({comp:"",units:[]}));if(/^mt-/.test(S.target||""))S.target=null;if(d)d.metatft=null;D=d;refresh();return d}).catch(e=>{$("srcline").textContent="Load error: "+e.message});
ai();
/* ---------- live game state (the shop read from the screen) ---------- */
const LIVE={src:"",at:0,note:""};let liveT=null;
const LT2={sr:{ow:"Uživo iz igre (Overwolf): šop, board, klupa, zlato i level se ažuriraju sami.",scr:"Uživo: šop se čita sa ekrana; kupljene jedinice se dodaju same (prodaju obriši klikom).",ago:"pre {s} s"},en:{ow:"Live from the game (Overwolf): shop, board, bench, gold and level update by themselves.",scr:"Live: the shop is read from the screen; bought units are added by themselves (remove sold ones with a click).",ago:"{s}s ago"}};
function renderLive(){const el=$("live-status");if(!el)return;if(!LIVE.src){el.classList.add("hide");return}const L=LT2[S.lang]||LT2.sr;el.classList.remove("hide");el.textContent="● "+(LIVE.src==="overwolf"?L.ow:L.scr)+(LIVE.note?" "+LIVE.note:"")}
function setLive(st,src){
  if(!CAT||!st)return;if(src)LIVE.src=src;LIVE.at=Date.now();
  if(Array.isArray(st.shop))S.shop=st.shop.map(n=>n&&!/^sold$/i.test(String(n))?(unitApi(n)||{}).name:null).filter(Boolean).slice(0,5);
  if(Array.isArray(st.units)){
    const m=new Map();
    for(const u of st.units){const x=unitApi(u&&u.name);if(!x||!x.cost)continue;const lv=Math.max(1,Math.min(3,+u.stars||1));const cur=m.get(x.name)||{name:x.name,stars:0,copies:0};cur.stars=Math.max(cur.stars,lv);cur.copies+=3**(lv-1);m.set(x.name,cur)}
    S.units=[...m.values()];
    const its=[];for(const u of st.units)for(const i of (u&&u.items)||[]){const x=itemApi(i);if(x)its.push(x.name)}
    for(const i of st.benchItems||[]){const x=itemApi(i&&i.name||i);if(x)for(let k=0;k<Math.min(9,+(i&&i.count)||1);k++)its.push(x.name)}
    S.items=its;
  }
  for(const k of ["gold","level","stage","hp"])if(st[k]!=null&&st[k]!==""){S[k]=String(st[k]);const el=$("f-"+k);if(el&&document.activeElement!==el)el.value=S[k]}
  clearTimeout(liveT);liveT=setTimeout(()=>{save();renderPick();renderLive()},120);
}
function liveBought(names){let ch=false;for(const n of names||[]){const x=unitApi(n);if(!x||!x.cost)continue;ch=true;const u=S.units.find(v=>v.name===x.name);if(u){u.copies=(u.copies||3**((u.stars||1)-1))+1;u.stars=u.copies>=9?3:u.copies>=3?2:1}else S.units.push({name:x.name,stars:1,copies:1});const g=parseInt(S.gold);if(!isNaN(g)){S.gold=String(Math.max(0,g-(x.cost||1)));const el=$("f-gold");if(el)el.value=S.gold}}if(ch){save();renderPick()}}
function liveOff(){LIVE.src="";renderLive()}
function unitNames(){return (CAT?.units||[]).filter(u=>u.cost&&u.cost<=7).map(u=>u.name)}
window.TBC={setLive,liveBought,liveOff,unitApi,itemApi,unitNames,setLiveNote:n=>{LIVE.note=n||"";renderLive()},ready,t,esc,getData:()=>D,setData,setImage,askCoach,askOpener,getAdvice:()=>advice,getOpenAdvice:()=>openAdvice,getTab:()=>S.tab,ai,showTab,refreshTexts:texts,itemOf,compAny,scoutImage,scText:sc,htText:ht,setLobbyFromHistory,setMyName:n=>{if(!S.myName){S.myName=n;save();texts()}},itemNames:()=>ITEMS.filter(i=>i.kind!=="component").map(i=>i.name)};
}
