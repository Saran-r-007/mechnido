import Icon from "../../components/Icon";
import { company, whatsappLink, mailtoLink } from "../../data/site";

export default function AboutMap() {
  return (
    <section className="about-map section" id="contact">
      <div className="container">
        <div className="about-map__head" data-reveal>
          <div>
            <span className="eyebrow">Visit / contact</span>
            <h2>
              Find us in <em>Coimbatore.</em>
            </h2>
          </div>
          <a className="btn btn--outline btn--md" href={company.mapsUrl} target="_blank" rel="noreferrer">
            <span className="btn__label">Get Directions</span>
            <span className="btn__icon">
              <Icon name="mapPin" size={16} />
            </span>
          </a>
        </div>

        <div className="about-map__layout">
          <div className="about-map__embed" data-reveal>
            <iframe
              title="MECHNIDO location in Coimbatore, Tamil Nadu"
              src={company.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <span className="about-map__pin">
              <Icon name="mapPin" size={18} />
              MECHNIDO · GANAPATHY
            </span>
          </div>

          <div className="about-map__details" data-reveal>
            <div>
              <span className="mono-label">REGISTERED ADDRESS</span>
              <p>{company.address}</p>
            </div>
            <div>
              <span className="mono-label">R&D ADDRESS</span>
              <p>{company.address}</p>
            </div>
            <div className="about-map__links">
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
            <p className="about-map__note">
              Please contact the team before visiting. Facility access and meeting availability may require an
              appointment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
