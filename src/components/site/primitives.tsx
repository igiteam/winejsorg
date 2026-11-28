import { motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";

/* ---------- Background FX ---------- */

export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "#050505" }} />

      {/* Mesh gradient — layered radial blobs. Blur is heavy; keep it modest on mobile via media query below. */}
      <div
        className="absolute inset-0 mesh-blobs"
        style={{
          background:
            "radial-gradient(45% 40% at 12% 18%, oklch(0.55 0.25 15 / 0.85), transparent 65%)," +
            "radial-gradient(38% 34% at 88% 8%, oklch(0.6 0.27 295 / 0.75), transparent 65%)," +
            "radial-gradient(42% 40% at 70% 78%, oklch(0.62 0.22 250 / 0.7), transparent 65%)," +
            "radial-gradient(30% 28% at 20% 92%, oklch(0.7 0.2 55 / 0.6), transparent 65%)," +
            "radial-gradient(28% 26% at 50% 45%, oklch(0.65 0.24 340 / 0.5), transparent 65%)",
        }}
      />

      {/* Slow-drifting aurora on top */}
      <div
        className="absolute -top-40 left-1/2 h-[900px] w-[1400px] -translate-x-1/2 animate-aurora aurora-blur opacity-70"
        style={{ background: "var(--gradient-aurora)" }}
      />

      {/* Dot mesh pattern */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 40%, transparent 80%)",
        }}
      />

      {/* Fine grid lines, very subtle */}
      <div
        className="absolute inset-0 opacity-[0.06] hidden sm:block"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, #050505 95%)",
        }}
      />
    </div>
  );
}

export function MouseGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 80, damping: 22 });
  const sy = useSpring(y, { stiffness: 80, damping: 22 });
  useEffect(() => {
    // Skip on touch / small screens — pure cost, no visible benefit
    if (typeof window === "undefined") return;
    if (reduce) return;
    const isFine = window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 768;
    if (!isFine) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y, reduce]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-0 h-[500px] w-[500px] rounded-full"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, oklch(0.6 0.24 18 / 0.15), transparent 60%)",
        mixBlendMode: "screen",
      }}
    />
  );
}


export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  return (
    <motion.div
      style={{ width: w, background: "var(--gradient-brand)" }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
    />
  );
}

/* ---------- Primitives ---------- */

export function GlowButton({
  children,
  variant = "primary",
  href,
  className = "",
  onClick,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "text-white shadow-[0_10px_40px_-10px_oklch(0.6_0.24_18/0.7)] hover:shadow-[0_20px_60px_-10px_oklch(0.6_0.24_18/0.9)] hover:-translate-y-0.5"
      : "glass text-white/90 hover:text-white hover:-translate-y-0.5";
  const inner = (
    <>
      {variant === "primary" && (
        <span className="absolute inset-0 rounded-2xl" style={{ background: "var(--gradient-brand)" }} />
      )}
      {variant === "primary" && (
        <span
          className="absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-70"
          style={{ background: "var(--gradient-brand)" }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={`${base} ${styles} ${className}`}
      >
        {inner}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  );
}

export function GradientCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0 rounded-3xl p-px opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.12))",
        }}
      >
        <div className="h-full w-full rounded-3xl bg-[#0b0c10]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70"
        >
          <Sparkles className="h-3 w-3 text-[oklch(0.72_0.19_55)]" />
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
          className="mx-auto mt-5 max-w-2xl text-balance text-lg text-white/60"
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative px-4 pt-32 pb-14 sm:pt-44 sm:pb-16">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70"
        >
          <Sparkles className="h-3 w-3 text-[oklch(0.72_0.19_55)]" />
          {eyebrow}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {title}
        </motion.h1>
        {desc && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mx-auto mt-5 max-w-2xl text-balance text-base text-white/60 sm:text-xl"
          >
            {desc}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.35 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}


export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        const start = performance.now();
        const dur = 1500;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(to * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  const formatted = to >= 100 ? Math.round(n).toLocaleString() : n.toFixed(1);
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <GradientCard>
        <div className="flex items-start gap-3 px-4 py-3.5 font-mono text-[12.5px] text-white/90 sm:px-5 sm:py-4 sm:text-sm">
          <span className="mt-0.5 shrink-0 text-[oklch(0.72_0.19_55)]">$</span>
          <code className="min-w-0 flex-1 break-all whitespace-pre-wrap leading-relaxed">
            {command}
          </code>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(command);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80 transition-all hover:bg-white/10 hover:text-white"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </GradientCard>
    </div>
  );
}
