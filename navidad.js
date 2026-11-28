/* Navidad Arenas Realty Group. Activo del 28-nov-2026 00:00 al 7-ene-2027 00:00 (Caracas, UTC-4). Fuera de ese rango no hace nada. */
(function(){
var A=Date.parse("2026-11-28T00:00:00-04:00"),B=Date.parse("2027-01-07T00:00:00-04:00"),N=Date.now();
if(N<A||N>=B)return;
function go(){
var d=document,w=window;
var reduce=w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches;
var css=`
.nv-bar{position:relative;z-index:11;background:linear-gradient(90deg,#7d1a20,#a8262c 50%,#7d1a20);color:#fff;text-align:center;font-family:inherit;font-weight:600;font-size:.82rem;line-height:1;letter-spacing:.06em;padding:10px 12px;border-bottom:2px solid #e0b04a}
.nv-bar b{color:#e0b04a;font-weight:700;margin:0 8px}
.nv-lights{position:absolute;left:0;right:0;top:100%;height:24px;display:flex;overflow:hidden;pointer-events:none;z-index:12}
.nv-seg{flex:0 0 80px;height:24px;position:relative;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='24'%3E%3Cpath d='M0 1 Q40 17 80 1' fill='none' stroke='%23244b2c' stroke-width='2'/%3E%3C/svg%3E") no-repeat}
.nv-seg i{position:absolute;left:34px;top:8px;width:11px;height:15px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:currentColor;box-shadow:0 0 10px 3px currentColor;animation:nv-tw 1.6s ease-in-out infinite alternate}
.nv-seg:nth-child(4n+1) i{color:#e63946}
.nv-seg:nth-child(4n+2) i{color:#ffc83d}
.nv-seg:nth-child(4n+3) i{color:#2fbf71}
.nv-seg:nth-child(4n+4) i{color:#4aa3ff}
.nv-seg:nth-child(odd) i{animation-delay:.8s}
.nv-seg:nth-child(3n) i{animation-delay:.4s}
@keyframes nv-tw{from{opacity:.45}to{opacity:1}}
.nv-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20}
.nv-santa{position:fixed;left:0;top:125px;width:230px;pointer-events:none;z-index:13;animation:nv-fly 40s linear 3s infinite;transform:translateX(-320px)}
.nv-santa svg{display:block;width:100%;height:auto;animation:nv-bob 1.4s ease-in-out infinite alternate;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
@keyframes nv-fly{0%{transform:translateX(-320px)}34%{transform:translateX(calc(100vw + 60px))}100%{transform:translateX(calc(100vw + 60px))}}
@keyframes nv-bob{from{transform:translateY(0)}to{transform:translateY(-8px)}}
footer.contact{position:relative}
footer.contact::before{content:"";position:absolute;left:0;right:0;top:0;height:22px;background:radial-gradient(circle at 20px 0,#fff 17px,transparent 18px) 0 0/40px 22px repeat-x;pointer-events:none}
@media(max-width:760px){.nv-bar{font-size:.72rem;padding:8px 10px}.nv-santa{width:150px;top:95px}}
@media(prefers-reduced-motion:reduce){.nv-seg i{animation:none}.nv-santa{display:none}}
`;
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);

var bar=d.createElement("div");bar.className="nv-bar";
bar.innerHTML="<b>✦</b>Felices Fiestas les desea Arenas Realty Group<b>✦</b>";
d.body.insertBefore(bar,d.body.firstChild);

var host=d.querySelector("nav")||d.querySelector("header");
if(host){
  if(w.getComputedStyle(host).position==="static")host.style.position="relative";
  var g=d.createElement("div");g.className="nv-lights";
  for(var i=0;i<34;i++){var s=d.createElement("div");s.className="nv-seg";s.appendChild(d.createElement("i"));g.appendChild(s);}
  host.appendChild(g);
}

if(!reduce){
  var sa=d.createElement("div");sa.className="nv-santa";
  sa.innerHTML=`<svg viewBox="0 0 230 100" xmlns="http://www.w3.org/2000/svg">
<path d="M170 58 L112 62" stroke="#e0b04a" stroke-width="2" fill="none"/>
<g fill="#7a4a2b"><ellipse cx="185" cy="58" rx="20" ry="11"/><rect x="170" y="62" width="4" height="22"/><rect x="194" y="62" width="4" height="22"/><ellipse cx="208" cy="45" rx="10" ry="7"/></g>
<circle cx="216" cy="45" r="3.5" fill="#e63946"/>
<path d="M204 39 L200 26 M200 26 L195 22 M200 26 L204 21 M210 38 L214 25 M214 25 L219 22 M214 25 L212 20" stroke="#5a3520" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M20 52 H112 Q108 78 90 80 H36 Q22 76 20 52Z" fill="#a8262c"/>
<path d="M14 88 H104 Q118 88 120 70" stroke="#e0b04a" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M34 80 V88 M84 80 V88" stroke="#e0b04a" stroke-width="3"/>
<path d="M24 52 Q16 30 40 28 Q60 30 54 52Z" fill="#1f6b3a"/>
<rect x="30" y="34" width="12" height="12" fill="#e0b04a"/><path d="M36 34 V46 M30 40 H42" stroke="#a8262c" stroke-width="2"/>
<path d="M68 52 Q70 40 82 42 Q96 40 98 52Z" fill="#c8102e"/>
<circle cx="82" cy="34" r="10" fill="#f4d3b0"/>
<path d="M70 36 Q82 58 94 36 Q82 44 70 36Z" fill="#fff"/>
<path d="M71 30 Q74 12 92 22 Q88 28 93 30Z" fill="#c8102e"/>
<rect x="70" y="28" width="24" height="5" rx="2.5" fill="#fff"/>
<circle cx="94" cy="22" r="4" fill="#fff"/>
</svg>`;
  d.body.appendChild(sa);

  var c=d.createElement("canvas");c.className="nv-snow";d.body.appendChild(c);
  var x=c.getContext("2d"),W,H,F=[];
  function size(){W=c.width=w.innerWidth;H=c.height=w.innerHeight;
    var n=Math.min(90,Math.round(W/16));F=[];
    for(var i=0;i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.4,v:.4+Math.random()*.9,p:Math.random()*6.28});}
  size();w.addEventListener("resize",size);
  (function loop(){
    if(!d.hidden){
      x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.95)";x.shadowColor="rgba(70,110,160,.55)";x.shadowBlur=3;
      for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.p+=.01;f.x+=Math.sin(f.p)*.4;
        if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}
        x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill();}
    }
    w.requestAnimationFrame(loop);
  })();
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
