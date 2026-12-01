import Modal from "./Modal";
import { useModal } from "../context/ModalContext";

const legalContent = {
  privacy: {
    eyebrow: "MECHNIDO Legal",
    title: "Privacy Policy",
    content: `MECHNIDO respects your privacy and is committed to protecting your personal data. This privacy policy informs you how we look after your personal data when you visit our website and tells you about your privacy rights and how the law protects you.\n\n1. Information We Collect: We may collect, use, store and transfer different kinds of personal data about you including identity data, contact data, technical data and usage data when you submit enquiries or book test rides.\n\n2. How We Use Your Information: We use your data only to respond to enquiries, process E-Loader test ride bookings, improve our vehicle offerings, and comply with legal obligations.\n\n3. Data Security: We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way.\n\n4. Contact Us: For any privacy-related queries, please contact us at info@mechnido.com.`,
  },
  disclaimer: {
    eyebrow: "MECHNIDO Legal",
    title: "Legal Disclaimer",
    content: `The information contained on this website is for general information purposes only. MECHNIDO assumes no responsibility for errors or omissions in the contents of the service.\n\n1. Product Specifications: Vehicle visuals, color variants, dimensions, battery range, payload capacity, and technical specifications shown on this website are drawn from MECHNIDO's official E-Loader catalogue and engineering documents. Final production specifications, homologation details, and pricing are subject to confirmation by Mechnido.\n\n2. External Links: This website may contain links to external websites that are not provided or maintained by or in any way affiliated with MECHNIDO. Please note that MECHNIDO does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.`,
  },
  terms: {
    eyebrow: "MECHNIDO Legal",
    title: "Terms & Conditions",
    content: `Welcome to MECHNIDO. By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.\n\n1. Intellectual Property: All content included on this site, such as text, graphics, logos, button icons, images, audio clips, video clips, digital downloads, and data compilations is the property of MECHNIDO or its content suppliers and protected by international copyright laws.\n\n2. Vehicle Enquiries & Bookings: Test ride bookings and product enquiries submitted through this platform represent expressions of interest. Final vehicle availability, delivery terms, and sales agreements are subject to formal confirmation by MECHNIDO corporate offices in Coimbatore, India.\n\n3. Governing Law: These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Coimbatore, Tamil Nadu.`,
  },
};

export default function LegalModal() {
  const { activeModal, legalType, closeModal } = useModal();
  const info = legalContent[legalType] || legalContent.privacy;

  return (
    <Modal
      open={activeModal === "legal"}
      onClose={closeModal}
      eyebrow={info.eyebrow}
      title={info.title}
    >
      <div className="legal-modal-content">
        {info.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </Modal>
  );
}
