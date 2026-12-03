(() => {
  const botones = document.querySelectorAll('[data-copiar]');

  const copiar = async (texto) => {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    }
  };

  botones.forEach((boton) => {
    const origen = document.querySelector(boton.dataset.copiar);
    if (!origen) return;
    const original = boton.textContent;
    boton.addEventListener('click', async () => {
      const ok = await copiar(origen.textContent.trim());
      boton.textContent = ok ? 'Copiado' : 'Selecciona';
      if (!ok) {
        const rango = document.createRange();
        rango.selectNodeContents(origen);
        const seleccion = window.getSelection();
        seleccion.removeAllRanges();
        seleccion.addRange(rango);
      }
      setTimeout(() => { boton.textContent = original; }, 1800);
    });
  });

  const enlaces = [...document.querySelectorAll('.nav a[href^="#"]')];
  const secciones = enlaces
    .map((enlace) => document.querySelector(enlace.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && secciones.length) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        enlaces.forEach((enlace) => {
          const activo = enlace.getAttribute('href') === `#${entrada.target.id}`;
          if (activo) enlace.setAttribute('aria-current', 'true');
          else enlace.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    secciones.forEach((seccion) => observador.observe(seccion));
  }
})();
