import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
const logoAsset = { url: "/winejs-logo.png" };

const COLS = [
  { title: "Product", links: [
    { label: "Install", to: "/install" as const },
    { label: "Apps", to: "/apps" as const },
    { label: "Packagers", to: "/packagers" as const },
    { label: "Pricing", to: "/pricing" as const },
  ]},
  { title: "Developers", links: [
    { label: "Vision", to: "/vision" as const },
    { label: "Home", to: "/" as const },
  ]},
];

const EXT_COLS = [
  { title: "Community", links: [
    { label: "GitHub", href: "https://github.com/igiteam/winejs" },
    { label: "Discord", href: "#" },
    { label: "Support Us", href: "#" },
    { label: "MultiBash", href: "#" },
  ]},
  { title: "Resources", links: [
    { label: "Install Script", href: "https://raw.githubusercontent.com/igiteam/winejs/refs/heads/main/winejs.sh" },
    { label: "Docs", href: "#" },
    { label: "License", href: "#" },
  ]},
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-white/[0.015] px-4 pt-20 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logoAsset.url} alt="WineJS" className="h-8 w-8 rounded-lg" />
              <span className="text-lg font-bold text-white">WineJS</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              The first real WebOS. One domain. Unlimited apps.
              KasmVNC + Wine + Docker in a unified layer.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm items-center gap-2 rounded-2xl glass p-1.5"
            >
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/40"
              />
              <button className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.03]">
                Subscribe
              </button>
            </form>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold text-white">{c.title}</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/50">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {EXT_COLS.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold text-white">{c.title}</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/50">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors hover:text-white" target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/40 sm:flex-row">
          <div>© {new Date().getFullYear()} WineJS · open source · self-hosted · the first real WebOS</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="https://github.com" className="hover:text-white" target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
