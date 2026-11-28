const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROP_DIR = path.join(ROOT, 'propiedades');
const SITE_URL = 'https://www.arenasrealtygroup.com';

function esc(str){
  return String(str == null ? '' : str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// Convierte "150000", "$150,000" o "150.000" en "USD 150.000".
// Si el texto no tiene números (ej. "Consultar precio"), lo deja tal cual.
function formatPrecio(precio){
  if(precio == null || precio === '') return '';
  const digitos = String(precio).replace(/[^\d]/g, '');
  if(!digitos) return esc(precio);
  const num = parseInt(digitos, 10);
  if(isNaN(num)) return esc(precio);
  const conPuntos = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `USD ${conPuntos}`;
}

function waNumero(data){
  return (data.whatsapp_asesor || '584149218120').replace(/\D/g,'');
}

// Devuelve un link de Google Maps: usa el mapa interactivo nuevo (ubicacion_mapa)
// si tiene coordenadas marcadas; si no, usa el link de texto viejo (mapa_url).
function mapaUrl(d){
  if(d.ubicacion_mapa){
    try{
      const geo = JSON.parse(d.ubicacion_mapa);
      if(geo && geo.type === 'Point' && Array.isArray(geo.coordinates)){
        const [lng, lat] = geo.coordinates;
        if(typeof lat === 'number' && typeof lng === 'number'){
          return `https://www.google.com/maps?q=${lat},${lng}`;
        }
      }
    }catch(e){
      // Si no es un GeoJSON válido, seguimos al link de texto de abajo.
    }
  }
  return d.mapa_url || '';
}

function videoHTML(url){
  if(!url) return '';
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  if(yt){
    return `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe></div>`;
  }
  return `<p><a href="${esc(url)}" target="_blank" rel="noopener" class="btn-ghost">▶ Ver video de la propiedad</a></p>`;
}

// ---------------------------------------------------------------------------
// VISOR DE FOTOS (LIGHTBOX)
// Se agrega al final de las dos páginas (con marca y "compartir"). No modifica
// el carrusel: solo escucha los clics sobre las fotos de .gallery y abre una
// vista ampliada. Las dos constantes se insertan tal cual en el HTML generado.
// IMPORTANTE: no usar comillas invertidas ni ${...} dentro de estas dos
// constantes, porque son plantillas de texto de este mismo archivo.
// ---------------------------------------------------------------------------
const LIGHTBOX_CSS = `
  /* Visor de fotos ampliadas */
  .gallery-item img{cursor:zoom-in;}
  .lb{position:fixed;inset:0;z-index:9999;background:rgba(6,20,36,.94);display:none;}
  .lb.open{display:block;}
  .lb-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:60px 70px;}
  .lb-img{max-width:100%;max-height:100%;object-fit:contain;display:block;user-select:none;-webkit-user-drag:none;}
  .lb-close,.lb-prev,.lb-next{position:absolute;z-index:2;width:44px;height:44px;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:28px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;font-family:'Work Sans',sans-serif;}
  .lb-close:hover,.lb-prev:hover,.lb-next:hover{background:rgba(255,255,255,.28);}
  .lb-close{top:14px;right:14px;}
  .lb-prev{left:14px;top:50%;transform:translateY(-50%);}
  .lb-next{right:14px;top:50%;transform:translateY(-50%);}
  .lb-count{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:rgba(255,255,255,.85);font-size:.85rem;}
  @media(max-width:640px){
    .lb-stage{padding:60px 8px;}
    .lb-prev,.lb-next{width:38px;height:38px;font-size:24px;}
  }
  @media print{.lb{display:none !important;}}`;

const LIGHTBOX_JS = `<script>
(function(){
  var gal = document.querySelector('.gallery');
  if(!gal) return;
  var box = null, imgEl = null, cnt = null, prevB = null, nextB = null, closeB = null;
  var fotos = [], idx = 0, lastFocus = null, x0 = null;

  function imagenes(){
    return Array.prototype.slice.call(gal.querySelectorAll('.gallery-item img'));
  }

  function crear(){
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Galer\u00eda de fotos');
    box.innerHTML =
      '<button type="button" class="lb-close" aria-label="Cerrar">&times;</button>' +
      '<button type="button" class="lb-prev" aria-label="Foto anterior">&#8249;</button>' +
      '<div class="lb-stage"><img class="lb-img" alt=""></div>' +
      '<button type="button" class="lb-next" aria-label="Foto siguiente">&#8250;</button>' +
      '<div class="lb-count"></div>';
    document.body.appendChild(box);
    imgEl = box.querySelector('.lb-img');
    cnt = box.querySelector('.lb-count');
    prevB = box.querySelector('.lb-prev');
    nextB = box.querySelector('.lb-next');
    closeB = box.querySelector('.lb-close');

    closeB.addEventListener('click', cerrar);
    prevB.addEventListener('click', function(){ mover(-1); });
    nextB.addEventListener('click', function(){ mover(1); });
    box.addEventListener('click', function(e){
      if(e.target === box || e.target.className === 'lb-stage') cerrar();
    });
    box.addEventListener('touchstart', function(e){
      x0 = e.touches[0].clientX;
    }, {passive:true});
    box.addEventListener('touchend', function(e){
      if(x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if(Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
    }, {passive:true});
  }

  function mostrar(i){
    var n = fotos.length;
    idx = (i + n) % n;
    imgEl.src = fotos[idx];
    cnt.textContent = (idx + 1) + ' / ' + n;
    if(n > 1){
      new Image().src = fotos[(idx + 1) % n];
      new Image().src = fotos[(idx - 1 + n) % n];
    }
  }

  function mover(delta){
    if(fotos.length > 1) mostrar(idx + delta);
  }

  function teclas(e){
    if(e.key === 'Escape') cerrar();
    else if(e.key === 'ArrowRight') mover(1);
    else if(e.key === 'ArrowLeft') mover(-1);
  }

  function abrir(i){
    fotos = imagenes().map(function(im){ return im.getAttribute('src'); });
    if(!fotos.length) return;
    if(!box) crear();
    lastFocus = document.activeElement;
    var varias = fotos.length > 1;
    prevB.style.display = varias ? '' : 'none';
    nextB.style.display = varias ? '' : 'none';
    cnt.style.display = varias ? '' : 'none';
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    mostrar(i);
    document.addEventListener('keydown', teclas);
    closeB.focus();
  }

  function cerrar(){
    if(!box) return;
    box.classList.remove('open');
    document.body.style.overflow = '';
    imgEl.removeAttribute('src');
    document.removeEventListener('keydown', teclas);
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }

  gal.addEventListener('click', function(e){
    var im = e.target.closest ? e.target.closest('.gallery-item img') : null;
    if(!im) return;
    abrir(imagenes().indexOf(im));
  });

  // Accesible con teclado: Tab hasta la foto y Enter para ampliar.
  gal.addEventListener('keydown', function(e){
    if(e.key !== 'Enter') return;
    var im = e.target;
    if(im && im.tagName === 'IMG'){
      e.preventDefault();
      abrir(imagenes().indexOf(im));
    }
  });
  imagenes().forEach(function(im){
    im.setAttribute('tabindex', '0');
    im.setAttribute('aria-label', 'Ampliar foto');
  });
})();
</script>`;

function galeriaHTML(fotos){
  if(!fotos || !fotos.length){
    return '<div class="gallery-empty"></div>';
  }
  return `<div class="gallery">${fotos.map(f => `
    <div class="gallery-item">
      <div class="g-skel"></div>
      <img src="${esc(f)}" alt="" loading="lazy" decoding="async"
           onload="this.classList.add('loaded'); var s=this.previousElementSibling; if(s) s.remove();"
           onerror="this.closest('.gallery-item').classList.add('g-error'); this.remove();">
    </div>`).join('')}</div>`;
}

function caracteristicasHTML(texto){
  if(!texto) return '';
  const items = texto.split('\n').map(s => s.trim()).filter(Boolean);
  if(!items.length) return '';
  return `<h2 class="section-title">Características</h2>
  <ul class="features">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
}

function paginaHTML(slug, d){
  const titulo = esc(d.titulo);
  const precioFormateado = formatPrecio(d.precio);
  const descripcionCorta = esc((d.descripcion || '').slice(0, 155));
  const wa = waNumero(d);
  const msg = encodeURIComponent(`Hola, me interesa la propiedad "${d.titulo}"`);
  const urlPropiedad = `${SITE_URL}/propiedades/${slug}.html`;
  const fotoOG = (d.fotos && d.fotos[0]) ? `${SITE_URL}${d.fotos[0]}` : '';
  const shareMsg = encodeURIComponent(`${d.titulo} — ${precioFormateado}\n${urlPropiedad}`);
  const mapaLink = mapaUrl(d);

  const specs = [];
  if(d.area_terreno) specs.push(`<div><strong>${esc(d.area_terreno)}</strong> m² terreno</div>`);
  if(d.area_construccion) specs.push(`<div><strong>${esc(d.area_construccion)}</strong> m² construcción</div>`);
  if(d.habitaciones) specs.push(`<div><strong>${esc(d.habitaciones)}</strong> habitaciones</div>`);
  if(d.banos) specs.push(`<div><strong>${esc(d.banos)}</strong> baños</div>`);
  if(d.estacionamientos) specs.push(`<div><strong>${esc(d.estacionamientos)}</strong> puestos</div>`);

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${titulo} — ${esc(d.operacion)} | Arenas Realty Group</title>
<meta name="description" content="${descripcionCorta}">
<link rel="canonical" href="${SITE_URL}/propiedades/${slug}.html">
<meta property="og:type" content="website">
<meta property="og:title" content="${titulo} — ${precioFormateado}">
<meta property="og:description" content="${descripcionCorta}">
<meta property="og:url" content="${urlPropiedad}">
${fotoOG ? `<meta property="og:image" content="${esc(fotoOG)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --sand:#F6EFD9; --clay:#0B2A4A; --clay-soft:#3D6690;
    --terracotta:#D9A438; --teal:#17A679; --cream:#FBF9F4; --line:rgba(11,42,74,0.15);
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Work Sans',sans-serif;color:var(--clay);background:var(--cream);line-height:1.6;}
  h1,h2{font-family:'Fraunces',serif;font-weight:500;}
  a{color:inherit;}
  .wrap{max-width:960px;margin:0 auto;padding:0 24px;}
  header{padding:20px 0;border-bottom:1px solid var(--line);}
  header a{font-weight:600;text-decoration:none;}
  main{padding:40px 0 90px;}
  .gallery{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin-bottom:28px;}
  .gallery-item{position:relative;width:85%;flex:none;aspect-ratio:4/3;overflow:hidden;scroll-snap-align:start;background:var(--sand);}
  .gallery-item img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .5s ease;position:relative;z-index:1;}
  .gallery-item img.loaded{opacity:1;}
  .gallery-item .g-skel{position:absolute;inset:0;background:var(--sand);overflow:hidden;}
  .gallery-item .g-skel::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:g-shimmer 1.3s infinite;}
  @keyframes g-shimmer{to{transform:translateX(100%);}}
  .gallery-item.g-error::after{content:"Foto no disponible";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--clay-soft);font-size:0.85rem;z-index:2;}
  .gallery-empty{width:100%;aspect-ratio:16/9;background:var(--sand);margin-bottom:28px;}
  .cintillo{display:inline-block;font-size:0.8rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:6px 14px;margin:0 8px 14px 0;color:#fff;background:#a8262c;border-radius:999px;}.cintillo-reservada{background:#c9820a;color:#0b2a4a;}.cintillo-alquilada{background:#55677a;color:#fff;}
  .badge{display:inline-block;font-size:0.78rem;font-weight:600;padding:5px 12px;border-radius:20px;background:var(--terracotta);color:var(--clay);margin-bottom:14px;}
  h1{font-size:clamp(1.6rem,3.6vw,2.2rem);margin-bottom:10px;}
  .price{font-size:1.25rem;color:var(--terracotta);font-weight:600;margin-bottom:4px;}
  .loc{color:var(--clay-soft);margin-bottom:24px;}
  .specs{display:flex;gap:22px;flex-wrap:wrap;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:24px;font-size:0.9rem;color:var(--clay-soft);}
  .specs strong{display:block;color:var(--clay);font-size:1.05rem;font-family:'Fraunces',serif;}
  .desc{color:var(--clay-soft);margin-bottom:24px;white-space:pre-line;}
  .section-title{font-size:1.1rem;margin:28px 0 14px;}
  .features{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px 20px;margin-bottom:28px;}
  .features li{color:var(--clay-soft);font-size:0.92rem;padding-left:18px;position:relative;}
  .features li::before{content:"✓";position:absolute;left:0;color:var(--teal);font-weight:600;}
  .video-wrap{margin-bottom:24px;}
  .video-wrap iframe{width:100%;aspect-ratio:16/9;border:none;display:block;}
  .btn-ghost{display:inline-block;color:var(--clay);border:1px solid var(--clay);padding:10px 20px;text-decoration:none;font-size:0.9rem;}
  .card{background:var(--sand);padding:22px;margin-top:10px;}
  .card .k{font-size:0.78rem;color:var(--clay-soft);display:block;margin-bottom:4px;}
  .card .v{margin-bottom:16px;}
  .btn-wa{display:block;text-align:center;background:var(--clay);color:var(--cream);padding:14px;text-decoration:none;font-weight:500;}
  .btn-share{display:block;width:100%;text-align:center;background:transparent;color:var(--clay);border:1px solid var(--clay);padding:12px;margin-top:10px;font-weight:500;font-size:0.92rem;cursor:pointer;font-family:'Work Sans',sans-serif;}
  .btn-share:hover{background:var(--sand);}
${LIGHTBOX_CSS}
</style>
</head>
<body>
<header><div class="wrap"><a href="/">← Arenas Realty Group</a></div></header>
<main><div class="wrap">
  ${galeriaHTML(d.fotos)}
  ${cintilloHTML(d)}<span class="badge">${esc(d.operacion)} · ${esc(d.tipo)}</span>
  <h1>${titulo}</h1>
  <div class="price">${precioFormateado}</div>
  <div class="loc">${esc(d.ubicacion)}${mapaLink ? ` · <a href="${esc(mapaLink)}" target="_blank" rel="noopener">📍 Ver ubicación en el mapa</a>` : ''}</div>
  ${specs.length ? `<div class="specs">${specs.join('')}</div>` : ''}
  <p class="desc">${esc(d.descripcion)}</p>
  ${caracteristicasHTML(d.caracteristicas)}
  ${videoHTML(d.video_url)}
  <div class="card">
    <span class="k">Asesor</span>
    <div class="v">${esc(d.asesor || 'Arenas Realty Group')}</div>
    <a class="btn-wa" href="https://wa.me/${wa}?text=${msg}" target="_blank" rel="noopener">Escribir por WhatsApp</a>
    <button class="btn-share" onclick="compartirPropiedad()">🔗 Compartir esta propiedad</button>
    <a class="btn-ghost" style="display:block;text-align:center;margin-top:10px;" href="/propiedades/${slug}-compartir.html" target="_blank" rel="noopener">Versión sin marca (para otros asesores)</a>
  </div>
  <script>
    function compartirPropiedad(){
      const data = { title: ${JSON.stringify(d.titulo)}, text: ${JSON.stringify(d.titulo + ' — ' + precioFormateado)}, url: ${JSON.stringify(urlPropiedad)} };
      if(navigator.share){
        navigator.share(data).catch(()=>{});
      } else {
        window.open('https://wa.me/?text=${shareMsg}', '_blank');
      }
    }
  </script>
</div></main>
${LIGHTBOX_JS}
<script src="/navidad.js" defer></script></body>
</html>`;
}

// Versión "en blanco" de la página, sin nombre de la marca ni datos del asesor.
// Pensada para compartir directamente con otros asesores/inmobiliarias.
function paginaCompartirHTML(slug, d){
  const titulo = esc(d.titulo);
  const precioFormateado = formatPrecio(d.precio);
  const descripcionCorta = esc((d.descripcion || '').slice(0, 155));
  const urlPropiedad = `${SITE_URL}/propiedades/${slug}-compartir.html`;
  const fotoOG = (d.fotos && d.fotos[0]) ? `${SITE_URL}${d.fotos[0]}` : '';
  const mapaLink = mapaUrl(d);

  const specs = [];
  if(d.area_terreno) specs.push(`<div><strong>${esc(d.area_terreno)}</strong> m² terreno</div>`);
  if(d.area_construccion) specs.push(`<div><strong>${esc(d.area_construccion)}</strong> m² construcción</div>`);
  if(d.habitaciones) specs.push(`<div><strong>${esc(d.habitaciones)}</strong> habitaciones</div>`);
  if(d.banos) specs.push(`<div><strong>${esc(d.banos)}</strong> baños</div>`);
  if(d.estacionamientos) specs.push(`<div><strong>${esc(d.estacionamientos)}</strong> puestos</div>`);

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${titulo} — ${esc(d.operacion)}</title>
<meta name="description" content="${descripcionCorta}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:type" content="website">
<meta property="og:title" content="${titulo} — ${precioFormateado}">
<meta property="og:description" content="${descripcionCorta}">
${fotoOG ? `<meta property="og:image" content="${esc(fotoOG)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --sand:#F6EFD9; --clay:#0B2A4A; --clay-soft:#3D6690;
    --terracotta:#D9A438; --teal:#17A679; --cream:#FBF9F4; --line:rgba(11,42,74,0.15);
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Work Sans',sans-serif;color:var(--clay);background:var(--cream);line-height:1.6;}
  h1,h2{font-family:'Fraunces',serif;font-weight:500;}
  .wrap{max-width:960px;margin:0 auto;padding:0 24px;}
  main{padding:40px 0 90px;}
  .gallery{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin-bottom:28px;}
  .gallery-item{position:relative;width:85%;flex:none;aspect-ratio:4/3;overflow:hidden;scroll-snap-align:start;background:var(--sand);}
  .gallery-item img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .5s ease;position:relative;z-index:1;}
  .gallery-item img.loaded{opacity:1;}
  .gallery-item .g-skel{position:absolute;inset:0;background:var(--sand);overflow:hidden;}
  .gallery-item .g-skel::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:g-shimmer 1.3s infinite;}
  @keyframes g-shimmer{to{transform:translateX(100%);}}
  .gallery-item.g-error::after{content:"Foto no disponible";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--clay-soft);font-size:0.85rem;z-index:2;}
  .gallery-empty{width:100%;aspect-ratio:16/9;background:var(--sand);margin-bottom:28px;}
  .cintillo{display:inline-block;font-size:0.8rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:6px 14px;margin:0 8px 14px 0;color:#fff;background:#a8262c;border-radius:999px;}.cintillo-reservada{background:#c9820a;color:#0b2a4a;}.cintillo-alquilada{background:#55677a;color:#fff;}
  .badge{display:inline-block;font-size:0.78rem;font-weight:600;padding:5px 12px;border-radius:20px;background:var(--terracotta);color:var(--clay);margin-bottom:14px;}
  h1{font-size:clamp(1.6rem,3.6vw,2.2rem);margin-bottom:10px;margin-top:20px;}
  .price{font-size:1.25rem;color:var(--terracotta);font-weight:600;margin-bottom:4px;}
  .loc{color:var(--clay-soft);margin-bottom:24px;}
  .specs{display:flex;gap:22px;flex-wrap:wrap;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:24px;font-size:0.9rem;color:var(--clay-soft);}
  .specs strong{display:block;color:var(--clay);font-size:1.05rem;font-family:'Fraunces',serif;}
  .desc{color:var(--clay-soft);margin-bottom:24px;white-space:pre-line;}
  .section-title{font-size:1.1rem;margin:28px 0 14px;}
  .features{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px 20px;margin-bottom:28px;}
  .features li{color:var(--clay-soft);font-size:0.92rem;padding-left:18px;position:relative;}
  .features li::before{content:"✓";position:absolute;left:0;color:var(--teal);font-weight:600;}
  .video-wrap{margin-bottom:24px;}
  .video-wrap iframe{width:100%;aspect-ratio:16/9;border:none;display:block;}
  .btn-pdf{display:block;width:100%;text-align:center;background:var(--clay);color:var(--cream);padding:14px;border:none;font-weight:500;font-size:0.95rem;cursor:pointer;font-family:'Work Sans',sans-serif;margin-top:10px;}
  .btn-pdf:hover{opacity:0.9;}
  @media print{
    .btn-pdf{display:none;}
    .gallery{display:block;overflow:visible;}
    .gallery-item{width:100%;aspect-ratio:auto;max-height:280px;margin-bottom:10px;page-break-inside:avoid;}
    .video-wrap{display:none;}
    body{background:#fff;}
  }
${LIGHTBOX_CSS}
</style>
</head>
<body>
<main><div class="wrap">
  <button class="btn-pdf no-print" onclick="window.print()">📄 Descargar como PDF</button>
  ${galeriaHTML(d.fotos)}
  ${cintilloHTML(d)}<span class="badge">${esc(d.operacion)} · ${esc(d.tipo)}</span>
  <h1>${titulo}</h1>
  <div class="price">${precioFormateado}</div>
  <div class="loc">${esc(d.ubicacion)}${mapaLink ? ` · <a href="${esc(mapaLink)}" target="_blank" rel="noopener">📍 Ver ubicación en el mapa</a>` : ''}</div>
  ${specs.length ? `<div class="specs">${specs.join('')}</div>` : ''}
  <p class="desc">${esc(d.descripcion)}</p>
  ${caracteristicasHTML(d.caracteristicas)}
  ${videoHTML(d.video_url)}
</div></main>
${LIGHTBOX_JS}
<script src="/navidad.js" defer></script></body>
</html>`;
}

const ETIQUETAS_ESTADO = { reservada: "Reservada", vendida: "Vendida", alquilada: "Alquilada" };
function cintilloHTML(d){
  const e = d.estado;
  return ETIQUETAS_ESTADO[e] ? `<span class="cintillo cintillo-${e}">${ETIQUETAS_ESTADO[e]}</span>` : "";
}
function tarjetaHTML(slug, d){
  const foto = (d.fotos && d.fotos[0]) ? esc(d.fotos[0]) : '';
  const imgBlock = foto
    ? `<div class="thumb-wrap">
        <div class="thumb-skel"></div>
        <img class="thumb" src="${foto}" alt="${esc(d.titulo)}" loading="lazy" decoding="async"
             onload="this.classList.add('loaded'); var s=this.previousElementSibling; if(s) s.remove();"
             onerror="this.closest('.thumb-wrap').classList.add('thumb-error'); this.remove();">
      </div>`
    : `<div class="thumb-wrap"></div>`;
  return `<a class="prop-card" href="/propiedades/${slug}.html">
    ${cintilloHTML(d)}
    ${imgBlock}
    <div class="body">
      <span class="badge">${esc(d.tipo)}</span>
      <h4>${esc(d.titulo)}</h4>
      <div class="price">${formatPrecio(d.precio)}</div>
      <div class="loc">${esc(d.ubicacion)}</div>
    </div>
  </a>`;
}

function emptyStateHTML(tipo){
  const color = tipo === 'venta' ? 'var(--terracotta)' : 'var(--teal)';
  const mark = tipo === 'venta' ? 'Ve' : 'Al';
  const label = tipo === 'venta' ? 'venta' : 'alquiler';
  return `<div class="prop-empty" id="empty-${tipo}">
    <div class="mark" style="color:${color};">${mark}</div>
    <div>
      <h3>Estamos cargando el catálogo de ${label}.</h3>
      <p>Escríbenos por WhatsApp y te contamos qué propiedades tenemos disponibles para ${tipo === 'venta' ? 'comprar' : 'alquilar'} ahora mismo.</p>
      <a href="https://wa.me/584149218120" target="_blank" rel="noopener" class="btn btn-primary">Consultar propiedades en ${label}</a>
    </div>
  </div>`;
}

// Lista de archivos que NUNCA deben borrarse aunque no tengan un .json
// correspondiente (páginas de prueba, backups intencionales, etc).
// Agrega aquí el nombre exacto del archivo (con extensión) si necesitas
// conservar algo que no venga de un .json.
const PROTEGIDOS = new Set([
  // 'prueba.html',
]);

// Borra cualquier .html / -compartir.html en propiedades/ que ya no
// corresponda a ningún .json vigente y publicado. Esto es lo que evita
// que queden páginas "fantasma" cuando una propiedad cambia de slug,
// se despublica o se borra.
function limpiarHTMLHuerfanos(slugsValidos){
  const archivosDir = fs.readdirSync(PROP_DIR);
  archivosDir.forEach(nombre => {
    if(!nombre.endsWith('.html')) return;
    if(PROTEGIDOS.has(nombre)) return;
    const slug = nombre.replace(/-compartir\.html$/, '').replace(/\.html$/, '');
    if(!slugsValidos.has(slug)){
      fs.unlinkSync(path.join(PROP_DIR, nombre));
      console.log('Eliminado HTML huérfano:', nombre);
    }
  });
}

function main(){
  if(!fs.existsSync(PROP_DIR)){
    console.log('No existe la carpeta propiedades, nada que generar.');
    return;
  }

  const archivos = fs.readdirSync(PROP_DIR).filter(f => f.endsWith('.json'));

  // --- Paso 1: leer y normalizar todos los .json que SÍ deben publicarse ---
  const publicables = []; // [{ slug, data }]
  archivos.forEach(nombre => {
    const slug = nombre.replace(/\.json$/, '');
    let data;
    try{
      data = JSON.parse(fs.readFileSync(path.join(PROP_DIR, nombre), 'utf-8'));
    }catch(e){
      console.log('No se pudo leer', nombre, e.message);
      return;
    }
    if(!data || typeof data !== 'object') return;

    // El CMS puede guardar "fotos" como STRING (1 sola foto, formato viejo),
    // ARRAY DE STRINGS (formato manual), o ARRAY DE OBJETOS { foto: "url" }
    // (widget tipo "list" del CMS). Normalizar todo a un array de strings.
    let fotosRaw = data.fotos;
    if(typeof fotosRaw === 'string') fotosRaw = fotosRaw.trim() ? [fotosRaw.trim()] : [];
    if(!Array.isArray(fotosRaw)) fotosRaw = [];
    data.fotos = fotosRaw
      .map(f => (typeof f === 'string') ? f : (f && typeof f === 'object' ? f.foto : null))
      .filter(f => typeof f === 'string' && f.trim());

    if(data.publicada === false) return;
    data.estado = ["reservada","vendida","alquilada"].includes(data.estado) ? data.estado : "activa";

    publicables.push({ slug, data });
  });

  // --- Paso 2: borrar cualquier HTML que ya no corresponda a un slug vigente ---
  const slugsValidos = new Set(publicables.map(p => p.slug));
  limpiarHTMLHuerfanos(slugsValidos);

  // --- Paso 3: generar las páginas y tarjetas de las propiedades vigentes ---
  const venta = [];
  const alquiler = [];
  const urlsSitemap = [`${SITE_URL}/`];

  publicables.forEach(({ slug, data }) => {
    fs.writeFileSync(path.join(PROP_DIR, `${slug}.html`), paginaHTML(slug, data));
    urlsSitemap.push(`${SITE_URL}/propiedades/${slug}.html`);

    // Generar la versión "en blanco" para compartir (sin marca ni asesor).
    // No se agrega al sitemap a propósito, para que Google no la indexe.
    fs.writeFileSync(path.join(PROP_DIR, `${slug}-compartir.html`), paginaCompartirHTML(slug, data));

    const tarjeta = tarjetaHTML(slug, data);
    if((data.operacion || '').toLowerCase() === 'alquiler'){
      alquiler.push(tarjeta);
    } else {
      venta.push(tarjeta);
    }
  });

  // Insertar tarjetas (o estado vacío) en index.html
  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf-8');

  function reemplazarBloque(html, tag, lista, tipo){
    const start = `<!--PROPS:${tag}:START-->`;
    const end = `<!--PROPS:${tag}:END-->`;
    const i = html.indexOf(start);
    const j = html.indexOf(end);
    if(i === -1 || j === -1) return html;
    const contenido = lista.length
      ? `<div class="prop-grid" id="grid-${tipo}">${lista.join('')}</div>`
      : `<div class="prop-grid" id="grid-${tipo}"></div>${emptyStateHTML(tipo)}`;
    return html.slice(0, i + start.length) + '\n' + contenido + '\n' + html.slice(j);
  }

  html = reemplazarBloque(html, 'VENTA', venta, 'venta');
  html = reemplazarBloque(html, 'ALQUILER', alquiler, 'alquiler');

  fs.writeFileSync(indexPath, html);

  // Sitemap para Google
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsSitemap.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);

  console.log(`Generadas ${venta.length} propiedades en venta y ${alquiler.length} en alquiler.`);
}

main();
