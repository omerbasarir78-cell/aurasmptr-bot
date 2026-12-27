<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fortnite Panelim</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27><defs><linearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%271%27 y2=%271%27><stop offset=%270%27 stop-color=%27%2338bdf8%27/><stop offset=%27.5%27 stop-color=%27%23a855f7%27/><stop offset=%271%27 stop-color=%27%23f59e0b%27/></linearGradient></defs><rect width=%27100%27 height=%27100%27 rx=%2724%27 fill=%27url(%23g)%27/><path d=%27M56 16L25 56h23l-4 28 31-40H52z%27 fill=%27%23fff%27/></svg>">
<style>
:root{
  --bg:#070b14;--bg2:#0d1528;--panel:#0e1629;--card:#141f38;
  --line:rgba(148,163,184,.18);--ink:#f8fafc;--muted:#9fb0cc;
  --accent:#38bdf8;--accent2:#a855f7;--accent3:#f59e0b;--ink-on:#05101b;
  --gold:#fbbf24;--glow:rgba(56,189,248,.22);--glow2:rgba(168,85,247,.18);
  --ok:#34d399;--err:#fb7185;--fav:#f43f5e;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;min-height:100vh;color:var(--ink);
  font-family:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
  background:
    radial-gradient(980px 480px at 16% 0%,var(--glow),transparent 65%),
    radial-gradient(920px 540px at 88% 10%,var(--glow2),transparent 68%),
    linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%);
  background-attachment:fixed;
}
.shell{display:flex;min-height:100vh}
aside{
  width:266px;flex:none;position:sticky;top:0;height:100vh;
  background:var(--panel);border-right:1px solid var(--line);
  padding:18px 14px;display:flex;flex-direction:column;gap:14px;z-index:30;
}
.brand{display:flex;align-items:center;gap:12px;padding:4px 6px 12px;cursor:pointer;border:0;background:none;color:var(--ink);text-align:left}
.brand-logo{width:42px;height:42px;border-radius:13px;flex:none;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent),var(--accent2) 55%,var(--accent3));box-shadow:0 10px 26px rgba(0,0,0,.42)}
.brand b{display:block;font-size:15.5px;font-weight:800}.brand small{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
nav{display:flex;flex-direction:column;gap:4px;flex:1}
nav button{width:100%;display:flex;align-items:center;gap:11px;background:none;border:1px solid transparent;color:var(--muted);padding:9px 12px;border-radius:12px;font:600 13.5px inherit;cursor:pointer;text-align:left;transition:all .16s}
nav button .ico{width:28px;height:28px;border-radius:8px;flex:none;display:grid;place-items:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}
nav button svg{width:16px;height:16px;display:block}
nav button:hover{color:var(--ink);background:rgba(255,255,255,.045)}
nav button.on{color:#fff;background:linear-gradient(90deg,var(--glow),var(--glow2));border-color:color-mix(in srgb,var(--accent) 55%,transparent)}
.palette-card{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid var(--line)}
.palette-card span{font-size:12px;font-weight:700;color:var(--muted)}
.dots{display:flex;gap:6px}.dot{width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);cursor:pointer;padding:0}
.dot.on{box-shadow:0 0 0 2px var(--panel),0 0 0 3.5px var(--accent)}
.foot-auth{border-top:1px solid var(--line);padding-top:12px;display:flex;flex-direction:column;gap:8px}
.u-card{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:13px;background:rgba(255,255,255,.04);border:1px solid var(--line)}
.u-av{width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:800;font-size:15px;color:#081018;background:linear-gradient(135deg,var(--gold),var(--accent),var(--accent2))}
.u-card b{display:block;font-size:13.5px}.u-card small{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
.content{flex:1;min-width:0;display:flex;flex-direction:column}
header{position:sticky;top:0;z-index:20;height:62px;padding:0 26px;background:rgba(7,11,20,.82);backdrop-filter:blur(14px);border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:14px}
header::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:linear-gradient(90deg,var(--accent),var(--accent2),var(--accent3));opacity:.75}
header h1{margin:0;font-size:17px;font-weight:800}
.h-actions{display:flex;align-items:center;gap:10px}
.cd{background:rgba(255,255,255,.045);border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:12px;color:var(--muted);white-space:nowrap}
.cd b{color:var(--gold);font-variant-numeric:tabular-nums}
main{padding:24px 26px 68px;max-width:1460px;width:100%;margin:0 auto;flex:1}
input,select{background:var(--panel);color:var(--ink);border:1px solid var(--line);padding:9px 12px;border-radius:10px;font-size:13.5px}
input:focus,select:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px var(--glow)}
.btn{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#06101a;border:0;padding:9px 15px;border-radius:10px;font:700 13px inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none}
.btn:hover{filter:brightness(1.08)}.btn:disabled{opacity:.45;cursor:not-allowed}
.btn.sm{padding:7px 11px;font-size:12px;border-radius:9px}
.btn.ghost{background:rgba(255,255,255,.045);color:var(--ink);border:1px solid var(--line)}
.link-btn{background:none;border:0;color:var(--accent);font:600 12.5px inherit;cursor:pointer;padding:6px 0;text-align:left}
.link-btn:hover{text-decoration:underline}

.toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.toolbar input{flex:1;min-width:220px}
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.metric{background:var(--card);border:1px solid var(--line);border-radius:13px;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;position:relative;overflow:hidden}
.metric::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--mc,var(--accent))}
.metric small{display:block;font-size:11px;color:var(--muted);font-weight:600}.metric b{font-size:20px;font-weight:800}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px}
.chip{background:rgba(255,255,255,.04);border:1px solid var(--line);color:var(--muted);padding:6px 12px;border-radius:999px;font:600 12px inherit;cursor:pointer}
.chip.on{color:#06101a;background:linear-gradient(135deg,var(--accent),var(--accent2));border-color:transparent;font-weight:700}
.sec{margin:26px 0 12px;padding-bottom:7px;border-bottom:1px solid var(--line);display:flex;align-items:baseline;justify-content:space-between}
.sec h2{margin:0;font-size:16px;font-weight:800}.sec span{font-size:12px;color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(164px,1fr));grid-auto-rows:196px;grid-auto-flow:dense;gap:11px}
.card{position:relative;overflow:hidden;border-radius:13px;cursor:pointer;background:var(--card);border:1px solid var(--line)}
.card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card img.ch{inset:auto;top:6px;left:0;height:84%;object-fit:contain;object-position:center top}
.card img.vb,.mb img.vb,.pr img.vb{position:static;inset:auto;width:14px;height:14px;max-width:14px;object-fit:contain;flex:none}
.card .meta{position:absolute;left:0;right:0;bottom:0;padding:30px 10px 10px;background:linear-gradient(transparent,rgba(7,11,20,.96) 68%)}
.card .nm{font-weight:700;font-size:13px}.pr{display:flex;align-items:center;gap:5px;margin-top:4px;font-size:12px;color:var(--muted)}
.badge{position:absolute;top:8px;left:8px;background:linear-gradient(135deg,var(--gold),var(--accent3));color:#090b10;font:800 10px inherit;padding:2px 7px;border-radius:5px}
.badge.sale{left:auto;right:38px;background:linear-gradient(135deg,#fb7185,#e11d48);color:#fff}
.fav{position:absolute;top:7px;right:7px;z-index:2;width:27px;height:27px;border-radius:8px;border:1px solid rgba(255,255,255,.24);background:rgba(7,11,20,.78);color:#fff;cursor:pointer;font-size:13px;display:grid;place-items:center}
.fav.on{background:var(--fav);border-color:var(--fav)}
.news{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:14px}
.nw{background:var(--card);border:1px solid var(--line);border-radius:13px;overflow:hidden}.nw img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}.nw div{padding:14px}.nw b{display:block;margin-bottom:4px}.nw small{color:var(--muted);line-height:1.5;display:block}
.stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.stat{background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:16px}.stat b{display:block;font-size:24px;color:var(--accent)}.stat span{color:var(--muted);font-size:11px}
.map img{width:100%;max-width:1020px;border-radius:13px;border:1px solid var(--line)}
.box{max-width:820px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:26px}
.field{margin-bottom:13px}.field label{display:block;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:6px}.field input,.field select{width:100%}
.drop{display:block;border:1.5px dashed var(--line);background:var(--panel);border-radius:12px;padding:30px 16px;text-align:center;cursor:pointer}.drop input{display:none}
.st{margin-top:10px;padding:10px 12px;border-radius:9px;border:1px solid var(--line);background:var(--panel);font-size:12.5px;display:none}.st.on{display:block}.st.ok{border-color:var(--ok);color:var(--ok)}.st.bad{border-color:var(--err);color:var(--err)}
.pbar{height:6px;background:var(--line);border-radius:99px;overflow:hidden;margin-top:10px;display:none}.pbar.on{display:block}.pbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--accent2),var(--accent3))}
.hist{display:grid;gap:8px;margin-top:12px}.hist-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:11px 14px}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.msg{color:var(--muted);padding:12px 0;font-size:13.5px}.err{color:var(--err)}

