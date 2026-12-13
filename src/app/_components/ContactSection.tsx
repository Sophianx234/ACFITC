"use client";

import { FormEvent, useState } from "react";
import { FaCheck, FaCopy, FaWhatsapp } from "react-icons/fa";

// Add the recipient WhatsApp number with country code (no "+" or spaces), e.g. "233501234567"
const WHATSAPP_NUMBER = "";

const PURPOSES = [
  "Donation / Zakat & Sadaqah",
  "Membership Inquiry",
  "Partnership & Collaboration",
  "Volunteer Opportunity",
  "Request Community / Relief Support",
  "General Inquiry",
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [message, setMessage] = useState("");
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildWhatsAppMessage = () => {
    const lines = [
      "Assalamu Alaikum ACFITC Team,",
      "",
      `My name is ${name.trim()}.`,
      organization.trim() ? `Organization / Community: ${organization.trim()}` : null,
      `I am reaching out regarding: ${purpose}`,
      "",
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      "",
      "Message:",
      message.trim(),
      "",
      "JazakAllahu Khairan.",
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const getWhatsAppUrl = (text: string) => {
    const base = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}`
      : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = buildWhatsAppMessage();
    setPreparedText(text);
    setCopied(false);
    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    await navigator.clipboard.writeText(preparedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 pt-24 px-6 bg-slate-100 text-center">
      <h2 className="text-7xl font-bold mb-4 font-bebas">CONTACT US</h2>
      <p className="text-gray-600 max-w-xl mx-auto mb-10">
        Select your reason for reaching out and fill in your details. Clicking
        send will prepare a ready-to-send WhatsApp message for our team.
      </p>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto space-y-4 text-left"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="p-3 bg-white focus:outline-none focus:border-[#237338] w-full border border-gray-400 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="p-3 bg-white w-full border focus:outline-none focus:border-[#237338] border-gray-400 rounded"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
              Phone / WhatsApp Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+233 ... or +1 ..."
              className="p-3 bg-white w-full border focus:outline-none focus:border-[#237338] border-gray-400 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
              Organization / Community
            </label>
            <input
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Optional"
              className="p-3 bg-white w-full border focus:outline-none focus:border-[#237338] border-gray-400 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
            Purpose / Reason *
          </label>
          <select
            required
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="p-3 bg-white w-full border focus:outline-none focus:border-[#237338] border-gray-400 rounded"
          >
            {PURPOSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
            Message *
          </label>
          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message, inquiry, or how you would like to get involved..."
            rows={6}
            className="w-full bg-white focus:outline-none focus:border-[#237338] p-3 border-gray-400 border rounded"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="bg-[#237338] hover:bg-[#1c5c2d] text-white font-semibold px-7 py-4 rounded flex items-center gap-2 transition cursor-pointer"
          >
            {/* <FaWhatsapp size={20} /> */}
            Send  message
          </button>
        </div>
      </form>

      {/* {preparedText && (
        <div className="max-w-xl mx-auto mt-8 bg-white border border-gray-200 rounded-lg p-5 text-left shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#237338]">
              Prepared WhatsApp Message
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="text-xs px-3 py-1.5 rounded border border-gray-300 hover:bg-gray-100 flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <FaCheck size={12} /> : <FaCopy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={getWhatsAppUrl(preparedText)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded bg-[#237338] text-white hover:bg-[#1c5c2d] flex items-center gap-1.5"
              >
                <FaWhatsapp size={12} />
                Open WhatsApp
              </a>
            </div>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans bg-gray-50 p-3 rounded border border-gray-200">
            {preparedText}
          </pre>
        </div>
      )} */}
    </section>
  );
}
