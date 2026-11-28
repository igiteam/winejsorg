import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Package,
  Apple,
  AlertTriangle,
  FileCode,
  Wine,
} from "lucide-react";
import {
  GlowButton,
  GradientCard,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";

export const Route = createFileRoute("/packagers")({
  head: () => ({
    meta: [
      { title: "WineJS Packagers — Turn any Windows app into a URL or .app" },
      {
        name: "description",
        content:
          "The Windows Packager wraps any EXE into a WineJS install script. The Desktop Packager turns any EXE into a native macOS app.",
      },
      { property: "og:title", content: "WineJS Packagers" },
      { property: "og:description", content: "Right-click any Windows folder in VS Code → get an install script or a .app bundle." },
    ],
  }),
  component: PackagersPage,
});

const EXTENSIONS = [
  {
    icon: Code2,
    title: "VS Code",
    desc: "The essential IDE for the WineJS packager workflow and extensions.",
    cta: "Download",
    href: "https://code.visualstudio.com/",
    color: "oklch(0.65 0.2 250)",
  },
  {
    icon: Package,
    title: "WineJS Project Packager",
    desc: "Pack and upload Windows apps to your WineJS server — right-click any folder.",
    cta: "Install add-on",
    href: "https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs-terminal-vscode_winejs_packager_winejs_web_uploader_do.sh",
    color: "oklch(0.6 0.24 18)",
  },
    {
    icon: FileCode,
    title: "WineJS Packager MacOSX",
    desc: "Pack and run Windows apps on MacOSX with the same one-command workflow.",
    cta: "Install add-on",
    href: "https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs-terminal-vscode_winejs_packager_winejs_exe_macosx.sh",
    color: "oklch(0.62 0.25 295)",
  },
  {
    icon: FileCode,
    title: "WineJS Packager Web",
    desc: "Pack and upload web apps to WineJS with the same one-command workflow.",
    cta: "Install add-on",
    href: "https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs-terminal-vscode_winejs_packager_winejs_web_uploader_do.sh",
    color: "oklch(0.62 0.25 295)",
  },
];

const WIN_STEPS = [
  "Right-click any folder → extension activates",
  "Scan for EXE files → filters out installers / uninstallers",
  "User selects the main executable → the app launcher",
  "Handle icon → extract from EXE, external URL, or default",
  "Create ZIP archive → full app folder compressed",
  "Upload to Spaces → both .zip and icon to rtx/wine/",
  "Generate install_yourapp.sh with all URLs embedded",
  "Save to foldername_install/ next to the original folder",
];

const DESKTOP_STEPS = [
  "Right-click any folder → extension activates",
  "Scan for EXEs → filters out installers / uninstallers",
  "Extract real icons from the EXE → icoutils + wrestool",
  "Create macOS bundle → AppName.app/Contents/MacOS/launcher",
  "Generate Info.plist → app metadata, category, bundle ID",
  "Convert PNG → .icns macOS native icon",
  "Symlink or copy files → instant creation",
  "Place app on Desktop + ~/Applications",
  "Add to Dock automatically → via PlistBuddy",
  "Create Install.command + Uninstall.command",
  "Sign the app bundle → Gatekeeper compatible",
];

const WIN_USER_STEPS = [
  "Place your Windows EXE and files in a folder",
  "Right-click the folder in VS Code",
  "Select WineJS: Package Windows App",
  "Enter the app name (auto-filled from folder)",
  "Pick the main EXE from the scanned list",
  "Choose icon — extract from EXE, URL, or default",
  "Select category: Game, Graphics, Utility, etc.",
];

function PackagersPage() {
  return (
    <>
      <PageHero
        eyebrow="Packagers"
        title={<>Right-click any folder. <span className="text-gradient-brand">Get a URL.</span></>}
        desc="Two VS Code extensions turn any Windows EXE into an install script for your WineJS server — or a native macOS .app bundle."
      >
        <GlowButton href="/install">
          Install WineJS first <ArrowRight className="h-4 w-4" />
        </GlowButton>
        <GlowButton variant="secondary" href="/apps">
          See what's packaged
        </GlowButton>
      </PageHero>

      {/* Required extensions */}
      <section className="relative px-4 py-16">
        <SectionHeading
          eyebrow="Prerequisites"
          title={<>Three tools <span className="text-gradient-brand">unlock packaging.</span></>}
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
          {EXTENSIONS.map((r, i) => (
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

      {/* Windows Packager */}
      <section className="relative px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70">
                <Package className="h-3 w-3 text-[oklch(0.6_0.24_18)]" /> Windows Packager
              </div>
              <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Any EXE → <span className="text-gradient-brand">install script.</span>
              </h2>
              <p className="mt-5 text-lg text-white/60">
                Right-click any folder in VS Code. Get <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-white">install_yourapp.sh</code>.
                One script. One app. One URL.
              </p>
              <p className="mt-4 text-sm text-white/50">
                The install script downloads from Spaces CDN, finds the next available port, generates
                docker-compose.yml with gamepad + Wiimote support, patches KasmVNC, and starts the container.
                If the app crashes, the auto-heal monitor restarts it immediately.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <GlowButton href="#">Install packager <ArrowRight className="h-4 w-4" /></GlowButton>
              </div>
            </div>

            <GradientCard>
              <div className="p-6 sm:p-8">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  What the packager does
                </div>
                <ul className="mt-5 space-y-3">
                  {WIN_STEPS.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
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
          </div>
        </div>
      </section>

      {/* User steps + Spaces upload */}
      <section className="relative px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1.1fr_1fr]">
          <GradientCard>
            <div className="p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                Package your own Windows app
              </div>
              <ol className="mt-6 space-y-4">
                {WIN_USER_STEPS.map((s, i) => (
                  <li key={s} className="flex items-start gap-4">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      {i + 1}
                    </span>
                    <p className="pt-1 text-sm text-white/80">{s}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-white/50">
                Result: <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">foldername_install/install_yourapp.sh</code>.
                Run it on any WineJS server. Your app appears at
                <code className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">https://yourdomain.com/yourapp</code>.
              </p>
            </div>
          </GradientCard>

          <div className="space-y-5">
            <GradientCard>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  What gets uploaded to Spaces
                </div>
                <ul className="mt-4 space-y-2 font-mono text-xs">
                  <li className="rounded-lg bg-white/5 px-3 py-2 text-white/80">
                    rtx/wine/<span className="text-[oklch(0.72_0.19_55)]">yourapp.zip</span> — full package
                  </li>
                  <li className="rounded-lg bg-white/5 px-3 py-2 text-white/80">
                    rtx/wine/images/<span className="text-[oklch(0.72_0.19_55)]">yourapp.png</span> — icon
                  </li>
                </ul>
                <p className="mt-4 text-xs text-white/50">
                  The install script downloads directly from your Spaces CDN. No scp. No rsync. Just run the script.
                </p>
              </div>
            </GradientCard>

            <GradientCard>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  <Wine className="h-3.5 w-3.5 text-[oklch(0.72_0.22_350)]" /> Full-screen by default
                </div>
                <p className="mt-3 text-sm text-white/70">
                  When you open the URL, the app launches full-screen. No borders. No toolbars. Just the app,
                  ready to use, on any device. Once installed, the app is always on — even if you close your browser.
                </p>
              </div>
            </GradientCard>
          </div>
        </div>
      </section>

      {/* Registry auto-import */}
      <section className="relative px-4 py-28">
        <SectionHeading
          eyebrow="Registry auto-import"
          title={<>Drop a <code className="font-mono">wineregkey.reg</code> · <span className="text-gradient-brand">done.</span></>}
          desc="The packager detects wineregkey.reg in your Windows folder and injects it into the Wine registry during installation — per-app only, no system-wide changes."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-[1fr_1fr]">
          <GradientCard>
            <div className="p-6 sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                How it works
              </div>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {[
                  "During packaging → extension checks for wineregkey.reg",
                  "Sets hasRegFile = true → passes to install script generator",
                  "During install → runs regedit /S wineregkey.reg inside the container",
                  "Keys merge into the app's dedicated Wine prefix",
                ].map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--gradient-brand)" }}>
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-200/80">
                <AlertTriangle className="mb-1 h-4 w-4 text-amber-300" />
                Powerful but use wisely. Avoid putting license keys or serial numbers in public scripts.
              </div>
            </div>
          </GradientCard>

          <GradientCard>
            <div className="p-1">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5 text-xs text-white/50">
                <FileCode className="h-3.5 w-3.5" /> wineregkey.reg
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 text-white/85">
{`Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\\Software\\MyApp]
"Setting1"="value1"
"FirstRun"=dword:00000000

[HKEY_LOCAL_MACHINE\\Software\\MyApp]
"InstallPath"="C:\\\\Program Files\\\\MyApp"`}
              </pre>
            </div>
          </GradientCard>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Pre-set registry keys before first run",
            "Register DLLs (regsvr32 equivalents)",
            "Set file associations for your app",
            "Skip first-run dialogs and tutorials",
          ].map((s) => (
            <GradientCard key={s}>
              <div className="p-5 text-sm text-white/80">{s}</div>
            </GradientCard>
          ))}
        </div>
      </section>

      {/* Desktop packager */}
      <section className="relative px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
            <GradientCard>
              <div className="p-6 sm:p-8">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  What the desktop packager does
                </div>
                <ul className="mt-5 space-y-3">
                  {DESKTOP_STEPS.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.03 }}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--gradient-brand)" }}>
                        <Check className="h-3 w-3 text-white" />
                      </span>
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </GradientCard>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/70">
                <Apple className="h-3 w-3 text-white" /> Desktop Packager
              </div>
              <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Any EXE → <span className="text-gradient-brand">native macOS app.</span>
              </h2>
              <p className="mt-5 text-lg text-white/60">
                Double-click to launch. No terminal. No Wine config. No headaches.
              </p>
              <p className="mt-4 text-sm text-white/50">
                The magic is the launcher: instead of manually configuring Wine prefixes, the extension generates
                a launcher that calls <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-white">open "$EXE_PATH"</code>.
                macOS Launch Services handles the rest — finding Wine, setting up the environment, running the app.
              </p>
              <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-200/80">
                <AlertTriangle className="mb-1 h-4 w-4 text-amber-300" />
                Requires Wine on your Mac: <code className="rounded bg-white/10 px-1 py-0.5 font-mono">brew install --cask wine-stable</code>.
                The extension handles everything else.
              </div>
              <ul className="mt-6 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
                {[
                  "AppName.app native bundle",
                  "Placed on Desktop + ~/Applications",
                  "Auto-added to your Dock",
                  "Install.command + Uninstall.command",
                  "Per-app Wine prefix at ~/.wine-AppName/",
                ].map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
