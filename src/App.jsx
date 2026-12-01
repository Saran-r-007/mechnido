import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import ScrollManager from "./components/ScrollManager";
import FloatingActions from "./components/FloatingActions";
import ContactModal from "./components/ContactModal";
import BookModal from "./components/BookModal";
import LegalModal from "./components/LegalModal";
import ErrorBoundary from "./components/ErrorBoundary";
import { ModalProvider } from "./context/ModalContext";
import { useSiteAnimations } from "./hooks/useSiteAnimations";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";

export default function App() {
  const location = useLocation();
  useSiteAnimations(location.pathname);

  return (
    <ModalProvider>
      <Preloader />
      <ScrollProgress />
      <ScrollManager />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="site-main" key={location.pathname}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingActions />
      <ContactModal />
      <BookModal />
      <LegalModal />
    </ModalProvider>
  );
}
