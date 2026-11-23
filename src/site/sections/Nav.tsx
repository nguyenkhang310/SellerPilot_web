import { useEffect, useState } from "react";
import { navLinks } from "../content";
import { SellerPilotLogo } from "../Devices";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sp-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="sp-nav__inner">
        <a className="sp-nav__brand" href="#top" aria-label="SellerPilot – về đầu trang">
          <SellerPilotLogo />
          <span>
            Seller<em>Pilot</em>
          </span>
        </a>
        <nav className="sp-nav__links" aria-label="Mục lục">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="sp-btn sp-btn--primary sp-btn--sm" href="#bang-gia">
          Dùng thử miễn phí
        </a>
      </div>
    </header>
  );
}
