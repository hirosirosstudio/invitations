/* © hirosirosstudio. All rights reserved. */
(function(){
var FONTS={gv:"GV",cg:"CG",ci:"CG",sc:"SC"},B=.125,CARD={inv:[5,7],det:[5,7],rs:[3.5,5]},SIGN={s1824:[18,24],s2436:[24,36],sA1:[23.39,33.11]};
var imgs={},ttf={};
function img(n){ return imgs[n]||(imgs[n]=new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src="img/"+n+".jpg"})); }
async function b64(u){ var b=new Uint8Array(await (await fetch(u)).arrayBuffer()),s="";for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s); }
/* cizim katmani: ayni yerlesim hem ekrana hem PDF'e gider (birim: inc) */
function Cv(ctx,k){ var css=function(f,sz){return (f==="ci"?"italic ":"")+sz*k+"px "+FONTS[f]+",serif"};
 return {w:function(s,f,sz,ls){ctx.font=css(f,sz);ctx.letterSpacing="0px";return ctx.measureText(s).width/k+(ls||0)*sz*Math.max(0,[...s].length-1)},
 t:function(s,x,y,f,sz,c,ls){ctx.font=css(f,sz);ctx.fillStyle=c;ctx.textAlign="left";ctx.textBaseline="alphabetic";if(ls){for(const ch of s){ctx.fillText(ch,x*k,y*k);x+=ctx.measureText(ch).width/k+ls*sz}}else ctx.fillText(s,x*k,y*k)},
 img:function(i,n,x,y,w,h){ctx.drawImage(i,x*k,y*k,w*k,h*k)},r:function(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x*k,y*k,w*k,h*k)}}; }
function Pd(doc){ var pt=72; var set=function(f,sz){doc.setFont(f);doc.setFontSize(sz*pt)},w0=function(s,f,sz){set(f,sz);return doc.getStringUnitWidth(s)*sz};
 return {w:function(s,f,sz,ls){return w0(s,f,sz)+(ls||0)*sz*Math.max(0,[...s].length-1)},
 t:function(s,x,y,f,sz,c,ls){set(f,sz);doc.setTextColor(c);if(ls){for(const ch of s){if(ch!==" ")doc.text(ch,x,y);x+=w0(ch,f,sz)+ls*sz}}else doc.text(s,x,y)},
 img:function(i,n,x,y,w,h){doc.addImage(i,"JPEG",x,y,w,h,n,"NONE")},r:function(x,y,w,h,c){doc.setFillColor(c);doc.rect(x,y,w,h,"F")}}; }
/* yardimcilar */
function fit(p,s,f,sz,max,ls){ var w=p.w(s,f,sz,ls);return w>max?sz*max/w:sz; }
function mid(p,s,cx,y,f,sz,c,max,ls){ if(!s)return;sz=fit(p,s,f,sz,max||99,ls);p.t(s,cx-p.w(s,f,sz,ls)/2,y,f,sz,c,ls);return sz; }
function wrap(p,s,f,sz,max){ var out=[];s.split("\n").forEach(function(l){var cur="";l.split(/\s+/).forEach(function(w){var n=cur?cur+" "+w:w;if(p.w(n,f,sz)>max&&cur){out.push(cur);cur=w}else cur=n});out.push(cur)});return out; }
function para(p,s,cx,y,f,sz,c,max,lh){ wrap(p,s,f,sz,max).forEach(function(l){mid(p,l,cx,y,f,sz,c,max);y+=sz*(lh||1.3)});return y; }
function qr(p,url,cx,y,size,c){ if(!window.QRCode||!url)return;var h=document.createElement("div"),q=new QRCode(h,{text:url,width:64,height:64,correctLevel:QRCode.CorrectLevel.L}),m=q._oQRCode,n=m.getModuleCount(),u=size/(n+8),x=cx-size/2;p.r(x,y,size,size,"#ffffff");
 for(var r=0;r<n;r++)for(var i=0;i<n;i++)if(m.isDark(r,i)){var j=i;while(j+1<n&&m.isDark(r,j+1))j++;p.r(x+(i+4)*u,y+(r+4)*u,(j-i+1)*u*1.004,u*1.02,"#1c1210");i=j} }
