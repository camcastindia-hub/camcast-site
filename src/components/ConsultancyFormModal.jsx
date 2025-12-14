import { useState } from "react";

export default function ConsultancyFormModal({ onClose }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    address: "",
    mailId: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.contactNumber || !formData.mailId) {
      alert("Please fill in your First Name, Contact Number, and Mail ID.");
      return;
    }
    const { firstName, lastName, contactNumber, address, mailId } = formData;
    const message = `*New Consultancy Booking Request*%0A%0A*Name:* ${encodeURIComponent(
      firstName
    )} ${encodeURIComponent(lastName)}%0A*Contact No:* ${encodeURIComponent(
      contactNumber
    )}%0A*Email:* ${encodeURIComponent(
      mailId
    )}%0A*Address:* ${encodeURIComponent(
      address || "Not Provided"
    )}%0A%0A_Please reply to schedule the consultation._`;
    const whatsappUrl = `https://wa.me/917200751205?text=${message}`;
    window.open(whatsappUrl, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-slate-900">
            Book your Consultancy
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6">
              <path
                fillRule="evenodd"
                d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Fill in your details, and we'll send a pre-filled WhatsApp message to
          confirm your booking.
        </p>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name *"
              required
              className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="Contact Number *"
            required
            className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <input
            type="email"
            name="mailId"
            value={formData.mailId}
            onChange={handleChange}
            placeholder="Mail ID *"
            required
            className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address (Optional)"
            rows="2"
            className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"></textarea>
          <button
            type="submit"
            className="rounded-2xl bg-emerald-500 px-5 py-3 text-white font-semibold hover:bg-emerald-600">
            Send Details via WhatsApp
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-500 text-center">
          * Required fields
        </p>
      </div>
    </div>
  );
}
