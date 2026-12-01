import { useRef, useState } from "react";
import Icon from "./Icon";
import Modal from "./Modal";
import { films, mailtoLink } from "../data/site";
import { asset } from "../utils/asset";

export default function VideoGallery({ compact = false }) {
  const trackRef = useRef(null);
  const [selected, setSelected] = useState(films[0]);
  const [open, setOpen] = useState(false);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.72, 620);
    track.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  const openFilm = (film) => {
    setSelected(film);
    setOpen(true);
  };

  return (
    <div className={`film-room ${compact ? "film-room--compact" : ""}`.trim()}>
      <div className="film-room__bar">
        <span className="mono-label">AI FILM PROGRAMME / IN DEVELOPMENT</span>
        <div className="film-room__nav">
          <button type="button" className="round-button" onClick={() => scroll(-1)} aria-label="Previous film">
            <Icon name="arrowRight" size={17} className="rotate-180" />
          </button>
          <button type="button" className="round-button" onClick={() => scroll(1)} aria-label="Next film">
            <Icon name="arrowRight" size={17} />
          </button>
        </div>
      </div>

      <div className="film-room__track" ref={trackRef}>
        {films.map((film) => (
          <button type="button" className="film-card" key={film.id} onClick={() => openFilm(film)}>
            <div className="film-card__media">
              <img src={asset(film.poster)} alt={`${film.title} — film poster concept`} loading="lazy" />
              <span className="film-card__status">In production</span>
              <span className="film-card__play">
                <Icon name="play" size={18} />
              </span>
              <span className="film-card__duration">{film.duration}</span>
            </div>
            <div className="film-card__body">
              <span className="mono-label">{film.category}</span>
              <h3>{film.title}</h3>
            </div>
          </button>
        ))}
      </div>

      <p className="film-room__note">
        Film concepts and prompts are prepared. Final AI-generated MP4 assets are pending production and company
        approval; no film is presented as finished unless it is published here.
      </p>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        eyebrow="MECHNIDO · Film room"
        title={selected.title}
        className="modal--film"
      >
        {selected.src ? (
          <div className="film-player">
            <video controls poster={asset(selected.poster)} preload="metadata">
              <source src={asset(selected.src)} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>
        ) : (
          <div className="film-pending">
            <div className="film-pending__poster">
              <img src={asset(selected.poster)} alt="" />
              <span className="film-pending__badge">In production</span>
            </div>
            <p className="eyebrow">AI film · {selected.category}</p>
            <h3>A cinematic asset is being prepared.</h3>
            <p>{selected.description}</p>
            <p className="film-pending__note">
              The final film has not been generated or published yet. The production prompt is ready for an
              approved AI video tool. No stock footage is used as a substitute.
            </p>
            <div className="film-pending__actions">
              <a
                className="btn btn--primary btn--md"
                href={mailtoLink(
                  "MECHNIDO film programme",
                  "Hello MECHNIDO,\n\nI would like to receive the film programme updates and product films when they are approved.\n\nThank you."
                )}
              >
                <span className="btn__label">Request film updates</span>
                <span className="btn__icon">
                  <Icon name="arrowUpRight" size={17} />
                </span>
              </a>
              <button type="button" className="btn btn--outline btn--md" onClick={() => setOpen(false)}>
                <span className="btn__label">Close</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
