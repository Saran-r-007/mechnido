import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { product } from "../../data/site";
import { useModal } from "../../context/ModalContext";

export default function ProductsOverview() {
  const { openBooking } = useModal();

  return (
    <section className="product-overview section" id="overview">
      <div className="container">
        <SectionHeading
          eyebrow="Product overview"
          title={
            <>
              A working vehicle, <em>reconsidered.</em>
            </>
          }
          copy={product.intro}
          className="product-overview__heading"
        />

        <div className="product-overview__grid">
          <div className="product-overview__main" data-reveal>
            <p>
              The E-Loader is the focus of MECHNIDO's electric cargo direction. Its design language is intentionally
              calm and functional: a clear cab, a generous utility zone and a visual identity built around
              visibility and purpose.
            </p>
            <p>
              This page is a living product presentation. As official specifications, homologation details and
              pricing are confirmed by MECHNIDO, they can be published here without redesigning the experience.
            </p>
            <div className="product-overview__actions">
              <button type="button" className="btn btn--primary btn--md" onClick={() => openBooking("MECHNIDO E-Loader")}>
                <span className="btn__label">Register interest</span>
                <span className="btn__icon">
                  <Icon name="arrowUpRight" size={16} />
                </span>
              </button>
              <a className="btn btn--outline btn--md" href="#specifications">
                <span className="btn__label">View specification docket</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={16} />
                </span>
              </a>
            </div>
          </div>

          <div className="product-overview__facts" data-reveal>
            <div>
              <span className="mono-label">MODEL</span>
              <strong>E-LOADER</strong>
            </div>
            <div>
              <span className="mono-label">VEHICLE TYPE</span>
              <strong>Electric cargo platform</strong>
            </div>
            <div>
              <span className="mono-label">COLOUR VARIANTS</span>
              <strong>05 catalogue colours</strong>
            </div>
            <div>
              <span className="mono-label">PRODUCT STATUS</span>
              <strong>Specification pending</strong>
            </div>
            <p>{product.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
