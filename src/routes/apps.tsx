import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check, Package, Globe, Terminal, Sparkles } from "lucide-react";
import {
  GlowButton,
  GradientCard,
  PageHero,
  SectionHeading,
  CopyCommand,
} from "@/components/site/primitives";
import { logoUrl } from "@/lib/app-logos";

export const Route = createFileRoute("/apps")({
  head: () => ({
    meta: [
      { title: "40+ Apps for WineJS — Every app is a URL" },
      {
        name: "description",
        content:
          "One template. Any app — Windows or web — becomes https://yourdomain.com/appname. Browse the WineJS app library.",
      },
      { property: "og:title", content: "40+ apps ready to install on WineJS" },
      { property: "og:description", content: "Windows and web apps, all deployed with the same install-script template." },
    ],
  }),
  component: AppsPage,
});

type App = { name: string; category: string; kind: "Win" | "Web" };

const APPS: App[] = [
  { name: "MilkShape 3D", category: "Graphics", kind: "Win" },
  { name: "Project IGI", category: "Game", kind: "Win" },
  { name: "Return to Castle Wolfenstein", category: "Game", kind: "Win" },
  { name: "Hitman: Codename 47", category: "Game", kind: "Win" },
  { name: "Medal of Honor: Pacific Assault", category: "Game", kind: "Win" },
  { name: "Sonic Vegas Pro", category: "Video", kind: "Win" },
  { name: "RyAudio Sample Librarian", category: "Audio", kind: "Win" },
  { name: "Forgejo", category: "Git", kind: "Web" },
  { name: "Nextcloud", category: "Cloud", kind: "Web" },
  { name: "WordPress", category: "CMS", kind: "Web" },
  { name: "n8n", category: "Automation", kind: "Web" },
  { name: "Paperless", category: "Documents", kind: "Web" },
  { name: "Ganymede", category: "Twitch archive", kind: "Web" },
  { name: "PufferPanel", category: "Game servers", kind: "Web" },
  { name: "DumbDrop", category: "Uploads", kind: "Web" },
  { name: "FileServer", category: "Downloads", kind: "Web" },
  { name: "Uptime Kuma", category: "Monitoring", kind: "Web" },
  { name: "Gitea", category: "Git", kind: "Web" },
  { name: "Vaultwarden", category: "Passwords", kind: "Web" },
  { name: "Grafana", category: "Metrics", kind: "Web" },
  { name: "Prometheus", category: "Metrics", kind: "Web" },
  { name: "Home Assistant", category: "Smart home", kind: "Web" },
  { name: "Jellyfin", category: "Media", kind: "Web" },
  { name: "Plex", category: "Media", kind: "Web" },
  { name: "code-server", category: "IDE", kind: "Web" },
  { name: "Portainer", category: "Docker", kind: "Web" },
  { name: "MinIO", category: "Storage", kind: "Web" },
  { name: "Kavita", category: "Books", kind: "Web" },
  { name: "AudioBookshelf", category: "Audio", kind: "Web" },
  { name: "Immich", category: "Photos", kind: "Web" },
  { name: "Notepad++", category: "Editor", kind: "Win" },
  { name: "7-Zip", category: "Utility", kind: "Win" },
  { name: "Photoshop 7.0", category: "Graphics", kind: "Win" },
  { name: "Blender-web", category: "3D", kind: "Web" },
  { name: "Godot Editor", category: "Game dev", kind: "Web" },
  { name: "GIMP", category: "Graphics", kind: "Web" },
  { name: "Inkscape", category: "Vector", kind: "Web" },
  { name: "OBS Studio", category: "Streaming", kind: "Web" },
  { name: "Krita", category: "Painting", kind: "Web" },
  { name: "Firefox Sync", category: "Browser", kind: "Web" },
  { name: "Twilight archive", category: "Preservation", kind: "Win" },
];


const TEMPLATE_STEPS = [
  "Verify WineJS platform → /opt/winejs exists, network ready",
  "Get domain → from existing WineJS config or user input",
  "Find next available port → auto-detects, no conflicts",
  "Create directories → consistent /opt/winejs/apps/[app], /opt/winejs/data/[app]",
  "Generate config.json → app metadata, port, icon, category",
  "Create docker-compose.yml → container definition, volume mounts, network",
  "Add to nginx → reverse proxy route at /appname",
  "Create helper script → winejs-[app] CLI tool",
  "Create uninstall script → clean removal",
  "Restart translator → app appears at https://yourdomain.com/appname",
];

const ADD_YOUR_OWN = [
  "Copy the template script (e.g. winejs_install_forgejo.sh)",
  "Replace app-specific values: APP_NAME, CATEGORY, DESCRIPTION",
  "Set Docker image + version and port mapping",
  "Configure volume mounts where data persists",
  "Set environment variables and any custom features",
  "Drop an icon in the icons directory — run the script",
];

