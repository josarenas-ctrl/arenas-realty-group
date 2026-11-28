/* Navidad Arenas Realty Group v3 (sin nieve, sin guirnalda, sin tocar logos).
   Activo del 28-nov-2026 00:00 al 7-ene-2027 00:00 (Caracas, UTC-4). Fuera de ese rango no hace nada. */
(function(){
var A=Date.parse("2026-11-28T00:00:00-04:00"),B=Date.parse("2027-01-07T00:00:00-04:00"),N=Date.now();
if(N<A||N>=B)return;
function go(){
var d=document;
var css=`
.nv-bar{position:relative;z-index:11;background:#0b2a4a;color:#f3efe4;text-align:center;font-family:inherit;font-weight:500;font-size:.72rem;line-height:1;letter-spacing:.24em;text-transform:uppercase;padding:11px 12px;border-bottom:1px solid #e0b04a}
.nv-bar b{color:#e0b04a;font-weight:400;margin:0 14px;letter-spacing:0}
.nv-fl{position:fixed;left:0;pointer-events:none;z-index:13;transform:translateX(-400px)}
.nv-fl svg{display:block;width:100%;height:auto}
.nv-santa{top:142px;width:230px;animation:nv-fly 40s linear 3s infinite}
.nv-santa svg{animation:nv-bob 1.4s ease-in-out infinite alternate;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
.nv-reno{top:230px;width:96px;animation:nv-back 52s linear 24s infinite}
.nv-reno svg{animation:nv-gal .5s ease-in-out infinite alternate;filter:drop-shadow(0 3px 3px rgba(0,0,0,.2))}
.nv-globo{bottom:110px;width:78px;animation:nv-back2 85s linear 9s infinite}
.nv-globo svg{animation:nv-bob 3s ease-in-out infinite alternate;filter:drop-shadow(0 4px 4px rgba(0,0,0,.2))}
.nv-star{position:fixed;pointer-events:none;z-index:13;top:150px;left:0;width:130px;height:3px;border-radius:3px;background:linear-gradient(90deg,#ffe9a6,rgba(224,176,74,0));box-shadow:0 0 10px 2px rgba(224,176,74,.7);opacity:0;animation:nv-shoot 17s ease-in 6s infinite}
.nv-muneco{bottom:0;left:14px;width:64px;transform:none;transform-origin:50% 100%;animation:nv-sway 3.2s ease-in-out infinite alternate}
@keyframes nv-fly{0%{transform:translateX(-320px)}34%{transform:translateX(calc(100vw + 60px))}100%{transform:translateX(calc(100vw + 60px))}}
@keyframes nv-back{0%{transform:translateX(calc(100vw + 60px))}30%{transform:translateX(-200px)}100%{transform:translateX(-200px)}}
@keyframes nv-back2{0%{transform:translateX(calc(100vw + 80px))}60%{transform:translateX(-160px)}100%{transform:translateX(-160px)}}
@keyframes nv-shoot{0%{opacity:0;transform:translate(78vw,0) rotate(-24deg)}2%{opacity:1}9%{opacity:0;transform:translate(calc(78vw - 420px),190px) rotate(-24deg)}100%{opacity:0;transform:translate(calc(78vw - 420px),190px) rotate(-24deg)}}
@keyframes nv-bob{from{transform:translateY(0)}to{transform:translateY(-8px)}}
@keyframes nv-gal{from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-5px) rotate(2deg)}}
@keyframes nv-sway{from{transform:rotate(-1.5deg)}to{transform:rotate(1.5deg)}}
@media(max-width:760px){.nv-bar{font-size:.62rem;letter-spacing:.16em;padding:9px 10px}.nv-bar b{margin:0 8px}.nv-santa{width:150px;top:152px}.nv-reno{width:64px;top:240px}.nv-globo{width:52px;bottom:80px}.nv-muneco{display:none}.nv-star{width:90px}}
@media(prefers-reduced-motion:reduce){.nv-fl:not(.nv-muneco),.nv-star{display:none}.nv-muneco{animation:none}}
`;
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);

var bar=d.createElement("div");bar.className="nv-bar";
bar.innerHTML="<b>✦</b>Felices Fiestas les desea Arenas Realty Group<b>✦</b>";
d.body.insertBefore(bar,d.body.firstChild);

function add(cls,svg){var e=d.createElement("div");e.className="nv-fl "+cls;e.innerHTML=svg;d.body.appendChild(e);}
add("nv-santa",`<svg viewBox="0 0 230 100" xmlns="http://www.w3.org/2000/svg">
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
</svg>`);
add("nv-reno",`<svg viewBox="0 0 96 70" xmlns="http://www.w3.org/2000/svg"><g fill="#7a4a2b"><ellipse cx="58" cy="34" rx="22" ry="11"/><rect x="42" y="40" width="4" height="22"/><rect x="50" y="42" width="4" height="22"/><rect x="66" y="42" width="4" height="22"/><rect x="74" y="40" width="4" height="22"/><ellipse cx="22" cy="22" rx="11" ry="8"/><path d="M78 30 Q88 28 90 36 Q82 34 78 36Z"/></g><circle cx="12" cy="22" r="4" fill="#e63946"/><circle cx="21" cy="19" r="1.6" fill="#1b1b1b"/><path d="M20 15 L16 4 M16 4 L11 1 M16 4 L19 0 M27 14 L31 3 M31 3 L36 1 M31 3 L30 -1" stroke="#5a3520" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M36 28 Q42 22 52 26" stroke="#a8262c" stroke-width="3" fill="none"/></svg>`);
add("nv-globo",`<svg viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="nvg"><path d="M40 4 C8 4 4 40 20 62 L60 62 C76 40 72 4 40 4Z"/></clipPath></defs><g clip-path="url(#nvg)"><rect x="0" y="0" width="80" height="70" fill="#a8262c"/><path d="M40 0 C24 20 24 50 32 70 L48 70 C56 50 56 20 40 0Z" fill="#f3efe4"/><path d="M40 0 C32 20 34 50 38 70 L42 70 C46 50 48 20 40 0Z" fill="#1f6b3a"/></g><path d="M20 62 L32 86 M60 62 L48 86" stroke="#7a4a2b" stroke-width="2"/><rect x="30" y="86" width="20" height="14" rx="2" fill="#7a4a2b"/><rect x="30" y="86" width="20" height="4" fill="#e0b04a"/></svg>`);
add("nv-muneco",`<svg viewBox="0 0 70 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="35" cy="97" rx="26" ry="3" fill="rgba(0,0,0,.12)"/><circle cx="35" cy="72" r="24" fill="#fff" stroke="#c9d6e2" stroke-width="2"/><circle cx="35" cy="40" r="17" fill="#fff" stroke="#c9d6e2" stroke-width="2"/><rect x="22" y="12" width="26" height="6" rx="2" fill="#0b2a4a"/><rect x="27" y="-2" width="16" height="16" rx="2" fill="#0b2a4a"/><rect x="27" y="8" width="16" height="3" fill="#a8262c"/><circle cx="29" cy="37" r="2" fill="#222"/><circle cx="41" cy="37" r="2" fill="#222"/><path d="M35 42 L48 45 L35 47Z" fill="#e8892b"/><path d="M20 53 Q35 62 50 53 L50 59 Q35 68 20 59Z" fill="#a8262c"/><circle cx="35" cy="76" r="2.4" fill="#222"/><circle cx="35" cy="86" r="2.4" fill="#222"/><path d="M12 66 L2 56 M58 66 L68 56" stroke="#5a3520" stroke-width="2.5" stroke-linecap="round"/></svg>`);
var s=d.createElement("div");s.className="nv-star";d.body.appendChild(s);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
