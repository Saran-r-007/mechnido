import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { useModal } from "../../context/ModalContext";

const detailBlocks = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    title: "Precision Engineering",
    copy: "MECHNIDO's precision manufacturing work spans components, tooling, automotive parts and special-purpose machines.",
    points: ["Precision components", "Mould-making solutions", "Automotive part fabrication", "Special-purpose machines"],
  },
  {
    id: "technology",
    label: "Electric Architecture",
    title: "Sustainable Mobility",
    copy: "A quiet, robust electric cargo platform engineered for reliable last-mile movement and everyday utility.",
    points: ["BLDC Motor (1.5 kW)", "LFP Battery System", "80-120 km range", "1,500 kg payload"],
  },
  {
    id: "seed",
    label: "Seed Ecosystem",
    title: "Learning & Future Skills",
    copy: "Through Seed, its edu-tech platform, MECHNIDO supports courses and events that help learners build practical skills.",
    points: ["Edu-tech platform", "Skill development", "Practical training", "Innovation community"],
  },
];

export default function ProductDetails() {
  const { openContact } = useModal();
  return (
    <section className="product-details section" id="details">
      <div className="container">
        <SectionHeading
          eyebrow="Manufacturing & technology"
          title={
            <>
              Made with more than <em>intent.</em>
            </>
          }
          copy="The E-Loader sits within a wider MECHNIDO system of manufacturing know-how, engineering capability and a learning culture."
          className="product-details__heading"
        />

        <div className="product-details__grid">
          {detailBlocks.map((block) => (
            <article className="detail-block" key={block.id} data-reveal>
              <div className="detail-block__top">
                <span className="mono-label">{block.label}</span>
                <Icon name={block.id === "manufacturing" ? "grid" : block.id === "technology" ? "bolt" : "arrowUpRight"} size={22} />
              </div>
              <h3>{block.title}</h3>
              <p>{block.copy}</p>
              <ul>
                {block.points.map((point) => (
                  <li key={point}>
                    <span />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="product-details__note" data-reveal>
          <span className="mono-label">IMPORTANT</span>
          <p>
            The points above describe MECHNIDO's published company capabilities. They do not confirm specific
            E-Loader features or technical figures. Final product specifications are awaiting company approval.
          </p>
          <button type="button" className="text-link" onClick={openContact}>
            Ask the team for the latest information
            <Icon name="arrowUpRight" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
