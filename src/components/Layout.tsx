import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/demo', label: 'Konsol' },
  { to: '/fitur', label: 'Otomasi' },
  { to: '/harga', label: 'Harga & ROI' },
  { to: '/tentang', label: 'Tentang' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF9F6] text-[#0F172A]">
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-sm"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="3" width="5" height="10" rx="1" fill="#059669" />
                <rect x="9" y="3" width="5" height="6" rx="1" fill="#FFFFFF" />
                <rect x="9" y="11" width="5" height="2" rx="1" fill="#94A3B8" />
              </svg>
            </motion.span>
            <span className="font-serif text-2xl tracking-tight text-[#0F172A]">KasBuku</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
            {links.map((item) => {
              const active =
                item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="kasbuku-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-[#0F172A]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/demo"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-[#047857] active:scale-[0.98] transition-all"
            >
              Buka Konsol
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A]"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-2"
            >
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3.5 py-2 text-sm font-medium ${
                      isActive ? 'bg-[#0F172A] text-white' : 'text-[#475569]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="text-xs text-[#475569]">
            <span className="font-serif text-base text-[#0F172A] mr-2">KasBuku</span>
            Infrastruktur Invoicing & Rekonsiliasi B2B Indonesia
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#475569]">
            <Link to="/demo" className="hover:text-[#0F172A]">Konsol Invoice</Link>
            <Link to="/fitur" className="hover:text-[#0F172A]">Rekonsiliasi</Link>
            <Link to="/harga" className="hover:text-[#0F172A]">Kalkulator ROI</Link>
            <Link to="/tentang" className="hover:text-[#0F172A]">Keamanan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
