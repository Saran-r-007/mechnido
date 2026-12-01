import Button from "../../components/Button";
import Icon from "../../components/Icon";
import { company, whatsappLink, mailtoLink } from "../../data/site";
import { useModal } from "../../context/ModalContext";

export default function HomeContactCta() {
  const { openContact, openBooking } = useModal();
  return (
    <section className="contact-cta section">
      <div className="contact-cta__bg" aria-hidden="true">
        <div className="contact-cta__mark" />
        <div className="contact-cta__glow" />
      </div>
      <div className="container contact-cta__inner">
        <div className="contact-cta__copy">
          <span className="eyebrow" data-reveal>
            Start a conversation
          </span>
          <h2 data-reveal>
            Let's build what
            <br />
            <em>moves next.</em>
          </h2>
          <p data-reveal>
            Whether you are exploring the E-Loader, need a precision manufacturing partner or want to understand
            MECHNIDO better, the team is one message away.
          </p>
          <div className="contact-cta__actions" data-reveal>
            <button type="button" className="btn btn--primary btn--lg" onClick={openContact}>
              <span className="btn__label">Contact Us</span>
              <span className="btn__icon">
                <Icon name="arrowUpRight" size={17} />
              </span>
            </button>
            <button type="button" className="btn btn--ghost btn--lg" onClick={() => openBooking("MECHNIDO E-Loader")}>
              <span className="btn__label">Book Now</span>
              <span className="btn__icon">
                <Icon name="arrowUpRight" size={17} />
              </span>
            </button>
          </div>
        </div>

        <div className="contact-cta__panel" data-reveal>
          <span className="mono-label">DIRECT LINES</span>
          <a href={`tel:${company.phoneRaw}`}>
            <span>Call</span>
            <strong>{company.phone}</strong>
            <Icon name="arrowUpRight" size={16} />
          </a>
          <a href={mailtoLink()}>
            <span>Email</span>
            <strong>{company.email}</strong>
            <Icon name="arrowUpRight" size={16} />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            <span>WhatsApp</span>
            <strong>Start a chat</strong>
            <Icon name="whatsapp" size={16} />
          </a>
          <a href={company.mapsUrl} target="_blank" rel="noreferrer">
            <span>Visit</span>
            <strong>Coimbatore, IN</strong>
            <Icon name="mapPin" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
