/* © hirosirosstudio. All rights reserved. */
(async function(){
var $=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var D=null; try{D=await W.dec(location.hash)}catch(e){} var demo=!D; if(!D){ var ql=(/[?&]lang=(\w\w)/.exec(location.search)||[])[1]; D=W.defaults(I18N.g[ql]?ql:"en"); D.yt="ZEcqHA7dbwM"; }
var pv=/[#&]p=1/.test(location.hash),g=I18N.g[D.lang],l=D.lang;
document.documentElement.lang=l==="gb"?"en-GB":l;
all("[data-g]").forEach(function(e){e.textContent=g[e.dataset.g]});
var V={n1:D.n1,n2:D.n2,names:[D.n1,D.n2].filter(Boolean).join(" & "),parents:D.parents,intro:D.intro,story:D.story,cv:D.cv||D.rv,ca:D.ca,rv:D.rv,ra:D.ra,dress:D.dress,dressNote:D.dressNote,stay:D.stay,gifts:D.gifts,info:D.info,footer:D.footer,
 long:W.dt(D.date,l,{weekday:"long",day:"numeric",month:"long",year:"numeric"}),short:W.dt(D.date,l,{day:"numeric",month:"long",year:"numeric"}),attime:D.time?g.at+" "+W.tm(D.time,l):"",ctime:W.tm(D.time,l),rtime:W.tm(D.rt,l),byline:D.by?g.by.replace("{d}",W.dt(D.by,l,{day:"numeric",month:"long"})):""};
all("[data-t]").forEach(function(e){var v=V[e.dataset.t]||"";e.textContent=v;if(!v)e.style.display="none"});
all("[data-if]").forEach(function(e){if(!D[e.dataset.if])e.style.display="none"});
if(!D.n1||!D.n2) all("h1 em,.icard em").forEach(function(e){e.style.display="none"});
if(!D.cv&&!D.rv)$("places").style.display="none"; if(!D.dress&&!D.stay&&!D.gifts&&!D.info)$("extra").style.display="none";
document.title=V.names;
W.rows(D).forEach(function(r){var li=document.createElement("li"),b=document.createElement("b"),s=document.createElement("span");b.textContent=r[0];s.textContent=r[1];li.append(b,s);$("sch").append(li)});
function map(a,n,ad){ if(!ad&&!n){a.style.display="none";return} a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([n,ad].filter(Boolean).join(", ")); }
map($("m1"),D.cv,D.ca);map($("m2"),D.rv,D.ra);
if(/^https?:\/\//i.test(D.giftLink))$("gl").href=D.giftLink;else $("gl").style.display="none";
/* takvim */
var ds=(D.date||"").replace(/-/g,""),t0=(D.time||"12:00"),S=new Date(D.date+"T"+t0+":00"),ok=!isNaN(S);
if(ok){ var p2=function(n){return String(n).padStart(2,"0")},f=function(x){return x.getFullYear()+p2(x.getMonth()+1)+p2(x.getDate())+"T"+p2(x.getHours())+p2(x.getMinutes())+"00"},E=new Date(+S+8*36e5),loc=[D.cv||D.rv,D.ca||D.ra].filter(Boolean).join(", ");
 $("gcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(V.names)+"&dates="+f(S)+"/"+f(E)+"&location="+encodeURIComponent(loc);
 var esc=function(s){return s.replace(/[\\;,]/g,"\\$&").replace(/\n/g,"\\n")};
 $("ics").href="data:text/calendar;charset=utf-8,"+encodeURIComponent(["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//hirosirosstudio//wedding//EN","BEGIN:VEVENT","UID:"+f(S)+"@invitation","DTSTAMP:"+f(new Date()),"DTSTART:"+f(S),"DTEND:"+f(E),"SUMMARY:"+esc(V.names),"LOCATION:"+esc(loc),"END:VEVENT","END:VCALENDAR"].join("\r\n"));
 var tick=function(){var x=Math.max(0,S-Date.now());$("cD").textContent=Math.floor(x/864e5);$("cH").textContent=Math.floor(x/36e5)%24;$("cM").textContent=Math.floor(x/6e4)%60;$("cS").textContent=Math.floor(x/1e3)%60};tick();setInterval(tick,1000);
}else $("cd").style.display="none";
/* sarki: gorunur YouTube oynaticisi */
var yid=W.ytid(D.yt);
var PA={de:"Pause",fr:"Pause",es:"Pausar",it:"Pausa",nl:"Pauzeren",pt:"Pausar",pl:"Pauza",ru:"Пауза"}[l]||"Pause",fr=null,on=false;
function lab(){$("rec").classList.toggle("on",on);$("mb").textContent=on?PA:g.play;$("cov").setAttribute("aria-label",g.play);$("cov").tabIndex=on?-1:0}
function cmd(f){fr.contentWindow.postMessage(JSON.stringify({event:"command",func:f,args:[]}),"*")}
function play(){ if(!yid)return; if(fr){cmd("playVideo");return}
 fr=document.createElement("iframe");fr.src="https://www.youtube-nocookie.com/embed/"+yid+"?autoplay=1&playsinline=1&rel=0&enablejsapi=1&loop=1&playlist="+yid+"&origin="+encodeURIComponent(location.origin);fr.allow="autoplay; encrypted-media; picture-in-picture";fr.referrerPolicy="strict-origin-when-cross-origin";fr.title=g.song;
 fr.onload=function(){fr.contentWindow.postMessage(JSON.stringify({event:"listening",id:1,channel:"widget"}),"*")};$("yt").append(fr);$("rec").classList.add("wait"); }
addEventListener("message",function(e){ if(!fr||e.source!==fr.contentWindow)return;var m;try{m=JSON.parse(e.data)}catch(x){return}
 var s=m.event==="onStateChange"?m.info:m.info&&m.info.playerState;if(typeof s!=="number")return;var o=s===1||s===3;if(o!==on){on=o;lab()} });
function flip(){on?cmd("pauseVideo"):play()}
if(yid){$("music").hidden=false;$("mono").textContent=[D.n1,D.n2].filter(Boolean).map(function(x){return Array.from(x.trim())[0]}).join(" & ");lab();$("mb").onclick=$("cov").onclick=$("disc").onclick=flip}
/* zarf */
var paged=/1/.test(getComputedStyle(document.documentElement).getPropertyValue("--paged"));
var intro=$("intro"),done=false,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
intro.setAttribute("aria-label",g.open);
function open(e){ if(done)return;done=true;if(e)e.preventDefault();if(yid&&!pv)play();
 (calm?[0,0,0,0,50]:[0,700,1150,2300,3000]).forEach(function(ms,i){setTimeout(function(){intro.classList.add(["s1","s2","s3","s4","gone"][i]);if(i===4){document.body.classList.remove("locked");setTimeout(function(){intro.remove();if(!pv&&!calm&&!paged)tour()},100)}},ms)}); }
/* kendi kendine gezinti: dokununca ya da sona gelince serbest */
function tour(){ var el=document.scrollingElement,live=true,tm,ev=["wheel","touchstart","pointerdown","keydown"];
 function stop(){ if(!live)return;live=false;clearTimeout(tm);ev.forEach(function(n){removeEventListener(n,stop,true)});removeEventListener("blur",stop); }
 ev.forEach(function(n){addEventListener(n,stop,{capture:true,passive:true})});addEventListener("blur",stop);
 var q=[];all(".flow>section").some(function(x){ if(!x.offsetHeight)return false;var vh=innerHeight,h=x.offsetHeight,last=x.id==="rsvp",n=last||h<=vh*1.12?1:1+Math.ceil((h-vh)/(vh*.72)),t=Math.min(7500,Math.max(3200,x.innerText.length*26/n+1800));for(var i=0;i<n;i++)q.push([x,n>1?i/(n-1):-1,t]);return last });
 function go(){ if(!live)return;var s=q.shift();if(!s)return stop();var x=s[0],r=x.getBoundingClientRect(),vh=innerHeight,y0=el.scrollTop,y=y0+r.top+(s[1]<0?(r.height<vh?(r.height-vh)/2:0):(r.height-vh)*s[1]);y=Math.max(0,Math.min(y,el.scrollHeight-vh));
  if(y-y0<24){tm=setTimeout(go,q.length?s[2]*.6:0);return}
  var d=Math.min(2600,1300+(y-y0)*.9),t0=0;requestAnimationFrame(function f(t){ if(!live)return;t0=t0||t;var k=Math.min(1,(t-t0)/d),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo({top:y0+(y-y0)*e,behavior:"instant"});if(k<1)requestAnimationFrame(f);else if(q.length)tm=setTimeout(go,s[2]);else stop() }); }
 tm=setTimeout(go,2600); }
intro.onclick=open;intro.onkeydown=function(e){if(e.key==="Enter"||e.key===" ")open(e)};
if(/[#&]o=1/.test(location.hash)||/[?&]open/.test(location.search)){done=true;intro.remove();document.body.classList.remove("locked")}
if("IntersectionObserver" in window&&!calm){document.body.classList.add("js");var io=new IntersectionObserver(function(x){x.forEach(function(y){if(y.isIntersecting){y.target.classList.add("in");io.unobserve(y.target)}})},{threshold:.08});all(".rv").forEach(function(e){io.observe(e)})}
/* cevap formu */
var F={name:"entry.1397197433",att:"entry.1142084894",num:"entry.639074305",diet:"entry.754242573",note:"entry.981028911"},rf=$("rf"),er=$("er");
rf.onsubmit=function(e){ e.preventDefault();var d=new FormData(rf);er.textContent="";if(!String(d.get("name")||"").trim()||!d.get("att")){er.textContent=g.err;return}
 var b=rf.querySelector("button"),id=W.formid(D.form),fin=function(){rf.hidden=true;$("ty").hidden=false};
 if(demo||pv){fin();return} if(!id){er.textContent=g.nof;return}
 b.disabled=true;b.textContent=g.sending;var q=new URLSearchParams();for(var k in F)q.append(F[k],d.get(k)||"");
 fetch("https://docs.google.com/forms/d/e/"+id+"/formResponse",{method:"POST",mode:"no-cors",body:q}).then(fin).catch(function(){b.disabled=false;b.textContent=g.send;er.textContent=g.net}); };
/* sayfa sayfa: her dokunusta siradaki sayfa */
if(paged){ paged=(function(){
 var B=document.body,cover=document.querySelector(".cover"),flow=document.querySelector(".flow"),wide=matchMedia("(min-width:1000px)"),P=[],cur=0,nav=document.createElement("nav"),
 TX={de:"Zum Fortfahren tippen",fr:"Touchez pour continuer",es:"Toca para continuar",it:"Tocca per continuare",nl:"Tik om verder te gaan",pt:"Toque para continuar",pl:"Dotknij, aby kontynuować",ru:"Нажмите, чтобы продолжить"}[l]||"Tap to continue";
 B.classList.add("paged");
 all(".flow>section,.flow>footer").forEach(function(x){var d=document.createElement("div");d.className="pg"+(x.classList.contains("band")?" pband":"")+(x.dataset.if==="story"?" pst":"");flow.insertBefore(d,x);d.append(x)});
 nav.className="pnav";nav.innerHTML='<button type="button" class="pb" aria-label="‹">‹</button><span class="pd" aria-hidden="true"></span><button type="button" class="pb" aria-label="›">›</button><p class="caps ph"></p>';nav.lastChild.textContent=TX;document.querySelector("main").append(nav);
 var bt=nav.querySelectorAll("button"),dots=nav.querySelector(".pd");bt[0].setAttribute("aria-label","←");bt[1].setAttribute("aria-label","→ "+TX);
 function list(){ var old=P[cur];P=all(".pg").filter(function(d){var c=d.firstElementChild;return !c.hidden&&c.style.display!=="none"});if(!wide.matches)P.unshift(cover);cur=Math.max(0,P.indexOf(old));dots.textContent="";P.forEach(function(){dots.append(document.createElement("i"))});draw() }
 function draw(){ all(".pg,.cover").forEach(function(x){var i=P.indexOf(x);x.classList.toggle("cur",i===cur);x.classList.toggle("old",i>-1&&i<cur);if(x!==cover)x.inert=i!==cur});
  [].forEach.call(dots.children,function(d,i){d.classList.toggle("on",i===cur)});bt[0].disabled=cur===0;bt[1].disabled=cur===P.length-1;nav.classList.toggle("dark",P[cur].classList.contains("pband"));nav.classList.toggle("ivory",P[cur].classList.contains("pst"));nav.lastChild.style.opacity=cur<2&&P.length>1?1:0 }
 function go(d){ var x=P[cur],rest=x.scrollHeight-x.clientHeight-x.scrollTop;if(d>0&&x!==cover&&rest>24){x.scrollBy({top:Math.min(rest,x.clientHeight*.8),behavior:calm?"auto":"smooth"});return}
  var n=cur+d;if(n<0||n>=P.length)return;cur=n;if(P[n]!==cover)P[n].scrollTop=0;draw() }
 bt[0].onclick=function(e){e.stopPropagation();go(-1)};bt[1].onclick=function(e){e.stopPropagation();go(1)};
 document.querySelector("main").addEventListener("click",function(e){ if(e.target.closest("a,button,input,select,textarea,label,form,iframe,.disc,.rec,#ty"))return;go(1) });
 addEventListener("keydown",function(e){ if(!done&&!$("intro"))return;if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)&&e.key===" ")return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!B.classList.contains("paged")||B.classList.contains("locked"))return;
  if(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();go(1)}else if(e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();go(-1)} });
 wide.addEventListener("change",list);list();
 return {show:function(id){var i=P.indexOf($(id).parentNode);if(i>-1){cur=i;draw()}},test:null}; })() }
if(/[#&]rsvp/.test(location.hash)) setTimeout(function(){paged?paged.show("rsvp"):$("rsvp").scrollIntoView()},100);
document.body.classList.add("ready");
})();