#modal{position:fixed;inset:0;background:rgba(0,0,0,.74);backdrop-filter:blur(8px);z-index:60;display:none;align-items:center;justify-content:center;padding:18px}#modal.on{display:flex}
.mb{background:var(--panel);border:1px solid var(--line);border-radius:16px;max-width:760px;width:100%;max-height:90vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr}
.mb img.h{width:100%;height:100%;object-fit:cover;background:var(--card)}.mb iframe.h{width:100%;aspect-ratio:16/9;align-self:center;border:0;background:#000}.mb .d{padding:22px}.mb h3{margin:0 0 6px;font-size:21px}.mb p{color:var(--muted);font-size:13.5px}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:12px 0}.sg div{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:7px 9px}.sg small{display:block;color:var(--muted);font-size:10px}.sg b{font-size:12.5px}
.sub{display:flex;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:5px;margin:4px 0;cursor:pointer;font-size:12.5px}.sub img{width:36px;height:36px;border-radius:5px;object-fit:cover}

/* Zorunlu Giriş / Kayıt / Doğrulama / Şifre Sıfırlama Kapısı */
#gate{
  position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:24px;
  background:radial-gradient(900px 480px at 50% 0%,var(--glow),transparent 65%),rgba(7,11,20,.98);
  backdrop-filter:blur(14px);overflow:auto;
}
#gate.on{display:flex}
.auth-card{background:var(--panel);border:1px solid var(--line);border-radius:18px;max-width:420px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.55)}
.auth-top{display:flex;align-items:center;gap:11px;margin-bottom:16px}
.auth-top b{display:block;font-size:18px}.auth-top small{color:var(--muted);font-size:12px}
.auth-tabs{display:flex;gap:4px;background:var(--bg);padding:3px;border-radius:9px;margin-bottom:14px}
.auth-tabs button{flex:1;padding:8px;border:0;border-radius:7px;background:none;color:var(--muted);font-weight:700;cursor:pointer}
.auth-tabs button.on{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#06101a}
.pill{font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;color:var(--ok);border:1px solid rgba(52,211,153,.4);background:rgba(52,211,153,.1)}

#toast{position:fixed;right:20px;bottom:20px;z-index:110;background:var(--panel);color:var(--ink);border:1px solid var(--accent);padding:10px 15px;border-radius:10px;font-size:13px;font-weight:600;opacity:0;transform:translateY(8px);pointer-events:none;transition:all .18s}
#toast.on{opacity:1;transform:translateY(0)}
footer{border-top:1px solid var(--line);padding:18px 26px;font-size:12px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
a{color:var(--accent)}
</style>
</head>
<body>
<div class="shell">
  <aside>
    <button class="brand" onclick="go('account')">
      <div class="brand-logo" aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none"><path d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z" fill="#fff"/></svg></div>
      <div><b>Fortnite Panelim</b><small>Mağaza &amp; Araçlar</small></div>
    </button>
    <nav id="nav"></nav>
    <div class="palette-card"><span>Palet</span><div class="dots" id="dots"></div></div>
    <div class="foot-auth" id="authBar"></div>
  </aside>
  <div class="content">
    <header>
      <h1 id="pageTitle">Mağaza</h1>
      <div class="h-actions"><span class="cd" id="cd" style="display:none"></span></div>
    </header>
    <main id="app"></main>
    <footer>
      <span>Veriler: <a href="https://fortnite-api.com" target="_blank" rel="noopener">fortnite-api.com</a></span>
      <span>Dönüştürme: <a href="https://cloudconvert.com" target="_blank" rel="noopener">CloudConvert</a></span>
    </footer>
  </div>
</div>

<!-- Siteye Girmeden Önce Zorunlu Kayıt / Giriş / E-posta Doğrulama / Şifre Sıfırlama -->
<div id="gate" class="on">
  <div class="auth-card">
    <div class="auth-top">
      <div class="brand-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z" fill="#fff"/></svg></div>
      <div><b>Fortnite Panelim</b><small>Devam etmek için kayıt ol ve e-postanı doğrula</small></div>
    </div>

    <div class="auth-tabs" id="gateTabs">
      <button type="button" id="tabReg" class="on" onclick="setGateMode('register')">Kayıt Ol</button>
      <button type="button" id="tabLogin" onclick="setGateMode('login')">Giriş Yap</button>
      <button type="button" id="tabReset" onclick="setGateMode('reset')">Şifremi Unuttum</button>
    </div>

    <!-- Kayıt Ol -->
    <div id="paneReg">
      <div class="field"><label>Kullanıcı Adı</label><input id="regUser" type="text" placeholder="Örn: OmerTR"></div>
      <div class="field"><label>E-posta (Zorunlu)</label><input id="regEmail" type="email" placeholder="ornek@mail.com"></div>
      <div class="field"><label>Şifre</label><input id="regPass" type="password" placeholder="En az 6 karakter"></div>
      <button class="btn" id="regSendBtn" style="width:100%" onclick="startRegistration()">Doğrulama Kodu Gönder</button>
    </div>

    <!-- Kayıt E-posta Doğrulama (Hesap ancak buradan sonra açılır) -->
    <div id="paneVerify" style="display:none">
      <p class="msg" id="verifyInfo" style="margin:0 0 10px"></p>
      <div class="field"><label>6 Haneli Doğrulama Kodu</label><input id="regCode" inputmode="numeric" maxlength="6" placeholder="123456"></div>
      <div class="row" style="margin-bottom:0">
        <button class="btn" style="flex:1" onclick="verifyAndCreateAccount()">Doğrula ve Hesabı Aç</button>
        <button class="btn ghost" onclick="resendRegCode()">Tekrar</button>
      </div>
      <button class="link-btn" onclick="setGateMode('register')">← Bilgileri değiştir</button>
    </div>

    <!-- Giriş Yap -->
    <div id="paneLogin" style="display:none">
      <div class="field"><label>Kullanıcı Adı veya E-posta</label><input id="loginId" type="text" placeholder="OmerTR veya mail"></div>
      <div class="field"><label>Şifre</label><input id="loginPass" type="password" placeholder="Şifren"></div>
      <button class="btn" style="width:100%" onclick="submitLogin()">Giriş Yap</button>
      <button class="link-btn" onclick="setGateMode('reset')">Şifremi unuttum</button>
    </div>

    <!-- Şifremi Unuttum -->
    <div id="paneReset" style="display:none">
      <div class="field"><label>Kayıtlı E-posta</label><input id="resetEmail" type="email" placeholder="ornek@mail.com"></div>
      <div class="row">
        <button class="btn sm" id="resetSendBtn" onclick="sendResetCode()">Sıfırlama Kodu Gönder</button>
      </div>
      <div class="field"><label>6 Haneli Kod</label><input id="resetCode" inputmode="numeric" maxlength="6" placeholder="123456"></div>
      <div class="field"><label>Yeni Şifre</label><input id="resetNewPass" type="password" placeholder="En az 6 karakter"></div>
      <button class="btn" style="width:100%" onclick="confirmResetPassword()">Şifreyi Güncelle</button>
    </div>

    <div class="st" id="gateStatus"></div>
  </div>
</div>

<div id="toast"></div>
<div id="modal"><div class="mb" id="mb"></div></div>

<script>
const API="https://fortnite-api.com", VERIFY_ENDPOINT="/api/send-verify", app=document.getElementById("app");
const OTP_TTL_MS=5*60*1000;

/* Eski kayıtlı tüm hesapları sil */
["fnPanelUsers_v2","fnPanelSession_v2","fnPanelUsers_v3","fnPanelSession_v3"].forEach(k=>{try{localStorage.removeItem(k)}catch{}});
const DB_KEY="fnPanelUsers_v4", SES_KEY="fnPanelSession_v4";

const PALETTES=[
  {id:"chrome",name:"Krom",swatch:"#38bdf8",bg:"#070b14",bg2:"#0d1528",panel:"#0e1629",card:"#141f38",line:"rgba(148,163,184,.18)",accent:"#38bdf8",accent2:"#a855f7",accent3:"#f59e0b",glow:"rgba(56,189,248,.22)",glow2:"rgba(168,85,247,.18)"},
  {id:"night",name:"Gece",swatch:"#f1f5f9",bg:"#090b10",bg2:"#121622",panel:"#111520",card:"#181e2e",line:"rgba(226,232,240,.16)",accent:"#e2e8f0",accent2:"#60a5fa",accent3:"#f59e0b",glow:"rgba(226,232,240,.14)",glow2:"rgba(96,165,250,.14)"},
  {id:"amber",name:"Kehribar",swatch:"#fbbf24",bg:"#0f0a06",bg2:"#1c1209",panel:"#1d130a",card:"#291b0f",line:"rgba(251,191,36,.20)",accent:"#fbbf24",accent2:"#f97316",accent3:"#ec4899",glow:"rgba(251,191,36,.22)",glow2:"rgba(249,115,22,.18)"},
  {id:"emerald",name:"Zümrüt",swatch:"#34d399",bg:"#06100d",bg2:"#0b1e18",panel:"#0c201a",card:"#122e25",line:"rgba(52,211,153,.20)",accent:"#34d399",accent2:"#38bdf8",accent3:"#facc15",glow:"rgba(52,211,153,.22)",glow2:"rgba(56,189,248,.16)"},
  {id:"crimson",name:"Kızıl",swatch:"#fb7185",bg:"#12060b",bg2:"#230b16",panel:"#240c17",card:"#331222",line:"rgba(251,113,133,.22)",accent:"#fb7185",accent2:"#c084fc",accent3:"#fbbf24",glow:"rgba(251,113,133,.23)",glow2:"rgba(192,132,252,.17)"}
];
const PAL_KEY="fnPaletteColorLogo_v1";
function applyPalette(id,notify=false){
  const p=PALETTES.find(x=>x.id===id)||PALETTES[0], s=document.documentElement.style;
  ["bg","bg2","panel","card","line","accent","accent2","accent3","glow","glow2"].forEach(k=>s.setProperty("--"+k,p[k]));
  try{localStorage.setItem(PAL_KEY,p.id)}catch{}
  document.querySelectorAll(".dot").forEach(b=>b.classList.toggle("on",b.dataset.p===p.id));
  if(notify)toast("Palet: "+p.name);
}
document.getElementById("dots").innerHTML=PALETTES.map(p=>`<button type="button" class="dot" data-p="${p.id}" title="${p.name}" style="background:${p.swatch}" onclick="applyPalette('${p.id}',true)"></button>`).join("");

const ICONS={
  shop:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><path d="M4 8h16l-1.4 11.5a2 2 0 0 1-2 1.7H7.4a2 2 0 0 1-2-1.7L4 8Z" fill="#f97316" fill-opacity=".4" stroke="#fb923c" stroke-width="1.8"/></svg></span>`,
  news:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="#38bdf8" fill-opacity=".3" stroke="#7dd3fc" stroke-width="1.8"/></svg></span>`,
  cosm:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6" fill="#22d3ee" fill-opacity=".3" stroke="#67e8f9" stroke-width="1.8"/><path d="m16 16 4 4" stroke="#e879f9" stroke-width="2.2"/></svg></span>`,
  map:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><path d="m9 5-5.5 2.5v12L9 17l6 2.5 5.5-2.5v-12L15 7.5 9 5Z" fill="#10b981" fill-opacity=".35" stroke="#6ee7b7" stroke-width="1.8"/></svg></span>`,
  stats:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="12" width="3.5" height="8" rx="1" fill="#fb7185"/><rect x="10.2" y="6" width="3.5" height="14" rx="1" fill="#38bdf8"/><rect x="16.4" y="9.5" width="3.5" height="10.5" rx="1" fill="#facc15"/></svg></span>`,
  convert:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="6.5" width="11.5" height="11" rx="2.5" fill="#a855f7" fill-opacity=".35" stroke="#e879f9" stroke-width="1.8"/></svg></span>`,
  account:`<span class="ico"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="3.8" fill="#fbbf24"/><path d="M5 19.5a7 7 0 0 1 14 0" fill="#fb7185" fill-opacity=".35" stroke="#fda4af" stroke-width="1.8"/></svg></span>`
};
const tabs={shop:"Mağaza",news:"Haberler",cosm:"Kozmetik Ara",map:"Harita",stats:"İstatistikler",convert:"Video Dönüştür",account:"Hesabım"};
const nav=document.getElementById("nav");
Object.entries(tabs).forEach(([k,v])=>{const b=document.createElement("button");b.innerHTML=(ICONS[k]||"")+"<span>"+v+"</span>";b.dataset.k=k;b.onclick=()=>go(k);nav.appendChild(b)});

const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let toastT;
function toast(m){const el=document.getElementById("toast");el.textContent=m;el.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("on"),2200)}
async function get(p,h){const r=await fetch(API+p,{headers:h});const j=await r.json();if(!r.ok)throw new Error(j.error||("Hata "+r.status));return j.data}

const loadDB=()=>{try{return JSON.parse(localStorage.getItem(DB_KEY)||"{}")}catch{return{}}};
const saveDB=db=>{try{localStorage.setItem(DB_KEY,JSON.stringify(db))}catch{}};
const getSession=()=>{try{return localStorage.getItem(SES_KEY)||""}catch{return""}};
const setSession=id=>{try{if(id)localStorage.setItem(SES_KEY,id);else localStorage.removeItem(SES_KEY)}catch{}};
function currentUser(){const id=getSession();const u=id?loadDB()[id]:null;return u&&u.emailVerified?u:null}
function updateUser(id,fn){const db=loadDB();if(!db[id])return null;fn(db[id]);saveDB(db);renderAuthBar();return db[id]}
async function sha256(str){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(str));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}

let pendingReg=null, pendingReset=null, gateMode="register";
function setGateStatus(m,c=""){const el=document.getElementById("gateStatus");el.className="st on "+c;el.textContent=m}
function setGateMode(m){
  gateMode=m;
  document.getElementById("paneReg").style.display=m==="register"?"block":"none";
  document.getElementById("paneVerify").style.display=m==="verify"?"block":"none";
  document.getElementById("paneLogin").style.display=m==="login"?"block":"none";
  document.getElementById("paneReset").style.display=m==="reset"?"block":"none";
  document.getElementById("tabReg").classList.toggle("on",m==="register"||m==="verify");
  document.getElementById("tabLogin").classList.toggle("on",m==="login");
  document.getElementById("tabReset").classList.toggle("on",m==="reset");
  document.getElementById("gateStatus").className="st";
}
function lockGate(mode="register"){
  setGateMode(mode);
  document.getElementById("gate").classList.add("on");
}
async function postOtp(email,code,username){
  const r=await fetch(VERIFY_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,to:email,code,username})});
  const text=await r.text();let j={};try{j=JSON.parse(text)}catch{}
  if(!r.ok)throw new Error(j.error?.message||j.error||j.message||("HTTP "+r.status));
}
async function startRegistration(){
  const raw=document.getElementById("regUser").value.trim(), id=raw.toLowerCase();
  const email=document.getElementById("regEmail").value.trim().toLowerCase();
  const pass=document.getElementById("regPass").value;
  const db=loadDB();
  if(raw.length<2)return setGateStatus("Kullanıcı adı en az 2 karakter olmalı.","bad");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return setGateStatus("Geçerli bir e-posta adresi zorunludur.","bad");
  if(pass.length<6)return setGateStatus("Şifre en az 6 karakter olmalı.","bad");
  if(db[id])return setGateStatus("Bu kullanıcı adı zaten kayıtlı.","bad");
  if(Object.values(db).some(u=>u.email===email))return setGateStatus("Bu e-posta zaten kayıtlı.","bad");

  const btn=document.getElementById("regSendBtn");btn.disabled=true;
  setGateStatus("Doğrulama kodu gönderiliyor…");
  try{
    const code=String(Math.floor(100000+Math.random()*900000));
    const passHash=await sha256(pass);
    await postOtp(email,code,raw);
    pendingReg={id,name:raw,email,passHash,code,exp:Date.now()+OTP_TTL_MS};
    document.getElementById("verifyInfo").textContent=email+" adresine 6 haneli kod gönderildi (5 dk geçerli).";
    setGateMode("verify");
    setGateStatus("Kod gönderildi. Doğrulamadan hesap açılmaz.","ok");
  }catch(e){setGateStatus("Gönderilemedi: "+e.message,"bad")}
  finally{btn.disabled=false}
}
async function resendRegCode(){
  if(!pendingReg)return setGateMode("register");
  const code=String(Math.floor(100000+Math.random()*900000));
  pendingReg.code=code;pendingReg.exp=Date.now()+OTP_TTL_MS;
  setGateStatus("Kod yeniden gönderiliyor…");
  try{await postOtp(pendingReg.email,code,pendingReg.name);setGateStatus("Yeni kod gönderildi.","ok")}
  catch(e){setGateStatus("Gönderilemedi: "+e.message,"bad")}
}
function verifyAndCreateAccount(){
  if(!pendingReg)return setGateMode("register");
  const code=document.getElementById("regCode").value.trim();
  if(Date.now()>pendingReg.exp)return setGateStatus("Kodun süresi doldu. Tekrar gönder.","bad");
  if(code!==pendingReg.code)return setGateStatus("Kod hatalı.","bad");
  const db=loadDB();
  db[pendingReg.id]={id:pendingReg.id,name:pendingReg.name,email:pendingReg.email,passHash:pendingReg.passHash,emailVerified:true,favorites:[],conversions:[]};
  saveDB(db);setSession(pendingReg.id);pendingReg=null;
  document.getElementById("gate").classList.remove("on");
  renderAuthBar();toast("Hesabın doğrulandı ve açıldı");go("shop");
}
async function submitLogin(){
  const rawId=document.getElementById("loginId").value.trim().toLowerCase();
  const pass=document.getElementById("loginPass").value;
  const db=loadDB();
  const u=db[rawId]||Object.values(db).find(x=>x.email===rawId);
  if(!u||!u.emailVerified)return setGateStatus("Hesap bulunamadı veya doğrulanmamış.","bad");
  if(u.passHash!==await sha256(pass))return setGateStatus("Bilgiler hatalı.","bad");
  setSession(u.id);document.getElementById("gate").classList.remove("on");
  renderAuthBar();toast("Hoş geldin "+u.name);go("shop");
}
async function sendResetCode(){
  const email=document.getElementById("resetEmail").value.trim().toLowerCase();
  const u=Object.values(loadDB()).find(x=>x.email===email&&x.emailVerified);
  if(!u)return setGateStatus("Bu e-postaya bağlı doğrulanmış hesap yok.","bad");
  const btn=document.getElementById("resetSendBtn");btn.disabled=true;
  setGateStatus("Sıfırlama kodu gönderiliyor…");
  try{
    const code=String(Math.floor(100000+Math.random()*900000));
    await postOtp(email,code,u.name);
    pendingReset={id:u.id,email,code,exp:Date.now()+OTP_TTL_MS};
    setGateStatus("Sıfırlama kodu "+email+" adresine gönderildi.","ok");
  }catch(e){setGateStatus("Gönderilemedi: "+e.message,"bad")}
  finally{btn.disabled=false}
}
async function confirmResetPassword(){
  if(!pendingReset)return setGateStatus("Önce sıfırlama kodu gönder.","bad");
  const code=document.getElementById("resetCode").value.trim();
  const np=document.getElementById("resetNewPass").value;
  if(Date.now()>pendingReset.exp)return setGateStatus("Kodun süresi doldu.","bad");
  if(code!==pendingReset.code)return setGateStatus("Kod hatalı.","bad");
  if(np.length<6)return setGateStatus("Yeni şifre en az 6 karakter olmalı.","bad");
  const hash=await sha256(np);
  updateUser(pendingReset.id,u=>{u.passHash=hash});
  pendingReset=null;
  setGateMode("login");
  setGateStatus("Şifren güncellendi, giriş yapabilirsin.","ok");
}
function logout(){setSession("");renderAuthBar();lockGate("login")}

function renderAuthBar(){
  const u=currentUser(), bar=document.getElementById("authBar");
  if(!u){bar.innerHTML=`<button class="btn sm" onclick="lockGate('register')">Kayıt / Giriş</button>`;return}
  bar.innerHTML=`<div class="u-card"><div class="u-av">${esc(u.name[0].toUpperCase())}</div><div><b>${esc(u.name)} · ✓</b><small>${(u.favorites||[]).length} favori · ${(u.conversions||[]).length} video</small></div></div>
    <button class="btn sm ghost" onclick="logout()">Çıkış Yap</button>`;
}

let onlyFavs=false,onlySale=false,onlyNew=false,sortMode="default";
function itemKey(e){const x=info(e);return (e.offerId||x.name)+"::"+e.finalPrice}
function isFav(k){const u=currentUser();return !!(u?.favorites?.includes(k))}
function toggleFav(ev,k){ev.stopPropagation();const u=currentUser();if(!u)return lockGate("login");updateUser(u.id,me=>{me.favorites=me.favorites||[];const i=me.favorites.indexOf(k);if(i>=0)me.favorites.splice(i,1);else me.favorites.push(k)});if(location.hash.slice(1)==="shop")renderShop()}
function addConv(entry){const u=currentUser();if(!u)return;updateUser(u.id,me=>{me.conversions=me.conversions||[];me.conversions.unshift(Object.assign({date:new Date().toLocaleString("tr-TR")},entry));me.conversions=me.conversions.slice(0,30)})}
function histHTML(){const u=currentUser(),list=u?.conversions||[];if(!list.length)return `<div class="msg">Kayıt yok.</div>`;return `<div class="hist">`+list.map(c=>`<div class="hist-row"><div><b>${esc(c.filename)}</b><small>${esc(c.format.toUpperCase())} · ${esc(c.date)}</small></div><a class="btn sm ghost" href="${esc(c.url)}" target="_blank" rel="noopener" download="${esc(c.filename)}">İndir</a></div>`).join("")+`</div>`}

const modal=document.getElementById("modal");
modal.onclick=e=>{if(e.target===modal)modal.classList.remove("on")};
document.onkeydown=e=>{if(e.key==="Escape")modal.classList.remove("on")};

let ENTRIES=[],VB="https://fortnite-api.com/images/vbuck.png",CUR=[],SEARCH=[];
const vbi=()=>'<img class="vb" src="'+esc(VB)+'" alt="" onerror="this.style.display=\'none\'">';
const fd=d=>d?new Date(d).toLocaleDateString("tr-TR"):"-";
function info(e){const its=e.brItems||[],it=its[0]||e.tracks?.[0]||e.cars?.[0]||e.instruments?.[0]||{};return{name:e.bundle?.name||it.name||it.title||e.devName||"Ürün",render:!!e.newDisplayAsset?.renderImages?.[0]?.image,img:e.newDisplayAsset?.renderImages?.[0]?.image||e.bundle?.image||it.images?.featured||it.images?.icon||it.albumArt||"",its,it}}
function card(e,i){const x=info(e),m=(e.tileSize||"").match(/(\d)_x_(\d)/),w=m?+m[1]:1,h=m?+m[2]:1,isNew=e.brItems?.[0]?.shopHistory?.length===1,sale=e.regularPrice>e.finalPrice,fk=itemKey(e),fav=isFav(fk);return `<div class="card" style="grid-column:span ${w};grid-row:span ${h}" onclick="openItem(${i})"><img class="${x.render?'ch':''}" loading="lazy" src="${esc(x.img)}" alt="">${isNew?'<div class="badge">Yeni</div>':''}${sale?'<div class="badge sale">İndirim</div>':''}<button type="button" class="fav ${fav?'on':''}" onclick="toggleFav(event,'${esc(fk)}')">${fav?'♥':'♡'}</button><div class="meta"><div class="nm">${esc(x.name)}</div><div class="pr">${vbi()}${esc(e.finalPrice)}${sale?' <s>'+esc(e.regularPrice)+'</s>':''}</div></div></div>`}
function showDetail(it,o){o=o||{};const img=o.img||it.images?.featured||it.images?.icon||"",sh=it.shopHistory||[],vid=it.showcaseVideo,isE=it.type?.value==="emote";const st=[["Nadirlik",it.rarity?.displayValue],["Tür",it.type?.displayValue],["Set",it.set?.value],["Eklenme",fd(it.added)],["Giriş",sh.length?sh.length+" kez":null],["Fiyat",o.price!=null?o.price+" V-Bucks":null]].filter(x=>x[1]);const subs=(o.subs||[]).map((b,j)=>`<div class="sub" onclick="openSub(${j})"><img src="${esc(b.images?.icon||"")}" alt=""><span><b>${esc(b.name)}</b><br><small style="color:var(--muted)">${esc(b.type?.displayValue||"")}</small></span></div>`).join("");document.getElementById("mb").innerHTML=`<img class="h" src="${esc(img)}" alt=""><div class="d"><h3>${esc(o.name||it.name)}</h3><p>${esc(o.desc||it.description||"")}</p><div class="row">${o.favKey?`<button class="btn sm ghost" onclick="toggleFav(event,'${esc(o.favKey)}');modal.classList.remove('on')">${isFav(o.favKey)?'Favoriden Çıkar':'Favorile'}</button>`:''}${vid?`<button class="btn sm" onclick="playVid('${esc(vid)}')">Önizle</button>`:(isE?`<a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent((o.name||it.name)+' fortnite emote')}">YouTube</a>`:'')}</div><div class="sg">${st.map(x=>`<div><small>${x[0]}</small><b>${esc(x[1])}</b></div>`).join("")}</div>${subs}</div>`;modal.classList.add("on")}
function playVid(id){const h=document.querySelector("#mb .h"),f=document.createElement("iframe");f.className="h";f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&mute=1&loop=1&playlist="+encodeURIComponent(id);f.allow="autoplay; fullscreen";h.replaceWith(f)}
function openItem(i){const e=ENTRIES[i],x=info(e);CUR=e.bundle?x.its:[];showDetail(x.it,{name:x.name,img:x.img,price:e.finalPrice,desc:e.bundle?.info||x.it.description,subs:CUR,favKey:itemKey(e)})}
function openSub(j){showDetail(CUR[j],{})}
function openSearch(j){CUR=[];showDetail(SEARCH[j],{})}

function renderShop(){
  const q=(document.getElementById("f")?.value||"").toLowerCase(),saleN=ENTRIES.filter(e=>e.regularPrice>e.finalPrice).length,newN=ENTRIES.filter(e=>e.brItems?.[0]?.shopHistory?.length===1).length,favN=(currentUser()?.favorites||[]).length;
  const idxs=ENTRIES.map((e,i)=>i).filter(i=>{const e=ENTRIES[i];if(onlyFavs&&!isFav(itemKey(e)))return false;if(onlySale&&!(e.regularPrice>e.finalPrice))return false;if(onlyNew&&!(e.brItems?.[0]?.shopHistory?.length===1))return false;if(q&&!info(e).name.toLowerCase().includes(q))return false;return true});
  if(sortMode==="price_asc")idxs.sort((a,b)=>ENTRIES[a].finalPrice-ENTRIES[b].finalPrice);if(sortMode==="price_desc")idxs.sort((a,b)=>ENTRIES[b].finalPrice-ENTRIES[a].finalPrice);if(sortMode==="name")idxs.sort((a,b)=>info(ENTRIES[a]).name.localeCompare(info(ENTRIES[b]).name,"tr"));
  const g={};if(sortMode==="default")idxs.forEach(i=>{const e=ENTRIES[i],n=e.layout?.name||"Diğer";(g[n]=g[n]||{rank:e.layout?.rank??0,idx:e.layout?.index??99,list:[]});g[n].list.push(i)});else g["Sonuçlar"]={rank:999,idx:0,list:idxs};
  const names=Object.keys(g).sort((a,b)=>g[b].rank-g[a].rank||g[a].idx-g[b].idx);
  let html=`<div class="metrics"><div class="metric" style="--mc:#38bdf8"><div><small>Toplam</small><b>${ENTRIES.length}</b></div></div><div class="metric" style="--mc:#fb7185"><div><small>İndirim</small><b>${saleN}</b></div></div><div class="metric" style="--mc:#fbbf24"><div><small>Yeni</small><b>${newN}</b></div></div><div class="metric" style="--mc:#c084fc"><div><small>Favori</small><b>${favN}</b></div></div></div>`;
  if(sortMode==="default")html+=`<div class="chips">${names.map((n,k)=>`<button class="chip" onclick="document.getElementById('s${k}').scrollIntoView({behavior:'smooth'})">${esc(n)}</button>`).join("")}</div>`;
  names.forEach((n,k)=>{if(g[n].list.length)html+=`<section><div class="sec" id="s${k}"><h2>${esc(n)}</h2><span>${g[n].list.length}</span></div><div class="grid">${g[n].list.map(i=>card(ENTRIES[i],i)).join("")}</div></section>`});
  document.getElementById("shopOut").innerHTML=html||'<div class="msg">Eşleşen ürün yok.</div>';
  document.getElementById("favF").classList.toggle("on",onlyFavs);document.getElementById("saleF").classList.toggle("on",onlySale);document.getElementById("newF").classList.toggle("on",onlyNew);
}

const views={
  async shop(){const d=await get("/v2/shop?language=tr");ENTRIES=d.entries||[];if(d.vbuckIcon)VB=d.vbuckIcon;app.innerHTML=`<div class="toolbar"><input id="f" placeholder="Ara…"><select id="sortSel"><option value="default">Kategori</option><option value="price_asc">Fiyat: Artan</option><option value="price_desc">Fiyat: Azalan</option><option value="name">İsim: A-Z</option></select><button class="chip" id="favF">Favoriler</button><button class="chip" id="saleF">İndirim</button><button class="chip" id="newF">Yeni</button></div><div id="shopOut"></div>`;document.getElementById("sortSel").value=sortMode;document.getElementById("sortSel").onchange=e=>{sortMode=e.target.value;renderShop()};document.getElementById("f").oninput=renderShop;document.getElementById("favF").onclick=()=>{onlyFavs=!onlyFavs;renderShop()};document.getElementById("saleF").onclick=()=>{onlySale=!onlySale;renderShop()};document.getElementById("newF").onclick=()=>{onlyNew=!onlyNew;renderShop()};renderShop();startCd()},
  async news(){const d=await get("/v2/news/br?language=tr"),l=d.motds||[];app.innerHTML='<div class="news">'+l.map(n=>`<div class="nw"><img loading="lazy" src="${esc(n.image||n.tileImage)}" alt=""><div><b>${esc(n.title)}</b><small>${esc(n.body)}</small></div></div>`).join("")+'</div>'},
  async cosm(){app.innerHTML='<div class="row"><input id="q" placeholder="Kozmetik adı" style="flex:1;max-width:360px"><button class="btn" id="go">Ara</button></div><div id="res"></div>';const run=async()=>{const q=document.getElementById("q").value.trim();if(!q)return;const r=await get("/v2/cosmetics/br/search/all?language=tr&matchMethod=contains&name="+encodeURIComponent(q));SEARCH=r.slice(0,60);document.getElementById("res").innerHTML='<div class="grid" style="grid-auto-rows:190px">'+SEARCH.map((c,j)=>`<div class="card" onclick="openSearch(${j})"><img loading="lazy" src="${esc(c.images?.icon||"")}" alt=""><div class="meta"><div class="nm">${esc(c.name)}</div><div class="pr">${esc(c.rarity?.displayValue||"")}</div></div></div>`).join("")+'</div>'};document.getElementById("go").onclick=run;document.getElementById("q").onkeydown=e=>{if(e.key==="Enter")run()}},
  async map(){const d=await get("/v1/map?language=tr");app.innerHTML=`<div class="map"><img src="${esc(d.images.pois||d.images.blank)}" alt="Harita"></div>`},
  async stats(){const key=localStorage.getItem("fnKey")||"";app.innerHTML=`<div class="box"><h2>İstatistikler</h2><div class="field"><label>API Key</label><input id="k" type="password" value="${esc(key)}"></div><div class="row"><input id="n" placeholder="Epic kullanıcı adı" style="flex:1"><button class="btn" id="go">Getir</button></div><div id="res"></div></div>`;document.getElementById("go").onclick=async()=>{const k=document.getElementById("k").value.trim(),n=document.getElementById("n").value.trim();if(!k||!n)return;localStorage.setItem("fnKey",k);const d=await get("/v2/stats/br/v2?accountType=epic&name="+encodeURIComponent(n),{Authorization:k}),o=d.stats.all.overall;const m=[["Galibiyet",o.wins],["Öldürme",o.kills],["Maç",o.matches],["K/D",o.kd],["Win %",o.winRate],["Top 10",o.top10]];document.getElementById("res").innerHTML='<div class="stats">'+m.map(([a,b])=>`<div class="stat"><b>${esc(b??"-")}</b><span>${a}</span></div>`).join("")+'</div>'}},
  async convert(){const ccKey=localStorage.getItem("ccApiKey")||"";app.innerHTML=`<div class="box"><h2>Video Dönüştürücü</h2><div class="field"><label>API Key</label><input id="ccKey" type="password" value="${esc(ccKey)}"></div><div class="field"><label>Dosya</label><label class="drop"><input id="cvFile" type="file" accept="video/*"><b id="ft">Dosya seç</b></label></div><div class="field"><label>Format</label><select id="cvFmt"><option value="mp4">MP4</option><option value="mkv">MKV</option><option value="mov">MOV</option><option value="webm">WEBM</option><option value="gif">GIF</option><option value="mp3">MP3</option></select></div><button class="btn" id="cvGo" style="width:100%">Başlat</button><div class="pbar" id="pbar"><i id="pfill"></i></div><div class="st" id="st"></div><div id="out"></div><div style="margin-top:20px"><b>Geçmiş</b>${histHTML()}</div></div>`;const fi=document.getElementById("cvFile"),ft=document.getElementById("ft"),goB=document.getElementById("cvGo"),st=document.getElementById("st"),pb=document.getElementById("pbar"),pf=document.getElementById("pfill"),out=document.getElementById("out");fi.onchange=()=>ft.textContent=fi.files[0]?.name||"Dosya seç";const setS=(m,c="",p=null)=>{st.className="st on "+c;st.textContent=m;if(p!==null){pb.classList.add("on");pf.style.width=p+"%"}};goB.onclick=async()=>{const key=document.getElementById("ccKey").value.trim(),f=fi.files[0],fmt=document.getElementById("cvFmt").value;out.innerHTML="";if(!key||!f)return setS("API key ve dosya gerekli.","bad");localStorage.setItem("ccApiKey",key);goB.disabled=true;try{setS("Görev açılıyor…","",15);const jr=await fetch("https://api.cloudconvert.com/v2/jobs",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({tasks:{"u":{operation:"import/upload"},"c":{operation:"convert",input:"u",output_format:fmt},"e":{operation:"export/url",input:"c"}}})});const jj=await jr.json();if(!jr.ok)throw new Error(jj.message||"API hatası");const form=jj.data.tasks.find(t=>t.name==="u").result.form,fd=new FormData();Object.entries(form.parameters).forEach(([k,v])=>fd.append(k,v));fd.append("file",f);setS("Yükleniyor…","",45);if(!(await fetch(form.url,{method:"POST",body:fd})).ok)throw new Error("Yükleme hatası");setS("Dönüştürülüyor…","",75);let url="",name="";while(!url){await new Promise(r=>setTimeout(r,2500));const cr=await fetch("https://api.cloudconvert.com/v2/jobs/"+jj.data.id,{headers:{"Authorization":"Bearer "+key}});const cj=await cr.json();if(cj.data.status==="finished"){const file=cj.data.tasks.find(t=>t.name==="e")?.result?.files?.[0];url=file.url;name=file.filename||("output."+fmt)}else if(cj.data.status==="error")throw new Error("Dönüştürme hatası")}addConv({filename:name,format:fmt,url});setS("Tamamlandı.","ok",100);out.innerHTML=`<a class="btn" href="${esc(url)}" target="_blank" rel="noopener" download="${esc(name)}">İndir: ${esc(name)}</a>`}catch(e){setS(e.message,"bad",0)}finally{goB.disabled=false}}},
  async account(){const u=currentUser();if(!u)return lockGate("login");app.innerHTML=`<div class="box"><div class="row" style="justify-content:space-between"><h2>${esc(u.name)}</h2><span class="pill">E-posta Doğrulandı</span></div><p class="msg">${esc(u.email)} · ${(u.favorites||[]).length} favori · ${(u.conversions||[]).length} video</p><button class="btn ghost" onclick="logout()">Çıkış Yap</button><div style="margin-top:20px"><b>Geçmiş</b>${histHTML()}</div></div>`}
};

function go(k){
  if(!currentUser())return lockGate("register");
  [...nav.children].forEach(b=>b.classList.toggle("on",b.dataset.k===k));
  document.getElementById("pageTitle").textContent=tabs[k]||"Fortnite Panelim";
  document.getElementById("cd").style.display=k==="shop"?"inline-block":"none";
  location.hash=k;app.innerHTML='<div class="msg">Yükleniyor…</div>';
  views[k]().catch(e=>{app.innerHTML='<div class="msg err">'+esc(e.message)+'</div>'});
}
let cdT;
function startCd(){clearInterval(cdT);const t=()=>{const el=document.getElementById("cd");if(!el)return;const n=new Date(),nx=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1),ms=nx-n,f=v=>String(v).padStart(2,"0");el.innerHTML='Yenilenme <b>'+f(Math.floor(ms/36e5))+':'+f(Math.floor(ms/6e4)%60)+':'+f(Math.floor(ms/1e3)%60)+'</b>'};t();cdT=setInterval(t,1000)}

applyPalette(localStorage.getItem(PAL_KEY)||"chrome");
renderAuthBar();
if(currentUser())go(tabs[location.hash.slice(1)]?location.hash.slice(1):"shop");
else lockGate("register");
</script>
</body>
</html>
