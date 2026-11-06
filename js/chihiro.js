/* ==========================================================================
   El viaje de Chihiro — lightbox de la galería
   Sin dependencias: usa <dialog> nativo. Si el JS falla, la galería
   sigue viéndose de a una imagen por vez, sin nada roto.
   ========================================================================== */

(() => {
  "use strict";

  const gallery = document.querySelector(".galeria");
  if (!gallery || typeof HTMLDialogElement === "undefined") return;

  const figures = [...gallery.querySelectorAll("figure")];
  if (!figures.length) return;

  const items = figures.map((figure) => {
    const img = figure.querySelector("img");
    return {
      src: img.getAttribute("src"),
      alt: img.alt,
      caption: figure.querySelector("figcaption")?.textContent.trim() ?? "",
    };
  });

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Galería de imágenes");
  dialog.innerHTML = `
    <figure class="lightbox__figure">
      <img class="lightbox__img" alt="">
      <figcaption class="lightbox__caption"></figcaption>
    </figure>
    <button class="lightbox__close" type="button" aria-label="Cerrar">&times;</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Imagen anterior">&#8249;</button>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Imagen siguiente">&#8250;</button>
    <p class="lightbox__count" aria-live="polite"></p>
  `;
  document.body.append(dialog);

  const imagen = dialog.querySelector(".lightbox__img");
  const epigrafe = dialog.querySelector(".lightbox__caption");
  const contador = dialog.querySelector(".lightbox__count");
  let actual = 0;

  const pintar = () => {
    const item = items[actual];
    imagen.src = item.src;
    imagen.alt = item.alt;
    epigrafe.textContent = item.caption;
    contador.textContent = `${actual + 1} / ${items.length}`;
  };

  const abrir = (indice) => {
    actual = indice;
    pintar();
    dialog.showModal();
  };

  const mover = (delta) => {
    actual = (actual + delta + items.length) % items.length;
    pintar();
  };

  figures.forEach((figure, indice) => {
    const img = figure.querySelector("img");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "shot";
    boton.setAttribute("aria-label", `Ampliar imagen: ${img.alt}`);
    img.replaceWith(boton);
    boton.append(img);
    boton.addEventListener("click", () => abrir(indice));
  });

  dialog.querySelector(".lightbox__close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox__nav--prev").addEventListener("click", () => mover(-1));
  dialog.querySelector(".lightbox__nav--next").addEventListener("click", () => mover(1));

  dialog.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") { evento.preventDefault(); mover(-1); }
    if (evento.key === "ArrowRight") { evento.preventDefault(); mover(1); }
  });

  dialog.addEventListener("click", (evento) => {
    if (evento.target === dialog) dialog.close();
  });
})();
