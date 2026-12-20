// Desktop mode for TFT Bunny Coach (only in the installed app window):
// - Alt+Shift+S: screenshot of the game monitor -> coach analysis (+ notification)
// - Alt+Shift+H: show / hide the window
// - mini always-on-top window
// - refreshes BunnyMuffins data itself (curl + parse.js), reads new boards with the AI
{
const $=i=>document.getElementById(i);
const store={get(k,d){try{const v=localStorage.getItem("tbc-"+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem("tbc-"+k,JSON.stringify(v))}catch{}}};
const L={sr:{nready:"Alt+Shift+K proveri lobi · Alt+Shift+H sakrij/prikaži prozor · Mini prozor je uvek iznad igre (TFT stavi na Borderless/Windowed).",setup:"Uključi snimanje ekrana i prečice",ready:"Desktop režim: Alt+Shift+S snima igru i daje savet, Alt+Shift+K skautira protivnika, Alt+Shift+H sakriva ili prikazuje prozor.",need:"Desktop režim: dozvoli pristup da bi radile prečice, snimanje ekrana i osvežavanje podataka.",refresh:"Osveži podatke (MetaTFT + BunnyMuffins)",refreshing:"Osvežavam podatke…",refreshed:"Podaci osveženi",boards:"čitam nove table",meta:"MetaTFT statistika",failed:"Osvežavanje nije uspelo",capturing:"Snimam ekran…",capfail:"Snimanje ekrana nije uspelo",consent:"Prvo jednom klikni „Šta da radim sad?“ i dozvoli AI, pa će prečica raditi.",denied:"Neka dozvola je odbijena. Klikni da je promeniš.",manage:"Dozvole",webonly:"Prečice, mini prozor i samostalno osvežavanje rade kad aplikaciju instaliraš iz Claude desktop aplikacije."},
en:{nready:"Alt+Shift+K check lobby · Alt+Shift+H hide/show window · The mini window stays above the game (set TFT to Borderless/Windowed).",setup:"Turn on screen capture and shortcuts",ready:"Desktop mode: Alt+Shift+S captures the game and gives advice, Alt+Shift+K scouts the opponent, Alt+Shift+H hides or shows the window.",need:"Desktop mode: allow access so shortcuts, screen capture and data refresh work.",refresh:"Refresh data (MetaTFT + BunnyMuffins)",refreshing:"Refreshing data…",refreshed:"Data refreshed",boards:"reading new boards",meta:"MetaTFT stats",failed:"Refresh failed",capturing:"Capturing screen…",capfail:"Screen capture failed",consent:"Click “What should I do now?” once and allow the AI first, then the shortcut works.",denied:"A permission was declined. Click to change it.",manage:"Permissions",webonly:"Shortcuts, the mini window and self-refresh work when you install the app from the Claude desktop app."}};
const lang=()=>store.get("state",{}).lang||"sr";
const l=k=>L[lang()][k];
const PS=`param([int]$i=0,[string]$out)
Add-Type -AssemblyName System.Windows.Forms,System.Drawing
Add-Type -TypeDefinition 'using System;using System.Runtime.InteropServices;public class TbcDpi{[DllImport("user32.dll")]public static extern bool SetProcessDPIAware();}'
[TbcDpi]::SetProcessDPIAware() | Out-Null
$s=@([System.Windows.Forms.Screen]::AllScreens | Sort-Object {-not $_.Primary})
if($i -ge $s.Count){$i=0}
$b=$s[$i].Bounds
$bmp=New-Object System.Drawing.Bitmap $b.Width,$b.Height
$g=[System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($b.X,$b.Y,0,0,$bmp.Size)
$bmp.Save($out,[System.Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose();$bmp.Dispose()
Write-Output ("{0}x{1} of {2}" -f $b.Width,$b.Height,$s.Count)`;

function drawIcon(){
  const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");
  g.fillStyle="#d4337f";g.beginPath();g.roundRect(8,8,240,240,56);g.fill();
  const hx=(x,y,r)=>{g.beginPath();for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-30);g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath()};
  g.fillStyle="#fff";hx(128,118,78);g.fill();g.fillStyle="#d4337f";g.font="800 64px Lexend,Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("TFT",128,120);
  g.fillStyle="#fff";g.font="700 30px Lexend,Arial,sans-serif";g.fillText("COACH",128,222);
  return c.toDataURL("image/png");
}
async function downscale(blob,maxW=1600){
  try{const bm=await createImageBitmap(blob);const k=Math.min(1,maxW/bm.width);const c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b||blob),"image/jpeg",.86))}catch{return blob}
}

