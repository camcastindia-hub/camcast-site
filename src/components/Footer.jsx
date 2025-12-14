import logo from "../assets/Tallylogo.png";

export default function Footer({ setIsCareerModalOpen }) {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="CamCast Logo"
              className="h-14 w-auto rounded-xl"
            />
            <div className="leading-tight">
              <div className="text-xl font-semibold">CamCastindia</div>
              <div className="text-xs text-slate-500">CCTV & Security</div>
            </div>
          </div>
          <p className="mt-4 text-sm max-w-xs">
            Expert CCTV consulting, system integration, and support.
          </p>
        </div>
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold text-white">Services</h4>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href="#services" className="hover:text-white">
                CCTV Consultancy
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                AMC Plans
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                CCTV Buy-Back
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                System Audit
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                Cloud CCTV
              </a>
            </li>
          </ul>
        </div>
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold text-white">Quick Links</h4>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href="#about" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#calculator" className="hover:text-white">
                Storage Calculator
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white">
                Contact Info
              </a>
            </li>
            <li>
              <button
                onClick={() => setIsCareerModalOpen(true)}
                className="hover:text-white text-left">
                Career
              </button>
            </li>
            <li>
              <a href="#home" className="hover:text-white cursor-pointer">
                Book a Consultancy
              </a>
            </li>
          </ul>
        </div>
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold text-white">Get in touch</h4>
          <ul className="grid gap-2 text-sm">
            <li className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-400">
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
              </svg>
              <a
                href="mailto:contact@camcastindia.com"
                className="hover:text-white">
                contact@camcastindia.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-400">
                <path
                  fillRule="evenodd"
                  d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                  clipRule="evenodd"
                />
              </svg>
              <a href="tel:+917200751205" className="hover:text-white">
                +91 72007 51205
              </a>
            </li>
            <li className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-400">
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>
                Old No. 6/1, New No. 11/1, Dayalammal Street, Padmanabha Nagar,
                Choolaimedu, Chennai 94
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} CamCastindia. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
