import React from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/917878736798?text=Hi%20Maximum%20Pixel%2C%20I%27d%20like%20to%20discuss%20a%20video%20shoot%20or%20reel%20edit.";

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Maximum Pixel on WhatsApp"
      className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#0A1936] hover:bg-[#102652] text-[#F7F7FA] border border-[#F58C1F] rounded-full shadow-lg transition-colors"
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <MessageCircle className="w-4 h-4 text-[#F58C1F]" aria-hidden="true" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
        WhatsApp
      </span>
    </a>
  );
};