async function start(){
  const desk=await window.claude?.use?.("desktop").catch(()=>null);
  const inst=$("install");
  const texts=()=>{};
  if(!desk?.fs){
    // Browser / panel: offer install or open
    const offer=async st=>{
      if(st==="opened"||st==="cancelled")return;
      const open=st==="installed"&&desk?.install?.open;
      if(open||st==="available"){inst.classList.remove("hide");inst.textContent=window.TBC.t(open?"openapp":"install");inst.onclick=()=>desk.install[open?"open":"request"]().then(offer,()=>{})}
    };
    try{offer(await desk?.install?.state())}catch{}
    document.addEventListener("tbc:texts",()=>{if(!inst.classList.contains("hide")&&desk?.install)desk.install.state().then(s=>inst.textContent=window.TBC.t(s==="installed"?"openapp":"install")).catch(()=>{})});
    return;
  }
  // ---- installed app ----
  desk.app.dock.setIcon(drawIcon()).catch(()=>{});
  const mode=store.get("mode","full");
  const OPTS={full:{width:1240,height:900,minWidth:420,minHeight:500},mini:{frame:false,alwaysOnTop:true,width:470,height:780,minWidth:360,minHeight:400,dragHeight:0}};
  desk.window.setOptions(OPTS[mode]).catch(()=>{if(mode==="mini"){store.set("mode","full")}});
  if(mode==="mini")document.body.classList.add("mini");
  const mini=$("mini");mini.classList.remove("hide");
  const setMiniText=()=>{mini.textContent=window.TBC.t(mode==="mini"?"full":"mini")};setMiniText();
  mini.onclick=async()=>{
    const next=mode==="mini"?"full":"mini";
    if(next==="mini"){const st=await desk.permissions.request(["overlay"]).catch(()=>({}));if(st.overlay!=="granted")return}
    store.set("mode",next);
    try{await desk.window.setOptions(OPTS[next]);if(next==="mini")desk.window.place({anchor:"top_right",margin:12}).catch(()=>{});location.reload()}catch{store.set("mode",mode)}
  };
  const banner=$("desk"),btext=$("desk-text"),bsetup=$("desk-setup"),brefresh=$("desk-refresh"),mon=$("monitor");
  banner.classList.remove("hide");$("capture").classList.remove("hide");$("capture2").classList.remove("hide");
  mon.value=String(store.get("monitor",0));mon.onchange=()=>store.set("monitor",+mon.value);
  let perms={};
  const can=p=>perms[p]==="granted";
  const paint=()=>{
    const ok=can("full-access")&&can("shortcuts");
    btext.textContent=ok?l(window.TBC_NATIVE?"nready":"ready"):(Object.values(perms).includes("denied")?l("denied"):l("need"));
    bsetup.textContent=ok?l("manage"):l("setup");bsetup.classList.toggle("go",!ok);
    brefresh.textContent=l("refresh");brefresh.classList.toggle("hide",!can("full-access"));
    setMiniText();
  };
  document.addEventListener("tbc:texts",paint);
  const refreshPerms=async()=>{perms=await desk.permissions.state().catch(()=>({}));paint()};
  await refreshPerms();
  bsetup.onclick=async()=>{
    if(can("full-access")&&can("shortcuts")){await desk.permissions.manage().catch(()=>{});await refreshPerms();return}
    if(Object.values(perms).includes("denied")){await desk.permissions.manage().catch(()=>{})}
    else perms=await desk.permissions.request(["full-access","shortcuts","notifications"]).catch(()=>perms);
    await refreshPerms();if(can("shortcuts"))registerKeys();if(can("full-access"))loadSaved();
  };

  // ---- paths ----
  let home="",tmp="";
  const paths=async()=>{if(!home){home=await desk.os.homedir();tmp=await desk.os.tmpdir()}return{dir:home+"\\TFT-Bunny-Coach",tmp}};
  const exec=(cmd,timeout=60000)=>desk.childProcess.exec(cmd,{timeout});

  // ---- capture ----
  let busy=false;
  async function capture(){
    if(busy)return;busy=true;const st=$("coach-status");
    try{
      if(!can("full-access")){bsetup.click();return}
      st.textContent=l("capturing");
      const {tmp}=await paths();const ps=tmp+"\\tbc-shot.ps1",jpg=tmp+"\\tbc-shot.jpg";
      await desk.fs.writeFile(ps,PS,"utf8");
      const hideWin=store.get("mode","full")==="mini"&&store.get("hideOnCapture",false);
      if(hideWin){await desk.window.hide().catch(()=>{});await new Promise(r=>setTimeout(r,250))}
      const r=await exec(`powershell -NoProfile -ExecutionPolicy Bypass -File "${ps}" -i ${+mon.value||0} -out "${jpg}"`,30000);
      if(hideWin)desk.window.show().catch(()=>{});
      if(r.code!==0)throw new Error((r.stderr||r.stdout||"").slice(0,200));
      const bytes=await desk.fs.readFile(jpg);
      const blob=await downscale(new Blob([bytes],{type:"image/jpeg"}));
      const opener=window.TBC.getTab()===1;if(opener)$("open-status").textContent=l("capturing");
      if(!opener)window.TBC.showTab(0);window.TBC.setImage(new File([blob],"tft.jpg",{type:"image/jpeg"}));
      if(opener){
        const oa=await window.TBC.askOpener();st.textContent="";
        if(!oa&&/AI|dozvol|allow/i.test($("open-out").textContent))$("open-status").textContent=l("consent");
        if(oa&&can("notifications")){const body=[oa.opener,oa.streak,(oa.hold||[]).length?("HOLD: "+oa.hold.map(x=>x.name).join(", ")):"",oa.summary||""].filter(Boolean).join(" · ").slice(0,300);desk.notification.show({body}).catch(()=>{})}
        return;
      }
      const adv=await window.TBC.askCoach();
      if(!adv&&/AI|dozvol|allow/i.test($("coach-out").textContent))st.textContent=l("consent");
      if(adv&&can("notifications")){
        const c=window.TBC.compAny(adv.target_comp_id);
        const buys=(adv.shop||[]).filter(x=>String(x.action).toUpperCase()==="BUY").map(x=>x.name).join(", ");
        const body=[c?c.name:"",adv.econ?.action,buys?("BUY: "+buys):"",adv.summary||""].filter(Boolean).join(" · ").slice(0,300);
        desk.notification.show({body}).catch(()=>{});
      }
    }catch(e){st.textContent=l("capfail")+": "+(e.message||e)}
    finally{busy=false}
  }
  $("capture").onclick=capture;$("capture2").onclick=capture;
  let keys=false;
  // ---- auto scout: screenshot every ~25 s while TFT runs, AI reads the opponent board ----
  async function grab(){
    const {tmp}=await paths();const ps=tmp+"\\tbc-shot.ps1",jpg=tmp+"\\tbc-scout.jpg";
    await desk.fs.writeFile(ps,PS,"utf8");
    const r=await exec(`powershell -NoProfile -ExecutionPolicy Bypass -File "${ps}" -i ${+mon.value||0} -out "${jpg}"`,30000);
    if(r.code!==0)throw new Error((r.stderr||r.stdout||"").slice(0,200));
    return downscale(new Blob([await desk.fs.readFile(jpg)],{type:"image/jpeg"}),1400);
  }
  async function sig(blob){try{const bm=await createImageBitmap(blob);const c=document.createElement("canvas");c.width=32;c.height=18;const x=c.getContext("2d");x.drawImage(bm,0,0,32,18);return Array.from(x.getImageData(0,0,32,18).data).filter((_,i)=>i%4===1)}catch{return null}}
  let scoutBusy=false;
  async function scoutNow(){
    if(scoutBusy||!can("full-access"))return;scoutBusy=true;
    try{const r=await window.TBC.scoutImage(await grab(),false);if(r&&can("notifications"))desk.notification.show({body:r.msg.slice(0,200)}).catch(()=>{})}catch(e){}finally{scoutBusy=false}
  }
  // ---- auto lobby: League client (who is in the game) + MetaTFT match history; no screen capture ----
  const TFT_SET="TFTSet19";
  // Finds every local Riot API it can: League client UX, the standalone TFT client, and lockfiles near any Riot/TFT install.
  const LCU_PS=`$out=@()
$procs=@(Get-CimInstance Win32_Process | Where-Object { $_.Name -match 'tft|riot|league' })
foreach($p in $procs){ $c=[string]$p.CommandLine; $port=[regex]::Match($c,'--app-port=(\\d+)').Groups[1].Value; $tok=[regex]::Match($c,'--remoting-auth-token=([^" ]+)').Groups[1].Value; if($port -and $tok){ $out+="$port $tok $($p.Name)" } }
$lf=@("$env:LOCALAPPDATA\\Riot Games\\Riot Client\\Config\\lockfile")
foreach($p in $procs){ if($p.ExecutablePath){ $d=Split-Path $p.ExecutablePath; for($i=0;$i -lt 6;$i++){ if($d){ $lf+=Join-Path $d 'lockfile'; $d=Split-Path $d } } } }
foreach($f in ($lf | Select-Object -Unique)){ if(Test-Path $f){ try{ $s=(Get-Content $f -Raw -ErrorAction Stop).Split(':'); if($s.Count -ge 4){ $out+="$($s[2]) $($s[3]) lockfile:$($s[0])" } }catch{} } }
$out | Select-Object -Unique | ForEach-Object { Write-Output $_ }`;
  let lcuCache=null;
  async function lcuAll(){
    const {tmp}=await paths();const f=tmp+"\\tbc-lcu.ps1";await desk.fs.writeFile(f,LCU_PS,"utf8");
    const r=await exec(`powershell -NoProfile -ExecutionPolicy Bypass -File "${f}"`,25000);
    return String(r.stdout||"").split(/\r?\n/).map(l=>l.trim().match(/^(\d+)\s+(\S+)\s*(.*)$/)).filter(Boolean).map(m=>({port:m[1],token:m[2],src:m[3]}));
  }
  // returns {game: client with /lol-gameflow (or null), riot: Riot Client API (or null), found:[sources]}
  async function lcuAuth(){
    const all=await lcuAll();const res={game:null,riot:null,found:all.map(c=>c.src)};
    if(lcuCache&&all.some(c=>c.port===lcuCache.port&&c.token===lcuCache.token))res.game=lcuCache;
    for(const c of all){
      if(!res.game){const s=await lcuGet(c,"/lol-gameflow/v1/gameflow-phase");if(typeof s==="string"){res.game=c;lcuCache=c}}
      if(!res.riot){const rl=await lcuGet(c,"/riotclient/region-locale");if(rl&&rl.region)res.riot={...c,region:rl.region}}
    }
    return res;
  }
  const PLAT={EUNE:"EUN1",EUW:"EUW1",NA:"NA1",BR:"BR1",LAN:"LA1",LAS:"LA2",OCE:"OC1",OC1:"OC1",TR:"TR1",RU:"RU",JP:"JP1",KR:"KR",ME:"ME1",SG:"SG2",PH:"PH2",TH:"TH2",TW:"TW2",VN:"VN2",PBE:"PBE1"};
  async function lcuGet(c,path){const r=await exec(`curl.exe -s -k --max-time 8 -u "riot:${c.token}" "https://127.0.0.1:${c.port}${path}"`,15000);try{return JSON.parse(r.stdout)}catch{return null}}
  async function liveList(){const r=await exec(`curl.exe -s -k --max-time 4 "https://127.0.0.1:2999/liveclientdata/playerlist"`,8000).catch(()=>null);try{return JSON.parse(r.stdout)}catch{return null}}
  async function profile(platform,name,tag){
    const {tmp}=await paths();const f=`${tmp}\\tbc-prof.json`;
    const url=`https://api.metatft.com/public/profile/lookup_by_riotid/${encodeURIComponent(platform)}/${encodeURIComponent(name)}/${encodeURIComponent(tag)}?source=full_profile&tft_set=${TFT_SET}`;
    try{const d=await curlJSON(url,f);return {rank:d?.ranked?.rating_text||"",matches:(d?.matches||[]).filter(m=>m.tft_set===TFT_SET&&(m.queue_id===1100||m.queue_id===1090||m.queue_id===1160)).slice(0,20).map(m=>({placement:m.placement,units:m.summary?.units||[]}))}}catch{return {rank:"",matches:[]}}
  }
  let lastGame=null,lobbyTimer=null,lobbyBusy=false;const st2=()=>$("scout-status");
  async function lobbyTick(force){
    if(lobbyBusy)return;lobbyBusy=true;
    const say=(k,v)=>{st2().textContent=window.TBC.htText(k,v)};
    try{
      await window.TBC.ready;
      const L=await lcuAuth();const c=L.game;
      let me={},platform=null,gameId=null,people=[];
      if(c){
        const s=await lcuGet(c,"/lol-gameflow/v1/session");const gd=s?.gameData||{};
        const isTft=/tft/i.test(String(gd.queue?.gameMode||gd.queue?.type||""))||/tft/i.test(String(s?.map?.gameMode||""))||/tft/i.test(String(L.found.join(" ")));
        if(s?.phase==="InProgress"&&isTft){
          gameId=gd.gameId||null;
          me=await lcuGet(c,"/lol-summoner/v1/current-summoner")||{};
          const pf=await lcuGet(c,"/lol-platform-config/v1/namespaces/LoginDataPacket/platformId");if(typeof pf==="string")platform=pf;
          for(const p of [...(gd.teamOne||[]),...(gd.teamTwo||[])].filter(p=>p&&p.puuid&&p.puuid!==me.puuid)){
            let gn=p.gameName,tl=p.tagLine;if(!gn||!tl){const su=await lcuGet(c,`/lol-summoner/v2/summoners/puuid/${p.puuid}`)||{};gn=su.gameName;tl=su.tagLine}
            if(gn&&tl)people.push({gn,tl});
          }
        }
      }
      // Fallback that works for the game itself (any client): the in-game Live Client Data API
      if(people.length<2){
        const ll=await liveList();
        if(Array.isArray(ll)&&ll.length>1){
          const ap=await exec(`curl.exe -s -k --max-time 4 "https://127.0.0.1:2999/liveclientdata/activeplayername"`,8000).catch(()=>({stdout:""}));
          const myId=String(ap.stdout||"").replace(/"/g,"").trim();
          people=ll.map(x=>{const id=String(x.riotId||(x.riotIdGameName?x.riotIdGameName+"#"+x.riotIdTagLine:"")||x.summonerName||"");return {gn:x.riotIdGameName||id.split("#")[0],tl:x.riotIdTagLine||id.split("#")[1],id}})
            .filter(x=>x.gn&&x.tl&&x.id!==myId&&!(me.gameName&&x.gn===me.gameName&&x.tl===me.tagLine));
          if(!gameId)gameId="live:"+ll.map(x=>x.riotId||x.summonerName).sort().join("|");
          if(!me.gameName&&myId.includes("#"))me={gameName:myId.split("#")[0],tagLine:myId.split("#")[1]};
        }
      }
      if(people.length<2){
        if(force){if(!L.found.length&&!c)say("noClient");else say("noGame")}
        lastGame=null;return;
      }
      if(!force&&gameId&&gameId===lastGame)return;
      if(!platform&&L.riot)platform=PLAT[String(L.riot.region).toUpperCase()]||null;
      if(!platform)platform=store.get("platform","EUN1");else store.set("platform",platform);
      st2().innerHTML=`<span class="spin"></span>${window.TBC.htText("loading")}`;
      const players=[];
      for(const p of people.slice(0,7)){const pr=await profile(platform,p.gn,p.tl);players.push({name:`${p.gn}#${p.tl}`,rank:pr.rank,matches:pr.matches})}
      if(me.gameName)window.TBC.setMyName(me.gameName);
      const n=window.TBC.setLobbyFromHistory(players);lastGame=gameId||Date.now();
      const withGames=players.filter(p=>p.matches.length).length;
      say("loaded",{n});
      if(!withGames)st2().textContent+=` · MetaTFT: 0/${players.length} (${platform})`;
      if(can("notifications"))desk.notification.show({body:window.TBC.htText("loaded",{n})}).catch(()=>{});
    }catch(e){if(force)st2().textContent=String(e.message||e).slice(0,160)}finally{lobbyBusy=false}
  }
  // ---- live game state: Overwolf game events (board, bench, shop, gold, level) and/or the shop read from the screen ----
  if(desk.live){
    const LV={board:{},bench:{},benchItems:[],me:{},owAt:0,local:null,scr:store.get("screenShop",true)};
    const pj=v=>{if(typeof v==="string"){try{return JSON.parse(v)}catch{return v}}return v};
    const pieces=o=>Object.values(pj(o)||{}).filter(p=>p&&p.name).map(p=>({name:p.name,stars:+p.level||1,items:[p.item_1,p.item_2,p.item_3].filter(Boolean)}));
    const pushUnits=()=>window.TBC.setLive({units:[...pieces(LV.board),...pieces(LV.bench)],benchItems:LV.benchItems},"overwolf");
    function onInfo(d){
      if(!d)return;const v=pj(d.value);LV.owAt=Date.now();
      switch(d.key){
        case "board_pieces":LV.board=v||{};pushUnits();break;
        case "bench_pieces":LV.bench=v||{};pushUnits();break;
        case "shop_pieces":{const s=pj(v)||{};window.TBC.setLive({shop:[1,2,3,4,5].map(i=>(s["slot_"+i]||{}).name||null)},"overwolf");break}
        case "gold":window.TBC.setLive({gold:parseInt(v)},"overwolf");break;
        case "health":window.TBC.setLive({hp:parseInt(v)},"overwolf");break;
        case "xp":{const x=pj(v)||{};if(x.level)window.TBC.setLive({level:+x.level},"overwolf");break}
        case "round_type":{const x=pj(v)||{};if(x.stage)window.TBC.setLive({stage:x.stage},"overwolf");break}
        case "player_status":{const ps=pj(v)||{};for(const [n,p] of Object.entries(ps))if(p&&(p.localplayer===true||p.localplayer==="true"))LV.local={name:n,tag:p.tag_line};break}
        case "item_bench":{const all=pj(v);const arr=Array.isArray(all)?all:Object.values(all||{});const me=arr.find(x=>x&&LV.local&&(x.tag_line===LV.local.tag||x.summoner_name===LV.local.name||x.name===LV.local.name));if(me){LV.benchItems=(pj(me.bench_items)||[]).map(i=>({name:i.name,count:+i.count||1}));pushUnits()}break}
      }
    }
    function onSnapshot(info){try{const inf=(info&&info.info)||info||{};for(const [cat,obj] of Object.entries(inf))if(obj&&typeof obj==="object")for(const [key,value] of Object.entries(obj))onInfo({category:cat,key,value})}catch{}}
    const owActive=()=>Date.now()-LV.owAt<60000;
    desk.live.on(m=>{
      if(m.type==="gep-info")onInfo(m.data);
      else if(m.type==="gep-snapshot")onSnapshot(m.info);
      else if(m.type==="gep-event"){const k=m.data&&m.data.key;if(k==="match_start"){LV.board={};LV.bench={};LV.benchItems=[];window.TBC.setLive({units:[],shop:[]},"overwolf")}}
      else if(m.type==="gep-exit"){window.TBC.liveOff()}
      else if(m.type==="shop"&&!owActive()){window.TBC.setLive({shop:m.shop||[]},"screen");if((m.bought||[]).length)window.TBC.liveBought(m.bought)}
      else if(m.type==="status")paintLive(m);
    });
    const lbtn=$("live-btn"),lst=$("live-st");
    function paintLive(s){
      if(!lbtn)return;const en=lang()==="en";
      lbtn.textContent=LV.scr?(en?"Screen shop: ON":"Šop sa ekrana: UKLJ"):(en?"Screen shop: OFF":"Šop sa ekrana: ISKLJ");lbtn.classList.toggle("on",LV.scr);
      if(!s||!lst)return;
      const parts=[];
      const ow={unavailable:en?"Overwolf: not started (run Start-Overwolf)":"Overwolf: nije pokrenut (pokreni preko Pokreni-Overwolf)",loading:en?"Overwolf: loading…":"Overwolf: učitava…",failed:en?"Overwolf: no access (check your Overwolf key)":"Overwolf: nema pristup (proveri Overwolf ključ)",ready:en?"Overwolf: ready, waiting for TFT":"Overwolf: spreman, čeka TFT",game:en?"Overwolf: connected to TFT ✓":"Overwolf: povezan sa TFT ✓",elevated:en?"Overwolf: TFT runs as admin, start the app as admin too":"Overwolf: TFT radi kao admin, pokreni i aplikaciju kao admin"}[s.gep];
      if(ow)parts.push(ow);
      if(LV.scr){const sc={waiting:en?"screen: waiting for the TFT window":"ekran: čeka TFT prozor",capturing:(en?"screen: reading the shop ✓":"ekran: čita šop ✓")+(s.window?` (${s.window})`:""),black:en?"screen: black picture, set TFT to Borderless/Windowed":"ekran: crna slika, prebaci TFT u Borderless/Windowed",error:(en?"screen error: ":"greška ekrana: ")+(s.screenMsg||"")}[s.screen];if(sc)parts.push(sc)}
      lst.textContent=parts.join(" · ");
    }
    if(lbtn){lbtn.classList.remove("hide");lbtn.onclick=async()=>{LV.scr=!LV.scr;store.set("screenShop",LV.scr);paintLive(await desk.live.screen(LV.scr,window.TBC.unitNames()))}}
    const ldiag=$("live-diag");if(ldiag){ldiag.classList.remove("hide");ldiag.onclick=async()=>{const pre=$("live-out");pre.classList.remove("hide");const r=await desk.live.diag();pre.textContent=JSON.stringify(r,null,1).slice(0,4000)}}
    window.TBC.ready.then(async()=>{paintLive(await desk.live.status());if(LV.scr)paintLive(await desk.live.screen(true,window.TBC.unitNames()))});
    document.addEventListener("tbc:texts",()=>desk.live.status().then(paintLive));
  }
  // ---- diagnostics: what local Riot/TFT APIs exist on this PC (secrets masked) ----
  const DIAG_PS=`$o=@{}
$procs=@(Get-CimInstance Win32_Process | Where-Object { $_.Name -match 'tft|riot|league' })
$o.procs=@($procs | ForEach-Object { @{name=$_.Name; pid=$_.ProcessId; path=$_.ExecutablePath; args=((($_.CommandLine -replace '(token|password|auth|secret)[=:][^ "]*','$1=***') -replace '[A-Za-z0-9_+/\\-]{28,}','***'))} })
$o.listen=@($procs | ForEach-Object { $p=$_.ProcessId; Get-NetTCPConnection -State Listen -OwningProcess $p -ErrorAction SilentlyContinue | ForEach-Object { @{pid=$p; port=$_.LocalPort; addr=$_.LocalAddress} } })
$lf=@("$env:LOCALAPPDATA\\Riot Games\\Riot Client\\Config\\lockfile")
foreach($pr in $procs){ if($pr.ExecutablePath){ $d=Split-Path $pr.ExecutablePath; for($i=0;$i -lt 6;$i++){ if($d){$lf+=Join-Path $d 'lockfile'; $d=Split-Path $d} } } }
$o.lockfiles=@($lf | Select-Object -Unique | Where-Object { Test-Path $_ })
$o | ConvertTo-Json -Depth 4 -Compress`;
  async function diagnose(){
    const out=[];const put=(k,v)=>out.push(k+": "+(typeof v==="string"?v:JSON.stringify(v)));
    const {tmp}=await paths();const f=tmp+"\\tbc-diag.ps1";await desk.fs.writeFile(f,DIAG_PS,"utf8");
    const r=await exec(`powershell -NoProfile -ExecutionPolicy Bypass -File "${f}"`,40000);
    let info={};try{info=JSON.parse(r.stdout)}catch{put("ps",(r.stderr||r.stdout||"").slice(0,300))}
    for(const p of [].concat(info.procs||[]))put("proc",`${p.name} pid=${p.pid} ${String(p.args||"").slice(0,400)}`);
    put("listen",[].concat(info.listen||[]).map(x=>`${x.pid}:${x.addr}:${x.port}`).join(" "));
    const mask=s=>String(s||"").replace(/[A-Za-z0-9_\-+/]{28,}/g,"***").slice(0,500);
    const get=async(url,auth)=>{const r=await exec(`curl.exe -s -k --max-time 4 ${auth?`-u "riot:${auth}" `:""}-w " [HTTP %{http_code}]" "${url}"`,10000).catch(e=>({stdout:"ERR "+e}));return mask(r.stdout)};
    for(const lf of [].concat(info.lockfiles||[])){
      let c=[];try{c=String(await desk.fs.readFile(lf,"utf8")).split(":")}catch{}
      put("lockfile",`${lf} name=${c[0]} port=${c[2]} proto=${c[4]}`);if(!c[2])continue;
      const base=`https://127.0.0.1:${c[2]}`;
      const help=await exec(`curl.exe -s -k --max-time 6 -u "riot:${c[3]}" "${base}/help"`,12000).catch(()=>({stdout:""}));
      let names=[];try{const h=JSON.parse(help.stdout);names=Object.keys(h.functions||h.events||h||{})}catch{}
      put(" help",`${names.length} endpoints; tft/lobby/game: `+names.filter(n=>/tft|lobby|gameflow|match|session|player|spectat|tactic/i.test(n)).slice(0,60).join(", "));
      for(const p of ["/riotclient/region-locale","/product-session/v1/external-sessions","/lol-gameflow/v1/session","/riot-client-auth/v1/userinfo"])put(" GET "+p,await get(base+p,c[3]));
    }
    for(const x of [].concat(info.listen||[])){if(/^(0\.0\.0\.0|127\.0\.0\.1|::|::1)$/.test(x.addr)&&+x.port>1024)put(` port ${x.port}`,await get(`https://127.0.0.1:${x.port}/`)+" | "+await get(`http://127.0.0.1:${x.port}/`))}
    for(const p of ["/liveclientdata/allgamedata","/liveclientdata/playerlist","/liveclientdata/activeplayer"])put(" 2999 "+p,await get("https://127.0.0.1:2999"+p));
    return out.join("\n");
  }
  const dbtn=$("diag-btn");if(dbtn){dbtn.classList.remove("hide");dbtn.onclick=async()=>{const pre=$("diag-out");pre.classList.remove("hide");pre.textContent="…";try{pre.textContent=await diagnose()}catch(e){pre.textContent="diag error: "+e}}}
  const sbtn=$("scout-auto");
  function paintAuto(){const on=!!store.get("autoLobby",true);sbtn.textContent=window.TBC.htText(on?"autoOn":"autoOff");sbtn.classList.toggle("go",on)}
  function setAuto(on){store.set("autoLobby",on);clearInterval(lobbyTimer);lobbyTimer=null;if(on){lobbyTimer=setInterval(()=>lobbyTick(false),15000);lobbyTick(true)}paintAuto()}
  sbtn.classList.remove("hide");sbtn.onclick=()=>{const on=!store.get("autoLobby",true);if(on&&!can("full-access")){bsetup.click();return}setAuto(on)};
  paintAuto();if(store.get("autoLobby",true)&&can("full-access"))setAuto(true);
  if(window.TBC_NATIVE){
    const sn=$("scout-now");const snt=()=>{sn.textContent=lang()==="en"?"Check lobby now":"Proveri lobi sada"};snt();document.addEventListener("tbc:texts",snt);
    sn.onclick=e=>{e.stopImmediatePropagation();lobbyTick(true)};
    const op=$("opacity");if(op&&desk.window.getOpacity){desk.window.getOpacity().then(v=>op.value=Math.round((v||1)*100)).catch(()=>{});op.oninput=()=>desk.window.setOpacity(op.value/100).catch(()=>{})}
    if($("wclose"))$("wclose").onclick=()=>desk.window.close();if($("wmin"))$("wmin").onclick=()=>desk.window.minimize();
  }
  async function registerKeys(){
    if(keys||!can("shortcuts"))return;keys=true;
    if(window.TBC_NATIVE){await desk.globalShortcut.register("Alt+Shift+K",()=>{window.TBC.showTab(4);lobbyTick(true)}).catch(()=>{})}
    else{await desk.globalShortcut.register("Alt+Shift+S",capture).catch(()=>{keys=false});
    await desk.globalShortcut.register("Alt+Shift+K",()=>scoutNow()).catch(()=>{})}
    let shown=true;
    await desk.globalShortcut.register("Alt+Shift+H",()=>{shown=!shown;(shown?desk.window.show():desk.window.hide()).catch(()=>{})}).catch(()=>{});
  }
  if(can("shortcuts"))registerKeys();

  // ---- data refresh ----
  async function curlJSON(url,file){
    if(desk.http){const r=await desk.http.get(url);if(r.ok){try{await desk.fs.writeFile(file,r.text,"utf8")}catch{}return JSON.parse(r.text)}if(r.status)throw new Error(`HTTP ${r.status} ${url}`)}
    const r=await exec(`curl.exe -sSL --retry 3 --retry-delay 2 --max-time 40 -A "TFT-Bunny-Coach/1.0" -o "${file}" "${url}"`,60000);
    if(r.code!==0)throw new Error("curl "+r.code+" "+url);
    return JSON.parse(await desk.fs.readFile(file,"utf8"));
  }
  async function wp(slug,file){
    const F="&_fields=content,modified,title,link";
    let d=await curlJSON(`https://bunnymuffins.lol/wp-json/wp/v2/pages?slug=${slug}${F}`,file);
    if(!Array.isArray(d)||!d.length)d=await curlJSON(`https://bunnymuffins.lol/wp-json/wp/v2/posts?slug=${slug}${F}`,file);
    if(!Array.isArray(d)||!d.length)throw new Error("BunnyMuffins page not found: "+slug);
    return d;
  }
  async function readBoard(p,s){
    const {tmp}=await paths();const f=tmp+"\\tbc-board.png";
    const r=await exec(`curl.exe -sSL --max-time 40 -o "${f}" "${p.image}"`,60000);if(r.code!==0)return null;
    const bytes=await desk.fs.readFile(f);const blob=new Blob([bytes],{type:"image/png"});
    const SPECIAL=["Infernal Idol","Instrument","Tibbers"];
    const ans=await s.json(`This is a Teamfight Tactics team-planner board image from BunnyMuffins. The board has 4 rows of 7 hexes. Row r0 is the top row (front line), r3 the bottom row (back line); odd rows (r1, r3) are shifted half a hex to the right. Columns c0..c6 go left to right. Each placed unit shows its name on the hex.
Expected units: ${p.candidates.join(", ")}. Special non-champion units may also appear: ${SPECIAL.join(", ")}.
Return JSON only: {"cells":[{"name":"<exact name from the lists>","r":0,"c":0}]} with one entry per occupied hex.`,{images:[blob],modelTier:"default"});
    const ok=new Set([...p.candidates,...SPECIAL]);const seen=new Set();
    const cells=(ans?.cells||[]).filter(x=>ok.has(x.name)&&x.r>=0&&x.r<4&&x.c>=0&&x.c<7&&!seen.has(x.r+"-"+x.c)&&seen.add(x.r+"-"+x.c)).map(x=>({r:+x.r,c:+x.c,name:x.name}));
    const found=p.candidates.filter(n=>cells.some(c=>c.name===n)).length;
    return found>=Math.ceil(p.candidates.length*.7)?cells:null;
  }
  async function fetchImg(url){
    const {tmp}=await paths();const f=tmp+"\\tbc-img.png";
    const r=await exec(`curl.exe -sSL --max-time 40 -o "${f}" "${url}"`,60000);if(r.code!==0)return null;
    return new Blob([await desk.fs.readFile(f)],{type:"image/png"});
  }
  async function readOpener(p,s){
    const blob=await fetchImg(p.image);if(!blob)return null;
    const items=window.TBC.itemNames();
    const ans=await s.json(`This is a Teamfight Tactics team-planner board image (an early-game opener) from BunnyMuffins. The board has 4 rows of 7 hexes. Row r0 is the top row (front line), r3 the bottom row (back line); odd rows (r1, r3) are shifted half a hex to the right. Columns c0..c6 go left to right. Each placed unit shows its name on the hex, stars above it if upgraded and small item icons under it.
Allowed unit names: ${p.candidates.join(", ")}, Instrument, Infernal Idol.
Allowed item names: ${items.join(", ")}.
Return JSON only: {"cells":[{"name":"","r":0,"c":0,"stars":1,"items":[""]}]} with one entry per occupied hex. Leave items empty when you are not sure.`,{images:[blob],modelTier:"default"});
    const ok=new Set([...p.candidates,"Instrument","Infernal Idol"]),okI=new Set(items),seen=new Set();
    const cells=(ans?.cells||[]).filter(x=>ok.has(x.name)&&x.r>=0&&x.r<4&&x.c>=0&&x.c<7&&!seen.has(x.r+"-"+x.c)&&seen.add(x.r+"-"+x.c)).map(x=>({r:+x.r,c:+x.c,name:x.name,stars:Math.min(3,Math.max(1,+x.stars||1)),items:(x.items||[]).filter(i=>okI.has(i)).slice(0,3)}));
    return cells.length>=2?cells:null;
  }
  async function readTiers(p,s){
    const blob=await fetchImg(p.image);if(!blob)return null;
    const ans=await s.json(`This is a BunnyMuffins tier-list image ("${p.title}") of Teamfight Tactics champion portraits in rows labelled S, A, B, C, D or F. Name every portrait in each row, left to right. Allowed names: ${p.candidates.join(", ")}, Tibbers. Return JSON only: {"tiers":{"S":[""],"A":[""],"B":[""],"C":[""],"F":[""]}}`,{images:[blob],modelTier:"default"});
    const ok=new Set([...p.candidates,"Tibbers"]);const out={};let n=0;
    for(const [k,v] of Object.entries(ans?.tiers||{}))if(/^[SABCDF]$/.test(k)&&Array.isArray(v)){out[k]=v.filter(x=>ok.has(x));n+=out[k].length}
    return n>=3?out:null;
  }
  async function fetchMeta(bunnyComps,lookup){
    const {tmp}=await paths();
    const RANKS="CHALLENGER,DIAMOND,EMERALD,GRANDMASTER,MASTER,PLATINUM";
    const overview=await curlJSON("https://api.metatft.com/tft-early-comps/comps_overview",tmp+"\\tbc-mt-ov.json");
    const compsData=await curlJSON("https://api-hc.metatft.com/tft-comps-api/comps_data?queue=1100",tmp+"\\tbc-mt-cd.json");
    const compsStats=await curlJSON(`https://api-hc.metatft.com/tft-comps-api/comps_stats?queue=1100&patch=current&days=3&rank=${RANKS}&permit_filter_adjustment=true`,tmp+"\\tbc-mt-cs.json");
    const jobs=[];
    for(const [sk,sv] of Object.entries(overview.comps_overview||{})){const s=+sk.replace(/\D/g,"");for(const c of sv.comps||[])jobs.push({s,cl:c.cluster,f:`${tmp}\\tbc-mtf-${s}-${c.cluster}.json`})}
    const cid=compsData?.results?.data?.cluster_id;
    const djobs=Object.keys(compsData?.results?.data?.cluster_details||{}).map(k=>({k,f:`${tmp}\\tbc-mtd-${k}.json`}));
    const cfg=[...jobs.map(j=>`url = "https://api.metatft.com/tft-early-comps/comps_full?stage=${j.s}&cluster_id=${encodeURIComponent(j.cl)}&clustering_id=${encodeURIComponent(overview.clustering_id)}"\noutput = "${j.f.replace(/\\/g,"/")}"`),
      ...djobs.map(j=>`url = "https://api-hc.metatft.com/tft-comps-api/comp_details?comp=${encodeURIComponent(j.k)}&cluster_id=${encodeURIComponent(cid)}"\noutput = "${j.f.replace(/\\/g,"/")}"`)].join("\n");
    await desk.fs.writeFile(tmp+"\\tbc-mt.cfg",cfg,"utf8");
    if(desk.http){
      const list=[...jobs.map(j=>({url:`https://api.metatft.com/tft-early-comps/comps_full?stage=${j.s}&cluster_id=${encodeURIComponent(j.cl)}&clustering_id=${encodeURIComponent(overview.clustering_id)}`,file:j.f})),...djobs.map(j=>({url:`https://api-hc.metatft.com/tft-comps-api/comp_details?comp=${encodeURIComponent(j.k)}&cluster_id=${encodeURIComponent(cid)}`,file:j.f}))];
      for(const x of list)await desk.fs.writeFile(x.file,"",'utf8').catch(()=>{});
      const res=await desk.http.many(list,3);
      if(res.ok===0&&list.length)await exec(`curl.exe -sSL --retry 3 --retry-delay 2 --max-time 40 -A "TFT-Bunny-Coach/1.0" -K "${tmp}\\tbc-mt.cfg"`,600000);
    }else{
    await desk.fs.writeFile(tmp+"\\tbc-mt.cfg",cfg,"utf8");
    const pr=await exec(`curl.exe -sSL --parallel --parallel-max 3 --retry 3 --retry-delay 2 --max-time 40 -A "TFT-Bunny-Coach/1.0" -K "${tmp}\\tbc-mt.cfg"`,300000);
    if(pr.code===2)await exec(`curl.exe -sSL --retry 3 --retry-delay 2 --max-time 40 -A "TFT-Bunny-Coach/1.0" -K "${tmp}\\tbc-mt.cfg"`,600000);
    }
    const fulls={};
    for(const j of jobs){try{const f=JSON.parse(await desk.fs.readFile(j.f,"utf8"));if(f.comps_full)fulls[`${j.s}-${j.cl}`]=MetaParse.reduceFull(f.comps_full)}catch{}}
    const details={};
    for(const j of djobs){try{const f=JSON.parse(await desk.fs.readFile(j.f,"utf8"));if(f.results)details[j.k]=MetaParse.reduceDetails(f.results)}catch{}}
    let augTiers=null;
    try{const at=await curlJSON("https://api-hc.metatft.com/tft-stat-api/augments_tiers",tmp+"\\tbc-mt-aug.json");const A=Object.fromEntries((lookup.augments||[]).map(a=>[a.apiName,a.name]));augTiers={updated:at.updated,tiers:(at.content?.content?.tierList||[]).map(t=>({tier:t.label,aug:(t.content||[]).filter(x=>x.type==="augment").map(x=>A[x.id]||x.id)}))}}catch{}
    const mt=MetaParse.build({overview,fulls,details,compsData,compsStats,lookup,augTiers},bunnyComps);
    if(!Object.keys(mt.stages||{}).length)throw new Error("MetaTFT: no early boards");
    return mt;
  }
  // keep per-level boards from the previous data for comps whose MetaTFT details did not download this time
  const DET=["lv","early","levels","pos","stars","carries","boards","flex","core_share","final_levels","unit_stars"];
  function mergeMt(mt,old){
    if(!mt||!old)return mt;const olds=old.finals||[];
    const has=f=>f.lv&&Object.values(f.lv).some(l=>(l||[]).length);
    for(const f of mt.finals||[]){
      if(has(f))continue;
      let o=olds.find(x=>x.id===f.id&&has(x));
      if(!o){const A=new Set(f.units||[]);let best=0;for(const x of olds){if(!has(x))continue;const B=new Set(x.units||[]);const inter=[...A].filter(u=>B.has(u)).length;const j=inter/(A.size+B.size-inter||1);if(j>best){best=j;o=x}}if(best<0.75)o=null}
      if(o)for(const k of DET)if(o[k]!==undefined&&(f[k]===undefined||!(Array.isArray(f[k])?f[k].length:Object.keys(f[k]||{}).length)))f[k]=o[k];
    }
    return mt;
  }
  let refreshing=false;
  async function refreshData(withBoards=true){
    if(refreshing||!can("full-access"))return;refreshing=true;brefresh.disabled=true;btext.textContent=l("refreshing");
    try{
      const {dir,tmp}=await paths();
      const meta=await wp("meta",tmp+"\\tbc-meta.json");
      const augments=await wp("augments",tmp+"\\tbc-aug.json");
      const openers=await wp("openers",tmp+"\\tbc-open.json").catch(()=>null);
      const set=((meta[0].content.rendered.match(/02[0-9a-f]{30}TFTSet(\d+)/i)||[])[1])||"19";
      const lookup=await curlJSON(`https://data.metatft.com/lookups/TFTSet${set}_latest_en_us.json`,tmp+"\\tbc-lookup.json");
      const {data,pending}=BunnyParse.build({meta,augments,openers,lookup},window.TBC.getData());
      let read=0;
      if(withBoards&&pending.length){
        const s=await window.TBC.ai();
        if(s)for(const p of pending){btext.textContent=`${l("refreshing")} (${l("boards")} ${++read}/${pending.length})`;
          try{
            if(p.kind==="opener"){const cells=await readOpener(p,s);if(cells&&data.opener?.boards[p.index])data.opener.boards[p.index].cells=cells}
            else if(p.kind==="hold"){const tiers=await readTiers(p,s);if(tiers&&data.opener?.holds[p.index])data.opener.holds[p.index].tiers=tiers}
            else{const cells=await readBoard(p,s);if(cells){const c=data.comps.find(x=>x.id===p.comp);if(c)c.boards[p.variant].cells=cells}}
          }catch{}}
      }
      btext.textContent=`${l("refreshing")} (${l("meta")})`;
      const oldMt=window.TBC.getData()?.metatft||null;
      try{data.metatft=mergeMt(await fetchMeta(data.comps,lookup),oldMt)}catch(e){data.metatft=oldMt}
      await desk.fs.mkdir(dir,{recursive:true}).catch(()=>{});
      await desk.fs.writeFile(dir+"\\data.json",JSON.stringify(data),"utf8");
      store.set("lastRefresh",Date.now());window.TBC.setData(data);
      btext.textContent=`${l("refreshed")}: MetaTFT ${data.metatft?`${(data.metatft.finals||[]).length} comps, ${Object.values(data.metatft.stages||{}).reduce((a,b)=>a+b.length,0)} early boards`:"—"} · BunnyMuffins ${data.comps.length} comps`;
    }catch(e){btext.textContent=l("failed")+": "+(e.message||e)}
    finally{refreshing=false;brefresh.disabled=false}
  }
  brefresh.onclick=()=>refreshData(true);
  async function loadSaved(){
    try{
      const {dir}=await paths();if(!(await desk.fs.exists(dir+"\\data.json")))return false;
      const saved=JSON.parse(await desk.fs.readFile(dir+"\\data.json","utf8"));
      await window.TBC.ready;const cur=window.TBC.getData();
      if(!cur||String(saved.generated)>String(cur.generated))window.TBC.setData(saved);
      return true;
    }catch{return false}
  }
  if(can("full-access")){
    await window.TBC.ready;await loadSaved();
    const last=store.get("lastRefresh",0);
    if(Date.now()-last>20*3600*1000)setTimeout(()=>refreshData(true),4000);
  }
}
start();
}
