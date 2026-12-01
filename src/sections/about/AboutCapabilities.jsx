import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { company } from "../../data/site";
import { asset } from "../../utils/asset";

const blocks = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    title: "Precision, from design to fabrication.",
    copy: [
      "Mechnido provides complete solutions for precision components and tools for manufacturers and the mould-making industry.",
      "The company's public profile describes a team of engineers working in the design and fabrication of automotive parts and special-purpose machines — a practical engineering base that informs its approach to electric mobility.",
    ],
    points: [
      "Precision components and tooling",
      "Mould-making industry solutions",
      "Automotive part design and fabrication",
      "Special-purpose machine development",
    ],
    image: "images/vehicle/cap-manufacturing.webp",
    note: "Facility equipment lists, production capacity and additional certifications require company confirmation.",
  },
  {
    id: "technology",
    label: "Technology & innovation",
    title: "Engineering for a cleaner way forward.",
    copy: [
      "MECHNIDO describes a team of skilled engineers, designers and visionaries developing cutting-edge electric vehicles that prioritise reliability and customer satisfaction.",
      "Innovation at MECHNIDO is not a standalone department. It connects vehicle development, manufacturing know-how and a learning ecosystem designed to build practical capability.",
    ],
    points: [
      "Electric vehicle development",
      "Design and engineering collaboration",
      "Reliability-led product thinking",
      "Seed edu-tech learning platform",
    ],
    image: "images/vehicle/cap-technology.webp",
    note: "Powertrain, battery and vehicle specifications for the E-Loader are awaiting official publication.",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    title: "Rooted in Coimbatore.",
    copy: [
      "MECHNIDO's registered office and R&D address is in Ranga Layout II, Nallampalyam, Ganapathy, Coimbatore, Tamil Nadu.",
      "The location places the company within one of South India's strongest engineering and manufacturing ecosystems — a practical base for design, fabrication and collaboration.",
    ],
    points: [
      "Registered office in Coimbatore",
      "R&D address in Ganapathy",
      "Access to Tamil Nadu's engineering base",
      "Direct contact with the founding team",
    ],
    image: "images/gallery-coimbatore.svg",
    note: "Facility size, equipment and site photography are pending approval from Mechnido.",
  },
];

export default function AboutCapabilities() {
  return (
    <section className="about-capabilities section">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities & infrastructure"
          title={
            <>
              More than one way to <em>make.</em>
            </>
          }
          copy="A closer look at the manufacturing, technology and infrastructure that support MECHNIDO's work."
          className="about-capabilities__heading"
        />

        <div className="about-capabilities__stack">
          {blocks.map((block) => (
            <article className="capability-block" id={block.id} key={block.id} data-reveal>
              <div className="capability-block__media" data-parallax-scope>
                <img src={asset(block.image)} alt="" loading="lazy" data-parallax="8" />
                <span className="capability-block__label">{block.label}</span>
              </div>
              <div className="capability-block__copy">
                <span className="eyebrow">{block.label}</span>
                <h3>{block.title}</h3>
                {block.copy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ul>
                  {block.points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={15} />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="capability-block__note">{block.note}</p>
                {block.id === "infrastructure" ? (
                  <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="text-link">
                    Open the location
                    <Icon name="arrowUpRight" size={16} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
