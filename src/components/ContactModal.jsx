import Modal from "./Modal";
import EnquiryForm from "./EnquiryForm";
import { useModal } from "../context/ModalContext";

export default function ContactModal() {
  const { activeModal, closeModal } = useModal();
  return (
    <Modal
      open={activeModal === "contact"}
      onClose={closeModal}
      eyebrow="Contact"
      title={<>Let's <em>talk.</em></>}
      className="modal--contact"
    >
      <EnquiryForm type="contact" onClose={closeModal} />
    </Modal>
  );
}
