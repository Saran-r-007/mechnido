import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Icon from "./Icon";
import { company, navItems, productMenu, whatsappLink, mailtoLink } from "../data/site";
import { useModal } from "../context/ModalContext";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { scrollToSection, scrollToTop } from "../utils/smoothScroll";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();
  const { openContact, openBooking } = useModal();
  const closeTimer = useRef(null);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openProducts = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setProductsOpen(true);
  };

  const closeProducts = () => {
    closeTimer.current = window.setTimeout(() => setProductsOpen(false), 120);
  };

  const handleContact = () => {
    setMobileOpen(false);
    openContact();
  };

  const handleBooking = () => {
    setMobileOpen(false);
    openBooking("MECHNIDO E-Loader");
  };

  const handleProductLink = (event, entry) => {
    setProductsOpen(false);
    setMobileOpen(false);
    if (location.pathname === "/products" && entry.to.includes("#")) {
      const id = entry.to.split("#")[1];
      if (location.hash === `#${id}`) {
        event.preventDefault();
        scrollToSection(id);
      }
    }
  };

  const handleNavLink = (event, to) => {
    setMobileOpen(false);
    if (location.pathname === to && !location.hash) {
      event.preventDefault();
      scrollToTop({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${mobileOpen ? "is-menu-open" : ""}`.trim()}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="MECHNIDO home">
            <Logo variant="light" />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) =>
              item.label === "Products" ? (
                <div
                  key={item.to}
                  className={`nav-dropdown ${productsOpen ? "is-open" : ""}`.trim()}
                  onMouseEnter={openProducts}
                  onMouseLeave={closeProducts}
                  onFocus={openProducts}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) closeProducts();
                  }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`.trim()}
                    aria-expanded={productsOpen}
                    aria-haspopup="true"
                    onClick={(event) => handleNavLink(event, item.to)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        setProductsOpen(true);
                        requestAnimationFrame(() => {
                          document.querySelector(".nav-dropdown__menu a")?.focus();
                        });
                      }
                    }}
                  >
                    <span>{item.label}</span>
                    <Icon name="chevronDown" size={13} className="nav-link__chevron" />
                  </NavLink>
                  <div className="nav-dropdown__menu" role="menu">
                    <div className="nav-dropdown__eyebrow">E-Loader</div>
                    {productMenu.map((entry) => (
                      <Link
                        key={entry.label}
                        to={entry.to}
                        role="menuitem"
                        onClick={(event) => handleProductLink(event, entry)}
                      >
                        <span>{entry.label}</span>
                        <Icon name="arrowUpRight" size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`.trim()}
                  onClick={(event) => handleNavLink(event, item.to)}
                >
                  <span>{item.label}</span>
                </NavLink>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <button type="button" className="header-text-action" onClick={handleContact}>
              Contact Us
            </button>
            <button type="button" className="header-cta" onClick={handleBooking}>
              <span>Book Now</span>
              <Icon name="arrowUpRight" size={14} />
            </button>
            <button
              type="button"
              className={`menu-toggle ${mobileOpen ? "is-open" : ""}`.trim()}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${mobileOpen ? "is-open" : ""}`.trim()}
        aria-hidden={!mobileOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMobileOpen(false);
        }}
      >
        <div className="mobile-menu__panel">
        <div className="mobile-menu__top">
          <span className="eyebrow">Menu</span>
          <span className="mono-label">MECHNIDO · COIMBATORE</span>
        </div>
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navItems.map((item) =>
            item.label === "Products" ? (
              <div key={item.to} className="mobile-menu__group">
                <Link to="/products" className="mobile-menu__link" onClick={(event) => handleNavLink(event, "/products")}>
                  <span>{item.label}</span>
                  <Icon name="arrowUpRight" size={20} />
                </Link>
                <button
                  type="button"
                  className="mobile-menu__sub-toggle"
                  onClick={() => setMobileProductsOpen((value) => !value)}
                  aria-expanded={mobileProductsOpen}
                >
                  <span>Explore E-Loader</span>
                  <Icon name={mobileProductsOpen ? "minus" : "plus"} size={16} />
                </button>
                <div className={`mobile-menu__sub ${mobileProductsOpen ? "is-open" : ""}`.trim()}>
                  {productMenu.map((entry) => (
                    <Link
                      key={entry.label}
                      to={entry.to}
                      onClick={(event) => handleProductLink(event, entry)}
                    >
                      {entry.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-menu__link"
                onClick={(event) => handleNavLink(event, item.to)}
              >
                <span>{item.label}</span>
                <Icon name="arrowUpRight" size={20} />
              </Link>
            )
          )}
        </nav>
        <div className="mobile-menu__footer">
          <div className="mobile-menu__ctas">
            <button type="button" className="btn btn--primary btn--md" onClick={handleBooking}>
              <span className="btn__label">Book Now</span>
              <span className="btn__icon">
                <Icon name="arrowUpRight" size={17} />
              </span>
            </button>
            <button type="button" className="btn btn--outline btn--md" onClick={handleContact}>
              <span className="btn__label">Contact Us</span>
            </button>
          </div>
          <div className="mobile-menu__contact">
            <a href={`tel:${company.phoneRaw}`}>
              <Icon name="phone" size={16} />
              {company.phone}
            </a>
            <a href={mailtoLink()}>
              <Icon name="mail" size={16} />
              {company.email}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" size={16} />
              WhatsApp
            </a>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
