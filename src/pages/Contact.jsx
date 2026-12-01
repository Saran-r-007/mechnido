import PageHero from "../components/PageHero";
import EnquiryForm from "../components/EnquiryForm";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { company, mailtoLink, whatsappLink } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta({
    title: "Contact Us — MECHNIDO",
    description:
      "Get in touch with MECHNIDO in Coimbatore, Tamil Nadu. Enquire about the E-Loader, test rides, pricing, or business partnerships.",
    path: "/contact",
  });

  return (
    <div className="page page--contact">
      <PageHero
        eyebrow="Get in Touch"
        title={
          <>
            Let's talk about
            <br />
            the future of <em>movement.</em>
          </>
        }
        lede="Have questions about the MECHNIDO E-Loader, custom precision engineering, or potential partnerships? Our team in Coimbatore is ready to assist you."
        meta={[
          { label: "PHONE", value: company.phone },
          { label: "EMAIL", value: company.email },
          { label: "WHATSAPP", value: "+91 90473 63963" },
          { label: "LOCATION", value: "Coimbatore, IN" },
        ]}
        variant="contact"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/e-loader-scene.webp")}
            alt="MECHNIDO Contact"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Direct Enquiries</span>
            <span className="mono-label">COIMBATORE · INDIA</span>
          </div>
        </div>
      </PageHero>

      <section className="section" id="contact-form">
        <div className="container">
          <div className="contact-page-grid">
            <div className="contact-page-info">
              <span className="eyebrow">Communication channels</span>
              <h2>Direct <em>connect.</em></h2>
              <p style={{ color: "var(--muted)", margin: "20px 0 32px", fontSize: "14px", lineHeight: "1.7" }}>
                Reach out via our enquiry form or use any of the direct channels below. We respond promptly to all verified business and product enquiries.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <a href={`tel:${company.phoneRaw}`} style={{ display: "flex", alignItems: "center", gap: "14px", color: "var(--paper)", fontSize: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="phone" size={18} />
                  </div>
                  <div>
                    <span className="mono-label" style={{ display: "block", marginBottom: "4px" }}>PHONE</span>
                    <strong>{company.phone}</strong>
                  </div>
                </a>

                <a href={mailtoLink()} style={{ display: "flex", alignItems: "center", gap: "14px", color: "var(--paper)", fontSize: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="mail" size={18} />
                  </div>
                  <div>
                    <span className="mono-label" style={{ display: "block", marginBottom: "4px" }}>EMAIL</span>
                    <strong>{company.email}</strong>
                  </div>
                </a>

                <a href={whatsappLink()} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "14px", color: "var(--paper)", fontSize: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="whatsapp" size={18} />
                  </div>
                  <div>
                    <span className="mono-label" style={{ display: "block", marginBottom: "4px" }}>WHATSAPP</span>
                    <strong>Instant chat with Mechnido</strong>
                  </div>
                </a>

                <a href={company.mapsUrl} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "14px", color: "var(--paper)", fontSize: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="mapPin" size={18} />
                  </div>
                  <div>
                    <span className="mono-label" style={{ display: "block", marginBottom: "4px" }}>HEADQUARTERS</span>
                    <strong>{company.address}</strong>
                  </div>
                </a>
              </div>
            </div>

            <div className="contact-page-form">
              <span className="eyebrow">Contact</span>
              <h2 className="contact-page-form__title">
                Let's <em>talk.</em>
              </h2>
              <EnquiryForm type="contact" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