function low(s,l){return s.toLocaleLowerCase(I18N.loc[l])}
/* yerlesimler */
function names(p,D,cx,y,sz,max,c,am){ var a=D.n1,b=D.n2;if(!a||!b){mid(p,a||b,cx,y+sz*.6,"gv",sz,c,max);return y+sz*1.1}
 var s=Math.min(fit(p,a,"gv",sz,max),fit(p,b,"gv",sz,max));mid(p,a,cx,y,"gv",s,c,max);mid(p,"&",cx,y+s*.62,"ci",s*.36,am);mid(p,b,cx,y+s*1.42,"gv",s,c,max);return y+s*1.42; }
function card(p,D,Wd,H,k){ var g=I18N.g[D.lang],l=D.lang,A=T.id!=="b",cx=Wd/2,m=Wd*(A?.74:.64),y=H*(A?.275:.235);
 if(D.parents)mid(p,low(D.parents,l),cx,y,"sc",.155*k,T.ink,m*(A?.72:1),.1);
 y=names(p,D,cx,y+.66*k,.7*k,m*(A?.82:1),T.accent,T.gold);
 y=para(p,g.req,cx,y+.5*k,"ci",.17*k,T.ink,m*.86,1.3);
 y+=.2*k;mid(p,W_long(D),cx,y,"cg",.215*k,T.accent,m*(A?.86:1));
 if(D.time){y+=.26*k;mid(p,low(g.at+" "+W.tm(D.time,l),l),cx,y,"sc",.16*k,T.ink,m,.08)}
 var v=D.cv||D.rv,a=D.cv?D.ca:D.ra;if(v){y+=.33*k;mid(p,v,cx,y,"cg",.2*k,T.accent,m*(A?.7:1))}if(a){y+=.23*k;mid(p,a,cx,y,"cg",.145*k,T.ink,m*(A?.62:1))} }
