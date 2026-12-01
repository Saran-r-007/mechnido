import { useState } from "react";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import Icon from "../components/Icon";
import VehicleStage from "../components/VehicleStage";
import SectionHeading from "../components/SectionHeading";
import VideoGallery from "../components/VideoGallery";
import ProductSectionNav from "../components/ProductSectionNav";
import ProductsOverview from "../sections/products/ProductsOverview";
import Product3D from "../sections/products/Product3D";
import ProductTurntable from "../sections/products/ProductTurntable";
import ProductDetails from "../sections/products/ProductDetails";
import ProductSpecs from "../sections/products/ProductSpecs";
import ProductReferences from "../sections/products/ProductReferences";
import TechnicalCatalogue from "../sections/products/TechnicalCatalogue";
import HomeContactCta from "../sections/home/HomeContactCta";
import { colourOptions, product } from "../data/site";
import { useModal } from "../context/ModalContext";
import { usePageMeta } from "../hooks/usePageMeta";

const productSections = [
  { id: "overview", label: "Overview" },
  { id: "interactive", label: "Interactive stage" },
  { id: "colours", label: "Colour variants" },
  { id: "turntable", label: "Studio view" },
  { id: "films", label: "Film room" },
  { id: "details", label: "Manufacturing" },
  { id: "specifications", label: "Specifications" },
  { id: "references", label: "References" },
  { id: "technical-catalogue", label: "Technical catalogue" },
];

export default function Products() {
  const [colourId, setColourId] = useState(colourOptions[0].id);
  const colour = colourOptions.find((entry) => entry.id === colourId) || colourOptions[0];
  const { openBooking, openContact } = useModal();

  usePageMeta({
    title: "MECHNIDO E-Loader",
    description:
      "Explore the MECHNIDO E-Loader electric cargo platform: interactive stage, studio view, catalogue colour variants, design intent and specification status.",
    path: "/products",
  });

  return (
    <div className="page page--products">
      <PageHero
        eyebrow="MECHNIDO E-Loader"
        title={
          <>
            E-Loader<span className="title-dot">.</span>
            <br />
            Built for the <em>workday.</em>
          </>
        }
        lede="A quiet, electric cargo platform being shaped around the realities of everyday utility. This is a living presentation of the vehicle, the catalogue colour variants and the questions still to be answered."
        actions={
          <>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => openBooking("MECHNIDO E-Loader")}
            >
              <span className="btn__label">Book Now</span>
              <span className="btn__icon">
                <Icon name="arrowUpRight" size={17} />
              </span>
            </button>
            <button type="button" className="btn btn--ghost btn--lg" onClick={openContact}>
              <span className="btn__label">Contact Us for Pricing</span>
              <span className="btn__icon">
                <Icon name="mail" size={16} />
              </span>
            </button>
          </>
        }
        meta={[
          { label: "MODEL", value: "E-LOADER" },
          { label: "TYPE", value: "Electric cargo platform" },
          { label: "COLOURS", value: "05 catalogue variants" },
          { label: "STATUS", value: "Specification pending" },
        ]}
        variant="products"
      >
        <div className="product-hero-visual" data-reveal>
          <VehicleStage
            src={colour.image}
            alt={`MECHNIDO E-Loader in ${colour.name}`}
            mode="hero"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>{colour.name}</span>
            <span className="mono-label">E-LOADER CATALOGUE / GENUINE VISUAL</span>
          </div>
        </div>
      </PageHero>

      <ProductSectionNav items={productSections} />

      <ProductsOverview />
      <Product3D colour={colour} colourId={colourId} onColourChange={setColourId} />
      <ProductTurntable colour={colour} />
      <section className="product-films section" id="films">
        <div className="container">
          <SectionHeading
            eyebrow="Film room"
            tone="light"
            title={
              <>
                The E-Loader, <em>in motion.</em>
              </>
            }
            copy="The cinematic direction for the E-Loader is being developed as a series of AI-generated films. Final MP4 assets will be published here once generated and approved."
            className="product-films__heading"
          />
          <VideoGallery compact />
        </div>
      </section>
      <ProductDetails />
      <ProductSpecs />
      <ProductReferences />
      <TechnicalCatalogue />
      <HomeContactCta />
    </div>
  );
}
