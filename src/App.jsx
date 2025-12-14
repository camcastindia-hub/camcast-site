import { useState } from "react";
import SiteNav from "./components/SiteNav";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Calculator from "./components/Calculator";
import Footer from "./components/Footer";
import ConsultancyFormModal from "./components/ConsultancyFormModal";
import CareerFormModal from "./components/CareerFormModal";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCareerModalOpen, setIsCareerModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteNav setIsCareerModalOpen={setIsCareerModalOpen} />
      <Hero setIsModalOpen={setIsModalOpen} />
      <About />
      <Features />
      <Calculator setIsModalOpen={setIsModalOpen} />
      <Footer setIsCareerModalOpen={setIsCareerModalOpen} />
      <WhatsAppButton />
      {isModalOpen && (
        <ConsultancyFormModal onClose={() => setIsModalOpen(false)} />
      )}
      {isCareerModalOpen && (
        <CareerFormModal
          isOpen={isCareerModalOpen}
          onClose={() => setIsCareerModalOpen(false)}
        />
      )}
    </div>
  );
}
