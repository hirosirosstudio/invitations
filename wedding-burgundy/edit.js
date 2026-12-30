/* © hirosirosstudio. All rights reserved. */
(async function(){
var $=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))},ST="wed-"+T.id;
var st={get:function(k){try{return localStorage.getItem(ST+k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(ST+k,v)}catch(e){}},del:function(k){try{localStorage.removeItem(ST+k)}catch(e){}}};
var base=location.href.replace(/[?#].*$/,"").replace(/[^\/]*$/,""),D=null,e;
try{D=await W.dec(location.hash)}catch(x){} if(!D){try{D=JSON.parse(st.get("d"))}catch(x){}}
if(!D||!D.lang||!I18N.g[D.lang]){var nl=(navigator.language||"en").toLowerCase(),q=nl==="en-gb"?"gb":nl.slice(0,2);D=W.defaults(I18N.g[q]?q:"en")}
all(".lng").forEach(function(s){Object.keys(I18N.names).forEach(function(k){s.add(new Option(I18N.names[k],k))})});
var F=all("[data-f]"),url="",kind="inv",dev=[390,780],timer,rt=0;
function ui(){ e=I18N.e[D.lang];all("[data-e]").forEach(function(x){x.textContent=e[x.dataset.e]});all("[data-ph]").forEach(function(x){x.placeholder=e[x.dataset.ph];x.setAttribute("aria-label",e[x.dataset.ph])});all(".lng").forEach(function(s){s.value=D.lang});document.documentElement.lang=D.lang==="gb"?"en-GB":D.lang;F.forEach(function(x){x.value=D[x.dataset.f]||""});chk(); }
function chk(){ var v=D.form,m=$("fm"),c="badt",t;if(!v){c="hint";t=e.fNone}else if(/forms\.gle\//.test(v))t=e.fShort;else if(W.formid(v)){c="good";t=e.fOk}else if(/forms\/(u\/\d\/)?d\/[\w-]+\/edit/.test(v))t=e.fEdit;else t=e.fBad;m.className=c;m.textContent=t;return c==="good"; }
function slim(){var o=Object.assign({},D);o.yt=W.ytid(D.yt);o.form=W.formid(D.form);return o}
async function mk(){url=base+"index.html#"+await W.enc(slim());return url}
function size(){ var r=$("fr"),p=r.parentNode,w=p.clientWidth-4,h=(innerWidth<1000?innerHeight-190:p.clientHeight-140),s=Math.min(w/dev[0],h/dev[1],1);if(!(s>0))return;r.style.width=dev[0]*s+"px";r.style.height=dev[1]*s+"px";var f=$("if");f.style.width=dev[0]+"px";f.style.height=dev[1]+"px";f.style.transform="scale("+s+")"; }
async function pv(op){ size();$("if").src=base+"index.html?r="+(++rt)+"#p=1&"+(op?"o=1&":"")+await W.enc(slim()); }
async function sheet(){ var n=++rt,cv=await PRINT.canvas(kind,$("sz").value,D,await mk(),kind==="rs"?760:1000);if(n!==rt)return;cv.setAttribute("role","img");cv.setAttribute("aria-label",e[{inv:"pInv",det:"pDet",rs:"pRs",sign:"pSign"}[kind]]);$("sheet").replaceChildren(cv);
 var sg=kind==="sign",s=PRINT.CARD[kind];$("szl").hidden=!sg;$("oul").hidden=sg;$("crl").hidden=!sg&&$("ou").value!=="single";$("cs").hidden=sg;if(s)$("cs").textContent=s[0]+" × "+s[1]+" in ("+(s[0]*2.54).toFixed(1)+" × "+(s[1]*2.54).toFixed(1)+" cm)";$("qh").hidden=kind!=="rs"; }
function upd(){ F.forEach(function(x){D[x.dataset.f]=x.value.trim()});st.set("d",JSON.stringify(D));chk();$("res").hidden=true;clearTimeout(timer);timer=setTimeout(function(){pv(true)},700); }
F.forEach(function(x){x.addEventListener("input",upd)});
all(".lng").forEach(function(s){s.onchange=function(){ var o=W.samples(D.lang),n=W.samples(s.value);W.LT.forEach(function(k){if(D[k]===o[k])D[k]=n[k]});D.lang=s.value;st.set("d",JSON.stringify(D));ui();$("res").hidden=true;if(!$("app").hidden){pv(true);if(!$("p2").hidden)sheet()} }});
all(".dv button").forEach(function(b){b.onclick=function(){all(".dv button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});dev=b.dataset.d.split(",").map(Number);size()}});
$("rp").onclick=function(){pv(false)};addEventListener("resize",size);
$("pvo").onclick=function(){document.body.classList.add("pvon");pv(false)};all(".pvc")[0].onclick=function(){document.body.classList.remove("pvon")};
function tab(n){ $("p1").hidden=n!==1;$("p2").hidden=n!==2;$("tb1").setAttribute("aria-selected",n===1);$("tb2").setAttribute("aria-selected",n===2);$("pvo").classList.toggle("on",n===1);scrollTo(0,0);n===2?sheet():size(); }
$("tb1").onclick=function(){tab(1)};$("tb2").onclick=function(){tab(2)};
all("#kinds button").forEach(function(b){b.onclick=function(){all("#kinds button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});kind=b.dataset.k;sheet()}});$("sz").onchange=$("ou").onchange=sheet;
function toast(t){var x=$("toast");x.textContent=t;x.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove("on")},1800)}
function save(b,n){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
function fn(){return "wedding-"+({inv:"invitation-5x7",det:"details-5x7",rs:"reply-card-3.5x5",sign:"welcome-sign-"+{s1824:"18x24",s2436:"24x36",sA1:"A1"}[$("sz").value]}[kind])}
async function busy(b,f){var t=b.textContent;b.disabled=true;b.textContent=e.busy;await new Promise(function(r){setTimeout(r,30)});try{await f()}catch(x){console.error(x);toast("Error")}b.disabled=false;b.textContent=t}
$("dp").onclick=function(){busy(this,async function(){var o=$("ou").value;save(await PRINT.pdf(kind,$("sz").value,D,await mk(),{sheet:o,crop:$("cr").checked&&(kind==="sign"||o==="single")}),fn()+(kind!=="sign"&&o!=="single"?"-"+o:"")+".pdf")})};
$("dn").onclick=function(){busy(this,async function(){var c=await PRINT.canvas(kind,$("sz").value,D,await mk(),kind==="sign"?2700:kind==="rs"?1050:1500);save(await new Promise(function(r){c.toBlob(r,"image/png")}),fn()+".png")})};
$("make").onclick=async function(){ if(!D.date){all("[data-f=date]")[0].focus();return}var u=await mk();$("ol").value=u;$("op").href=u;$("el").value=base+"edit.html#"+u.split("#")[1];$("res").hidden=false;$("res").scrollIntoView({behavior:"smooth",block:"nearest"}); };
all("[data-c]").forEach(function(b){b.onclick=async function(){var i=$(b.dataset.c);try{await navigator.clipboard.writeText(i.value)}catch(x){i.select();document.execCommand("copy")}toast(e.copied)}});
$("dq").onclick=async function(){ var h=document.createElement("div"),m=new QRCode(h,{text:await mk(),width:64,height:64,correctLevel:QRCode.CorrectLevel.L})._oQRCode,n=m.getModuleCount(),k=Math.ceil(1400/(n+8)),c=document.createElement("canvas");c.width=c.height=(n+8)*k;var g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.width);g.fillStyle="#111";for(var r=0;r<n;r++)for(var i=0;i<n;i++)if(m.isDark(r,i))g.fillRect((i+4)*k,(r+4)*k,k,k);c.toBlob(function(b){save(b,"wedding-qr-code.png")}); };
$("so").onclick=function(){if(confirm(e.overQ)){D=W.defaults(D.lang);st.del("d");history.replaceState(null,"",location.pathname);ui();pv(true);$("res").hidden=true}};
$("fc").href="https://docs.google.com/forms/d/"+T.form+"/copy";
function go(){ $("gate").remove();$("app").hidden=false;$("pvo").classList.add("on");pv(true); }
$("gf").onsubmit=async function(x){ x.preventDefault();var h=[].map.call(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode($("code").value.trim().toUpperCase()))),function(b){return b.toString(16).padStart(2,"0")}).join("");if(h===T.hash){st.set("k",h);go()}else $("ge").textContent=e.bad; };
ui();if(st.get("k")===T.hash)go();
})();
