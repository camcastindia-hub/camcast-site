import { useState } from "react";
import logo from "../assets/Tallylogo.png";

export default function SiteNav({ setIsCareerModalOpen }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="CamCast Logo" className="h-14 w-16 rounded-xl" />
          <div className="leading-tight">
            <div className="text-xl font-semibold">CamCastindia</div>
            <div className="text-xs text-slate-500">CCTV & Security</div>
          </div>
        </div>
        <nav className="hidden gap-6 md:flex">
          <a
            href="#home"
            className="text-sm text-slate-600 hover:text-slate-900">
            Home
          </a>
          <a
            href="#about"
            className="text-sm text-slate-600 hover:text-slate-900">
            About
          </a>
          <a
            href="#services"
            className="text-sm text-slate-600 hover:text-slate-900">
            Services
          </a>
          <a
            href="#calculator"
            className="text-sm text-slate-600 hover:text-slate-900">
            Calculator
          </a>
          <button
            onClick={() => setIsCareerModalOpen(true)}
            className="text-sm text-slate-600 hover:text-slate-900">
            Career
          </button>
          <a
            href="#contact"
            className="text-sm text-slate-600 hover:text-slate-900">
            Contact
          </a>
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden rounded-xl border border-slate-300 p-2"
          aria-label="Toggle navigation">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 py-3 grid gap-2">
            {["home", "about", "services", "calculator", "contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-slate-100 capitalize">
                  {item}
                </a>
              )
            )}
            <button
              onClick={() => {
                setIsCareerModalOpen(true);
                setOpen(false);
              }}
              className="rounded-xl px-3 py-2 hover:bg-slate-100 text-left capitalize">
              Career
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
