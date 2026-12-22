// Portadas de píxel originales, dibujadas una vez y reutilizadas en la partida.
const Arte = (() => {
  function pintar(tema) {
    const lienzo = document.createElement("canvas");
    lienzo.width = 640;
    lienzo.height = 320;
    const g = lienzo.getContext("2d");
    let semilla = 42;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    const rect = (x, y, w, h, c) => {
      g.fillStyle = c;
      g.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
    };
    function degradado(y, fin, ...colores) {
      const d = g.createLinearGradient(0, y, 0, fin);
      colores.forEach((c, i) => d.addColorStop(i / (colores.length - 1), c));
      return d;
    }
    function forma(c, ...p) {
      g.beginPath();
      g.fillStyle = c;
      for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
      g.closePath();
      g.fill();
    }
    function disco(x, y, r, c) {
      for (let i = -r; i <= r; i++) {
        const w = Math.round(Math.sqrt(r * r - i * i));
        rect(x - w, y + i, 2 * w, 1, c);
      }
    }
    function luz(x, y, r, c) {
      const d = g.createRadialGradient(x, y, 0, x, y, r);
      d.addColorStop(0, c);
      d.addColorStop(1, "transparent");
      rect(x - r, y - r, 2 * r, 2 * r, d);
    }
    function sierra(y, h, c) {
      let nivel = 0;
      for (let x = 0; x < 640; x++) {
        nivel = nivel * 0.96 + (azar() - 0.5) * 4;
        const alto =
          (Math.sin(x / 31) * h) / 2 + (Math.cos(x / 13) * h) / 5 + nivel;
        rect(x, y + alto, 1, 320, c);
      }
    }
    const ruta = tema === "ruta",
      espacio = tema === "orbita";
    rect(
      0,
      0,
      640,
      320,
      ruta
        ? degradado(0, 214, "#211447", "#833d99", "#ff656d", "#ffca72")
        : espacio
          ? degradado(0, 295, "#06102a", "#2143a0", "#21cee0")
          : degradado(0, 250, "#083739", "#31a497", "#ffde87"),
    );
    for (let i = 0; i < 450; i++)
      rect(azar() * 640, azar() * 157, 1, 1, "#ffffff88");
    if (ruta) {
      luz(449, 130, 156, "#ff7827");
      const sol = degradado(58, 190, "#fffca1", "#ffb94e", "#ff395b");
      for (let i = -68; i < 68; i++) {
        if (i > 0 && i % 9 < Math.ceil(i / 19)) continue;
        let w = Math.round(Math.sqrt(68 * 68 - i * i));
        rect(449 - w, 128 + i, 2 * w, 1, sol);
      }
      for (let i = 0; i < 95; i++)
        rect(
          265 + azar() * 405,
          82 + azar() * 90,
          8 + azar() * 99,
          azar() * 2,
          "#ff85883b",
        );
      sierra(176, 24, "#c94974");
      sierra(189, 18, "#782a69");
      for (let i = 0; i < 80; i++) {
        const x = 255 + azar() * 410,
          y = 199 - azar() * (17 + Math.abs(x - 449) * 0.31);
        rect(x, y, 6 + azar() * 12, 211 - y, "#401e55");
        rect(x, y - 5, 1, 6, "#44214e");
        for (let j = y + 2; j < 200; j += 4)
          if (azar() > 0.45) rect(x + 2, j, 3, 1, "#ff8a6e");
      }
      rect(
        0,
        201,
        640,
        119,
        degradado(201, 320, "#551f50", "#211635", "#100f24"),
      );
      for (let i = 0; i < 160; i++)
        rect(azar() * 640, 201 + azar() * 119, azar() * 37, 1, "#fa6cb328");
      for (let i = -5; i <= 5; i++)
        forma(
          "#fc6e7d",
          409 + i * 17,
          201,
          410 + i * 17,
          201,
          410 + i * 176 + 8,
          320,
          410 + i * 176,
          320,
        );
      for (const [x, h] of [
        [276, 165],
        [320, 102],
        [347, 68],
        [365, 42],
        [380, 26],
        [600, 179],
        [552, 106],
        [515, 67],
        [485, 45],
        [462, 30],
      ]) {
        g.save();
        g.translate(x, 204);
        g.scale(h / 100, h / 100);
        forma("#211435", -3, 0, 0, -56, 11, -91, 13, -91, 5, -55, 4, 0);
        for (let i = 0; i < 9; i++) {
          g.save();
          g.translate(12, -90);
          g.rotate(i * 0.68 - 0.8);
          forma(
            "#211435",
            0,
            0,
            9,
            -6,
            20,
            -5,
            30,
            1,
            37,
            12,
            25,
            4,
            26,
            8,
            15,
            1,
            16,
            4,
            7,
            0,
          );
          g.restore();
        }
        g.restore();
      }
      g.save();
      g.translate(447, 237);
      luz(0, 8, 103, "#ff275a99");
      rect(-80, 17, 160, 10, "#130d22");
      for (const x of [-72, 48]) rect(x, 0, 24, 24, "#090a1a");
      forma(
        "#fc4652",
        -78,
        -7,
        -59,
        -16,
        -39,
        -39,
        38,
        -39,
        58,
        -17,
        77,
        -9,
        73,
        15,
        -75,
        15,
      );
      forma("#241635", -55, -16, -36, -36, 34, -36, 53, -16);
      for (let i = 0; i < 4; i++)
        rect(-36 - i * 4, -33 + i * 5, 70 + i * 8, 2, "#ac3d6c");
      forma("#9b184a", -78, -7, -59, -17, 56, -17, 77, -8, 60, 12, -65, 12);
      rect(-79, -17, 156, 4, "#21112e");
      rect(-77, -18, 154, 1, "#ffac79");
      rect(-73, -8, 145, 17, "#220f27");
      rect(-70, 11, 138, 7, "#110e20");
      for (const x of [-69, 24]) {
        rect(x, -6, 45, 10, "#ff1f46");
        rect(x, -5, 45, 3, "#ffdf9c");
        rect(x, 1, 45, 1, "#ff9787");
        for (let i = 0; i < 3; i++) rect(x + 10 + i * 11, -6, 2, 10, "#7c1235");
        luz(x + 22, -2, 35, "#ff23447d");
        rect(x + 12, 12, 13, 4, "#6c627a");
      }
      rect(-9, 1, 18, 7, "#ffe8ab");
      rect(-6, 3, 12, 2, "#863956");
      g.restore();
    } else if (espacio) {
      luz(449, 132, 160, "#1bdaff");
      disco(
        456,
        140,
        99,
        degradado(42, 221, "#86fcff", "#518ff9", "#342688", "#161349"),
      );
      g.save();
      g.translate(458, 143);
      g.rotate(-0.31);
      for (let i = 0; i < 10; i++) {
        g.strokeStyle = i % 2 ? "#bafcffcc" : "#419fe2";
        g.lineWidth = 1 + azar() * 2;
        g.beginPath();
        g.ellipse(0, 0, 145 + i * 3, 19 + i, 0, -0.85, Math.PI + 0.85);
        g.stroke();
      }
      g.restore();
      sierra(267, 33, "#171242");
      sierra(316, 35, "#0c1022");
      forma("#55e9ff", 314, 277, 423, 188, 461, 201);
      forma("#bdfaff", 383, 245, 435, 182, 516, 138, 482, 214, 430, 207);
      forma("#527ad9", 383, 245, 456, 190, 516, 138, 459, 208);
      forma("#182047", 453, 187, 467, 166, 494, 154, 474, 184);
      forma("#203064", 430, 207, 482, 214, 450, 226, 415, 214);
      luz(411, 218, 32, "#1ddfff");
    } else {
      luz(447, 124, 143, "#fff588");
      disco(447, 124, 49, "#fffbba");
      sierra(160, 27, "#73b28a");
      sierra(186, 33, "#3c957b");
      sierra(214, 40, "#146058");
      rect(0, 220, 640, 100, degradado(220, 309, "#6ce5b3", "#123142"));
      for (let i = 0; i < 110; i++)
        rect(400 + azar() * 95, 221 + azar() * 99, azar() * 33, 1, "#ffed985c");
      for (let i = 0; i < 42; i++) {
        let x = 260 + azar() * 396,
          h = 25 + azar() * 125;
        if (Math.abs(x - 447) < 81) continue;
        rect(x, 223 - h, 4, h, "#082e36");
        for (let k = 0; k < 5; k++)
          forma(
            "#09363a",
            x + 2,
            191 - h + k * 17,
            x - 10 - k * 4,
            227 - h + 18 * k,
            x + 15 + k * 4,
            227 - h + 18 * k,
          );
      }
      for (const x of [360, 506]) {
        rect(x, 152, 24, 80, "#10393b");
        rect(x - 3, 151, 30, 6, "#306852");
        rect(x - 4, 149, 32, 3, "#b5e47c");
      }
      forma("#102735", 367, 320, 393, 244, 480, 244, 518, 320);
      for (let i = 0; i < 7; i++)
        rect(393 - i * 4, 245 + i * 11, 87 + i * 9, 3, "#498f72");
      disco(439, 206, 11, "#142232");
      forma(
        "#f66538",
        438,
        208,
        450,
        218,
        488,
        202,
        471,
        222,
        448,
        226,
        455,
        244,
        421,
        244,
      );
      rect(437, 205, 10, 3, "#ffebb3");
      for (let i = 0; i < 53; i++) {
        const x = 275 + azar() * 360,
          y = 127 + azar() * 161;
        luz(x, y, 6, "#d5f9338c");
        rect(x, y, 2, 2, "#ffff82");
      }
    }
    return lienzo;
  }
  return Object.fromEntries(
    ["ruta", "orbita", "valle"].map((id) => [id, pintar(id)]),
  );
})();
