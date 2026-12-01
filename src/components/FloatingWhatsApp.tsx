import { useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/company';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Contactar via WhatsApp"
          className="w-64 bg-[#071630] text-white border border-[#D6A23A]/40 shadow-2xl shadow-black/45 p-3.5 rounded-[12px]"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#E9A000]">
              Atendimento WhatsApp
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar opções de WhatsApp"
              className="text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-white/75 mt-3 mb-3 leading-relaxed">
            Seleccione uma das nossas linhas directas para iniciar uma conversa com a
            equipa da Sheiza Servers:
          </p>
          <div className="space-y-2">
            {COMPANY_INFO.phones.map((phone, idx) => (
              <a
                key={phone.raw}
                href={getWhatsAppUrl(phone.raw)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2.5 bg-[#020B24] hover:bg-[#0B1933] border border-white/10 hover:border-[#E9A000]/50 transition-colors rounded-[10px] text-sm"
              >
                <div>
                  <span className="block font-medium text-white tabular-nums">
                    {phone.display}
                  </span>
                  <span className="block text-[11px] text-[#D6A23A]">
                    Linha Corporativa {idx + 1}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#E9A000]" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Falar com a Sheiza Servers via WhatsApp"
        aria-expanded={open}
        className="h-11 px-3.5 inline-flex items-center gap-2 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-[11px] tracking-wider uppercase shadow-xl shadow-black/35 border border-[#020B24]/20 rounded-[9px] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
