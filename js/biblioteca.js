(() => {
  const el = (id) => document.getElementById(id);
  const clave = "emu.perfil.1";
  let perfil = { nombre: "Jugador", audio: false, juegos: {} },
    seleccion,
    soloFavoritos = false,
    contexto;
  const sinAlmacenamiento = () =>
    (el("aviso").textContent =
      "El almacenamiento está bloqueado. Los cambios duran solo esta sesión.");
  const guardar = () => {
    try {
      localStorage.setItem(clave, JSON.stringify(perfil));
    } catch {
      sinAlmacenamiento();
    }
  };
  try {
    const datos = JSON.parse(localStorage.getItem(clave));
    if (
      datos &&
      typeof datos.nombre === "string" &&
      datos.nombre.trim() &&
      datos.juegos &&
      typeof datos.juegos === "object"
    )
      perfil = {
        nombre: datos.nombre.slice(0, 20),
        audio: datos.audio === true,
        juegos: { ...datos.juegos },
      };
  } catch {
    sinAlmacenamiento();
  }
  const cantidad = (n) => (Number.isFinite(n) && n >= 0 ? n : 0);
  for (const { id } of Juegos.catalogo) {
    const d = perfil.juegos[id] || {};
    perfil.juegos[id] = {
      favorito: d.favorito === true,
      record: cantidad(d.record),
      segundos: cantidad(d.segundos),
      partidas: cantidad(d.partidas),
    };
  }
  const normalizar = (t) =>
    t
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  function tono(frecuencia) {
    if (!perfil.audio || !window.AudioContext) return;
    contexto ??= new AudioContext();
    if (contexto.state === "suspended") contexto.resume();
    const onda = contexto.createOscillator(),
      vol = contexto.createGain(),
      t = contexto.currentTime;
    onda.frequency.value = frecuencia;
    vol.gain.setValueAtTime(0.055, t);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    onda.connect(vol).connect(contexto.destination);
    onda.start();
    onda.stop(t + 0.12);
  }
  function seleccionar(juego) {
    seleccion = juego;
    const datos = perfil.juegos[juego.id];
    el("fondo").getContext("2d").drawImage(Arte[juego.id], 0, 0);
    el("genero").textContent = juego.genero + "  /  1 jugador";
    el("titulo").textContent = juego.titulo;
    el("descripcion").textContent = juego.descripcion;
    el("guardar").textContent = datos.favorito ? "♥" : "♡";
    el("guardar").setAttribute("aria-pressed", datos.favorito);
    el("guardar").title = datos.favorito
      ? "Quitar de favoritos"
      : "Agregar a favoritos";
    for (const b of el("lista").children)
      b.setAttribute("aria-pressed", b.dataset.id === juego.id);
  }
  function mostrar() {
    const texto = normalizar(el("consulta").value);
    const lista = Juegos.catalogo.filter(
      (j) =>
        (!soloFavoritos || perfil.juegos[j.id].favorito) &&
        normalizar(j.titulo + " " + j.genero).includes(texto),
    );
    el("todos").setAttribute("aria-pressed", !soloFavoritos);
    el("favoritos").setAttribute("aria-pressed", soloFavoritos);
    el("seccion").textContent = texto
      ? "Resultados"
      : soloFavoritos
        ? "Favoritos"
        : "Mis juegos";
    el("lista").replaceChildren();
    el("vacio").hidden = !!lista.length;
    el("portada").hidden = !lista.length;
    if (!lista.length) {
      el("vacio").querySelector("p").textContent = texto
        ? "No hay coincidencias. Probá otro título o género."
        : "Tocá el corazón de un juego para guardarlo acá.";
      return;
    }
    for (const juego of lista) {
      const tarjeta = document.createElement("button"),
        imagen = document.createElement("canvas"),
        titulo = document.createElement("span"),
        actividad = document.createElement("small");
      const d = perfil.juegos[juego.id];
      tarjeta.className = "tarjeta";
      tarjeta.dataset.id = juego.id;
      imagen.width = 360;
      imagen.height = 180;
      const ctx = imagen.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(Arte[juego.id], 256, 58, 384, 200, 0, 0, 360, 180);
      titulo.textContent = juego.titulo + (d.favorito ? " ♥" : "");
      actividad.textContent = d.partidas
        ? "Récord · " + d.record + " pts"
        : juego.genero;
      tarjeta.append(imagen, titulo, actividad);
      el("lista").append(tarjeta);
    }
    seleccionar(lista.includes(seleccion) ? seleccion : lista[0]);
  }
  el("lista").onclick = (e) => {
    const boton = e.target.closest("button");
    if (!boton) return;
    seleccionar(Juegos.catalogo.find((j) => j.id === boton.dataset.id));
    if (el("jugar").getBoundingClientRect().top < 0)
      el("portada").scrollIntoView({ block: "start" });
  };
  function buscar(abierto) {
    el("buscador").hidden = !abierto;
    el("buscar").setAttribute("aria-expanded", abierto);
    el("consulta").value = "";
    mostrar();
    if (abierto) el("consulta").focus();
  }
  el("todos").onclick = el("restablecer").onclick = () => {
    soloFavoritos = false;
    buscar(false);
  };
  el("favoritos").onclick = () => {
    soloFavoritos = true;
    buscar(false);
  };
  el("buscar").onclick = () => buscar(el("buscador").hidden);
  el("cerrarBusqueda").onclick = () => {
    buscar(false);
    el("buscar").focus();
  };
  el("consulta").oninput = mostrar;
  el("guardar").onclick = () => {
    const datos = perfil.juegos[seleccion.id];
    datos.favorito = !datos.favorito;
    guardar();
    mostrar();
  };
  el("info").onclick = () => {
    const datos = perfil.juegos[seleccion.id];
    el("nombreJuego").textContent = seleccion.titulo;
    el("instrucciones").textContent =
      seleccion.pista +
      " También podés usar los botones en pantalla. P pausa y Esc sale.";
    el("actividad").textContent =
      "Partidas: " +
      datos.partidas +
      " · Tiempo: " +
      Math.round(datos.segundos) +
      " s · Récord: " +
      datos.record +
      " pts";
    el("detalles").showModal();
  };
  function avatar() {
    el("avatar").textContent = Array.from(perfil.nombre)[0].toUpperCase();
    el("avatar").title = perfil.nombre + " · Perfil y ajustes";
  }
  el("avatar").onclick = () => {
    el("nombre").value = perfil.nombre;
    el("audio").checked = perfil.audio;
    el("ajustes").showModal();
  };
  el("preferencias").onsubmit = (e) => {
    e.preventDefault();
    perfil.nombre = el("nombre").value.trim() || "Jugador";
    perfil.audio = el("audio").checked;
    guardar();
    avatar();
    el("ajustes").close();
    tono(520);
  };
  for (const b of document.querySelectorAll("[data-cerrar]"))
    b.onclick = () => b.closest("dialog").close();
  el("jugar").onclick = () => {
    const d = perfil.juegos[seleccion.id];
    Juegos.abrir(
      { ...seleccion, record: d.record },
      (puntos, segundos) => {
        d.record = Math.max(d.record, puntos);
        d.segundos += segundos;
        d.partidas++;
        guardar();
        mostrar();
      },
      tono,
    );
  };
  document.addEventListener("keydown", (e) => {
    if (
      document.querySelector("dialog[open]") ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey
    )
      return;
    if (e.key === "Escape" && !el("buscador").hidden)
      el("cerrarBusqueda").click();
    if (e.target.tagName === "INPUT") return;
    if (e.key === "/") {
      e.preventDefault();
      buscar(true);
    }
    const botones = [...el("lista").children];
    if (!botones.length || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const indice = botones.findIndex((b) => b.dataset.id === seleccion.id);
    const siguiente =
      botones[
        (indice + (e.key === "ArrowRight" ? 1 : -1) + botones.length) %
          botones.length
      ];
    siguiente.click();
    siguiente.focus({ preventScroll: true });
  });
  function reloj() {
    el("hora").textContent = new Date().toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }
  reloj();
  setInterval(reloj, 15000);
  avatar();
  mostrar();
})();
