function crearBotonWhatsApp() {
  const numero = '5260000000000';
  const hora = new Date().getHours();
  const abierto = hora >= 12 && hora < 22;
  const mensaje = abierto
    ? 'Hola, quiero reservar una mesa'
    : 'Hola, quiero información para mañana';

  const boton = document.createElement('a');
  boton.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensaje);
  boton.target = '_blank';
  boton.textContent = '💬 WhatsApp';
  boton.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#25d366;color:#fff;padding:14px 20px;border-radius:30px;font-weight:bold;text-decoration:none;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:99;';
  document.body.appendChild(boton);
}

crearBotonWhatsApp();
