import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check, X, Server, Calculator, Wine, Globe } from "lucide-react";
import {
  GlowButton,
  GradientCard,
  PageHero,
  SectionHeading,
  Counter,
} from "@/components/site/primitives";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "WineJS Pricing — One server. Unlimited apps." },
      {
        name: "description",
        content:
          "Traditional platforms charge you $5/mo per app. WineJS runs unlimited apps on one $6 droplet. Save $54/mo per 10 apps.",
      },
      { property: "og:title", content: "WineJS Pricing — 90% cheaper than one-click platforms" },
      { property: "og:description", content: "Unlimited apps for the price of one droplet." },
    ],
  }),
  component: PricingPage,
});

const TRADITIONAL = [
  "WordPress → $5/mo → separate server",
  "Nextcloud → $5/mo → separate server",
  "Game Server → $5/mo → separate server",
  "n8n → $5/mo → separate server",
  "10 apps = $50+/month",
  "Each server runs at ~5% capacity",
];

const WINEJS = [
  "One server → $6/mo",
  "One domain → all apps share it",
  "One SSL certificate → covers everything",
  "Unlimited apps → same server",
  "Runs at optimal capacity",
  "Shared storage across every app",
];

const EXAMPLE_URLS = [
  { url: "yourdomain.com/milkshape", label: "Windows 3D modeling app" },
  { url: "yourdomain.com/forgejo", label: "Git server" },
  { url: "yourdomain.com/n8n", label: "Automation workflow" },
  { url: "yourdomain.com/ganymede", label: "Twitch archiver" },
  { url: "yourdomain.com/paperless", label: "Document management" },
  { url: "yourdomain.com/yourapp", label: "Whatever you want" },
];

function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="The cost reality"
        title={<>Unlimited apps for the price of <span className="text-gradient-brand">one droplet.</span></>}
        desc="Most one-click platforms charge you per app. WineJS turns a single $6 server into an operating system that runs everything."
      >
        <GlowButton href="/install">
          Start for $6/mo <ArrowRight className="h-4 w-4" />
        </GlowButton>
        <GlowButton variant="secondary" href="/apps">
          Explore what runs on it
        </GlowButton>
      </PageHero>

      {/* Compare cards */}
      <section className="relative px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GradientCard className="h-full">
              <div className="p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-300/80">
                  <X className="h-4 w-4" /> Traditional platforms
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-6xl font-black text-white">$50<span className="text-3xl">+</span></span>
                  <span className="text-white/50">/ month · 10 apps</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {TRADITIONAL.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-white/70">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400/80" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </GradientCard>
          </motion.div>

          {/* WineJS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="relative h-full">
              <div
                aria-hidden
                className="absolute -inset-3 -z-10 rounded-[36px] opacity-70 blur-2xl"
                style={{ background: "var(--gradient-brand)" }}
              />
              <GradientCard className="h-full">
                <div className="p-8">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                    <Wine className="h-4 w-4" /> WineJS
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-6xl font-black text-white">$6</span>
                    <span className="text-white/50">/ month · unlimited apps</span>
                  </div>
                  <ul className="mt-8 space-y-3">
                    {WINEJS.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-sm text-white/80">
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
          </motion.div>
        </div>
      </section>

      {/* The math */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="The math"
          title={<>Save <span className="text-gradient-brand">$648</span> per year, per 10 apps.</>}
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Traditional / month", value: 60, suffix: "$", icon: X },
            { label: "WineJS / month", value: 6, suffix: "$", icon: Check },
            { label: "Savings / month", value: 54, suffix: "$", icon: Calculator },
            { label: "Savings / year", value: 648, suffix: "$", icon: Calculator },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GradientCard className="h-full">
                <div className="p-6">
                  <s.icon className="h-5 w-5 text-white/50" />
                  <div className="mt-4 text-5xl font-bold tracking-tight text-white">
                    {s.suffix}<Counter to={s.value} />
                  </div>
                  <div className="mt-2 text-sm text-white/60">{s.label}</div>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-white/50">
          Traditional: 10 apps × $6 = $60/mo + management overhead for 10 servers.
          WineJS: 1 server × $6 = $6/mo + zero overhead.
        </p>
      </section>

      {/* Example URLs */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="All on the same $6 droplet"
          title={<>Everything is a <span className="text-gradient-brand">URL.</span></>}
          desc="HTTPS. Auto-start containers. Shared storage. Gamepad + Wiimote support. Everything, on one server."
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2">
          {EXAMPLE_URLS.map((r, i) => (
            <motion.div
              key={r.url}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GradientCard className="transition-transform duration-500 hover:-translate-y-1">
                <div className="flex items-center gap-4 p-5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <Globe className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-mono text-sm text-white">https://{r.url}</div>
                    <div className="text-xs text-white/50">{r.label}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/40" />
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Big statement */}
      <section className="relative px-4 py-28">
        <div className="mx-auto max-w-4xl">
          <GradientCard>
            <div className="p-10 sm:p-14">
              <Server className="h-8 w-8 text-white/70" />
              <p className="mt-6 text-balance text-2xl leading-snug text-white sm:text-3xl">
                This changes the economics of self-hosting. You're no longer locked into paying per application
                or managing dozens of underutilized servers. WineJS turns a single{" "}
                <span className="text-gradient-brand">$6 server</span> into a platform that can run{" "}
                <span className="text-gradient-brand">unlimited applications</span> — Windows apps, web apps,
                automation tools, game servers — all sharing the same infrastructure.
              </p>
              <p className="mt-8 text-sm font-semibold text-white/60">
                🍷 WineJS. One server. Unlimited apps. Your infrastructure. Your rules.
              </p>
            </div>
          </GradientCard>
        </div>
      </section>
    </>
  );
}
