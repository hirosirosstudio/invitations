/* © hirosirosstudio. All rights reserved. Copying, reselling or redistributing this code or design is not allowed. */
(function(){
var KEYS={lang:"l",n1:"a",n2:"b",date:"d",time:"t",parents:"p",intro:"i",cv:"c",ca:"e",rv:"r",ra:"g",rt:"h",story:"s",sch:"j",dress:"k",dressNote:"m",stay:"n",gifts:"o",giftLink:"q",info:"u",footer:"v",yt:"y",form:"f",by:"z"};
var LT=["parents","intro","story","sch","dress","dressNote","stay","gifts","info","footer","cv","rv"];
var TIMES=["15:30","16:00","16:45","18:30","20:30"];
function samples(l){ var s=I18N.s[l]||I18N.s.en,g=I18N.g[l]||I18N.g.en,o={}; LT.forEach(function(k){ o[k]=k==="parents"?g.together:k==="sch"?s.sch.split("~").map(function(x,i){return TIMES[i]+" | "+x}).join("\n"):s[k]; }); return o; }
function defaults(l){ var o={lang:l,n1:"Amelia",n2:"Julian",date:"2027-09-18",time:"16:00",ca:"12 Chapel Lane, Rosewood",ra:"48 Manor Road, Rosewood",rt:"17:00",giftLink:"",yt:"",form:"",by:"2027-08-01"},s=samples(l); for(var k in s) o[k]=s[k]; return o; }
function b64(u){ var s=""; u.forEach(function(c){s+=String.fromCharCode(c)}); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); }
function un64(t){ t=t.replace(/-/g,"+").replace(/_/g,"/"); while(t.length%4)t+="="; var b=atob(t),u=new Uint8Array(b.length); for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i); return u; }
async function pipe(u,S){ return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer()); }
async function enc(d){ var s=samples(d.lang),o={}; for(var k in KEYS){ var v=(d[k]||""); if(k in s){ if(v!==s[k]) o[KEYS[k]]=v; } else if(v) o[KEYS[k]]=v; }
  var raw=new TextEncoder().encode(JSON.stringify(o)); try{ if(window.CompressionStream&&window.DecompressionStream){ var z=await pipe(raw,new CompressionStream("deflate-raw")); if(z.length<raw.length) return "z="+b64(z); } }catch(e){} return "d="+b64(raw); }
async function dec(h){ var m=/[#&]([zd])=([\w-]+)/.exec(h||""); if(!m) return null; var u=un64(m[2]); if(m[1]==="z") u=await pipe(u,new DecompressionStream("deflate-raw")); var o=JSON.parse(new TextDecoder().decode(u)); if(!o||typeof o!=="object") return null;
  var l=I18N.g[o.l]?o.l:"en",s=samples(l),d={}; for(var k in KEYS){ var v=o[KEYS[k]]; d[k]=typeof v==="string"?v:(k in s?s[k]:""); } d.lang=l; return d; }
function dt(ds,l,o){ var x=new Date(ds+"T12:00:00"); return isNaN(x)?"":new Intl.DateTimeFormat(I18N.loc[l],o).format(x); }
function tm(t,l){ if(!/^\d\d:\d\d$/.test(t||"")) return t||""; return new Intl.DateTimeFormat(I18N.loc[l],l==="en"||l==="gb"?{hour:"numeric",minute:"2-digit",hour12:true}:{hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date("2027-01-01T"+t+":00")); }
function rows(d){ return (d.sch||"").split("\n").map(function(r){ var i=r.indexOf("|"); return i<0?["",r.trim()]:[tm(r.slice(0,i).trim(),d.lang),r.slice(i+1).trim()] }).filter(function(r){return r[0]||r[1]}); }
function ytid(u){ var m=/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/.exec(u||""); return m?m[1]:(/^[\w-]{11}$/.test(u||"")?u:""); }
function formid(u){ var m=/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]{20,})/.exec(u||""); return m?m[1]:(/^[\w-]{30,}$/.test(u||"")?u:""); }
window.W={KEYS:KEYS,LT:LT,samples:samples,defaults:defaults,enc:enc,dec:dec,dt:dt,tm:tm,rows:rows,ytid:ytid,formid:formid};
})();
