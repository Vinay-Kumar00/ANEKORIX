import "./globals.css";
import { company, services } from "@/lib/data";
import MobileNav from "@/components/MobileNav";

export const metadata = { title: company.name, description: company.tagline };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#050505" };

const links = ["about", "services", "why-us", "process", "contact"];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="progress" aria-hidden="true" />
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur border-b border-[#252525]">
          <nav className="wrap flex items-center gap-4 py-3 lg:py-4">
            <a href="/" className="logo mr-auto flex items-center gap-3">
              <svg width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="#d6b46a" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M24 2 43 13v22L24 46 5 35V13Z" strokeWidth="2.5" />
                <path d="M14 34 24 12l10 22M18.5 26h11" stroke="#f5dda5" strokeWidth="3.5" />
              </svg>
              <span className="text-lg lg:text-xl font-bold tracking-[0.2em] text-[#f5dda5]">{company.name}</span>
            </a>
            <div className="hidden lg:flex items-center gap-4">
              {links.map((l) => (
                <a key={l} href={`/#${l}`} className="navlink capitalize">{l.replace("-", " ")}</a>
              ))}
              <a href="/#contact" className="btn">Get Started</a>
            </div>
            <MobileNav />
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-[#252525] mt-16">
  <div className="wrap grid md:grid-cols-3 gap-8 py-12 muted">
    <div><h3 className="text-xl text-[#f5dda5] mb-3">{company.name}</h3><p>{company.tagline}</p></div>
    <div><h3 className="text-[#f5dda5] mb-3">Services</h3>{services.slice(0, 5).map(([t]) => <p key={t}>{t}</p>)}</div>
    <div><h3 className="text-[#f5dda5] mb-3">Contact</h3><p>{company.email}</p><p>{company.phone}</p><p>{company.address}</p></div>
  </div>
  <p className="wrap muted py-4">© {new Date().getFullYear()} {company.name}</p>
</footer>
      </body>
    </html>
  );
}