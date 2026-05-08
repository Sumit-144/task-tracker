const AuthLayout = ({ children, heading, subheading }) => {
  // Split heading into words for staggered animation
  const words = heading.replace(/\n/g, ' ').split(' ');

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      <style>{`
        /* ── Blob drift animations ── */
        @keyframes blobDrift1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33%       { transform: translate(30px, -25px) scale(1.05); }
          66%       { transform: translate(-15px, 20px) scale(0.97); }
        }
        @keyframes blobDrift2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          40%       { transform: translate(-25px, 30px) scale(1.08); }
          70%       { transform: translate(20px, -15px) scale(0.95); }
        }
        @keyframes blobDrift3 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50%       { transform: translate(20px, 25px) scale(1.1); }
        }

        /* ── Shine sweep ── */
        @keyframes shineSweep {
            0%   { transform: translateX(-100px) skewX(-15deg); opacity: 0; }
            8%   { opacity: 1; }
            92%  { opacity: 1; }
            100% { transform: translateX(calc(50vw + 100px)) skewX(-15deg); opacity: 0; }
        }

        /* ── Word reveal ── */
        @keyframes wordReveal {
          0%   { opacity: 0; transform: translateY(22px); }
          100% { opacity: 1; transform: translateY(0px); }
        }

        /* ── Subheading / misc fade up ── */
        @keyframes fadeUp {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* ── Logo pop ── */
        @keyframes logoPop {
          0%   { opacity: 0; transform: scale(0.75); }
          100% { opacity: 1; transform: scale(1); }
        }

        /* ── Decorative line grow ── */
        @keyframes lineGrow {
          0%   { width: 0px; opacity: 0; }
          100% { width: 48px; opacity: 1; }
        }

        .blob-1 { animation: blobDrift1 12s ease-in-out infinite; }
        .blob-2 { animation: blobDrift2 16s ease-in-out infinite; }
        .blob-3 { animation: blobDrift3 10s ease-in-out infinite; }

        .shine-sweep {
          animation: shineSweep 3.5s ease-in-out infinite;
          animation-delay: 1.5s;
          animation-fill-mode: backwards;
        }

        .logo-anim {
          opacity: 0;
          animation: logoPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .word-anim {
          display: inline-block;
          opacity: 0;
          animation: wordReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .subheading-anim {
          opacity: 0;
          animation: fadeUp 0.6s ease forwards;
        }

        .line-anim {
          width: 0px;
          opacity: 0;
          animation: lineGrow 0.6s ease forwards;
        }

        .auth-input {
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .auth-input:focus {
          transform: translateY(-1px);
        }
      `}</style>

      <div className="min-h-screen flex flex-col lg:flex-row" style={{ fontFamily: "'DM Sans', sans-serif" }}>

        {/* ══════════════════════════════════════
            LEFT PANEL — animated hero
        ══════════════════════════════════════ */}
        <div className="relative hidden lg:flex lg:w-1/2 bg-indigo-950 overflow-hidden flex-col justify-center px-16">

          {/* Breathing blobs */}
          <div
            className="blob-1 absolute rounded-full pointer-events-none"
            style={{
              width: '420px', height: '420px',
              background: 'radial-gradient(circle, #818cf8, #4338ca)',
              top: '-100px', left: '-80px',
              filter: 'blur(80px)',
              opacity: 0.28,
            }}
          />
          <div
            className="blob-2 absolute rounded-full pointer-events-none"
            style={{
              width: '360px', height: '360px',
              background: 'radial-gradient(circle, #a5b4fc, #6366f1)',
              bottom: '40px', right: '-60px',
              filter: 'blur(90px)',
              opacity: 0.22,
            }}
          />
          <div
            className="blob-3 absolute rounded-full pointer-events-none"
            style={{
              width: '260px', height: '260px',
              background: 'radial-gradient(circle, #e0e7ff, #818cf8)',
              bottom: '220px', left: '140px',
              filter: 'blur(65px)',
              opacity: 0.16,
            }}
          />

          {/* Dot grid texture */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #a5b4fc 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              opacity: 0.07,
            }}
          />

          {/* ✦ Shine sweep — diagonal light streak */}
          <div
            className="shine-sweep absolute inset-y-0 pointer-events-none"
            style={{
              left: 0,
              width: '80px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(165,180,252,0.07) 30%, rgba(224,231,255,0.22) 50%, rgba(165,180,252,0.07) 70%, transparent 100%)',
            }}
          />

          {/* Content */}
          <div className="relative z-10">

            {/* Logo */}
            <div
              className="logo-anim flex items-center gap-2.5 mb-12"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center"
                style={{ boxShadow: '0 4px 24px rgba(99,102,241,0.45)' }}
              >
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
                  <rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity="0.3" />
                </svg>
              </div>
              <span className="text-indigo-200 font-medium tracking-wide text-sm">Task Tracker</span>
            </div>

            {/* Staggered word reveal */}
            <h1
              style={{ fontFamily: "'DM Serif Display', serif", lineHeight: 1.2 }}
              className="text-5xl text-white mb-6 flex flex-wrap gap-x-3"
            >
              {words.map((word, i) => (
                <span
                  key={i}
                  className="word-anim"
                  style={{ animationDelay: `${0.28 + i * 0.13}s` }}
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Subheading */}
            <p
              className="subheading-anim text-indigo-300 text-lg font-light leading-relaxed max-w-sm"
              style={{ animationDelay: `${0.28 + words.length * 0.13 + 0.1}s` }}
            >
              {subheading}
            </p>

            {/* Decorative line */}
            <div className="mt-12 flex items-center gap-3">
              <div
                className="line-anim h-px bg-indigo-500"
                style={{ animationDelay: `${0.28 + words.length * 0.13 + 0.35}s` }}
              />
              <span
                className="subheading-anim text-indigo-500 text-xs tracking-widest uppercase"
                style={{ animationDelay: `${0.28 + words.length * 0.13 + 0.45}s` }}
              >
                Built with care
              </span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            RIGHT PANEL — form area
        ══════════════════════════════════════ */}
        <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12 lg:px-16">
          <div className="w-full max-w-md">

            {/* Mobile-only branding */}
            <div className="flex items-center gap-2 mb-10 lg:hidden">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
                  <rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity="0.6" />
                  <rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity="0.3" />
                </svg>
              </div>
              <span className="text-slate-700 font-semibold text-sm">Task Tracker</span>
            </div>

            {children}
          </div>
        </div>

      </div>
    </>
  );
};

export default AuthLayout;