function W_long(D){return W.dt(D.date,D.lang,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
function detail(p,D,Wd,H){ var g=I18N.g[D.lang],l=D.lang,A=T.id!=="b",cx=Wd/2,top=A?1.0:1.12,bot=H-(A?1.0:1.0),s=1,draw=function(q,dry){ var y=top+(A?.35:.3),mx=Wd*(A?.74:.66);
  if(!dry)mid(q,g.details,A?cx+(T.id==="a"?.2:-.25):cx,y,"gv",.52,T.accent,mx);y+=.42;
  var head=function(t){if(!dry)mid(q,low(t,l),cx,y,"sc",.15*s,T.gold,mx,.1);y+=.23*s};
  var body=function(t,f,z){if(dry)y+=wrap(q,t,f||"cg",(z||.15)*s,mx).length*(z||.15)*s*1.25;else y=para(q,t,cx,y,f||"cg",(z||.15)*s,T.ink,mx,1.25)};
  var R=W.rows(D);if(R.length){head(g.sched);R.forEach(function(r){body([r[0],r[1]].filter(Boolean).join("   "))});y+=.13*s}
  if(D.rv){head(g.rec);body(D.rv);if(D.ra)body(D.ra);y+=.13*s}
  if(D.dress){head(g.dress);body(D.dress);y+=.13*s}if(D.stay){head(g.stay);body(D.stay,"ci",.145);y+=.13*s}if(D.gifts){head(g.gifts);body(D.gifts,"ci",.145)}return y};
 while(draw(p,true)>bot&&s>.55)s-=.04;draw(p,false); }
function reply(p,D,Wd,H,url){ var g=I18N.g[D.lang],l=D.lang,A=T.id!=="b",cx=Wd/2,q=1.55,y=A?1.18:1.4;
 mid(p,g.rsvp,cx+(A?(T.id==="a"?.18:-.2):0),y,"gv",.44,T.accent,Wd*.5);if(D.by)mid(p,g.by.replace("{d}",W.dt(D.by,l,{day:"numeric",month:"long"})),cx,y+.27,"ci",.145,T.ink,Wd*(A?.8:.66));
 qr(p,url,cx,y+.42,q);para(p,g.scan,cx,y+.42+q+.24,"cg",.125,T.ink,1.9,1.25); }
function sign(p,D,Wd,H,url){ var g=I18N.g[D.lang],A=T.id!=="b",k=Wd/5,cx=Wd/2,m=Wd*(A?.8:.66),y=H*(A?.33:.345);
 mid(p,g.welcome,cx,y,"gv",.8*k,T.accent,m*(A?.8:1));mid(p,low(g.tothe,D.lang),cx,y+.42*k,"sc",.2*k,T.gold,m*.8,.12);
 y=names(p,D,cx,y+1.1*k,.66*k,m*.8,T.accent,T.gold);mid(p,W.dt(D.date,D.lang,{day:"numeric",month:"long",year:"numeric"}),cx,y+.46*k,"cg",.2*k,T.ink,m*(A?.6:.9)); }
async function paint(p,kind,size,D,url,bl,ox,oy){ var S=kind==="sign"?SIGN[size]:CARD[kind],w=S[0],h=S[1],n=kind==="sign"?size:kind==="rs"?"p35":kind==="det"&&T.id!=="b"?"d57":"p57",i=await img(n);
 p.img(i,n,ox-bl,oy-bl,w+2*bl,h+2*bl);var q=ox||oy?{w:p.w,t:function(s,x,y,f,z,c,l){p.t(s,x+ox,y+oy,f,z,c,l)},img:p.img,r:function(x,y,a,b,c){p.r(x+ox,y+oy,a,b,c)}}:p;
 if(kind==="inv")card(q,D,w,h,1);else if(kind==="det")detail(q,D,w,h);else if(kind==="rs")reply(q,D,w,h,url);else sign(q,D,w,h,url); }
async function canvas(kind,size,D,url,px){ await Promise.all(["40px GV","40px CG","italic 40px CG","40px SC"].map(function(f){return document.fonts.load(f,"AąЖ")}));var S=kind==="sign"?SIGN[size]:CARD[kind],k=px/S[0],c=document.createElement("canvas");c.width=Math.round(px);c.height=Math.round(S[1]*k);var x=c.getContext("2d");x.imageSmoothingQuality="high";await paint(Cv(x,k),kind,size,D,url,0,0,0);return c; }
async function pdf(kind,size,D,url,o){ var J=window.jspdf.jsPDF,S=kind==="sign"?SIGN[size]:CARD[kind],w=S[0],h=S[1],bl=o.crop?B:0,sheet=kind==="sign"?"single":o.sheet,pg,pos,mk=o.crop?.375:0;
 if(sheet==="single"){pg=[w+2*mk,h+2*mk];pos=[[mk,mk]]}else{var P=sheet==="letter"?[8.5,11]:[8.27,11.69];if(kind!=="rs")P=[P[1],P[0]];pg=P;var gx=(P[0]-2*w)/2,ny=kind==="rs"?2:1,gy=(P[1]-ny*h)/2;pos=[];for(var r=0;r<ny;r++)for(var c=0;c<2;c++)pos.push([gx+c*w,gy+r*h]);bl=0}
 var doc=new J({unit:"in",format:pg,orientation:pg[0]>pg[1]?"landscape":"portrait",compress:true});
 for(var f of ["gv","cg","ci","sc"]){ttf[f]=ttf[f]||await b64("fonts/"+f+".ttf");doc.addFileToVFS(f+".ttf",ttf[f]);doc.addFont(f+".ttf",f,"normal","Identity-H")}
 doc.setProperties({title:[D.n1,D.n2].join(" & "),creator:"hirosirosstudio"});var p=Pd(doc);
 for(var q of pos)await paint(p,kind,size,D,url,bl,q[0],q[1]);
 doc.setDrawColor("#8a8078");doc.setLineWidth(.004);var L=function(a,b,c,d){doc.line(a,b,c,d)};
 if(sheet==="single"&&o.crop){[[mk,1],[mk+w,1]].forEach(function(a){L(a[0],.05,a[0],mk-B-.04);L(a[0],pg[1]-.05,a[0],pg[1]-mk+B+.04)});[mk,mk+h].forEach(function(a){L(.05,a,mk-B-.04,a);L(pg[0]-.05,a,pg[0]-mk+B+.04,a)})}
 if(sheet!=="single"){var xs=[pos[0][0],pos[0][0]+w,pos[0][0]+2*w],ys=[pos[0][1],pos[0][1]+h];if(pos.length>2)ys.push(pos[0][1]+2*h);xs.forEach(function(a){L(a,Math.max(0,ys[0]-.2),a,ys[0]-.04);L(a,ys[ys.length-1]+.04,a,ys[ys.length-1]+.2)});ys.forEach(function(a){L(Math.max(0,xs[0]-.2),a,xs[0]-.04,a);L(xs[2]+.04,a,xs[2]+.2,a)})}
 return doc.output("blob"); }
window.PRINT={canvas:canvas,pdf:pdf,CARD:CARD,SIGN:SIGN};
})();
