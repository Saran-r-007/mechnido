import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { company } from "../../data/site";
import { asset } from "../../utils/asset";

const facts = [
  { value: "2018", label: "Established in Coimbatore" },
  { value: "ISO 9001:2015", label: "Certification mark displayed" },
  { value: "EV +", label: "Mobility and engineering" },
  { value: "IN", label: "Rooted in Tamil Nadu" },
];

export default function HomeIntro() {
  return (
    <section className="home-intro section" id="intro">
      <div className="container">
        <div className="home-intro__top">
          <SectionHeading
            eyebrow="Who we are"
            title={
              <>
                An engineering company with a <em>moving</em> purpose.
              </>
            }
            copy="MECHNIDO was established in 2018 in Coimbatore, Tamil Nadu. We work across electric mobility, precision manufacturing and learning — three disciplines connected by a belief that better engineering can make everyday life cleaner and more capable."
            className="home-intro__heading"
          />
          <img
            className="home-intro__mark"
            src={asset("images/mechnido-logo-transparent.png")}
            alt="MECHNIDO — Driving the World"
            loading="lazy"
          />
        </div>

        <div className="home-intro__body">
          <div className="home-intro__statement" data-reveal>
            <p>
              We are a team of engineers, designers and visionaries developing electric vehicles with a focus on
              reliability and customer satisfaction.
            </p>
            <Link to="/about" className="text-link">
              Read the MECHNIDO story
              <Icon name="arrowUpRight" size={16} />
            </Link>
          </div>

          <div className="home-intro__facts" data-reveal data-delay="0.1">
            {facts.map((fact) => (
              <div key={fact.label} className="fact">
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="home-intro__footnote" data-reveal>
          <span className="mono-label">REGISTERED & R&D ADDRESS</span>
          <p>{company.address}</p>
          <a href={company.mapsUrl} target="_blank" rel="noreferrer">
            View on map <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
