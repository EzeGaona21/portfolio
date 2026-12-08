/**
 * Pantalla de editor de código dibujada en un <canvas> (se usa como textura en la escena 3D).
 * El código se "escribe" carácter por carácter con resaltado de sintaxis y loop entre fragmentos.
 */

type Token = [text: string, color: string];
type Line = Token[];
export type Snippet = { file: string; language: string; lines: Line[] };

const K = "#c792ea"; // keyword
const V = "#82aaff"; // variable / función
const P = "#7fdbca"; // propiedad
const S = "#c3e88d"; // string
const N = "#f78c6c"; // número
const X = "#89ddff"; // puntuación
const D = "#d6deeb"; // texto
const C = "#637777"; // comentario

export const snippets: Snippet[] = [
  {
    file: "developer.ts",
    language: "TypeScript",
    lines: [
      [["// Hola, soy Ezequiel", C]],
      [["const ", K], ["developer", V], [" = {", X]],
      [["  name", P], [": ", X], ['"Ezequiel Gaona"', S], [",", X]],
      [["  role", P], [": ", X], ['"Software Developer"', S], [",", X]],
      [["  location", P], [": ", X], ['"Argentina"', S], [",", X]],
      [["};", X]],
      [],
      [["function ", K], ["buildFuture", V], ["() {", X]],
      [["  return ", K], ['"Innovation through code"', S], [";", X]],
      [["}", X]],
    ],
  },
  {
    file: "api/ventas.ts",
    language: "TypeScript",
    lines: [
      [["// API REST de ventas", C]],
      [["app", V], [".", X], ["get", V], ["(", X], ['"/api/ventas"', S], [", ", X], ["async ", K], ["(req, res) => {", X]],
      [["  const ", K], ["ventas", V], [" = ", X], ["await ", K], ["db", V], [".", X], ["ventas", P], [".", X], ["findMany", V], ["();", X]],
      [["  const ", K], ["total", V], [" = ", X], ["ventas", V], [".", X], ["reduce", V], ["((a, v) => a + v.monto, ", X], ["0", N], [");", X]],
      [["  res", V], [".", X], ["json", V], ["({ ", X], ["total", P], [", ", X], ["cantidad", P], [": ", X], ["ventas", V], [".", X], ["length", P], [" });", X]],
      [["});", X]],
    ],
  },
  {
    file: "prediccion.py",
    language: "Python",
    lines: [
      [["# Predicción de demanda", C]],
      [["from ", K], ["sklearn.linear_model ", D], ["import ", K], ["LinearRegression", V]],
      [],
      [["def ", K], ["predecir", V], ["(historial, dias=", X], ["14", N], ["):", X]],
      [["    modelo ", D], ["= ", X], ["LinearRegression", V], ["()", X]],
      [["    modelo", D], [".", X], ["fit", V], ["(historial.X, historial.y)", X]],
      [["    return ", K], ["modelo", D], [".", X], ["predict", V], ["(proximos(dias))", X]],
    ],
  },
];

const W = 1056;
const H = 640;
const TITLE_H = 46;
const STATUS_H = 30;
const GUTTER = 64;
const FONT_SIZE = 28;
const LINE_H = 43;

/** Tiempo (s) en que aparece cada carácter de un fragmento, con ritmo de tipeo natural. */
function buildTimeline(snippet: Snippet): { chars: number; times: number[]; total: number } {
  const times: number[] = [];
  let t = 0.4;
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  snippet.lines.forEach((line, li) => {
    const text = line.map(([s]) => s).join("");
    for (const ch of text) {
      t += 0.028 + rand() * 0.035 + (/[,;{}()]/.test(ch) ? 0.05 : 0);
      times.push(t);
    }
    if (li < snippet.lines.length - 1) {
      t += 0.16 + rand() * 0.12;
      times.push(t); // salto de línea
    }
  });
  return { chars: times.length, times, total: t + 2.8 };
}

const timelines = snippets.map(buildTimeline);

export class CodeScreen {
  readonly canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private font = "monospace";
  private time = 0;
  private snippetIndex = 0;
  private lastKey = "";

  constructor() {
    this.canvas = document.createElement("canvas");
    this.canvas.width = W;
    this.canvas.height = H;
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D no disponible");
    this.ctx = ctx;
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim();
    if (mono) this.font = `${mono}, ui-monospace, monospace`;
  }

