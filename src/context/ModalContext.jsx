import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);
  const [presetProduct, setPresetProduct] = useState("");
  const [legalType, setLegalType] = useState("privacy");

  const openContact = useCallback(() => {
    setPresetProduct("");
    setActiveModal("contact");
  }, []);

  const openBooking = useCallback((product = "") => {
    setPresetProduct(product);
    setActiveModal("booking");
  }, []);

  const openLegal = useCallback((type = "privacy") => {
    setLegalType(type);
    setActiveModal("legal");
  }, []);

  const closeModal = useCallback(() => setActiveModal(null), []);

  const value = useMemo(
    () => ({ activeModal, presetProduct, legalType, openContact, openBooking, openLegal, closeModal }),
    [activeModal, presetProduct, legalType, openContact, openBooking, openLegal, closeModal]
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside ModalProvider");
  return context;
}
