import { useState, useMemo } from "react";

function LabeledInput({ label, value, onChange, min, max }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-slate-600">{label}</span>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
    </label>
  );
}

function LabeledSelect({ label, value, onChange, options }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Row({ label, value, highlight = false }) {
  return (
    <div
      className={
        "flex items-center justify-between rounded-xl " +
        (highlight ? "bg-slate-50" : "bg-white") +
        " p-3 ring-1 ring-slate-200"
      }>
      <span className="text-sm text-slate-600">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default function Calculator({ setIsModalOpen }) {
  const [cameras, setCameras] = useState(4);
  const [resolution, setResolution] = useState("1080p");
  const [fps, setFps] = useState(15);
  const [hoursPerDay, setHoursPerDay] = useState(24);
  const [days, setDays] = useState(30);
  const [pricePerTB, setPricePerTB] = useState(540);
  const bitrateMapMbps = { "720p": 0.8, "1080p": 1.5, "4MP": 3.0, "4K": 8.0 };
  const bitrate = bitrateMapMbps[resolution] ?? 1.5;
  const calc = useMemo(() => {
    const fpsFactor = fps / 15;
    const mbps = bitrate * fpsFactor;
    const mbPerHour = (mbps * 3600) / 8;
    const gbPerDayPerCam = (mbPerHour * hoursPerDay) / 1024;
    const gbTotal = gbPerDayPerCam * days * cameras;
    const tbTotal = gbTotal / 1024;
    const monthlyCost = Math.ceil(tbTotal) * pricePerTB;
    const suggested =
      tbTotal <= 0.5 ? "Basic" : tbTotal <= 2 ? "Pro" : "Enterprise";
    return { mbps, gbPerDayPerCam, gbTotal, tbTotal, monthlyCost, suggested };
  }, [bitrate, fps, hoursPerDay, days, cameras, pricePerTB]);

  return (
    <section id="calculator" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Storage & Cost Calculator
          </h2>
          <p className="mt-3 text-slate-600">
            Estimate storage and monthly cost for your setup. Adjust values to
            match your cameras.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <LabeledInput
                label="# of Cameras"
                value={cameras}
                onChange={(v) => setCameras(v)}
                min={1}
                max={128}
              />
              <LabeledSelect
                label="Resolution"
                value={resolution}
                onChange={setResolution}
                options={["720p", "1080p", "4MP", "4K"]}
              />
              <LabeledInput
                label="FPS"
                value={fps}
                onChange={(v) => setFps(v)}
                min={5}
                max={30}
              />
              <LabeledInput
                label="Hours/Day"
                value={hoursPerDay}
                onChange={(v) => setHoursPerDay(v)}
                min={1}
                max={24}
              />
              <LabeledInput
                label="Days of Retention"
                value={days}
                onChange={(v) => setDays(v)}
                min={1}
                max={365}
              />
              <LabeledInput
                label="Price per TB (₹/mo)"
                value={pricePerTB}
                onChange={(v) => setPricePerTB(v)}
                min={100}
                max={10000}
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              * Approximation. Actual storage varies by scene, codec, motion &
              VBR.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="grid gap-3">
              <Row
                label="Bitrate / camera"
                value={calc.mbps.toFixed(2) + " Mbps"}
              />
              <Row
                label="GB per day (per camera)"
                value={calc.gbPerDayPerCam.toFixed(2) + " GB"}
              />
              <Row
                label="Total storage required"
                value={
                  calc.gbTotal.toFixed(1) +
                  " GB (" +
                  calc.tbTotal.toFixed(2) +
                  " TB)"
                }
              />
              <Row
                label="Estimated monthly cost"
                value={"₹" + calc.monthlyCost.toLocaleString()}
                highlight
              />
              <Row label="Suggested plan" value={calc.suggested} />
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="#contact"
                className="rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white">
                Contact Us
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="rounded-xl border border-slate-300 px-4 py-2 font-semibold">
                Book your Consultancy
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
