/* Navidad Arenas Realty Group v2. Activo del 28-nov-2026 00:00 al 7-ene-2027 00:00 (Caracas, UTC-4). Fuera de ese rango no hace nada. */
(function(){
var A=Date.parse("2026-11-28T00:00:00-04:00"),B=Date.parse("2027-01-07T00:00:00-04:00"),N=Date.now();
if(N<A||N>=B)return;
function go(){
var d=document,w=window;
var reduce=w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches;
function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function uri(svg){return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';}

/* ---- Guirnalda de pino: un mosaico SVG por color de esfera ---- */
function pino(v){
  var r=rnd(11+v),cols=["#1b5233","#27703f","#143f27","#37895a","#2f7d4a"],ds=["","","","",""];
  var bola=[["#fff3c4","#f0c24d","#b07d17"],["#ffd0d3","#ee3b47","#9c0f1c"],["#d6ecff","#4aa3ff","#1b62a8"]][v];
  function P(t){var u=1-t;return [2*u*t*60+t*t*120,u*u*4+2*u*t*34+t*t*4];}
  for(var t=0;t<=1.0001;t+=0.03){var p=P(t);for(var k=0;k<3;k++){var a=r()*6.283,L=9+r()*7,c=(r()*5)|0;
    ds[c]+="M"+p[0].toFixed(1)+" "+p[1].toFixed(1)+"l"+(Math.cos(a)*L).toFixed(1)+" "+(Math.sin(a)*L*.8).toFixed(1);}}
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="70" viewBox="0 0 120 70"><defs><radialGradient id="g'+v+'" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="'+bola[0]+'"/><stop offset=".3" stop-color="'+bola[1]+'"/><stop offset="1" stop-color="'+bola[2]+'"/></radialGradient></defs>';
  for(var i=0;i<5;i++)s+='<path d="'+ds[i]+'" stroke="'+cols[i]+'" stroke-width="2.7" stroke-linecap="round" fill="none"/>';
  for(i=0;i<7;i++){var q=P(.08+r()*.84);s+='<circle cx="'+q[0].toFixed(1)+'" cy="'+(q[1]+3).toFixed(1)+'" r="2.8" fill="#d62839"/><circle cx="'+(q[0]-.8).toFixed(1)+'" cy="'+(q[1]+2).toFixed(1)+'" r=".9" fill="#fff" opacity=".8"/>';}
  s+='<line x1="60" y1="19" x2="60" y2="34" stroke="#c9a24a" stroke-width="1.2"/><rect x="57.5" y="33" width="5" height="4" rx="1" fill="#b07d17"/><circle cx="60" cy="46" r="9.5" fill="url(#g'+v+')"/><ellipse cx="56.5" cy="42" rx="2.6" ry="1.6" fill="#fff" opacity=".85" transform="rotate(-30 56.5 42)"/>';
  s+='<g transform="translate(9 5)"><path d="M0 0C-15 -10-17 6-2 3Z" fill="#c8102e"/><path d="M0 0C15 -10 17 6 2 3Z" fill="#c8102e"/><path d="M-1 3L-8 17L-3 14L-1 19ZM1 3L8 17L3 14L1 19Z" fill="#a30d24"/><circle r="3.2" cy="1" fill="#e0233a"/></g></svg>';
  return s;
}
var snowCap='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="38" viewBox="0 0 240 38"><path d="M0 4H240V20Q220 36 200 22Q185 12 165 24Q140 38 115 20Q95 10 70 22Q45 36 25 20Q10 12 0 20Z" fill="#c9dcf0"/><path d="M0 0H240V14Q220 30 200 16Q185 6 165 18Q140 32 115 14Q95 4 70 16Q45 30 25 14Q10 6 0 14Z" fill="#fff"/></svg>';

var css=
".nv-bar{position:relative;z-index:11;background:linear-gradient(90deg,#7d1a20,#a8262c 50%,#7d1a20);color:#fff;text-align:center;font-family:inherit;font-weight:600;font-size:.82rem;line-height:1;letter-spacing:.06em;padding:10px 12px;border-bottom:2px solid #e0b04a}"+
".nv-bar b{color:#e0b04a;font-weight:700;margin:0 8px}"+
".nv-lights{position:absolute;left:0;right:0;top:100%;height:70px;display:flex;overflow:hidden;pointer-events:none;z-index:12;filter:drop-shadow(0 3px 3px rgba(0,0,0,.22))}"+
".nv-seg{flex:0 0 120px;height:70px;position:relative;background-repeat:no-repeat}"+
".nv-v0{background-image:"+uri(pino(0))+"}.nv-v1{background-image:"+uri(pino(1))+"}.nv-v2{background-image:"+uri(pino(2))+"}"+
".nv-seg i{position:absolute;top:21px;width:14px;height:20px;border-radius:50% 50% 50% 50%/32% 32% 68% 68%;background:radial-gradient(ellipse at 34% 28%,rgba(255,255,255,.95) 0 9%,rgba(255,255,255,0) 26%),radial-gradient(circle at 50% 62%,var(--c) 0 58%,rgba(0,0,0,.45) 120%);box-shadow:0 0 14px 4px var(--c);animation:nv-tw 1.8s ease-in-out infinite alternate}"+
".nv-seg i::before{content:'';position:absolute;left:2px;top:-6px;width:10px;height:8px;border-radius:2px 2px 1px 1px;background:linear-gradient(90deg,#14201a,#3a4b40 45%,#14201a)}"+
".nv-seg:nth-child(odd) i{animation-delay:.9s}.nv-seg:nth-child(3n) i{animation-delay:.45s}"+
"@keyframes nv-tw{from{opacity:.82}to{opacity:1}}"+
".nv-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20}"+
".nv-santa{position:fixed;left:0;top:215px;width:340px;pointer-events:none;z-index:13;animation:nv-fly 30s linear 2s infinite;transform:translateX(-420px)}"+
".nv-santa svg{display:block;width:100%;height:auto;animation:nv-bob 1.4s ease-in-out infinite alternate;filter:drop-shadow(0 5px 4px rgba(0,0,0,.25))}"+
"@keyframes nv-fly{0%{transform:translateX(-420px)}42%{transform:translateX(calc(100vw + 60px))}100%{transform:translateX(calc(100vw + 60px))}}"+
"@keyframes nv-bob{from{transform:translateY(0) rotate(-1deg)}to{transform:translateY(-10px) rotate(1.5deg)}}"+
"footer.contact{position:relative}"+
"footer.contact::before{content:'';position:absolute;left:0;right:0;top:0;height:38px;background:"+uri(snowCap)+" repeat-x 0 0/240px 38px;pointer-events:none;z-index:1}"+
"@media(max-width:760px){.nv-bar{font-size:.72rem;padding:8px 10px}.nv-santa{width:220px;top:150px}}"+
"@media(prefers-reduced-motion:reduce){.nv-seg i{animation:none}.nv-santa{display:none}}";
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);

var bar=d.createElement("div");bar.className="nv-bar";
bar.innerHTML="<b>✦</b>Felices Fiestas les desea Arenas Realty Group<b>✦</b>";
d.body.insertBefore(bar,d.body.firstChild);

var host=d.querySelector("nav")||d.querySelector("header");
if(host){
  if(w.getComputedStyle(host).position==="static")host.style.position="relative";
  var g=d.createElement("div");g.className="nv-lights";
  var C=["#ff3b4a","#ffc83d","#2fd37e","#4aa3ff"];
  for(var i=0;i<18;i++){var s=d.createElement("div");s.className="nv-seg nv-v"+(i%3);
    s.innerHTML='<i style="left:23px;--c:'+C[(2*i)%4]+'"></i><i style="left:83px;--c:'+C[(2*i+1)%4]+'"></i>';g.appendChild(s);}
  host.appendChild(g);
}

if(!reduce){
  var sa=d.createElement("div");sa.className="nv-santa";
  sa.innerHTML='<svg viewBox="0 0 400 135" xmlns="http://www.w3.org/2000/svg"><path d="M184 88 Q215 80 232 78 M282 72 Q300 70 312 68" stroke="#e0b04a" stroke-width="1.8" fill="none"/><g transform="translate(252 78) scale(0.95)"><ellipse cx="-26" cy="-4" rx="4.5" ry="3.5" fill="#f0e6d2"/><path d="M-14 8 L-30 20 L-40 17 M-20 9 L-34 27 L-45 31" stroke="#6b4226" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M12 9 L30 24 L38 35 M6 11 L22 30 L24 42" stroke="#6b4226" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="0" rx="26" ry="13" fill="#8a5a36"/><ellipse cx="2" cy="6" rx="18" ry="6" fill="#b78558" opacity=".7"/><path d="M18 -6 L32 -20" stroke="#8a5a36" stroke-width="12" stroke-linecap="round"/><path d="M22 -10 L30 -3" stroke="#c8102e" stroke-width="3.5" stroke-linecap="round"/><circle cx="29" cy="-2" r="2.6" fill="#e0b04a"/><path d="M30 -29 L23 -39 L37 -33Z" fill="#8a5a36"/><ellipse cx="38" cy="-24" rx="11" ry="7" transform="rotate(20 38 -24)" fill="#8a5a36"/><ellipse cx="47" cy="-20" rx="5.5" ry="4.2" fill="#a8744a"/><circle cx="51" cy="-20" r="3.2" fill="#3b2616"/><circle cx="40" cy="-27" r="1.8" fill="#111"/><circle cx="40.5" cy="-27.6" r=".6" fill="#fff"/><path d="M36 -30 L34 -46 M34 -46 L28 -52 M34 -42 L40 -50 M34 -46 L36 -57 M41 -30 L46 -44 M46 -44 L52 -48 M46 -40 L40 -46 M46 -44 L47 -55" stroke="#d9b98a" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><g transform="translate(335 70) scale(1)"><ellipse cx="-26" cy="-4" rx="4.5" ry="3.5" fill="#f0e6d2"/><path d="M-14 8 L-30 20 L-40 17 M-20 9 L-34 27 L-45 31" stroke="#6b4226" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M12 9 L30 24 L38 35 M6 11 L22 30 L24 42" stroke="#6b4226" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="0" rx="26" ry="13" fill="#8a5a36"/><ellipse cx="2" cy="6" rx="18" ry="6" fill="#b78558" opacity=".7"/><path d="M18 -6 L32 -20" stroke="#8a5a36" stroke-width="12" stroke-linecap="round"/><path d="M22 -10 L30 -3" stroke="#c8102e" stroke-width="3.5" stroke-linecap="round"/><circle cx="29" cy="-2" r="2.6" fill="#e0b04a"/><path d="M30 -29 L23 -39 L37 -33Z" fill="#8a5a36"/><ellipse cx="38" cy="-24" rx="11" ry="7" transform="rotate(20 38 -24)" fill="#8a5a36"/><ellipse cx="47" cy="-20" rx="5.5" ry="4.2" fill="#a8744a"/><circle cx="51" cy="-20" r="3.2" fill="#e63946"/><circle cx="40" cy="-27" r="1.8" fill="#111"/><circle cx="40.5" cy="-27.6" r=".6" fill="#fff"/><path d="M36 -30 L34 -46 M34 -46 L28 -52 M34 -42 L40 -50 M34 -46 L36 -57 M41 -30 L46 -44 M46 -44 L52 -48 M46 -40 L40 -46 M46 -44 L47 -55" stroke="#d9b98a" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><path d="M10 122 H150 Q174 122 178 96" stroke="#e0b04a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 108 V122 M116 108 V122" stroke="#e0b04a" stroke-width="4" stroke-linecap="round"/><path d="M34 78 Q26 40 62 36 Q98 40 90 78Z" fill="#2f7d4a"/><path d="M52 40 Q62 30 72 40" stroke="#e0b04a" stroke-width="3" fill="none"/><rect x="42" y="26" width="17" height="17" rx="2" fill="#3a86d6"/><path d="M50.5 26 V43 M42 34.5 H59" stroke="#fff" stroke-width="2.4"/><rect x="64" y="22" width="15" height="15" rx="2" fill="#e0b04a"/><path d="M71.5 22 V37 M64 29.5 H79" stroke="#c8102e" stroke-width="2.4"/><path d="M24 76 H168 Q166 106 140 110 H52 Q28 106 24 76Z" fill="#b0262e"/><path d="M27 83 H165" stroke="#e0b04a" stroke-width="3"/><path d="M168 76 Q190 70 186 92" stroke="#e0b04a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M104 78 Q106 49 128 47 Q150 49 152 78Z" fill="#d4202e"/><rect x="104" y="66" width="48" height="6" fill="#1e1e24"/><rect x="123" y="64.5" width="10" height="9" rx="1.5" fill="#e0b04a"/><path d="M146 54 L165 38" stroke="#d4202e" stroke-width="8" stroke-linecap="round"/><circle cx="167" cy="35" r="5.5" fill="#fff"/><circle cx="128" cy="35" r="12" fill="#f6d3b3"/><circle cx="121" cy="39" r="2.6" fill="#f2a3a0" opacity=".7"/><circle cx="135" cy="39" r="2.6" fill="#f2a3a0" opacity=".7"/><path d="M115 38 Q117 61 128 63 Q139 61 141 38 Q128 49 115 38Z" fill="#fff"/><path d="M120 41 Q128 46 136 41 Q132 48 128 45 Q124 48 120 41Z" fill="#fff"/><circle cx="128" cy="40" r="2.5" fill="#e8a58f"/><circle cx="123" cy="33" r="1.6" fill="#222"/><circle cx="133" cy="33" r="1.6" fill="#222"/><path d="M115 29 Q117 8 136 8 Q151 10 151 25 Q143 19 141 29Z" fill="#c8102e"/><rect x="113" y="25" width="30" height="7" rx="3.5" fill="#fff"/><circle cx="152" cy="26" r="5.5" fill="#fff"/></svg>';
  d.body.appendChild(sa);

  /* ---- Nieve: copos de seis brazos dibujados una vez y reutilizados ---- */
  function flake(R){var c=d.createElement("canvas"),S=Math.ceil(R*2+6);c.width=c.height=S;var x=c.getContext("2d");
    x.translate(S/2,S/2);x.strokeStyle="#9fc3e6";x.fillStyle="#9fc3e6";x.lineCap="round";x.lineWidth=Math.max(1.3,R/6);x.shadowColor="rgba(255,255,255,.9)";x.shadowBlur=3;
    for(var k=0;k<6;k++){x.save();x.rotate(k*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(R,0);
      x.moveTo(R*.55,0);x.lineTo(R*.8,R*.26);x.moveTo(R*.55,0);x.lineTo(R*.8,-R*.26);
      x.moveTo(R*.3,0);x.lineTo(R*.45,R*.15);x.moveTo(R*.3,0);x.lineTo(R*.45,-R*.15);x.stroke();x.restore();}
    return c;}
  function dot(R){var c=d.createElement("canvas"),S=Math.ceil(R*2+6);c.width=c.height=S;var x=c.getContext("2d");
    var gr=x.createRadialGradient(S/2,S/2,0,S/2,S/2,R);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.55,"rgba(190,215,240,.85)");gr.addColorStop(1,"rgba(190,215,240,0)");
    x.fillStyle=gr;x.beginPath();x.arc(S/2,S/2,R,0,6.283);x.fill();return c;}
  var SP=[flake(6),flake(9),flake(13),flake(18),dot(3),dot(5)];
  var c=d.createElement("canvas");c.className="nv-snow";d.body.appendChild(c);
  var x=c.getContext("2d"),W,H,F=[];
  function size(){W=c.width=w.innerWidth;H=c.height=w.innerHeight;
    var n=Math.min(70,Math.round(W/22));F=[];
    for(var i=0;i<n;i++){var k=(Math.random()*SP.length)|0;F.push({x:Math.random()*W,y:Math.random()*H,k:k,v:.35+Math.random()*.9+(k<4?k*.12:0),p:Math.random()*6.28,r:Math.random()*6.28,vr:(Math.random()-.5)*.02,a:.55+Math.random()*.4});}}
  size();w.addEventListener("resize",size);
  (function loop(){
    if(!d.hidden){
      x.clearRect(0,0,W,H);
      for(var i=0;i<F.length;i++){var f=F[i],s=SP[f.k];f.y+=f.v;f.p+=.012;f.x+=Math.sin(f.p)*.45;f.r+=f.vr;
        if(f.y>H+20){f.y=-20;f.x=Math.random()*W;}
        x.save();x.globalAlpha=f.a;x.translate(f.x,f.y);x.rotate(f.r);x.drawImage(s,-s.width/2,-s.height/2);x.restore();}
    }
    w.requestAnimationFrame(loop);
  })();
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
