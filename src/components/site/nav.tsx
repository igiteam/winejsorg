import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, ArrowRight, Menu } from "lucide-react";
const logoAsset = { url: "/winejs-logo.png" };
import { GlowButton } from "./primitives";

const LINKS = [
  { label: "Install", to: "/install" },
  { label: "Apps", to: "/apps" },
  { label: "Packagers", to: "/packagers" },
  { label: "Pricing", to: "/pricing" },
  { label: "Vision", to: "/vision" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-all duration-300 ${
        scrolled ? "pt-3" : "pt-5"
      }`}
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled ? "glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]" : "bg-transparent"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logoAsset.url} alt="WineJS" width={32} height={32} fetchPriority="high" className="h-8 w-8 rounded-lg" />
          <span className="text-base font-bold tracking-tight text-white">WineJS</span>
          <span className="ml-1 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-white/60">
            WebOS
          </span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              activeProps={{ className: "rounded-lg px-3 py-2 text-sm text-white bg-white/5" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://github.com/igiteam/winejs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <GlowButton href="/install">
            Try it now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </GlowButton>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white/80 hover:bg-white/5 md:hidden"
          aria-label="Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-40 glass rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 flex gap-2">
                <GlowButton href="/install" className="flex-1">Try it now</GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
