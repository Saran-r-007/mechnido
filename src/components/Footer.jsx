import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Icon from "./Icon";
import { useModal } from "../context/ModalContext";
import { scrollToSection, scrollToTop } from "../utils/smoothScroll";
import { company, navItems, productMenu, whatsappLink, mailtoLink } from "../data/site";

const socialIcon = {
  Instagram: "instagram",
  LinkedIn: "linkedin",
  Facebook: "facebook",
  X: "x",
  YouTube: "youtube",
};

export default function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const { openBooking, openLegal, openContact } = useModal();

  const handleProductLink = (event, to) => {
    if (location.pathname === "/products" && to.includes("#")) {
      const id = to.split("#")[1];
      if (location.hash === `#${id}`) {
        event.preventDefault();
        scrollToSection(id);
      }
    }
  };

  const handleNavLink = (event, to) => {
    if (location.pathname === to && !location.hash) {
      event.preventDefault();
      scrollToTop({ behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__columns">
          <nav className="site-footer__column" aria-labelledby="footer-e-loader">
            <h3 id="footer-e-loader">E-Loader</h3>
            {productMenu.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="site-footer__link"
                onClick={(event) => handleProductLink(event, item.to)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="site-footer__column" aria-labelledby="footer-company">
            <h3 id="footer-company">Company</h3>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="site-footer__link"
                onClick={(event) => handleNavLink(event, item.to)}
              >
                {item.label}
              </Link>
            ))}
            <button type="button" className="site-footer__link" onClick={openContact}>
              Contact
            </button>
          </nav>

          <nav className="site-footer__column" aria-labelledby="footer-support">
            <h3 id="footer-support">Support</h3>
            <button
              type="button"
              className="site-footer__link"
              onClick={() => openBooking("MECHNIDO E-Loader")}
            >
              Book a test ride
            </button>
            <a className="site-footer__link" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="site-footer__link" href={mailtoLink()}>
              Email us
            </a>
            <a className="site-footer__link" href={`tel:${company.phoneRaw}`}>
              Call us
            </a>
          </nav>

          <nav className="site-footer__column" aria-labelledby="footer-legal">
            <h3 id="footer-legal">Legal</h3>
            {company.policyLinks.map((link, idx) => {
              const type = idx === 0 ? "privacy" : idx === 1 ? "disclaimer" : "terms";
              return (
                <button
                  key={link.label}
                  type="button"
                  className="site-footer__link"
                  style={{ background: "none", border: "none", padding: 0, textAlign: "left", cursor: "pointer", font: "inherit", color: "inherit" }}
                  onClick={() => openLegal(type)}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="site-footer__brand-row">
          <Link
            to="/"
            className="site-footer__brand"
            aria-label="MECHNIDO home"
            onClick={(event) => handleNavLink(event, "/")}
          >
            <Logo variant="light" className="site-footer__logo" />
          </Link>
          <div className="site-footer__socials" aria-label="MECHNIDO social media">
            {company.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <Icon name={socialIcon[social.label] || "arrowUpRight"} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__info">
          <div className="site-footer__info-block">
            <h4>Registered office</h4>
            <p>{company.address}</p>
          </div>

          <div className="site-footer__info-block">
            <h4>Contact</h4>
            <a href={`tel:${company.phoneRaw}`}>{company.phone}</a>
            <a href={mailtoLink()}>{company.email}</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>

          <div className="site-footer__info-block site-footer__info-block--end">
            <h4>Corporate</h4>
            <p>{company.legalName}</p>
            <p>Established {company.established}</p>
            <p>
              {company.city} · {company.region}
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__iso-note">
            *ISO 9001:2015 certification mark displayed on Mechnido&apos;s official website.
          </p>
          <p>© {year} Mechnido. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
