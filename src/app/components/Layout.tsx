import { Outlet, Link, useLocation } from "react-router";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/work" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-white hover:text-white/80 transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            <span className="text-[15px]">Logan Arrizabalaga</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] uppercase tracking-[0.15em] transition-colors ${
                  location.pathname === link.path
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block text-right">
            <p className="text-[11px] text-white/40 uppercase tracking-[0.15em]">Based in Chicago</p>
            <p className="text-[11px] text-white/60">Social Media / Community Manager</p>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-white" onClick={() => {
            const menu = document.getElementById('mobile-menu');
            if (menu) menu.classList.toggle('hidden');
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" className="hidden md:hidden border-t border-white/10 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block text-[13px] uppercase tracking-[0.15em] ${
                location.pathname === link.path ? "text-white" : "text-white/50"
              }`}
              onClick={() => {
                const menu = document.getElementById('mobile-menu');
                if (menu) menu.classList.add('hidden');
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main content */}
      <main className="pt-[72px]">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black">
        <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="text-[11px] text-white/30 uppercase tracking-[0.2em]">Digital Nomad</span>
            <span className="text-white/10">|</span>
            <span className="text-[11px] text-white/30 uppercase tracking-[0.2em]">Creative Developer</span>
            <span className="text-white/10">|</span>
            <span className="text-[11px] text-white/30 uppercase tracking-[0.2em]">Community Strategist</span>
          </div>
          <p className="text-[11px] text-white/20">
            &copy; 2026 Logan Arrizabalaga. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
