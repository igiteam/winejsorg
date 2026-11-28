import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Github,
  Download,
  Star,
  ArrowRight,
  Zap,
  Monitor,
  Package,
  Shield,
  Puzzle,
  Cpu,
  Terminal,
  Play,
  Sparkles,
  FolderOpen,
  Wine,
  Globe,
  Link2,
  Boxes,
  Server,
} from "lucide-react";

import {
  GlowButton,
  GradientCard,
  SectionHeading,
} from "@/components/site/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WineJS — The first real WebOS" },
      {
        name: "description",
        content:
          "One server. One domain. Unlimited apps. Install any Windows or web app with a single script — every app becomes a URL on your own WebOS.",
      },
      { property: "og:title", content: "WineJS — The first real WebOS" },
      {
        property: "og:description",
        content:
          "Install any Windows or web app with a single script — every app becomes a URL on your own WebOS.",
      },
    ],
  }),
  component: Landing,
});

/* ---- Hero preview: precision diagram — one ring, one core, one URL ---- */
const HERO_APPS = [
  { name: "Nextcloud", slug: "nextcloud", path: "nextcloud" },
  { name: "n8n", slug: "n8n", path: "n8n" },
  { name: "Blender", slug: "blender", path: "blender" },
  { name: "Jellyfin", slug: "jellyfin", path: "jellyfin" },
  { name: "Grafana", slug: "grafana", path: "grafana" },
  { name: "Home Assistant", slug: "homeassistant", path: "homeassistant" },
  { name: "Forgejo", slug: "forgejo", path: "forgejo" },
  { name: "Godot", slug: "godotengine", path: "godot" },
];

