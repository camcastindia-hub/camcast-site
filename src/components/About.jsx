export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight text-center">
            About CamCastindia
          </h2>
          <div className="mt-8 space-y-6 text-slate-700">
            <p>
              CamCast is a professional CCTV{" "}
              <strong>consultancy and system integration company</strong> that
              helps businesses and homeowners design, implement, and maintain
              effective video surveillance systems.
            </p>
            <p>
              Unlike regular installers, we focus on{" "}
              <strong>consulting first</strong> — analyzing your site,
              understanding your security risks, and recommending the right mix
              of cameras, storage, and network setup.
            </p>
            <p>
              Our mission is to make surveillance simple, reliable, and scalable
              — so you get complete visibility without overspending.
            </p>
          </div>
          <div className="mt-10">
            <h3 className="text-xl font-semibold text-slate-900">
              Our Approach
            </h3>
            <ul className="mt-4 space-y-4 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 h-5 w-5 text-sky-500 font-bold">
                  1.
                </span>
                <div>
                  <span className="font-medium text-slate-900">
                    Site Analysis
                  </span>{" "}
                  – We visit your location or study floor plans to assess
                  coverage areas, lighting, and entry points.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 h-5 w-5 text-sky-500 font-bold">
                  2.
                </span>
                <div>
                  <span className="font-medium text-slate-900">
                    System Design
                  </span>{" "}
                  – Based on your security goals and budget, we create a custom
                  camera layout with storage and network planning.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 h-5 w-5 text-sky-500 font-bold">
                  3.
                </span>
                <div>
                  <span className="font-medium text-slate-900">
                    Vendor-Neutral Consulting
                  </span>{" "}
                  – We suggest the best hardware suited to your needs.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 h-5 w-5 text-sky-500 font-bold">
                  4.
                </span>
                <div>
                  <span className="font-medium text-slate-900">
                    Implementation Support
                  </span>{" "}
                  – We guide your technicians or partner installers through
                  setup and configuration.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 h-5 w-5 text-sky-500 font-bold">
                  5.
                </span>
                <div>
                  <span className="font-medium text-slate-900">
                    Training & Maintenance
                  </span>{" "}
                  – We train your staff, monitor system health remotely, and
                  offer annual maintenance contracts (AMC).
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
