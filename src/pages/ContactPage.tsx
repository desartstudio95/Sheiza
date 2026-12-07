import { useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/company';
import { useRouter } from '../router/RouterContext';

export function ContactPage() {
  const { search } = useRouter();
  const [copiedAddress, setCopiedAddress] = useState(false);

  const params = new URLSearchParams(search);
  const preselectedService = params.get('servico') || undefined;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 3000);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-2xl">
            <div className="w-14 h-0.5 bg-[#E9A000] mb-4" />
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
              Atendimento Corporativo
            </p>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-4">
              Vamos Fortalecer o Seu Negócio?
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              A nossa equipa está disponível para compreender as suas necessidades e
              apresentar soluções empresariais adequadas.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#F5F6F8" />
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F5F6F8] text-[#111827] py-10 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Direct Channels */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#020B24] text-white p-6 sm:p-7 border border-[#D6A23A]/40 rounded-[16px] shadow-lg shadow-black/20">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="w-5 h-5 text-[#E9A000]" />
                  <h2 className="font-display font-bold text-lg tracking-tight">
                    {COMPANY_INFO.legalName}
                  </h2>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-white/60 mb-1">
                        Morada
                      </span>
                      <span className="text-white/90 leading-relaxed">
                        {COMPANY_INFO.address}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-white/60 mb-1">
                        Telefones
                      </span>
                      <div className="space-y-1 tabular-nums">
                        {COMPANY_INFO.phones.map((phone) => (
                          <a
                            key={phone.raw}
                            href={phone.tel}
                            className="block text-white hover:text-[#E9A000] transition-colors font-medium"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-white/60 mb-1">
                        Email Corporativo
                      </span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-white hover:text-[#E9A000] transition-colors font-medium break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <FileText className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-white/60 mb-1">
                        NUIT
                      </span>
                      <span className="text-white font-medium tabular-nums">
                        {COMPANY_INFO.nuit}
                      </span>
                    </div>
                  </li>
                </ul>

                {COMPANY_INFO.socialLinks.some((s) => Boolean(s.href)) && (
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <span className="block text-xs uppercase tracking-wider text-white/60 mb-3">
                      Redes Sociais Oficiais
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {COMPANY_INFO.socialLinks
                        .filter((s) => Boolean(s.href))
                        .map((social) => (
                          <a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#071630] hover:bg-[#0B1933] border border-[#D6A23A]/35 hover:border-[#E9A000] text-xs font-medium text-white hover:text-[#E9A000] rounded-[9px] transition-colors"
                          >
                            <span>{social.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#E9A000]" />
                          </a>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Options */}
              <div className="bg-white border border-[#E8EBF0] p-6 rounded-[14px] shadow-sm">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-1.5">
                  Contacto Rápido
                </p>
                <h3 className="font-display font-bold text-lg text-[#020B24] mb-2">
                  Atendimento Directo via WhatsApp
                </h3>
                <p className="text-sm text-[#111827]/75 mb-4 leading-relaxed">
                  Inicie uma conversa imediata com a nossa equipa através de qualquer uma
                  das nossas linhas oficiais:
                </p>

                <div className="space-y-2.5">
                  {COMPANY_INFO.phones.map((phone, idx) => (
                    <a
                      key={phone.raw}
                      href={getWhatsAppUrl(phone.raw)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-3 bg-[#071630] hover:bg-[#020B24] text-white border border-[#D6A23A]/35 hover:border-[#E9A000] rounded-[10px] transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle className="w-5 h-5 text-[#E9A000]" />
                        <div>
                          <span className="block text-sm font-semibold tabular-nums">
                            {phone.display}
                          </span>
                          <span className="block text-[11px] text-[#D6A23A]">
                            WhatsApp Corporativo {idx + 1}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#E9A000]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm defaultService={preselectedService} />
            </div>
          </div>

          {/* Maputo Location Card */}
          <div className="mt-10 bg-white border border-[#E8EBF0] rounded-[14px] shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-1.5">
                  Localização em Maputo
                </p>
                <h2 className="font-display font-semibold text-xl text-[#020B24] mb-2.5">
                  Visite a Nossa Sede
                </h2>
                <p className="text-sm text-[#111827]/80 leading-relaxed mb-6">
                  {COMPANY_INFO.address}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm transition-all duration-200"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Abrir no Google Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#E8EBF0] hover:border-[#020B24] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] transition-all duration-200 cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-4 h-4 text-[#E9A000]" />
                        <span>Morada Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar Morada</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#071630] text-white p-8 sm:p-12 relative min-h-[260px] flex items-center justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(214,162,58,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,162,58,0.22) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="relative z-10 text-center max-w-md bg-[#020B24]/90 border border-[#D6A23A]/45 p-6 rounded-[12px] shadow-xl">
                  <div className="w-11 h-11 mx-auto mb-3 flex items-center justify-center bg-[#E9A000] text-[#020B24] rounded-[9px]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <p className="font-display font-bold text-base text-white mb-1">
                    Sheiza Servers S.U. Lda
                  </p>
                  <p className="text-xs text-white/80 leading-relaxed mb-4">
                    Bairro da Malhangalene, Rua da Resistência, Nº 60 · Maputo, Moçambique
                  </p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors"
                  >
                    <span>Ver Rota no Mapa</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
