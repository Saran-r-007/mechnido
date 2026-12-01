import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { asset } from "../../utils/asset";

const services = [
  {
    index: "01",
    title: "Product",
    eyebrow: "Electric mobility",
    copy: "Sustainable electric mobility, shaped around affordability and everyday utility.",
    image: "images/vehicle/e-loader-hero.webp",
    imageAlt: "MECHNIDO E-Loader electric cargo vehicle",
    to: "/products",
    cta: "Explore the E-Loader",
  },
  {
    index: "02",
    title: "Precision",
    eyebrow: "Precision manufacturing",
    copy: "Components, tools and complete solutions for manufacturers and mould-making.",
    image: "images/vehicle/cap-manufacturing.webp",
    imageAlt: "Precision-engineered wheel and fabrication detail",
    to: "/about#manufacturing",
    cta: "See our capabilities",
  },
  {
    index: "03",
    title: "Seed",
    eyebrow: "Learning ecosystem",
    copy: "Courses and events that help learners build practical, future-ready skills.",
    logo: "images/seed-logo.png",
    href: "http://www.mseed.in",
    cta: "Visit Seed",
  },
];

export default function AboutServices() {
  return (
    <section className="about-services section">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Three connected <em>disciplines.</em>
            </>
          }
          copy="MECHNIDO works across electric mobility, precision manufacturing and learning — three disciplines connected by a belief that better engineering can make everyday life cleaner and more capable."
          className="about-services__heading"
        />

        <div className="about-services__grid">
          {services.map((service) => {
            const content = (
              <>
                <div className="about-services__media">
                  {service.logo ? (
                    <img
                      className="about-services__logo"
                      src={asset(service.logo)}
                      alt="Seed — a unit of Mechnido"
                      loading="lazy"
                    />
                  ) : (
                    <img
                      className="about-services__image"
                      src={asset(service.image)}
                      alt={service.imageAlt || ""}
                      loading="lazy"
                    />
                  )}
                  <span className="about-services__index">{service.index}</span>
                </div>
                <div className="about-services__copy">
                  <span className="eyebrow">{service.eyebrow}</span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <span className="about-services__cta">
                    {service.cta}
                    <Icon name="arrowUpRight" size={16} />
                  </span>
                </div>
              </>
            );

            return service.to ? (
              <Link to={service.to} className="about-services__card" key={service.title} data-reveal>
                {content}
              </Link>
            ) : (
              <a
                href={service.href}
                className="about-services__card"
                key={service.title}
                target="_blank"
                rel="noreferrer"
                data-reveal
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
