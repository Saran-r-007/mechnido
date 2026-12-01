import { useCallback, useState } from "react";
import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { product, mailtoLink, whatsappLink } from "../../data/site";
import { documentConfig } from "../../config/documents";
import { useModal } from "../../context/ModalContext";
import { asset } from "../../utils/asset";

const documentSlots = [
  {
    ...documentConfig.slot1,
    label: "PRODUCT BRIEF",
    buttonLabel: "Download Product Brief",
    className: "spec-side__card--brochure",
  },
  {
    ...documentConfig.slot2,
    label: "CUSTOMISATION",
    buttonLabel: "Download Customisation Brochure",
    className: "spec-side__card--brochure spec-side__card--solutions",
  },
];

const VERIFY_TIMEOUT = 8000;

function isDownloadable(status) {
  if (status >= 200 && status < 300) return true;
  return status === 405 || status === 501;
}

function DocumentCard({ slot, onRequest }) {
  const [status, setStatus] = useState("idle");
  const url = asset(slot.path);
  const downloadName = slot.downloadName || slot.filename;

  const handleDownload = useCallback(
    async (event) => {
      event.preventDefault();
      if (status === "checking") return;

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), VERIFY_TIMEOUT);
      setStatus("checking");

      let available = false;
      try {
        const response = await fetch(url, {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        available = isDownloadable(response.status);
      } catch {
        available = false;
      } finally {
        clearTimeout(timer);
      }

      if (!available) {
        setStatus("error");
        return;
      }

      setStatus("idle");
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = downloadName;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    },
    [status, url, downloadName],
  );

  const checking = status === "checking";

  return (
    <div className={`spec-side__card ${slot.className}`} data-document-slot={slot.id}>
      <span className="mono-label">{slot.label}</span>
      <h3>{slot.displayName}</h3>
      <p>{slot.description}</p>
      <a
        className="btn btn--dark btn--md"
        href={url}
        download={downloadName}
        onClick={handleDownload}
        aria-busy={checking}
        aria-describedby={`doc-status-${slot.id}`}
      >
        <span className="btn__label">{checking ? "Checking file…" : slot.buttonLabel}</span>
        <span className="btn__icon">
          <Icon name="download" size={16} />
        </span>
      </a>
      <p
        className={`doc-status${status === "error" ? " doc-status--error" : ""}`}
        id={`doc-status-${slot.id}`}
        role="status"
        aria-live="polite"
      >
        {status === "error"
          ? "This document is not available right now. MECHNIDO can send you a copy directly."
          : ""}
      </p>
      {status === "error" ? (
        <button type="button" className="doc-status__action" onClick={onRequest}>
          Request this document
        </button>
      ) : null}
    </div>
  );
}

export default function ProductSpecs() {
  const { openContact, openBooking } = useModal();
  return (
    <section className="product-specs section" id="specifications">
      <div className="container">
        <SectionHeading
          eyebrow="Specification docket"
          tone="light"
          title={
            <>
              The facts, <em>as confirmed.</em>
            </>
          }
          copy={product.specNote}
          className="product-specs__heading"
        />

        <div className="product-specs__layout">
          <div className="spec-table" data-reveal>
            <div className="spec-table__head">
              <span className="mono-label">PARAMETER</span>
              <span className="mono-label">CONFIRMED VALUE</span>
            </div>
            {product.specs.map((spec) => (
              <div className="spec-row" key={spec.label}>
                <span>{spec.label}</span>
                <strong className={spec.value.includes("Awaiting") ? "is-pending" : ""}>
                  {spec.value}
                </strong>
              </div>
            ))}
            <p className="spec-table__note">
              Last updated: November 2026. Figures are not final until published by MECHNIDO.
            </p>
          </div>

          <aside className="spec-side" data-reveal>
            {documentSlots.map((slot) => (
              <DocumentCard key={slot.id} slot={slot} onRequest={openContact} />
            ))}
            <div className="spec-side__card spec-side__card--accent">
              <span className="mono-label">PRICING</span>
              <h3>Contact us for pricing.</h3>
              <p>
                No approved E-Loader price has been published. Speak with the MECHNIDO team for availability,
                configuration and pricing information.
              </p>
              <div className="spec-side__actions">
                <button type="button" className="btn btn--primary btn--md" onClick={openContact}>
                  <span className="btn__label">Contact Us for Pricing</span>
                  <span className="btn__icon">
                    <Icon name="arrowUpRight" size={16} />
                  </span>
                </button>
                <button type="button" className="btn btn--ghost btn--md" onClick={() => openBooking("MECHNIDO E-Loader")}>
                  <span className="btn__label">Book Now</span>
                </button>
              </div>
            </div>
            <div className="spec-side__links">
              <a href={mailtoLink("E-Loader specification request", "Hello MECHNIDO,\n\nPlease share the latest E-Loader specification and availability information.\n\nThank you.")}>
                <Icon name="mail" size={16} />
                Request the specification sheet
              </a>
              <a href={whatsappLink("Hello MECHNIDO, please share the latest E-Loader specification and availability information.")} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={16} />
                Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
