import SectionHeading from "../../components/SectionHeading";
import { principles } from "../../data/site";

export default function AboutVision() {
  return (
    <section className="about-vision section">
      <div className="container">
        <SectionHeading
          eyebrow="Vision & mission"
          tone="light"
          title={
            <>
              A future we can <em>move toward.</em>
            </>
          }
          className="about-vision__heading"
        />

        <div className="about-vision__grid">
          <article className="vision-card" data-reveal>
            <span className="mono-label">MISSION</span>
            <h3>Make electric mobility better, cleaner and more accessible.</h3>
            <p>
              At Mechnido, our mission is to play a pivotal role in the advancement of the electric vehicle
              industry. We strive to manufacture electric vehicles that meet the highest standards of quality and
              performance while reducing environmental impact.
            </p>
            <p>
              Our aim is to provide eco-friendly transportation solutions that contribute to a cleaner and
              greener future.
            </p>
          </article>
          <article className="vision-card vision-card--accent" data-reveal>
            <span className="mono-label">VISION</span>
            <h3>A future where electric mobility is the mainstream choice.</h3>
            <p>
              Mechnido envisions a future where electric vehicles become the mainstream choice for transportation.
              We aspire to be a key player in shaping this future by continually innovating and manufacturing
              electric vehicles that are efficient, affordable and accessible.
            </p>
            <p>
              Through our dedication and efforts, we aim to contribute to a sustainable and healthier planet.
            </p>
          </article>
        </div>

        <div className="about-principles">
          <div className="about-principles__intro" data-reveal>
            <span className="eyebrow">Our principles</span>
            <h3>How we work is part of what we build.</h3>
          </div>
          <div className="about-principles__grid">
            {principles.map((principle) => (
              <article className="principle" key={principle.title} data-reveal>
                <h4>{principle.title}</h4>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
