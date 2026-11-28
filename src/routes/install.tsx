import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Github,
  ArrowRight,
  Download,
  Terminal,
  Chrome,
  Puzzle,
  Cloud,
  ShieldCheck,
  Check,
} from "lucide-react";
import {
  GlowButton,
  GradientCard,
  PageHero,
  SectionHeading,
  CopyCommand,
} from "@/components/site/primitives";

export const Route = createFileRoute("/install")({
  head: () => ({
    meta: [
      { title: "Install WineJS — Deploy your WebOS in minutes" },
      {
        name: "description",
        content:
          "Firefox add-ons + one-click DigitalOcean droplet + a single install script. WineJS is live in 5-10 minutes.",
      },
      { property: "og:title", content: "Install WineJS in minutes" },
      { property: "og:description", content: "One curl command deploys the full WebOS: nginx, TLS, Wine, Docker." },
    ],
  }),
  component: InstallPage,
});

const REQUIRED = [
  {
    icon: Chrome,
    title: "Firefox Developer Edition",
    desc: "Essential browser for the WineJS workflow and its official extensions.",
    cta: "Download",
    href: "https://www.mozilla.org/firefox/developer/",
    color: "oklch(0.72 0.19 55)",
  },
  {
    icon: Puzzle,
    title: "WineJS Firefox Add-on",
    desc: "DigitalOcean Droplet Manager — one-click droplet creation + integrated installer.",
    cta: "Install add-on",
    href: "https://addons.mozilla.org/en-GB/firefox/addon/winejs-digital-ocean-installer/",
    color: "oklch(0.62 0.25 295)",
  },
  {
    icon: Cloud,
    title: "DigitalOcean Terminal",
    desc: "Terminal integration, script runner, quick deploy — all inside your browser tab.",
    cta: "Install add-on",
    href: "https://addons.mozilla.org/en-GB/firefox/addon/digitalocean-manager/",
    color: "oklch(0.65 0.2 250)",
  },
];

const STEPS = [
  { title: "Firefox extension", desc: "Install the integrated WineJS installer add-on for Firefox Developer Edition." },
  { title: "Configure domain & droplet", desc: "Pick your domain, subdomain (e.g. wine), root password, region and size." },
  { title: "One-click droplet", desc: "The extension provisions a fresh Ubuntu VM through DigitalOcean's API." },
  { title: "Open terminal in browser", desc: "The add-on opens the droplet console right inside your browser." },
  { title: "Copy & run the script", desc: "A single curl command bootstraps nginx, TLS, Docker, Wine and the translator." },
  { title: "Auto DNS + TLS", desc: "DNS A record + Let's Encrypt certificate are configured automatically." },
  { title: "WineJS installer runs", desc: "The installer script completes in 5–10 minutes on a $6 droplet." },
  { title: "Fully open source", desc: "Inspect every step, extend the templates, fork the whole thing. No lock-in." },
];

function InstallPage() {
  return (
    <>
      <PageHero
        eyebrow="Deploy in minutes"
        title={<>Your WebOS, live in <span className="text-gradient-brand">under 10 minutes.</span></>}
        desc="Three tools. One command. One domain that hosts unlimited apps forever."
      >
        <GlowButton href="https://github.com/igiteam/winejs">
          <Github className="h-4 w-4" /> Star on GitHub
        </GlowButton>
        <GlowButton variant="secondary" href="/apps">
          Browse 40+ apps <ArrowRight className="h-4 w-4" />
        </GlowButton>
      </PageHero>

      {/* Copy command */}
      <section className="relative px-4 pb-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            <Terminal className="h-3.5 w-3.5" /> Quick deploy on any Linux server
          </div>
          <CopyCommand command={`curl -o "winejs.sh" "https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs.sh" && chmod +x "winejs.sh" && sudo ./"winejs.sh"`} />
          <p className="mt-4 text-center text-sm text-white/50">
            WineJS is fully open-source · inspect it, fork it, contribute. No secrets. No lock-in.
          </p>
        </div>
      </section>

      {/* Required apps */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Prerequisites"
          title={<>Three tools <span className="text-gradient-brand">get you there.</span></>}
          desc="Install these once, then deploy any WineJS server in a couple of clicks."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
          {REQUIRED.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GradientCard className="h-full transition-transform duration-500 hover:-translate-y-1">
                <div className="flex h-full flex-col p-7">
                  <div
                    className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      background: `color-mix(in oklab, ${r.color} 20%, transparent)`,
                      boxShadow: `0 0 40px -10px ${r.color}`,
                    }}
                  >
                    <r.icon className="h-6 w-6" style={{ color: r.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{r.desc}</p>
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[oklch(0.72_0.19_55)]"
                  >
                    {r.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Deploy WineJS in minutes"
          title={<>Eight steps. <span className="text-gradient-brand">Live WebOS.</span></>}
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GradientCard className="h-full">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <span className="text-3xl font-black text-white/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What runs after */}
      <section className="relative px-4 py-28">
        <div className="mx-auto max-w-5xl">
          <GradientCard>
            <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70">
                  <ShieldCheck className="h-3 w-3 text-emerald-300" /> After install
                </div>
                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  You get a full <span className="text-gradient-brand">operating system</span> in a browser.
                </h2>
                <p className="mt-4 text-white/60">
                  DigitalOcean droplet-ready script — creates a fresh VM with WineJS preinstalled.
                  Netlify / static hosting also supported. Everything automated, from nginx to SSL.
                </p>
              </div>
              <ul className="space-y-3 text-sm">
                {[
                  "nginx reverse proxy configured for /appname routes",
                  "Let's Encrypt TLS renewed automatically",
                  "Docker + KasmVNC + Wine 9.0 preinstalled",
                  "Shared /var/www/uploads across every app",
                  "40+ install scripts one command away",
                  "Auto-heal watchdog for crashed containers",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/80">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </GradientCard>
        </div>
      </section>

      <section className="relative px-4 pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready? <span className="text-gradient-brand">Ship it.</span>
          </h3>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <GlowButton href="/apps">
              Explore 40+ apps <ArrowRight className="h-4 w-4" />
            </GlowButton>
            <GlowButton variant="secondary" href="https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs.sh">
              <Download className="h-4 w-4" /> Download script
            </GlowButton>
          </div>
        </div>
      </section>
    </>
  );
}
