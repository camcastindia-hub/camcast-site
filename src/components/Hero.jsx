import { useState, useEffect } from "react";

function Badge({ text }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-600/60 bg-slate-800/50 px-3 py-1 text-xs">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5">
        <path d="M9 12.75 11.25 15 15 9.75" />
        <path
          fillRule="evenodd"
          d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 1.5a8.25 8.25 0 100 16.5 8.25 8.25 0 000-16.5Z"
          clipRule="evenodd"
        />
      </svg>
      {text}
    </span>
  );
}

export default function Hero({ setIsModalOpen }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Site images - Replace these URLs with your actual site images
  const siteImages = [
    "https://images.unsplash.com/photo-1595315924368-6f64c3f3a0b8?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1573495627361-d9b87960b12d?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === siteImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [siteImages.length]);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-slate-950">
      {siteImages.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`CCTV installation site ${index + 1}`}
          className={`absolute inset-0 -z-10 h-full w-full object-cover opacity-40 transition-opacity duration-1000 ${
            index === currentImageIndex ? "opacity-40" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/60 via-slate-900/60 to-slate-950/95" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Secure Your World with <span className="text-sky-300">CamCast</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Book your cost less consultancy now
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-2xl bg-sky-400 px-5 py-3 text-slate-950 font-semibold hover:bg-sky-300">
              Book your Consultancy
            </button>
            <a
              href="#calculator"
              className="rounded-2xl border border-slate-500 px-5 py-3 text-white hover:bg-white/10">
              Try Storage Calculator
            </a>
          </div>
          <div className="mt-6 flex items-center gap-6 text-slate-300/90">
            <Badge text="AES-256 Encrypted" />
            <Badge text="24/7 Support" />
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
          <div className="rounded-2xl border border-white/10 bg-black p-3">
            <div className="aspect-video w-full overflow-hidden rounded-xl ring-1 ring-white/20">
              <img
                src="https://images.unsplash.com/photo-1580591895170-263230269fb6?q=80&w=1600&auto=format&fit=crop"
                alt="Monitoring dashboard mock"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 text-center text-sm text-slate-300/90">
              Live monitoring demo (watermarked)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
