import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import ThemeToggle from "../ui/ThemeToggle"
import CommandPalette from "../ui/CommandPalette"

const links = [
  { to: "/", label: "Beranda" },
  { to: "/projects", label: "Project" },
  { to: "/contact", label: "Kontak" },
]

const modKey =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)
    ? "⌘"
    : "Ctrl"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto max-w-3xl">
          <nav
            aria-label="Utama"
            className="flex items-center justify-between gap-2 rounded-full border border-line bg-paper/70 p-2 backdrop-blur-xl shadow-lg shadow-black/10"
          >
            <Link
              to="/"
              aria-label="Beranda"
              className="grid h-9 w-9 place-items-center rounded-full bg-accent font-display text-lg font-semibold text-paper"
            >
              AR
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className="relative rounded-full px-4 py-2 text-sm"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                          className="absolute inset-0 rounded-full bg-ink/10"
                        />
                      )}
                      <span
                        className={`relative transition-colors ${
                          isActive ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Buka pencarian cepat"
                className="hidden lg:flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
              >
                Cari
                <kbd className="font-mono text-[10px]">{modKey} K</kbd>
              </button>

              <ThemeToggle />

              <Link
                to="/contact"
                className="hidden sm:inline-flex rounded-full bg-accent px-4 py-2 text-sm font-semibold text-paper transition hover:brightness-110"
              >
                Hubungi
              </Link>

              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="md:hidden rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
              >
                {open ? "Tutup" : "Menu"}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label="Menu seluler"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="md:hidden mt-2 flex flex-col gap-1 rounded-3xl border border-line bg-paper/95 p-3 backdrop-blur-xl"
              >
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 ${
                        isActive ? "bg-ink/10 text-ink" : "text-muted hover:text-ink"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    setPaletteOpen(true)
                  }}
                  className="rounded-2xl px-4 py-3 text-left text-muted hover:text-ink"
                >
                  Cari cepat
                </button>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
