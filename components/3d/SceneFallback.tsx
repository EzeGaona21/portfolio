/**
 * Alternativa visual ligera (sin WebGL) de la computadora del Hero.
 * Se usa en SSR, con prefers-reduced-motion, sin WebGL o en hardware limitado.
 * Muestra el código completo, sin animación de tipeo.
 */
const code: [string, string][][] = [
  [["// Hola, soy Ezequiel", "#637777"]],
  [["const ", "#c792ea"], ["developer", "#82aaff"], [" = {", "#89ddff"]],
  [["  name", "#7fdbca"], [": ", "#89ddff"], ['"Ezequiel Gaona"', "#c3e88d"], [",", "#89ddff"]],
  [["  role", "#7fdbca"], [": ", "#89ddff"], ['"Software Developer"', "#c3e88d"], [",", "#89ddff"]],
  [["  location", "#7fdbca"], [": ", "#89ddff"], ['"Argentina"', "#c3e88d"], [",", "#89ddff"]],
  [["};", "#89ddff"]],
  [],
  [["function ", "#c792ea"], ["buildFuture", "#82aaff"], ["() {", "#89ddff"]],
  [["  return ", "#c792ea"], ['"Innovation through code"', "#c3e88d"], [";", "#89ddff"]],
  [["}", "#89ddff"]],
];

export function SceneFallback() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center [perspective:1400px]">
      {/* Halo */}
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(79_124_255/0.32),rgb(139_92_246/0.14)_45%,transparent_70%)] blur-2xl" />

      <div className="relative w-[min(86%,560px)] [transform:rotateY(-16deg)_rotateX(6deg)] [transform-style:preserve-3d]">
        <svg viewBox="0 0 560 470" className="h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="fb-rgb" x1="0" x2="1">
              <stop offset="0" stopColor="#4f7cff" />
              <stop offset="0.5" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="fb-screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d1124" />
              <stop offset="1" stopColor="#080a16" />
            </linearGradient>
          </defs>

          {/* Monitor */}
          <rect x="20" y="10" width="520" height="322" rx="14" fill="#0b0e1b" stroke="rgb(79 124 255 / 0.45)" />
          <rect x="32" y="22" width="496" height="298" rx="6" fill="url(#fb-screen)" />
          <rect x="32" y="22" width="496" height="24" rx="6" fill="#11162b" />
          {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
            <circle key={c} cx={46 + i * 12} cy={34} r={3.5} fill={c} />
          ))}
          <text x="92" y="38" fontSize="10" fill="#d6deeb" fontFamily="var(--font-geist-mono), monospace">
            developer.ts
          </text>
          {code.map((line, li) => {
            let x = 70;
            return (
              <g key={li}>
                <text x="56" y={72 + li * 22} fontSize="10" fill="#4a5578" textAnchor="end" fontFamily="var(--font-geist-mono), monospace">
                  {li + 1}
                </text>
                {line.map(([t, c], ti) => {
                  const el = (
                    <text key={ti} x={x} y={72 + li * 22} fontSize="13" fill={c} fontFamily="var(--font-geist-mono), monospace" xmlSpace="preserve">
                      {t}
                    </text>
                  );
                  x += t.length * 7.8;
                  return el;
                })}
              </g>
            );
          })}
          <rect x="32" y="304" width="496" height="16" fill="#4f7cff" />
          <rect x="140" y="336" width="280" height="2" rx="1" fill="url(#fb-rgb)" />

          {/* Soporte */}
          <path d="M262 332 L298 332 L304 392 L256 392 Z" fill="#141a30" />
          <rect x="214" y="390" width="132" height="8" rx="4" fill="#121729" />

          {/* Teclado */}
          <path d="M120 412 L440 412 L470 456 L90 456 Z" fill="#0e1222" stroke="rgb(139 92 246 / 0.5)" />
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 14 }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={128 + c * 21.5 - r * 7}
                y={416 + r * 10}
                width="17"
                height="7"
                rx="1.5"
                fill={["#2a3a8c", "#3b2a8c", "#1f5a73"][Math.floor((c / 14) * 3)]}
              />
            )),
          )}
          <rect x="90" y="458" width="380" height="3" rx="1.5" fill="url(#fb-rgb)" opacity="0.8" />
        </svg>
      </div>
    </div>
  );
}
