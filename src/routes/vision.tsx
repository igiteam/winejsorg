import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AlertTriangle,
  Cpu,
  Users,
  Gamepad2,
  Landmark,
  GraduationCap,
  Palette,
  Archive,
  MessageCircle,
  Github,
  Zap,
  Unlock,
} from "lucide-react";
import {
  GlowButton,
  GradientCard,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "WineJS Vision — Turn any Windows app into a link" },
      {
        name: "description",
        content:
          "Multi-user access to any Windows application. Abandonware preservation. Real-time collaborative software. WineJS is a new medium.",
      },
      { property: "og:title", content: "WineJS Vision" },
      { property: "og:description", content: "Any Windows app becomes just a URL. Share it, collaborate, preserve, revolutionize." },
    ],
  }),
  component: VisionPage,
});

const UNLOCKS = [
  { icon: Archive, title: "Abandonware preservation", desc: "Rare Windows 95/98/XP software that no longer runs on modern machines. Run it in a browser. No install. No VM. Just a URL." },
  { icon: Landmark, title: "Legacy business apps", desc: "The invoicing system from 2005 that only runs on Windows XP? Put it online. Your whole team, any device, anywhere." },
  { icon: Palette, title: "Collaborative creative work", desc: "Two designers in different countries, both controlling the same 3D modeling app simultaneously. Real-time." },
  { icon: GraduationCap, title: "Training & education", desc: "Teacher runs the software, students connect and follow along. No one has to install anything." },
  { icon: Users, title: "Museum & archive access", desc: "Historic software, interactive exhibits, digital preservation — accessible to anyone with a browser." },
  { icon: Gamepad2, title: "Multiplayer old games", desc: "Games designed for a single Windows box, now collaboratively controlled through a browser tab." },
];

const TESTED = [
  "Project IGI",
  "Return to Castle Wolfenstein (RTCW)",
  "MilkShape 3D",
  "Hitman: Codename 47",
  "Medal of Honor: Pacific Assault",
  "Sonic Vegas Pro",
  "RyAudio Sample Librarian",
  "...and more Windows apps running in browser",
];

const SPEED = [
  { label: "Project IGI (400MB)", value: "ZIP + upload 3–4 min · install 2–3 min" },
  { label: "Forgejo Git server", value: "install 2–3 min" },
  { label: "Uninstall any app", value: "~10 seconds" },
];

