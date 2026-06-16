import { MessageCircle } from "lucide-react";

const WA_NUMBER = "5511993511560";
const WA_MSG = encodeURIComponent("Olá! Vim pelo site da SK Empilhadeiras e gostaria de mais informações.");
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full shadow-lg shadow-green-500/30 px-4 py-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/40 animate-pulse-red group"
      aria-label="Falar no WhatsApp"
      style={{ animation: "none", marginBottom: '155px', marginRight: '7px', paddingBottom: '16px', paddingRight: '25px', paddingTop: '11px' }}
    >
      <MessageCircle size={22} className="shrink-0" />
      <span className="text-sm font-semibold hidden sm:inline whitespace-nowrap">
        Falar com Especialista
      </span>
    </a>
  );
}