function AppsPage() {
  return (
    <>
      <PageHero
        eyebrow="40+ apps ready · more coming"
        title={<>Every app is <span className="text-gradient-brand">just a link.</span></>}
        desc="No manual nginx. No port management. No auth setup. WineJS turns a server into an operating system where every app — Windows or web — is a URL."
      >
        <GlowButton href="/install">
          Deploy WineJS <ArrowRight className="h-4 w-4" />
        </GlowButton>
        <GlowButton variant="secondary" href="/packagers">
          Package your own
        </GlowButton>
      </PageHero>

      {/* App grid */}
      <section className="relative px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-white/60">Showing {APPS.length} apps</div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1">Win</span>
              <span>compat layer</span>
              <span className="ml-3 rounded-md border border-white/10 bg-white/5 px-2 py-1">Web</span>
              <span>docker</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {APPS.map((a, i) => {
              const FallbackIcon = a.kind === "Web" ? Globe : Package;
              const logo = logoUrl(a.name);
              return (
                <motion.a
                  key={a.name}
                  href="#"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.25, delay: (i % 12) * 0.015, ease: "easeOut" }}
                >
                  <GradientCard className="transition-transform duration-300 hover:-translate-y-1">

                    <div className="flex items-center gap-3 p-4">
                      <div
                        className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10"
                        style={{
                          background:
                            a.kind === "Win"
                              ? "linear-gradient(135deg, oklch(0.5 0.22 15 / 0.35), oklch(0.62 0.25 295 / 0.2))"
                              : "linear-gradient(135deg, oklch(0.65 0.2 250 / 0.35), oklch(0.7 0.18 155 / 0.2))",
                        }}
                      >
                        {logo ? (
                          <img
                            src={logo}
                            alt=""
                            loading="lazy"
                            className="h-5 w-5 object-contain opacity-95"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.display = "none";
                              const sib = (e.currentTarget as HTMLImageElement)
                                .nextElementSibling as HTMLElement | null;
                              if (sib) sib.style.display = "block";
                            }}
                          />
                        ) : null}
                        <FallbackIcon
                          className="h-5 w-5 text-white"
                          style={{ display: logo ? "none" : "block" }}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-white">{a.name}</div>
                        <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                              a.kind === "Win"
                                ? "bg-[oklch(0.5_0.22_15/0.3)] text-[oklch(0.85_0.15_15)]"
                                : "bg-[oklch(0.65_0.2_250/0.25)] text-[oklch(0.85_0.12_250)]"
                            }`}
                          >
                            {a.kind}
                          </span>
                          {a.category}
                        </div>
                      </div>
                    </div>
                  </GradientCard>
                </motion.a>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm text-white/50">
            + more coming · install any of these with a single script
          </p>
        </div>
      </section>

      {/* Universal template */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Universal template"
          title={<>One pattern. <span className="text-gradient-brand">Every app.</span></>}
          desc="A pre-defined template makes any self-hosted app installable with a single script. Follow the format and share it as winejs_install_yourapp.sh."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-[1.3fr_1fr]">
          <GradientCard>
            <div className="p-6 sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                The install script does this
              </div>
              <ul className="mt-5 space-y-3">
                {TEMPLATE_STEPS.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.25, delay: i * 0.02, ease: "easeOut" }}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >

                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    {s}
                  </motion.li>
                ))}
              </ul>
            </div>
          </GradientCard>

          <div className="space-y-6">
            <GradientCard>
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  <Sparkles className="h-3.5 w-3.5 text-[oklch(0.72_0.19_55)]" /> Speed
                </div>
                <p className="mt-4 text-white/80">
                  By following this guide, we translated <b className="text-white">40 installers in under 1 hour.</b>
                </p>
                <p className="mt-3 text-sm text-white/60">
                  Find the official Docker Compose or install docs → extract volume mounts, ports, env vars →
                  wrap in the template with WineJS conventions → add app-specific features.
                </p>
              </div>
            </GradientCard>
            <GradientCard>
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  <Terminal className="h-3.5 w-3.5 text-[oklch(0.65_0.2_250)]" /> Naming
                </div>
                <p className="mt-4 font-mono text-sm text-white/80">
                  winejs_install_<span className="text-[oklch(0.72_0.19_55)]">[app]</span>.sh
                  <span className="mx-2 text-white/40">→</span>
                  yourdomain.com/<span className="text-[oklch(0.72_0.19_55)]">appname</span>
                </p>
              </div>
            </GradientCard>
          </div>
        </div>
      </section>

      {/* Add your own */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Add your own"
          title={<>Ship an app in <span className="text-gradient-brand">six steps.</span></>}
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADD_YOUR_OWN.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: i * 0.03, ease: "easeOut" }}
            >

              <GradientCard className="h-full">
                <div className="p-6">
                  <div
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    {i + 1}
                  </div>
                  <p className="mt-4 text-sm text-white/80">{s}</p>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <CopyCommand command="curl -o winejs.sh https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs.sh && chmod +x winejs.sh && sudo ./winejs.sh" />
        </div>
      </section>
    </>
  );
}
