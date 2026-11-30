// Letrero abierto / cerrado
const hora = new Date().getHours();
const abierto = hora >= 12 && hora < 22;

const subtitulo = document.querySelector('.hero p');
if (subtitulo) {
  subtitulo.textContent = abierto
    ? '¡Estamos abiertos! Te esperamos.'
    : 'Cerrado por ahora. Abrimos a las 12:00.';
}

// Widget flotante de WhatsApp (negro)
function crearBotonWhatsApp() {
  const numero = '5260000000000';
  const mensaje = abierto
    ? 'Hola, quiero reservar una mesa'
    : 'Hola, quiero información para mañana';

  const estilo = document.createElement('style');
  estilo.textContent = `
    .wa-widget{position:fixed;right:18px;bottom:18px;z-index:99;display:flex;align-items:center;gap:10px;text-decoration:none;}
    .wa-etiqueta{background:#111;color:#fff;padding:10px 16px;border-radius:24px;font:600 14px system-ui,sans-serif;letter-spacing:.2px;box-shadow:0 6px 18px rgba(0,0,0,.35);border:1px solid #2a2a2a;}
    .wa-circulo{position:relative;width:62px;height:62px;border-radius:50%;background:#000;border:1px solid #333;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(0,0,0,.45);transition:transform .2s;animation:wa-pulso 2.4s infinite;}
    .wa-widget:hover .wa-circulo,.wa-widget:active .wa-circulo{transform:scale(1.08);}
    .wa-circulo svg{width:32px;height:32px;fill:#fff;}
    @keyframes wa-pulso{0%{box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 0 0 rgba(255,255,255,.35);}70%{box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 0 16px rgba(255,255,255,0);}100%{box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 0 0 rgba(255,255,255,0);}}
  `;
  document.head.appendChild(estilo);

  const enlace = document.createElement('a');
  enlace.className = 'wa-widget';
  enlace.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensaje);
  enlace.target = '_blank';
  enlace.rel = 'noopener';
  enlace.setAttribute('aria-label', 'Escríbenos por WhatsApp');
  enlace.innerHTML = '<span class="wa-etiqueta">¿Reservas? Escríbenos</span><span class="wa-circulo"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></span>';
  document.body.appendChild(enlace);
}

crearBotonWhatsApp();
