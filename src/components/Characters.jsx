/**
 * Section characters — the same illustrated person doing something
 * different in each section. Pure SVG + CSS keyframes (see index.css,
 * "Character animations"), so they are light and pause for visitors who
 * prefer reduced motion.
 *
 *  About       → <Waving />        waves hello with a speech bubble
 *  Skills      → <Juggling />      juggles skill chips
 *  Projects    → <PeekServer />    peeks out from behind a server rack
 *  Experience  → <Presenting />    points at a dashboard whose bars grow
 *  Education   → <Graduate />      reads in a grad cap; a lightbulb pops
 *  Contact     → <PaperPlane />    throws a paper plane
 */

// Palette — keep in sync with the hero avatar in Avatar.jsx
const C = {
  skin: "#c98f6b",
  skinShade: "#b47a58",
  hair: "#1f1414",
  hairShine: "#3a2626",
  top: "#e9d5ff",
  topShade: "#d8b4fe",
  flower1: "#f9a8d4",
  flower2: "#fde68a",
  lips: "#b4505f",
  blush: "#e88a8a",
  navy: "#1e293b",
  teal: "#2dd4bf",
  pink: "#f472b6",
};

/* ───────────── shared building blocks ───────────── */

/** Head with long wavy hair and blinking eyes, centred on (x, y). */
function Head({ x, y, tilt = 0, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      {/* back hair */}
      <path d="M-36 -4 C-40 -40 -14 -54 2 -54 C26 -54 42 -36 38 -4 C36 22 46 42 40 74 L-40 74 C-46 42 -36 22 -36 -4Z" fill={C.hair} />
      <path d="M-38 30 C-44 46 -36 58 -40 74" stroke={C.hairShine} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* neck */}
      <rect x="-7" y="26" width="14" height="22" fill={C.skinShade} />
      {/* face + ears */}
      <ellipse cx="-31" cy="2" rx="5" ry="8" fill={C.skinShade} />
      <ellipse cx="31" cy="2" rx="5" ry="8" fill={C.skinShade} />
      <circle cx="-31" cy="13" r="2.4" fill="#fcd34d" />
      <circle cx="31" cy="13" r="2.4" fill="#fcd34d" />
      <ellipse cx="0" cy="0" rx="30" ry="35" fill={C.skin} />
      {/* front hair with side part */}
      <path d="M-31 -6 C-35 -34 -13 -46 4 -45 C24 -44 36 -30 32 -6 C26 -22 14 -32 2 -32 C-8 -24 -18 -18 -31 -6Z" fill={C.hair} />
      <path d="M-31 -10 C-40 14 -28 30 -38 48" stroke={C.hair} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M32 -10 C41 14 29 30 39 48" stroke={C.hair} strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* brows */}
      <path d="M-18 -14 Q-11 -17 -4 -15" stroke={C.hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M4 -15 Q11 -17 18 -14" stroke={C.hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <g className="anim-blink" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
        <ellipse cx="-11" cy="-4" rx="4" ry="4.8" fill="#1b1212" />
        <ellipse cx="11" cy="-4" rx="4" ry="4.8" fill="#1b1212" />
        <circle cx="-9.5" cy="-6" r="1.3" fill="#fff" />
        <circle cx="12.5" cy="-6" r="1.3" fill="#fff" />
      </g>
      {/* nose, cheeks, smile */}
      <path d="M0 2 Q-2.5 10 0.5 12" stroke={C.skinShade} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="-19" cy="11" rx="5.5" ry="3.4" fill={C.blush} opacity="0.45" />
      <ellipse cx="19" cy="11" rx="5.5" ry="3.4" fill={C.blush} opacity="0.45" />
      <path d="M-10 18 Q0 28 10 18 Q0 23 -10 18Z" fill={C.lips} />
      <path d="M-8 19 Q0 23 8 19" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {children}
    </g>
  );
}

