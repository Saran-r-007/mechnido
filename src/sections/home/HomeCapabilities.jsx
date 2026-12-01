import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { asset } from "../../utils/asset";

const pillars = [
  {
    title: "Manufacturing",
    copy: "Precision components, tools, automotive parts and special-purpose machines — supported by a team that works from design through fabrication.",
    link: "/about#manufacturing",
    image: "images/vehicle/cap-manufacturing.webp",
  },
  {
    title: "Technology & innovation",
    copy: "Electric vehicle development led by engineers, designers and visionaries, with a focus on reliability, efficiency and customer satisfaction.",
    link: "/about#technology",
    image: "images/vehicle/cap-technology.webp",
  },
  {
    title: "Infrastructure",
    copy: "A registered office and R&D base in Ganapathy, Coimbatore — the company's home for engineering, collaboration and future mobility work.",
    link: "/about#infrastructure",
    image: "images/gallery-coimbatore.svg",
  },
];

export default function HomeCapabilities() {
  return (
    <section className="home-capabilities section">
      <div className="container">
        <SectionHeading
          eyebrow="The MECHNIDO system"
          title={
            <>
              Built on <em>substance.</em>
            </>
          }
          copy="Three connected capabilities — manufacturing, technology and infrastructure — give MECHNIDO the range to think beyond a single product."
          className="home-capabilities__heading"
        />

        <div className="home-capabilities__grid">
          {pillars.map((pillar) => (
            <Link
              to={pillar.link}
              key={pillar.title}
              className="capability-card"
              data-reveal
              style={{ "--card-image": `url(${asset(pillar.image)})` }}
            >
              <span className="capability-card__bg" aria-hidden="true" />
              <div className="capability-card__content">
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
                <span className="capability-card__link">
                  Discover <Icon name="arrowUpRight" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="home-capabilities__note" data-reveal>
          <span className="mono-label">A NOTE ON AUTHENTICITY</span>
          <p>
            Vehicle visuals on this site are drawn from MECHNIDO's official E-Loader catalogue. Facility
            photography and additional production assets will be added only when supplied and approved by the
            company.
          </p>
        </div>
      </div>
    </section>
  );
}
