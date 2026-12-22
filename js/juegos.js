const Juegos = (() => {
  const catalogo = [
    {
      id: "ruta",
      titulo: "Ruta 86",
      genero: "Carreras",
      descripcion:
        "Esquivá el tráfico de la costa y batí tu récord antes de que caiga la noche.",
      accion: "Frenar",
      pista:
        "Movete con ← y →. Mantené espacio para frenar. Cada auto que pasás suma un punto.",
    },
    {
      id: "orbita",
      titulo: "Órbita",
      genero: "Acción",
      descripcion:
        "Protegé la estación de una lluvia de meteoritos. Un solo impacto termina la misión.",
      accion: "Disparar",
      pista:
        "Movete con ← y → y mantené espacio para disparar. No dejes pasar ningún meteorito.",
    },
    {
      id: "valle",
      titulo: "Valle",
      genero: "Plataformas",
      descripcion:
        "Atravesá las ruinas al anochecer. Saltá sobre las espinas y seguí el rastro de luz.",
      accion: "Saltar",
      pista:
        "Saltá con espacio cuando se acerquen las espinas. Ajustá tu posición con ← y →.",
    },
  ];
  const porId = (id) => document.getElementById(id);
  const ventana = porId("partida"),
    g = porId("juego").getContext("2d");
  const teclas = new Set(),
    dedos = new Map();
  let ficha,
    fin,
    sonido,
    anterior,
    fotograma,
    modo = "cerrado",
    puntos,
    tiempo,
    proximo,
    x,
    y,
    velocidad,
    espera,
    objetos,
    balas,
    salto;
  const caja = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function dibujarFondo() {
    g.imageSmoothingEnabled = false;
    g.drawImage(Arte[ficha.id], 252, 0, 388, 186, 0, 0, 600, 360);
    caja(0, 0, 600, 360, "#09082050");
  }
  function auto(x, y, color) {
    caja(x - 19, y - 24, 38, 48, "#131126");
    caja(x - 16, y - 26, 32, 52, color);
    caja(x - 13, y - 14, 26, 12, "#211933");
    caja(x - 11, y + 9, 22, 8, "#391538");
    for (const lado of [-13, 5]) {
      caja(x + lado, y - 25, 8, 4, "#fff5ab");
      caja(x + lado, y + 21, 8, 4, "#ff3047");
    }
  }
  function ruta(dt, direccion, accion) {
    const avance = (accion ? 130 : 210) + Math.min(190, puntos * 7);
    x = Math.max(185, Math.min(415, x + direccion * 320 * dt));
    avanceRuta += avance * dt;
    caja(145, 0, 310, 360, "#292535");
    caja(150, 0, 3, 360, "#ffbb70");
    caja(447, 0, 3, 360, "#ffbb70");
    for (let i = -60; i < 360; i += 60)
      for (const linea of [250, 350])
        caja(linea, i + (avanceRuta % 60), 3, 28, "#aaa4c9");
    if (avanceRuta >= proximo) {
      proximo = avanceRuta + 260;
      objetos.push({ x: 200 + Math.floor(Math.random() * 3) * 100, y: -28 });
    }
    for (const o of objetos) {
      o.y += avance * dt;
      auto(o.x, o.y, "#b48aff");
      if (Math.abs(x - o.x) < 35 && Math.abs(288 - o.y) < 49) return true;
      if (o.y > 388) sumar();
    }
    objetos = objetos.filter((o) => o.y <= 388);
    auto(x, 288, "#c5ff61");
    if (accion) caja(x - 11, 313, 22, 5, "#ff164d");
  }
  let avanceRuta = 0;
  function orbita(dt, direccion, accion) {
    x = Math.max(17, Math.min(583, x + direccion * 390 * dt));
    if (tiempo >= proximo) {
      objetos.push({ x: 24 + Math.random() * 552, y: -15 });
      proximo = tiempo + Math.max(0.77, 1.6 - puntos * 0.032);
    }
    if (accion && tiempo >= espera) {
      balas.push({ x, y: 302 });
      espera = tiempo + 0.16;
      sonido(470);
    }
    for (const b of balas) {
      b.y -= 540 * dt;
      caja(b.x - 2, b.y, 4, 12, "#bcfc64");
    }
    for (const o of objetos) {
      o.y += (82 + Math.min(96, puntos * 3)) * dt;
      const acierto = balas.find(
        (b) => b.y > 0 && Math.hypot(b.x - o.x, b.y - o.y) < 24,
      );
      if (acierto) {
        acierto.y = -50;
        o.eliminado = true;
        sumar();
        continue;
      }
      g.fillStyle = "#fe805c";
      g.beginPath();
      g.arc(o.x, o.y, 20, 0, Math.PI * 2);
      g.fill();
      caja(o.x - 8, o.y - 9, 9, 9, "#b0424a");
      caja(o.x + 4, o.y + 4, 6, 6, "#ad3242");
      if (o.y > 337 || Math.hypot(x - o.x, 315 - o.y) < 31) return true;
    }
    objetos = objetos.filter((o) => !o.eliminado);
    balas = balas.filter((b) => b.y > -12);
    caja(0, 354, 600, 6, "#5ef");
    caja(x - 5, 332, 10, 13, "#f85");
    caja(x - 19, 315, 38, 15, "#4bc6ff");
    caja(x - 6, 295, 12, 31, "white");
  }
  function valle(dt, direccion, accion) {
    x = Math.max(25, Math.min(245, x + direccion * 205 * dt));
    if (accion && !salto && y >= 290) {
      velocidad = -540;
      sonido(390);
    }
    salto = accion;
    velocidad += 1400 * dt;
    y = Math.min(290, y + velocidad * dt);
    if (y === 290) velocidad = 0;
    caja(0, 290, 600, 70, "#14202b");
    caja(0, 290, 600, 7, "#88de88");
    if (tiempo > proximo) {
      objetos.push({ x: 625 });
      proximo = tiempo + 1.2 + Math.random() * 0.85;
    }
    for (const o of objetos) {
      o.x -= (228 + Math.min(178, puntos * 9)) * dt;
      g.fillStyle = "#ffb75e";
      g.beginPath();
      g.moveTo(o.x - 17, 290);
      g.lineTo(o.x, 254);
      g.lineTo(o.x + 17, 290);
      g.fill();
      if (Math.abs(o.x - x) < 21 && y > 261) return true;
      if (!o.pasado && o.x < x - 25) {
        sumar();
        o.pasado = true;
      }
    }
    objetos = objetos.filter((o) => o.x > -20);
    caja(x - 12, y - 35, 24, 35, "#ff6732");
    caja(x - 7, y - 30, 19, 10, "#192039");
    caja(x + 4, y - 28, 4, 5, "#fff");
    caja(x - 28, y - 19, 21, 5, "#ffe891");
  }
  const reglas = { ruta, orbita, valle };
  function sumar() {
    puntos++;
    porId("puntos").textContent = puntos + " pts";
    sonido(770);
  }
  function mostrarCapa(titulo, pista, boton) {
    porId("estado").textContent = titulo;
    porId("pista").textContent = pista;
    porId("continuar").textContent = boton;
    porId("capa").hidden = false;
    porId("pausa").disabled = true;
    porId("continuar").focus();
  }
  function reiniciar() {
    puntos = 0;
    tiempo = 0;
    proximo = 0.6;
    avanceRuta = 0;
    espera = 0;
    velocidad = 0;
    salto = false;
    x = ficha.id === "valle" ? 88 : 300;
    y = 290;
    objetos = [];
    balas = [];
    porId("puntos").textContent = "0 pts";
    dibujarFondo();
  }
  function soltar() {
    teclas.clear();
    dedos.clear();
  }
  function detener(estado) {
    cancelAnimationFrame(fotograma);
    soltar();
    modo = estado;
  }
  function guardar() {
    if (tiempo > 0) {
      ficha.record = Math.max(ficha.record, puntos);
      fin(puntos, tiempo);
      tiempo = 0;
    }
  }
  function ciclo(ahora) {
    if (modo !== "activo") return;
    const dt = Math.max(0, Math.min(0.04, (ahora - anterior) / 1000));
    anterior = ahora;
    tiempo += dt;
    const pulsada = (tecla) =>
      teclas.has(tecla) || [...dedos.values()].includes(tecla);
    dibujarFondo();
    if (
      reglas[ficha.id](
        dt,
        Number(pulsada("ArrowRight")) - Number(pulsada("ArrowLeft")),
        pulsada("Space"),
      )
    ) {
      detener("fin");
      guardar();
      sonido(125);
      mostrarCapa(
        "Fin de la partida",
        puntos + " pts · Récord: " + Math.max(puntos, ficha.record),
        "Reintentar",
      );
      return;
    }
    fotograma = requestAnimationFrame(ciclo);
  }
  function continuar() {
    if (modo === "fin") reiniciar();
    modo = "activo";
    porId("capa").hidden = true;
    porId("pausa").disabled = false;
    porId("pausa").focus();
    anterior = performance.now();
    sonido(565);
    fotograma = requestAnimationFrame(ciclo);
  }
  function pausar() {
    if (modo !== "activo") return;
    detener("pausa");
    mostrarCapa("Pausa", ficha.pista, "Continuar");
  }
  function abrir(juego, finalizar, tono) {
    ficha = juego;
    fin = finalizar;
    sonido = tono;
    modo = "inicio";
    reiniciar();
    porId("sesion").textContent = ficha.titulo;
    porId("accion").textContent = ficha.accion;
    ventana.showModal();
    mostrarCapa(ficha.titulo, ficha.pista, "Empezar");
  }
  porId("continuar").onclick = continuar;
  porId("pausa").onclick = pausar;
  porId("salir").onclick = () => ventana.close();
  ventana.onclose = () => {
    detener("cerrado");
    guardar();
  };
  window.addEventListener("blur", pausar);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pausar();
  });
  window.addEventListener("keydown", (e) => {
    if (modo !== "activo") return;
    if (e.code === "KeyP") pausar();
    if (["ArrowRight", "ArrowLeft", "Space"].includes(e.code)) {
      e.preventDefault();
      teclas.add(e.code);
    }
  });
  window.addEventListener("keyup", (e) => teclas.delete(e.code));
  for (const boton of document.querySelectorAll("[data-tecla]")) {
    boton.onpointerdown = (e) => {
      if (modo !== "activo") return;
      boton.setPointerCapture(e.pointerId);
      dedos.set(e.pointerId, boton.dataset.tecla);
    };
    boton.onlostpointercapture =
      boton.onpointercancel =
      boton.onpointerup =
        (e) => dedos.delete(e.pointerId);
  }
  window.addEventListener("gamepaddisconnected", pausar);
  return { catalogo, abrir };
})();