/** Pastel floral top, centred on x, starting at the neck (y). */
function Torso({ x, y, bottom }) {
  const flowers = [[-18, 40], [16, 30], [-4, 66], [24, 74], [-26, 92]];
  return (
    <g>
      <path d={`M${x - 44} ${bottom} C${x - 44} ${y + 46} ${x - 28} ${y + 4} ${x} ${y} C${x + 28} ${y + 4} ${x + 44} ${y + 46} ${x + 44} ${bottom}Z`} fill={C.top} />
      <path d={`M${x - 14} ${y + 1} Q${x} ${y + 16} ${x + 14} ${y + 1}`} fill="none" stroke={C.topShade} strokeWidth="3.5" strokeLinecap="round" />
      {flowers.map(([dx, dy], i) =>
        y + dy < bottom - 4 ? (
          <g key={i} transform={`translate(${x + dx} ${y + dy})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-3.6" rx="2.4" ry="3.6" fill={i % 2 ? C.flower2 : C.flower1} transform={`rotate(${a})`} />
            ))}
            <circle r="1.6" fill={i % 2 ? C.flower1 : C.flower2} />
          </g>
        ) : null
      )}
    </g>
  );
}

/**
 * Arm from shoulder → elbow → hand. Sleeve on the upper arm, skin on the
 * forearm. `anim` is a CSS class; the rotation pivots exactly on the
 * shoulder because transform-origin is computed from the arm's box.
 */
function Arm({ s, e, h, anim, delay = 0 }) {
  const xs = [s[0], e[0], h[0] - 6, h[0] + 6];
  const ys = [s[1], e[1], h[1] - 6, h[1] + 6];
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const ox = ((s[0] - minX) / (maxX - minX || 1)) * 100;
  const oy = ((s[1] - minY) / (maxY - minY || 1)) * 100;
  return (
    <g className={anim} style={{ transformBox: "fill-box", transformOrigin: `${ox}% ${oy}%`, animationDelay: `${delay}s` }}>
      <path d={`M${s[0]} ${s[1]} L${e[0]} ${e[1]}`} stroke={C.topShade} strokeWidth="15" strokeLinecap="round" />
      <path d={`M${s[0]} ${s[1]} L${e[0]} ${e[1]}`} stroke={C.top} strokeWidth="12" strokeLinecap="round" />
      <path d={`M${e[0]} ${e[1]} L${h[0]} ${h[1]}`} stroke={C.skin} strokeWidth="10" strokeLinecap="round" />
      <circle cx={h[0]} cy={h[1]} r="7" fill={C.skin} />
    </g>
  );
}

function Frame({ viewBox, label, className = "", children }) {
  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/* ───────────── the six scenes ───────────── */

export function Waving({ className }) {
  return (
    <Frame viewBox="0 0 220 220" label="Character waving hello" className={className}>
      <Torso x={100} y={104} bottom={220} />
      <Arm s={[66, 136]} e={[58, 176]} h={[64, 212]} />
      <Head x={100} y={62} tilt={-4} />
      <Arm s={[134, 134]} e={[160, 108]} h={[166, 72]} anim="anim-wave" />
      {/* speech bubble */}
      <g className="anim-pop" style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}>
        <rect x="150" y="10" width="64" height="28" rx="14" fill="#fff" stroke={C.teal} strokeWidth="2" />
        <path d="M160 38 L156 48 L170 38Z" fill="#fff" stroke={C.teal} strokeWidth="2" strokeLinejoin="round" />
        <rect x="158" y="35" width="14" height="4" fill="#fff" />
        <text x="182" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.navy} fontFamily="Plus Jakarta Sans, sans-serif">Hi there!</text>
      </g>
    </Frame>
  );
}

export function Juggling({ className }) {
  const chips = [
    ["RAG", 22, C.teal],
    ["SQL", 82, C.pink],
    ["API", 142, "#38bdf8"],
  ];
  return (
    <Frame viewBox="0 -60 200 280" label="Character juggling skills" className={className}>
      {chips.map(([t, x, col], i) => (
        <g key={t} className="anim-toss" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect x={x} y="-50" width="40" height="20" rx="10" fill={col} />
          <text x={x + 20} y="-36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0b1222" fontFamily="JetBrains Mono, monospace">{t}</text>
        </g>
      ))}
      <Torso x={100} y={104} bottom={220} />
      <Head x={100} y={62} />
      <Arm s={[66, 134]} e={[48, 110]} h={[54, 80]} anim="anim-juggle" />
      <Arm s={[134, 134]} e={[152, 110]} h={[146, 80]} anim="anim-juggle" delay={0.35} />
    </Frame>
  );
}

export function PeekServer({ className }) {
  const leds = [30, 52, 74, 96, 118, 140, 162];
  return (
    <Frame viewBox="0 0 170 200" label="Character peeking out from behind a server rack" className={className}>
      {/* the head slides out from behind the rack */}
      <defs>
        <clipPath id="peek-clip"><rect x="0" y="0" width="164" height="200" /></clipPath>
      </defs>
      <g clipPath="url(#peek-clip)">
        <g className="anim-peek">
          <Head x={70} y={80} tilt={-18} />
        </g>
      </g>
      {/* server rack (drawn over the head so she hides behind it) */}
      <rect x="96" y="6" width="70" height="194" rx="8" fill={C.navy} stroke="#334155" strokeWidth="2" />
      {leds.map((y, i) => (
        <g key={y}>
          <rect x="106" y={y - 6} width="50" height="14" rx="3" fill="#0f172a" />
          <circle cx="114" cy={y + 1} r="2.6" fill={i % 3 === 0 ? C.pink : C.teal} className="anim-led" style={{ animationDelay: `${i * 0.3}s` }} />
          <rect x="122" y={y - 1} width="26" height="3" rx="1.5" fill="#334155" />
        </g>
      ))}
      {/* fingers curled around the rack edge */}
      <g className="anim-peek-fingers">
        {[92, 101, 110].map((y) => (
          <ellipse key={y} cx="98" cy={y} rx="5" ry="3.6" fill={C.skin} stroke={C.skinShade} strokeWidth="0.8" />
        ))}
      </g>
    </Frame>
  );
}

export function Presenting({ className }) {
  const bars = [[166, 46], [184, 62], [202, 80], [220, 96]];
  return (
    <Frame viewBox="0 0 250 220" label="Character presenting a dashboard" className={className}>
      {/* dashboard board */}
      <rect x="150" y="20" width="96" height="120" rx="8" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="160" y="30" width="44" height="6" rx="3" fill="#cbd5e1" />
      {bars.map(([x, h], i) => (
        <rect key={x} x={x - 6} y={128 - h} width="12" height={h} rx="2" fill={i === 3 ? C.teal : "#94a3b8"}
          className="anim-grow" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animationDelay: `${i * 0.25}s` }} />
      ))}
      <path d="M160 92 L184 78 L202 82 L228 52" stroke={C.pink} strokeWidth="2.5" fill="none" strokeLinecap="round" className="anim-draw" />
      <rect x="194" y="140" width="8" height="70" fill="#94a3b8" />
      <Torso x={90} y={104} bottom={220} />
      <Arm s={[56, 136]} e={[50, 176]} h={[58, 210]} />
      <Head x={90} y={62} tilt={4} />
      <g className="anim-point" style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}>
        <Arm s={[124, 132]} e={[146, 116]} h={[160, 98]} />
        <path d="M162 96 L186 70" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

export function Graduate({ className }) {
  return (
    <Frame viewBox="0 -20 220 240" label="Character reading in a graduation cap" className={className}>
      {/* lightbulb idea */}
      <g className="anim-idea" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        <circle cx="176" cy="8" r="13" fill="#fde68a" />
        <rect x="170" y="20" width="12" height="8" rx="2" fill="#94a3b8" />
        {[[-24, 0], [24, 0], [0, -24], [-17, -17], [17, -17]].map(([dx, dy], i) => (
          <path key={i} d={`M${176 + dx * 0.75} ${8 + dy * 0.75} L${176 + dx} ${8 + dy}`} stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>
      <Torso x={100} y={104} bottom={220} />
      <Head x={100} y={62} tilt={6}>
        {/* graduation cap */}
        <rect x="-24" y="-46" width="48" height="12" rx="3" fill={C.navy} />
        <path d="M-46 -48 L0 -64 L46 -48 L0 -32Z" fill={C.navy} />
        <circle cx="0" cy="-48" r="2.5" fill="#fcd34d" />
        <g className="anim-tassel" style={{ transformBox: "fill-box", transformOrigin: "0% 0%" }}>
          <path d="M0 -48 L30 -44 L32 -22" stroke="#fcd34d" strokeWidth="2" fill="none" />
          <rect x="29" y="-24" width="6" height="10" rx="2" fill="#fcd34d" />
        </g>
      </Head>
      {/* arms holding an open book */}
      <Arm s={[66, 136]} e={[62, 178]} h={[80, 176]} />
      <Arm s={[134, 136]} e={[138, 178]} h={[120, 176]} />
      <g className="anim-read" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        <path d="M60 156 Q80 150 100 158 Q120 150 140 156 L140 188 Q120 182 100 190 Q80 182 60 188Z" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
        <path d="M100 158 L100 190" stroke="#cbd5e1" strokeWidth="2" />
        {[164, 170, 176].map((y) => (
          <g key={y}>
            <path d={`M68 ${y} L92 ${y - 2}`} stroke="#cbd5e1" strokeWidth="1.6" />
            <path d={`M108 ${y - 2} L132 ${y}`} stroke="#cbd5e1" strokeWidth="1.6" />
          </g>
        ))}
      </g>
    </Frame>
  );
}

export function PaperPlane({ className }) {
  return (
    <Frame viewBox="0 0 280 220" label="Character throwing a paper plane" className={className}>
      <Torso x={100} y={104} bottom={220} />
      <Arm s={[66, 136]} e={[58, 176]} h={[64, 212]} />
      <Head x={100} y={62} tilt={-6} />
      <Arm s={[134, 134]} e={[160, 120]} h={[172, 94]} anim="anim-throw" />
      {/* plane + dashed trail */}
      <path d="M180 86 Q220 40 268 30" stroke={C.teal} strokeWidth="2" strokeDasharray="4 6" fill="none" className="anim-trail" />
      <g className="anim-plane">
        <path d="M0 0 L22 -8 L6 6Z" fill="#fff" stroke={C.navy} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M6 6 L9 -2 L22 -8" fill="#e2e8f0" stroke={C.navy} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}
