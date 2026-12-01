import Modal from "./Modal";
import EnquiryForm from "./EnquiryForm";
import { useModal } from "../context/ModalContext";

export default function BookModal() {
  const { activeModal, presetProduct, closeModal } = useModal();
  return (
    <Modal
      open={activeModal === "booking"}
      onClose={closeModal}
      eyebrow="E-Loader · Booking"
      title={<>Book your <em>E-Loader.</em></>}
      className="modal--booking"
    >
      <EnquiryForm type="booking" presetProduct={presetProduct} onClose={closeModal} />
    </Modal>
  );
}
