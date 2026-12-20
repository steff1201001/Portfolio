import { motion } from "framer-motion";
import { profile } from "../data/content";

/**
 * Hero avatar.
 *
 * DEFAULT: an original, built-in animated SVG illustration (floating figure,
 * blinking eyes, typing laptop, floating RAG / LangGraph / code cards).
 *
 * TO USE YOUR OWN AVATAR: put the image or GIF in /public (e.g. avatar.png)
 * and set `avatarSrc: "./avatar.png"` in src/data/content.js. The floating
 * UI cards stay around it either way.
 */
export default function Avatar() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* soft glow behind the figure */}
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-teal-400/25 via-sky-400/10 to-blush-300/25 blur-2xl" />

      <motion.div
        className="relative h-full w-full"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {profile.avatarSrc ? (
          // ── Drop-in avatar image/GIF ───────────────────────────────
          <img
            src={profile.avatarSrc}
            alt={`Illustration of ${profile.name} working on AI systems`}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <IllustratedAvatar />
        )}
      </motion.div>

      <FloatingCards />
    </div>
  );
}

/* ───────────────────────── Floating UI cards ───────────────────────── */

function FloatingCards() {
  return (
    <>
      {/* RAG pipeline card */}
      <motion.div
        className="card absolute -left-2 top-[12%] hidden w-48 p-3 sm:block shadow-xl shadow-teal-500/10 sm:-left-8"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-teal-500 dark:text-teal-300">hybrid rag</p>
        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
          {["docs", "bm25+dense", "rerank", "llm"].map((s, i) => (
            <span key={s} className="flex items-center gap-1">
              <motion.span
                className="rounded bg-slate-100 px-1 py-0.5 dark:bg-white/10"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
              >
                {s}
              </motion.span>
              {i < 3 && <span className="text-slate-400">›</span>}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-400">answer + [cited sources]</p>
      </motion.div>

      {/* LangGraph mini graph */}
      <motion.div
        className="card absolute -right-2 top-[4%] p-3 shadow-xl shadow-blush-400/10 sm:-right-6"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-blush-400 dark:text-blush-300">langgraph</p>
        <svg width="120" height="76" viewBox="0 0 120 76" aria-hidden="true">
          <g stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth="1.5" fill="none">
            <path d="M18 32 L52 14 M18 32 L52 50 M52 14 L92 32 M52 50 L92 32" />
          </g>
          {[
            [18, 32, "route"],
            [52, 14, "tools"],
            [52, 50, "rag"],
            [92, 32, "review"],
          ].map(([cx, cy, label], i) => (
            <g key={label}>
              <motion.circle
                cx={cx} cy={cy} r="7"
                className="fill-teal-400"
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.1, 0.9] }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
                transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.7 }}
              />
              <text x={cx} y={cy + 18} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="8" fontFamily="JetBrains Mono, monospace">{label}</text>
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Code snippet card */}
      <motion.div
        className="card absolute -right-1 bottom-[10%] hidden w-48 p-3 sm:block font-mono text-[10px] leading-relaxed shadow-xl shadow-sky-500/10 sm:-right-8"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
      >
        <p><span className="text-blush-400">@app</span>.post(<span className="text-amber-300">"/ask"</span>)</p>
        <p><span className="text-teal-400">async def</span> ask(q: Query):</p>
        <p className="pl-3">ctx = hybrid_search(q)</p>
        <p className="pl-3">
          <span className="text-teal-400">return</span> answer(ctx)
          <motion.span
            className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-teal-400"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </p>
      </motion.div>

      {/* Eval score pill */}
      <motion.div
        className="card absolute bottom-[4%] left-[2%] flex items-center gap-2 px-3 py-2 text-[11px] shadow-lg"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <span className="h-2 w-2 rounded-full bg-teal-400" />
        <span className="font-mono text-slate-600 dark:text-slate-300">eval · faithfulness ✓</span>
      </motion.div>
    </>
  );
}

/* ───────────────────────── Illustrated figure ───────────────────────── */
/* Original flat-style illustration: long dark wavy hair, warm smile,
   pastel floral top, working on a laptop. Colors are easy to tweak below. */

const C = {
  skin: "#c98f6b",
  skinShade: "#b47a58",
  hair: "#1f1414",
  hairShine: "#3a2626",
  top: "#e9d5ff",
  topShade: "#d8b4fe",
  flower1: "#f9a8d4",
  flower2: "#fde68a",
  leaf: "#86efac",
  lips: "#b4505f",
  blush: "#e88a8a",
  laptop: "#1e293b",
  laptopEdge: "#334155",
};

function IllustratedAvatar() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label={`Illustration of ${profile.name} working on a laptop`}>
      <defs>
        <clipPath id="circle-clip">
          <circle cx="200" cy="200" r="180" />
        </clipPath>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="screenGlow" cx="0.5" cy="0" r="0.9">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="180" fill="url(#bg)" />
      <circle cx="200" cy="200" r="180" fill="none" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="1.5" />

      <g clipPath="url(#circle-clip)">
        {/* hair, back layer (long + wavy) */}
        <path
          d="M118 150 C 110 90, 160 52, 205 54 C 258 56, 292 96, 286 158
             C 284 196, 300 222, 292 258 C 286 290, 304 312, 296 344
             L 104 344 C 96 312, 116 290, 108 258 C 100 222, 120 196, 118 150 Z"
          fill={C.hair}
        />
        <path d="M112 260 C 104 290, 122 310, 112 344" stroke={C.hairShine} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M290 262 C 298 292, 282 312, 292 344" stroke={C.hairShine} strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* neck */}
        <path d="M184 200 L 184 236 Q 200 246 216 236 L 216 200 Z" fill={C.skinShade} />

        {/* torso / pastel floral top */}
        <path d="M110 400 C 110 290, 140 246, 200 242 C 260 246, 290 290, 290 400 Z" fill={C.top} />
        <path d="M176 242 Q 200 268 224 242" fill="none" stroke={C.topShade} strokeWidth="5" strokeLinecap="round" />
        {[
          [150, 300], [238, 290], [190, 330], [262, 338], [134, 352], [214, 372],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-6" rx="4" ry="6" fill={i % 2 ? C.flower2 : C.flower1} transform={`rotate(${a})`} />
            ))}
            <circle r="2.6" fill={i % 2 ? C.flower1 : C.flower2} />
            <ellipse cx="9" cy="6" rx="5" ry="2.4" fill={C.leaf} transform="rotate(30 9 6)" />
          </g>
        ))}

        {/* face */}
        <ellipse cx="200" cy="158" rx="54" ry="64" fill={C.skin} />
        {/* ears + earrings */}
        <ellipse cx="146" cy="162" rx="8" ry="12" fill={C.skinShade} />
        <ellipse cx="254" cy="162" rx="8" ry="12" fill={C.skinShade} />
        <circle cx="146" cy="180" r="3.5" fill="#fcd34d" />
        <circle cx="254" cy="180" r="3.5" fill="#fcd34d" />

        {/* hair, front: side part + waves framing the face */}
        <path
          d="M146 150 C 140 100, 172 82, 206 84 C 238 86, 262 108, 256 150
             C 246 120, 226 104, 204 104 C 186 118, 168 126, 146 150 Z"
          fill={C.hair}
        />
        <path d="M146 140 C 132 178, 150 206, 136 236" stroke={C.hair} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M256 140 C 270 178, 252 206, 266 236" stroke={C.hair} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M178 96 C 196 90, 224 92, 240 106" stroke={C.hairShine} strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* brows */}
        <path d="M169 136 Q 180 132 191 135" stroke={C.hair} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M209 135 Q 220 132 231 136" stroke={C.hair} strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* eyes (blink) */}
        <g className="anim-blink" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
          <ellipse cx="180" cy="154" rx="6.5" ry="7.5" fill="#1b1212" />
          <ellipse cx="220" cy="154" rx="6.5" ry="7.5" fill="#1b1212" />
          <circle cx="182.5" cy="151" r="2" fill="#fff" />
          <circle cx="222.5" cy="151" r="2" fill="#fff" />
          <path d="M171 148 Q 180 143 189 148" stroke="#1b1212" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M211 148 Q 220 143 229 148" stroke="#1b1212" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* nose, cheeks, smile */}
        <path d="M200 160 Q 196 174 201 177" stroke={C.skinShade} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <ellipse cx="168" cy="176" rx="9" ry="5.5" fill={C.blush} opacity="0.45" />
        <ellipse cx="232" cy="176" rx="9" ry="5.5" fill={C.blush} opacity="0.45" />
        <path d="M183 188 Q 200 204 217 188 Q 200 196 183 188 Z" fill={C.lips} />
        <path d="M186 189.5 Q 200 196 214 189.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.9" />

        {/* laptop */}
        <path d="M118 318 L 282 318 L 300 360 L 100 360 Z" fill={C.laptopEdge} />
        <rect x="132" y="268" width="136" height="54" rx="6" fill={C.laptop} />
        <rect x="132" y="268" width="136" height="54" rx="6" fill="url(#screenGlow)" />
        {/* code lines typing on the back of the screen glow */}
        {[0, 1, 2].map((i) => (
          <motion.rect
            key={i}
            x="146"
            y={281 + i * 11}
            width="8"
            height="4"
            rx="2"
            fill={i === 1 ? "#f9a8d4" : "#5eead4"}
            animate={{ width: [8, 70 + i * 12, 70 + i * 12, 8] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.5, times: [0, 0.5, 0.85, 1] }}
          />
        ))}
        <circle cx="200" cy="297" r="0" />
        {/* hands on keyboard */}
        <motion.ellipse cx="160" cy="344" rx="16" ry="9" fill={C.skin}
          animate={{ y: [0, -3, 0] }} transition={{ duration: 0.5, repeat: Infinity }} />
        <motion.ellipse cx="240" cy="344" rx="16" ry="9" fill={C.skin}
          animate={{ y: [0, -3, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.25 }} />
      </g>
    </svg>
  );
}
