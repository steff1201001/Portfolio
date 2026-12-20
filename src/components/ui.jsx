import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Fades + slides content in when it scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Standard section wrapper with eyebrow + title.
 * `character` (optional) is the animated character shown beside the title.
 */
export function Section({ id, eyebrow, title, character, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-500 dark:text-teal-300">{eyebrow}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
          </Reveal>
          {character && (
            <motion.div
              className="char-float -mb-6 w-28 shrink-0 sm:w-40 lg:w-48"
              initial={{ opacity: 0, x: 40, rotate: 6 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
            >
              {character}
            </motion.div>
          )}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Card that tilts in 3D toward the cursor and glows on hover. */
export function TiltCard({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 20 });

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative ${className}`}
    >
      {/* cursor-following glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(380px circle at var(--mx) var(--my), rgba(45,212,191,0.18), transparent 45%)" }}
      />
      {children}
    </motion.div>
  );
}
