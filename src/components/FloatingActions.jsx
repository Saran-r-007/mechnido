import Icon from "./Icon";
import { whatsappLink, mailtoLink } from "../data/site";

export default function FloatingActions() {
  return (
    <aside className="floating-actions" aria-label="Quick contact">
      <a
        className="floating-action floating-action--whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span className="floating-action__icon">
          <Icon name="whatsapp" size={23} />
        </span>
      </a>
      <a className="floating-action floating-action--email" href={mailtoLink()} aria-label="Email MECHNIDO">
        <span className="floating-action__icon">
          <Icon name="mail" size={21} />
        </span>
      </a>
    </aside>
  );
}