  /** Fuerza un redibujado en el próximo update (p. ej. al cargar la fuente). */
  invalidate() {
    this.lastKey = "";
  }

  /** Avanza el tiempo. Devuelve true si la imagen cambió y hay que actualizar la textura. */
  update(delta: number): boolean {
    this.time += delta;
    let timeline = timelines[this.snippetIndex];
    if (this.time > timeline.total) {
      this.time = 0;
      this.snippetIndex = (this.snippetIndex + 1) % snippets.length;
      timeline = timelines[this.snippetIndex];
    }
    let typed = 0;
    while (typed < timeline.chars && timeline.times[typed] <= this.time) typed++;
    const cursorOn = typed < timeline.chars || Math.floor(this.time * 1.8) % 2 === 0;
    const key = `${this.snippetIndex}:${typed}:${cursorOn}`;
    if (key === this.lastKey) return false;
    this.lastKey = key;
    this.draw(typed, cursorOn);
    return true;
  }

  private draw(typed: number, cursorOn: boolean) {
    const { ctx } = this;
    const snippet = snippets[this.snippetIndex];

    // Fondo del editor
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0d1124");
    bg.addColorStop(1, "#080a16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Barra de título con pestaña
    ctx.fillStyle = "#11162b";
    ctx.fillRect(0, 0, W, TITLE_H);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(26 + i * 22, TITLE_H / 2, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#0d1124";
    ctx.fillRect(110, 8, 230, TITLE_H - 8);
    ctx.fillStyle = "#4f7cff";
    ctx.fillRect(110, TITLE_H - 3, 230, 3);
    ctx.font = `18px ${this.font}`;
    ctx.fillStyle = "#d6deeb";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(snippet.file, 128, TITLE_H / 2 + 3);

    // Medianil
    ctx.fillStyle = "#0b0f20";
    ctx.fillRect(0, TITLE_H, GUTTER, H - TITLE_H - STATUS_H);

    ctx.textBaseline = "alphabetic";
    const top = TITLE_H + 44;

    let remaining = typed;
    let cursorX = GUTTER + 22;
    let cursorLine = 0;

    for (let li = 0; li < snippet.lines.length; li++) {
      const y = top + li * LINE_H;
      ctx.textAlign = "right";
      ctx.font = `20px ${this.font}`;
      ctx.fillStyle = li <= cursorLine || remaining > 0 ? "#4a5578" : "#2a3150";
      ctx.fillText(String(li + 1), GUTTER - 14, y);
      ctx.textAlign = "left";
      ctx.font = `${FONT_SIZE}px ${this.font}`;

      if (remaining <= 0 && li > cursorLine) continue;
      let x = GUTTER + 22;
      for (const [text, color] of snippet.lines[li]) {
        if (remaining <= 0) break;
        const part = text.slice(0, remaining);
        ctx.fillStyle = color;
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
        remaining -= part.length;
      }
      cursorX = x;
      cursorLine = li;
      if (li < snippet.lines.length - 1 && remaining > 0) {
        remaining -= 1; // salto de línea
        cursorX = GUTTER + 22;
        cursorLine = li + 1;
      }
    }

    // Línea activa + cursor
    const cy = top + cursorLine * LINE_H;
    ctx.fillStyle = "rgba(79,124,255,0.08)";
    ctx.fillRect(GUTTER, cy - LINE_H + 10, W - GUTTER, LINE_H);
    if (cursorOn) {
      ctx.fillStyle = "#7fdbca";
      ctx.fillRect(cursorX + 2, cy - FONT_SIZE + 2, 3, FONT_SIZE + 4);
    }

    // Barra de estado
    ctx.fillStyle = "#4f7cff";
    ctx.fillRect(0, H - STATUS_H, W, STATUS_H);
    ctx.font = `16px ${this.font}`;
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";
    ctx.fillText(`● Ezequiel Gaona   ${snippet.language}   UTF-8`, 16, H - STATUS_H / 2 + 1);
    ctx.textAlign = "right";
    ctx.fillText(`Ln ${cursorLine + 1}`, W - 16, H - STATUS_H / 2 + 1);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }
}
