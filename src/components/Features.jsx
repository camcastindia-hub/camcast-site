import { useState } from "react";

export default function Features() {
  const [selectedService, setSelectedService] = useState(null);

  const items = [
    {
      id: 1,
      title: "Consultancy-Based CCTV Service Provider",
      shortTitle: "CCTV Consultancy",
      desc: "Expert-led CCTV consultancy for crystal-clear security planning. CamCast provides end-to-end CCTV consulting for homes, shops, apartments, offices, and industrial facilities. Instead of pushing unnecessary hardware, we first understand your security risks and then design the right camera layout, storage plan, and network structure.",
      details: [
        {
          h: "What's Included",
          points: [
            "Site survey & vulnerability analysis",
            "Custom camera placement design",
            "Brand-neutral hardware recommendations",
            "Storage & network planning",
            "Installation guidance for your technicians",
            "Configuration, optimization & user training",
          ],
        },
        {
          h: "Why Choose Us",
          points: [
            "✔ Transparent consultancy",
            "✔ Cost-effective planning",
            "✔ Scalable & future-ready designs",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path
            fillRule="evenodd"
            d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z"
            clipRule="evenodd"
          />
          <path d="M5.082 14.254a8.287 8.287 0 00-1.308 5.135 9.687 9.687 0 01-1.764-.44l-.115-.04a.563.563 0 01-.373-.487l-.01-.121a3.75 3.75 0 013.57-4.047zM20.226 19.389a8.287 8.287 0 00-1.308-5.135 3.75 3.75 0 013.57 4.047l-.01.121a.563.563 0 01-.373.486l-.115.04c-.567.2-1.156.349-1.764.441z" />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "AMC Plans — Starting at ₹280 Per Camera",
      shortTitle: "AMC Plans",
      desc: "Keep your CCTV system healthy all year at an affordable cost. Our AMC (Annual Maintenance Contract) ensures smooth performance and long lifespan for your surveillance setup.",
      details: [
        {
          h: "What's Included",
          points: [
            "Complete camera & IP lens cleaning",
            "Connector replacement (end of year)",
            "DVR/NVR health check",
            "Network & power inspection",
            "Cabling damage inspection",
            "Motion detection & alert optimization",
          ],
        },
        {
          h: "Benefits",
          points: [
            "✔ Clear image quality",
            "✔ Minimum downtime",
            "✔ Increased camera lifespan",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 014.653-2.52.75.75 0 00-.65-1.352 56.129 56.129 0 00-4.78 2.589 1.858 1.858 0 00-.859 1.228 49.803 49.803 0 00-4.634-1.527.75.75 0 01-.231-1.337A60.653 60.653 0 0111.7 2.805z" />
          <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.877 47.877 0 00-8.104-4.342.75.75 0 01-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 016 13.18v1.27a1.5 1.5 0 00-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.661a6.729 6.729 0 00.551-1.608 1.5 1.5 0 00.14-2.67v-.645a48.549 48.549 0 013.44 1.668 2.25 2.25 0 002.12 0z" />
          <path d="M4.462 19.462c.42-.419.753-.89 1-1.394.453.213.902.434 1.347.661a6.743 6.743 0 01-1.286 1.794.75.75 0 11-1.06-1.06z" />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "CCTV Buy-Back Program",
      shortTitle: "Buy-Back Program",
      desc: "Upgrade old cameras with zero waste. CamCast offers a fair and fast buy-back program for outdated or non-working CCTV equipment.",
      details: [
        {
          h: "What We Offer",
          points: [
            "Old camera evaluation",
            "Best-value buy-back price",
            "Upgrade planning",
            "Hassle-free collection",
            "Safe and certified disposal",
          ],
        },
        {
          h: "Perfect for",
          points: [
            "Homes, shops, apartments, offices upgrading to IP cameras or cloud-based systems.",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path
            fillRule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM9 7.5A.75.75 0 009 9h1.5c.98 0 1.813.626 2.122 1.5H9a.75.75 0 000 1.5h3.622A2.251 2.251 0 0110.5 13.5H9a.75.75 0 000 1.5h1.5v1.5a.75.75 0 001.5 0V15h1.5a.75.75 0 000-1.5H12v-1.5h1.5a.75.75 0 000-1.5H12V9h1.5a.75.75 0 000-1.5h-3a.75.75 0 00-.75.75V9H9V7.5z"
            clipRule="evenodd"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "CamCast Audit Plan — ₹449 Per Camera",
      shortTitle: "System Audit",
      desc: "A detailed technical audit to identify blind spots and failures. Our technicians perform a deep inspection of your existing CCTV system to ensure everything works as expected.",
      details: [
        {
          h: "What's Covered",
          points: [
            "Camera angle & clarity assessment",
            "Playback and recording verification",
            "Storage & retention period check",
            "Motion detection accuracy",
            "Night-vision quality test",
            "Network bandwidth & load analysis",
            "Security and vulnerability scan",
          ],
        },
        {
          h: "Output",
          points: ["✔ Full audit report + improvement recommendations"],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path
            fillRule="evenodd"
            d="M2.25 6a3 3 0 013-3h13.5a3 3 0 013 3v12a3 3 0 01-3 3H5.25a3 3 0 01-3-3V6zm3.97.97a.75.75 0 011.06 0l2.25 2.25a.75.75 0 010 1.06l-2.25 2.25a.75.75 0 01-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 010-1.06zm4.28 4.28a.75.75 0 000 1.5h5.25a.75.75 0 000-1.5H10.5z"
            clipRule="evenodd"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "RMO — Remote Monitoring Outsourcing (24×7)",
      shortTitle: "24×7 Monitoring",
      desc: "Your CCTV system gets a dedicated monitoring team — round the clock. CamCast RMO offers real-time surveillance monitoring from our control room.",
      details: [
        {
          h: "What's Included",
          points: [
            "24×7 live monitoring by trained operators",
            "Instant alert handling",
            "Incident detection & classification",
            "Daily activity reports",
            "Weekly & monthly log summaries",
            "Emergency escalation to owner/security",
            "Complete event documentation",
          ],
        },
        {
          h: "Benefits",
          points: [
            "✔ Human-backed monitoring",
            "✔ Faster incident response",
            "✔ Reduced theft & vandalism",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
          <path
            fillRule="evenodd"
            d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z"
            clipRule="evenodd"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Cloud CCTV Solutions",
      shortTitle: "Cloud CCTV",
      desc: "View, manage, and store your footage securely in the cloud. We help you migrate from old DVR/NVRs to modern, decentralized cloud storage systems.",
      details: [
        {
          h: "Features",
          points: [
            "Bank-grade encryption",
            "Multi-location monitoring",
            "Smart alerts & notifications",
            "No DVR/NVR dependency",
            "Hybrid storage models",
          ],
        },
        {
          h: "Benefits",
          points: [
            "✔ 24/7 availability",
            "✔ Data safe even if DVR is stolen",
            "✔ Easy access on mobile",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path d="M4.5 3.75a3 3 0 00-3 3v.75h21v-.75a3 3 0 00-3-3h-15z" />
          <path
            fillRule="evenodd"
            d="M22.5 9.75h-21v7.5a3 3 0 003 3h15a3 3 0 003-3v-7.5zm-18 3.75a.75.75 0 01.75-.75h6a.75.75 0 010 1.5h-6a.75.75 0 01-.75-.75zm.75 2.25a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3z"
            clipRule="evenodd"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 7,
      title: "Solar-Powered CCTV Systems",
      shortTitle: "Solar CCTV",
      desc: "Zero electricity bills. Zero wiring. Perfect for remote locations.",
      details: [
        {
          h: "Features",
          points: [
            "Off-grid solar power",
            "Long-lasting battery backup",
            "4G/5G remote viewing",
            "Weatherproof IP66/IP67 cameras",
          ],
        },
        {
          h: "Ideal for",
          points: ["farms, open lands, construction sites, and parking areas"],
        },
        {
          h: "Benefits",
          points: [
            "✔ Fully independent system",
            "✔ Ideal for rural & outdoor surveillance",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 8,
      title: "Customized CCTV Rental Plan",
      shortTitle: "Rental Plan",
      desc: "At CamCastIndia, we understand that every business and property has unique security needs. That's why we offer customized CCTV rental plans tailored to your exact requirements — giving you flexibility, affordability, and peace of mind.",
      details: [
        {
          h: "Why Choose Our Rental Plan?",
          points: [
            "Flexible Duration: Rent cameras for as short as a month or for long-term security coverage.",
            "Tailored Equipment: Choose the type and number of cameras, including bullet, dome, or PTZ cameras, based on your premises.",
            "No Upfront Burden: Avoid heavy investment in CCTV systems; pay only for what you use.",
            "Full-Service Support: Installation, maintenance, and 24/7 remote monitoring are included in the plan.",
            "Upgradable Anytime: Scale your system up or down based on changing needs.",
          ],
        },
        {
          h: "How It Works",
          points: [
            "Assessment: Our security experts visit your site to understand your needs.",
            "Plan Proposal: Get a customized rental quote based on the number of cameras, storage, and monitoring requirements.",
            "Installation: We install cameras, DVR/NVR, and network setup at your location.",
            "24/7 Monitoring & Support: Our team ensures your premises are monitored continuously.",
            "Return or Extend: At the end of the rental period, you can return, upgrade, or extend your system hassle-free.",
          ],
        },
        {
          h: "Benefits",
          points: [
            "✔ Affordable security without large capital expenses.",
            "✔ Professional-grade CCTV equipment maintained by experts.",
            "✔ Quick deployment for short-term or emergency security needs.",
            "✔ Peace of mind with round-the-clock monitoring and support.",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path
            fillRule="evenodd"
            d="M12 1.5a.75.75 0 01.75.75V4.5a.75.75 0 01-1.5 0V2.25A.75.75 0 0112 1.5zM5.636 4.136a.75.75 0 011.06 0l1.592 1.591a.75.75 0 01-1.061 1.06l-1.591-1.59a.75.75 0 010-1.061zm12.728 0a.75.75 0 010 1.06l-1.591 1.592a.75.75 0 01-1.06-1.061l1.59-1.591a.75.75 0 011.061 0zm-6.816 4.496a.75.75 0 01.562.65l1.5 9a.75.75 0 01-1.478.246L10.632 12h-1.264L7.868 19.078a.75.75 0 01-1.478-.246l1.5-9a.75.75 0 01.562-.65A41.869 41.869 0 0112 8.25c1.856 0 3.683.118 5.448.382zM19.5 13.5a.75.75 0 00-1.5 0v2.25a.75.75 0 001.5 0V13.5z"
            clipRule="evenodd"
          />
          <path d="M3.75 15.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-1.5 0V15a.75.75 0 00.75.75zm0 2.25a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5zM19.5 18a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5zM7.5 15a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z" />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 9,
      title: "Smart Home Integration",
      shortTitle: "Smart Home",
      desc: "Make your home smarter, safer, and more convenient with CamCastIndia's Smart Home Integration solutions. We bring advanced technology to your fingertips, allowing you to control, monitor, and secure your home seamlessly — all from one central platform.",
      details: [
        {
          h: "Why Choose CamCastIndia Smart Home Integration?",
          points: [
            "Centralized Control: Manage lighting, security cameras, alarms, and appliances from a single app.",
            "Enhanced Security: Integrate CCTV, smart locks, motion sensors, and doorbells for 24/7 monitoring.",
            "Energy Efficiency: Automate lights, air conditioning, and appliances to save energy and reduce bills.",
            "Remote Access: Control your home from anywhere using your smartphone or tablet.",
            "Custom Automation: Set schedules, triggers, and scenarios to match your lifestyle.",
          ],
        },
        {
          h: "Our Services Include",
          points: [
            "Smart Lighting & Appliances: Automated lights, fans, curtains, and home electronics.",
            "Home Security Systems: CCTV, alarms, motion sensors, and access control.",
            "Climate Control: Smart ACs, thermostats, and environmental sensors.",
            "Voice & App Integration: Compatible with Alexa, Google Assistant, and mobile apps.",
            "Customized Solutions: Tailored automation plans to suit your home, preferences, and budget.",
          ],
        },
        {
          h: "Benefits",
          points: [
            "✔ Convenience: Control everything at the touch of a button.",
            "✔ Safety: Real-time alerts and monitoring for complete peace of mind.",
            "✔ Energy Savings: Automate usage and reduce electricity bills.",
            "✔ Lifestyle Upgrade: Smart homes designed to simplify and enhance daily living.",
          ],
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 text-sky-500">
          <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
          <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <section id="services" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              Our Professional Services
            </h2>
            <p className="mt-3 text-slate-600">
              We offer specialized solutions beyond standard installation to
              ensure comprehensive, future-ready security.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((f) => (
              <div
                key={f.id}
                onClick={() => setSelectedService(f)}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-sky-300 transition-all cursor-pointer group">
                <div className="flex flex-col items-center justify-center text-center gap-4">
                  <div className="text-sky-500 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {f.shortTitle}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6">
                <path
                  fillRule="evenodd"
                  d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className="relative h-64 w-full overflow-hidden rounded-t-3xl bg-slate-900">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-4 text-white">
                  {selectedService.icon}
                  <h2 className="text-3xl font-bold">
                    {selectedService.title}
                  </h2>
                </div>
              </div>
            </div>
            <div className="p-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                {selectedService.desc}
              </p>
              <div className="mt-8 space-y-6">
                {selectedService.details.map((d, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-50 p-6">
                    <h4 className="text-xl font-semibold text-slate-900 mb-4">
                      {d.h}
                    </h4>
                    <ul className="space-y-3">
                      {d.points.map((p, pidx) => (
                        <li
                          key={pidx}
                          className="flex items-start gap-3 text-slate-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-6 w-6 flex-shrink-0 text-sky-500 mt-0.5">
                            <path
                              fillRule="evenodd"
                              d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  href="https://wa.me/917200751205"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-sky-500 px-8 py-4 text-white font-semibold hover:bg-sky-600 inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  Contact Us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