function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Vision · Open invitation"
        title={<>Any Windows app becomes <span className="text-gradient-brand">a link.</span></>}
        desc="From a 1998 shareware game to a professional 3D modeling tool — share the URL, anyone clicks it, the app runs. No install. No compatibility checks. No 'sorry, this only works on Windows.'"
      >
        <GlowButton href="https://github.com/igiteam/winejs">
          <Github className="h-4 w-4" /> Contribute on GitHub
        </GlowButton>
        <GlowButton variant="secondary" href="/install">
          Deploy your own <ArrowRight className="h-4 w-4" />
        </GlowButton>
      </PageHero>

      {/* Reality warning */}
      <section className="relative px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <GradientCard>
            <div className="grid gap-6 p-8 md:grid-cols-[auto_1fr] md:p-10">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  background: "color-mix(in oklab, oklch(0.72 0.19 55) 20%, transparent)",
                  boxShadow: "0 0 40px -10px oklch(0.72 0.19 55)",
                }}
              >
                <AlertTriangle className="h-6 w-6 text-[oklch(0.72_0.19_55)]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Hardware reality</h3>
                <p className="mt-3 text-white/70">
                  Most standard DigitalOcean droplets don't include GPU acceleration. Windows apps through
                  Wine + KasmVNC on CPU-only servers feel laggy — fine for utilities, document editors, and
                  lightweight tools; not ideal for 3D rendering, gaming, or graphics-heavy workloads.
                </p>
                <p className="mt-3 text-sm text-white/50">
                  For GPU-accelerated Windows apps, you need a dedicated server with GPU passthrough (Vultr Bare
                  Metal, Hetzner AX-series, or a local homelab). The platform supports it — the cloud provider
                  just needs to offer it.
                </p>
              </div>
            </div>
          </GradientCard>
        </div>
      </section>

      {/* Revolutionary */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="But here's where it gets revolutionary"
          title={<>Multi-user access to <span className="text-gradient-brand">any</span> Windows app.</>}
          desc="Multiple people connect to the same app instance simultaneously — each controlling their own mouse and keyboard. This isn't screen sharing. This is true collaborative access to software that was never designed for collaboration."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {UNLOCKS.map((u, i) => (
            <motion.div
              key={u.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GradientCard className="h-full transition-transform duration-500 hover:-translate-y-1">
                <div className="p-6">
                  <div
                    className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <u.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{u.desc}</p>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Speed + access */}
      <section className="relative px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
          <GradientCard>
            <div className="p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                <Zap className="h-3.5 w-3.5 text-[oklch(0.72_0.19_55)]" /> Speed matters
              </div>
              <ul className="mt-5 space-y-3">
                {SPEED.map((s) => (
                  <li key={s.label} className="rounded-2xl bg-white/[0.03] p-4">
                    <div className="text-sm font-semibold text-white">{s.label}</div>
                    <div className="mt-1 text-xs text-white/60">{s.value}</div>
                  </li>
                ))}
              </ul>
            </div>
          </GradientCard>

          <GradientCard>
            <div className="p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                <Unlock className="h-3.5 w-3.5 text-[oklch(0.65_0.2_250)]" /> Access by default
              </div>
              <p className="mt-4 text-white/80">
                Once you install an app on WineJS, anyone with the URL can access it. No password. No login. Just the app.
              </p>
              <p className="mt-3 text-sm text-white/60">
                Web apps already have their own login systems. Windows apps were never designed for multi-user web access.
                You decide: add nginx-level authentication or an auth proxy — the platform supports it. Default is open.
              </p>
              <p className="mt-4 text-sm font-semibold text-white/80">
                Your server. Your rules. Your audience.
              </p>
            </div>
          </GradientCard>
        </div>
      </section>

      {/* Tested */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Tested & working"
          title={<>Even on CPU-only servers, <span className="text-gradient-brand">it works.</span></>}
          desc="Laggy but playable. GPU-powered servers would unlock full performance — the platform is ready, the cloud provider just needs to offer it."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2">
          {TESTED.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <GradientCard>
                <div className="flex items-center gap-3 p-4">
                  <Cpu className="h-4 w-4 text-white/50" />
                  <span className="text-sm text-white/80">{t}</span>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Help wanted */}
      <section className="relative px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 p-10 sm:p-14">
            <div aria-hidden className="absolute inset-0 opacity-90" style={{ background: "var(--gradient-aurora), #0a0a0f" }} />
            <div className="absolute inset-0 bg-[#050505]/40" />
            <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70">
                  <MessageCircle className="h-3 w-3 text-[oklch(0.72_0.19_55)]" /> Help wanted
                </div>
                <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  Join the <span className="text-gradient-brand">revolution.</span>
                </h3>
                <p className="mt-4 text-white/70">
                  Some games need tweaking — widescreen fixes, controller mappings, DLL overrides. If you're a
                  modder, reverse engineer, or just someone who loves old games and software — help us build
                  the library. Package your favourite abandonware, share the install script, let others run it
                  with one click.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <GlowButton href="#"><MessageCircle className="h-4 w-4" /> Join Discord</GlowButton>
                  <GlowButton variant="secondary" href="https://github.com/igiteam/winejs"><Github className="h-4 w-4" /> GitHub</GlowButton>
                </div>
              </div>
              <div className="text-sm text-white/70">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">The big vision</div>
                  <p className="mt-3 text-white/80">
                    Twilight and similar archives could become a source for <b className="text-white">any</b> old
                    Windows app — instantly runnable in a browser. No installation. No VM. No compatibility headaches.
                  </p>
                  <p className="mt-3 text-white/60">
                    Just a URL. This changes how we think about software.
                  </p>
                </div>
                <p className="mt-6 text-center text-sm font-semibold text-white/70">
                  🍷 Try it. Break it. Improve it. Share it.<br />This is yours now too.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
