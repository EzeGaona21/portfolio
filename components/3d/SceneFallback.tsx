/**
 * Alternativa visual ligera (sin WebGL) para el objeto 3D del Hero.
 * Se usa en SSR, con prefers-reduced-motion, sin WebGL o en hardware limitado.
 */
export function SceneFallback() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center">
      <div className="relative aspect-square w-[min(72%,440px)]">
        {/* Halo */}
        <div className="absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgb(79_124_255/0.28),rgb(139_92_246/0.12)_45%,transparent_70%)] blur-2xl" />
        {/* Anillo cónico */}
        <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(34_211_238/0.55)_60deg,transparent_120deg,rgb(139_92_246/0.5)_220deg,transparent_300deg)] [mask:radial-gradient(circle,transparent_68%,#000_69%,#000_70%,transparent_71%)]" />
        {/* Esfera */}
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#9db4ff_0%,#4f7cff_22%,#3b2a8c_55%,#0b0e1d_80%)] shadow-[0_0_80px_-10px_rgb(79_124_255/0.7),inset_-20px_-30px_60px_rgb(8_10_18/0.8)]" />
        {/* Malla */}
        <svg viewBox="0 0 200 200" className="absolute inset-[10%] h-[80%] w-[80%] animate-float-slow text-cyan/30">
          <g fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="100" cy="100" r="98" />
            <ellipse cx="100" cy="100" rx="98" ry="38" />
            <ellipse cx="100" cy="100" rx="38" ry="98" />
            <ellipse cx="100" cy="100" rx="98" ry="70" transform="rotate(35 100 100)" />
            <ellipse cx="100" cy="100" rx="98" ry="70" transform="rotate(-35 100 100)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