function HeroPreview() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % HERO_APPS.length),
      2200,
    );
    return () => clearInterval(id);
  }, []);
  const app = HERO_APPS[active];

  // Geometry — start at top (-90°), go clockwise
  const N = HERO_APPS.length;
  const R = 42; // % of container, from center to logo tile
  const positions = HERO_APPS.map((_, i) => {
    const a = -Math.PI / 2 + (i / N) * Math.PI * 2;
    return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
  });
  const activePos = positions[active];

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* Diagram */}
      <div className="relative aspect-square w-full">
        {/* Soft ambient wash */}
        <div
          aria-hidden
          className="absolute inset-[18%] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, oklch(0.62 0.25 295 / 0.45), transparent 65%)",
          }}
        />

        {/* Rings + connector line */}
        <svg
          aria-hidden
          viewBox="0 0 400 400"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="ringFade" cx="50%" cy="50%" r="50%">
              <stop offset="55%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
            <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.72 0.19 55 / 0.9)" />
              <stop offset="100%" stopColor="oklch(0.72 0.19 55 / 0)" />
            </linearGradient>
          </defs>
          {/* Concentric rings — quiet, precise */}
          <circle cx="200" cy="200" r="70" fill="none" stroke="url(#ringFade)" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
            strokeDasharray="1 7"
          />
          {/* Active connector: center → active logo */}
          <motion.line
            key={`spoke-${active}`}
            x1="200"
            y1="200"
            x2={activePos.x * 4}
            y2={activePos.y * 4}
            stroke="url(#spoke)"
            strokeWidth="1.25"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </svg>

        {/* Logo tiles — slow orbit, tiles stay upright */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {HERO_APPS.map((a, i) => {
            const p = positions[i];
            const isActive = i === active;
            return (
              <motion.div
                key={a.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.08 : 1,
                    borderColor: isActive
                      ? "rgba(255,255,255,0.35)"
                      : "rgba(255,255,255,0.08)",
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-xl sm:h-[52px] sm:w-[52px]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
                    boxShadow: isActive
                      ? "0 12px 40px -6px oklch(0.72 0.19 55 / 0.55), inset 0 0 0 1px rgba(255,255,255,0.12)"
                      : "0 6px 20px rgba(0,0,0,0.45)",
                  }}
                >
                  <img
                    src={`https://cdn.simpleicons.org/${a.slug}/ffffff`}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="h-5 w-5 object-contain opacity-90 sm:h-6 sm:w-6"
                  />

                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>


        {/* Center core — WineJS mark */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-5 rounded-[32px] blur-2xl opacity-70"
              style={{ background: "var(--gradient-brand)" }}
            />
            <div
              className="relative flex h-[92px] w-[92px] items-center justify-center rounded-[26px] border border-white/15 sm:h-[104px] sm:w-[104px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))",
                boxShadow:
                  "0 30px 80px -20px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
              }}
            >
              <Wine className="h-9 w-9 text-white sm:h-10 sm:w-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Docked URL bar — the payoff */}
      <div className="mt-6">
        <div className="glass mx-auto flex max-w-[420px] items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
          <span className="flex h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_theme(colors.emerald.400)]" />
          <Globe className="h-3.5 w-3.5 shrink-0 text-white/40" />
          <span className="truncate font-mono text-white/55">
            wine.gitgpt.chat/
            <motion.span
              key={app.path}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-semibold text-white"
            >
              {app.path}
            </motion.span>
          </span>
          <span className="ml-auto shrink-0 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/50">
            200
          </span>
        </div>

        {/* Meta row */}
        <div className="mt-3 flex items-center justify-center gap-5 text-[11px] text-white/45">
          <span className="flex items-center gap-1.5">
            <Boxes className="h-3 w-3 text-[oklch(0.72_0.19_55)]" /> 40+ apps
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Shield className="h-3 w-3 text-emerald-400" /> HTTPS
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Server className="h-3 w-3 text-[oklch(0.65_0.2_250)]" /> 1 droplet
          </span>
        </div>
      </div>
    </div>
  );
}


/* ---- Sections ---- */

function Hero() {
  return (
    <section className="relative px-4 pt-32 pb-16 sm:pt-44 sm:pb-20 md:pt-56">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/80"
          >
            <span className="rounded-full bg-gradient-to-r from-[oklch(0.6_0.24_18)] to-[oklch(0.62_0.25_295)] px-2 py-0.5 text-[10px] font-bold text-white">NEW</span>
            The first real WebOS · 40+ apps ready
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mt-5 text-balance text-[42px] font-black leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[86px]"
          >
            One server.<br />
            <span className="text-gradient-brand">Unlimited apps.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="mt-5 max-w-xl text-base text-white/60 sm:text-xl"
          >
            Install any Windows app → gets a URL.<br />
            Install any web app → gets a URL.<br />
            One domain. One install template. Zero nginx headaches.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <GlowButton href="/install">
              Try it now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </GlowButton>
            <GlowButton variant="secondary" href="https://github.com/igiteam/winejs">
              <Github className="h-4 w-4" /> GitHub
            </GlowButton>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60"
          >
            <span className="flex items-center gap-1.5"><Download className="h-4 w-4 text-white/40" /><b className="font-semibold text-white">40+</b> apps</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-[oklch(0.72_0.19_55)]" /> Open source</span>
            <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-white/40" /> $6/mo droplet</span>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}


function Pillars() {
  const items = [
    {
      icon: Zap,
      title: "Windows apps",
      desc: "KasmVNC + Wine (Wine Is Not an Emulator). Real compatibility layer — no VM overhead.",
      color: "oklch(0.6 0.24 18)",
    },
    {
      icon: Globe,
      title: "Web apps",
      desc: "Docker containers, automatically integrated. Same script template for both worlds.",
      color: "oklch(0.65 0.2 250)",
    },
    {
      icon: Link2,
      title: "Unified result",
      desc: "https://yourdomain.com/appname — no manual nginx, no port fights, no SSL juggling.",
      color: "oklch(0.62 0.25 295)",
    },
  ];
  return (
    <section className="relative px-4 py-24 sm:py-28 cv-auto">
      <SectionHeading
        eyebrow="The WebOS thesis"
        title={<>Windows and web, <span className="text-gradient-brand">one platform.</span></>}
        desc="A unified install-script template that treats every application — legacy Windows or modern web — as a first-class URL on your own operating system."
      />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
        {items.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: i * 0.05, ease: "easeOut" }}
          >
            <GradientCard className="h-full transition-transform duration-300 hover:-translate-y-1">
              <div className="p-6 sm:p-7">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: `color-mix(in oklab, ${f.color} 20%, transparent)`,
                    boxShadow: `0 0 40px -10px ${f.color}`,
                  }}
                >
                  <f.icon className="h-6 w-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.desc}</p>
              </div>
            </GradientCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


function SharedStorage() {
  return (
    <section className="relative px-4 py-24 sm:py-28 cv-auto">

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70">
              <FolderOpen className="h-3 w-3 text-[oklch(0.72_0.19_55)]" /> Shared storage
            </div>
            <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
              One folder. <span className="text-gradient-brand">Every app.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/60">
              Every app on your WineJS server — Windows apps, web apps, games, tools — shares the same
              <code className="mx-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-white">/var/www/uploads</code>
              upload and download folder.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {[
                "A 3D artist uploads a model via DumbDrop.",
                "A dev opens MilkShape 3D → loads it → edits → saves back.",
                "Anyone downloads the finished model from the FileServer portal.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--gradient-brand)" }} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/50">
              No USB drives. No email attachments. No "send me the file." One shared workspace.
              Perfect for game jams, remote teams, classrooms — a collaborative production pipeline.
            </p>
          </div>
          <GradientCard>
            <div className="p-1">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5 text-xs text-white/50">
                <FolderOpen className="h-3.5 w-3.5" /> /var/www/uploads · 42 files · shared
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/5">
                {[
                  { app: "DumbDrop", act: "uploaded", file: "hero-mesh.obj", time: "2m", color: "text-[oklch(0.72_0.19_55)]" },
                  { app: "MilkShape 3D", act: "edited", file: "hero-mesh.obj", time: "45s", color: "text-[oklch(0.72_0.22_350)]" },
                  { app: "Blender-web", act: "rendered", file: "hero-render.png", time: "12s", color: "text-[oklch(0.62_0.25_295)]" },
                  { app: "FileServer", act: "downloaded", file: "hero-render.png", time: "just now", color: "text-[oklch(0.65_0.2_250)]" },
                ].map((r, i) => (
                  <div key={i} className="p-4">
                    <div className={`text-[11px] font-semibold uppercase tracking-wider ${r.color}`}>{r.app}</div>
                    <div className="mt-1 text-sm text-white">{r.file}</div>
                    <div className="mt-1 text-xs text-white/50">{r.act} · {r.time} ago</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/5 px-4 py-2.5 text-[11px] text-emerald-300">
                ● live · all apps see this folder
              </div>
            </div>
          </GradientCard>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: Zap, title: "Lightning Fast", desc: "Sub-second cold boots. Docker-native containers per app.", color: "oklch(0.72 0.19 55)" },
  { icon: Monitor, title: "Cross Platform", desc: "Run any Windows binary on macOS, Linux, ChromeOS or in a browser tab.", color: "oklch(0.65 0.2 250)" },
  { icon: Package, title: "Lightweight", desc: "1GB VPS runs the whole WebOS. No Electron, no bloat, no lock-in.", color: "oklch(0.72 0.22 350)" },
  { icon: Shield, title: "Secure by Default", desc: "Sandbox per app, HTTPS-only download portal, signed release channels.", color: "oklch(0.7 0.18 155)" },
  { icon: Puzzle, title: "Plugin System", desc: "Extend with plugins for emulators, game servers, dev tools and beyond.", color: "oklch(0.62 0.25 295)" },
  { icon: Cpu, title: "Native APIs", desc: "Full DirectX, OpenGL and Win32 coverage via battle-tested Wine 9.0.", color: "oklch(0.6 0.24 18)" },
];

function Features() {
  return (
    <section className="relative px-4 py-24 sm:py-28 cv-auto">
      <SectionHeading
        eyebrow="Features"
        title={<>Everything you need, <span className="text-gradient-brand">nothing you don't.</span></>}
        desc="A modern platform for streaming desktop and web software — built for the way developers work today."
      />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
          >
            <GradientCard className="h-full transition-transform duration-300 hover:-translate-y-1">
              <div className="p-6 sm:p-7">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: `color-mix(in oklab, ${f.color} 20%, transparent)`,
                    boxShadow: `0 0 40px -10px ${f.color}`,
                  }}
                >
                  <f.icon className="h-6 w-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.desc}</p>
              </div>
            </GradientCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


const CODE_LINES = [
  { t: "$ ", c: "text-white/40" },
  { t: "curl -o winejs.sh", c: "text-white" },
  { t: " https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs.sh\n", c: "text-[oklch(0.65_0.2_250)]" },
  { t: "$ ", c: "text-white/40" },
  { t: "chmod +x winejs.sh && sudo ./winejs.sh\n", c: "text-white" },
  { t: "\n✔ Wine 9.0 detected\n", c: "text-emerald-300" },
  { t: "✔ Provisioning droplet in London (lon1)\n", c: "text-emerald-300" },
  { t: "✔ DNS: wine.gitgpt.chat → 46.101.56.97\n", c: "text-emerald-300" },
  { t: "✔ TLS certificate issued\n", c: "text-emerald-300" },
  { t: "✔ nginx translator online\n", c: "text-emerald-300" },
  { t: "\n→ 40 apps ready to install\n", c: "text-white/60" },
  { t: "\n", c: "" },
  { t: "https://wine.gitgpt.chat", c: "text-[oklch(0.65_0.2_250)] underline" },
  { t: "  live in 6m 38s\n", c: "text-white/60" },
];

function CodeSection() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.3 });
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || idx >= CODE_LINES.length) return;
    const t = setTimeout(() => setIdx((i) => i + 1), 110);
    return () => clearTimeout(t);
  }, [idx, visible]);
  return (
    <section className="relative px-4 py-24 sm:py-28 cv-auto" ref={wrapRef}>

      <SectionHeading
        eyebrow="Developer First"
        title={<>One command. <span className="text-gradient-brand">Ships a WebOS.</span></>}
        desc="From install to live URL in under seven minutes — droplet, DNS, TLS, Wine and nginx included."
      />
      <div className="mx-auto mt-14 max-w-5xl">
        <GradientCard>
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="ml-2 flex items-center gap-2 text-xs text-white/50">
              <Terminal className="h-3.5 w-3.5" /> zsh — winejs
            </div>
            <Link
              to="/install"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/15"
            >
              <Play className="h-3 w-3" /> Full guide
            </Link>
          </div>
          <pre className="max-h-[460px] overflow-hidden p-6 font-mono text-sm leading-7">
            <code>
              {CODE_LINES.slice(0, idx).map((l, i) => <span key={i} className={l.c}>{l.t}</span>)}
              <span className="animate-caret text-white">▍</span>
            </code>
          </pre>
        </GradientCard>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative px-4 py-24 sm:py-28 cv-auto">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center sm:px-16 sm:py-28">
          <div aria-hidden className="absolute inset-0 opacity-90" style={{ background: "var(--gradient-aurora), #0a0a0f" }} />
          <div className="absolute inset-0 bg-[#050505]/40" />
          <div
            aria-hidden
            className="absolute -bottom-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 animate-pulse-glow rounded-full blur-3xl"
            style={{ background: "var(--gradient-brand)", opacity: 0.35 }}
          />
          <div className="relative">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mx-auto max-w-3xl text-balance text-3xl font-black tracking-tight text-white sm:text-6xl md:text-7xl"
            >
              Turn any app into a URL <span className="text-gradient-brand">today.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.08, duration: 0.35 }}
              className="mx-auto mt-5 max-w-xl text-base text-white/70 sm:text-lg"
            >
              Open source. Self-hosted. Running in under seven minutes.
            </motion.p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <GlowButton href="/install">
                Install WineJS <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </GlowButton>
              <GlowButton variant="secondary" href="/apps">
                Explore 40+ apps
              </GlowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <>
      <Hero />
      <Pillars />
      <SharedStorage />
      <Features />
      <CodeSection />
      <CTA />
    </>
  );
}
