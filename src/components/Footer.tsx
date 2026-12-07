import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/company';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';
import { SheizaLogo } from './SheizaLogo';

export function Footer() {
  const { navigate } = useRouter();
  const verifiedSocialLinks = COMPANY_INFO.socialLinks.filter((s) => Boolean(s.href));

  return (
    <footer className="bg-[#020B24] text-white border-t border-[#D6A23A]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block"
            >
              <SheizaLogo variant="dark" />
            </a>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Soluções integradas em Consultoria Empresarial, Recursos Humanos,
              Contabilidade e Auditoria para apoiar a conformidade, eficiência e
              crescimento sustentável das empresas.
            </p>

            <div className="pt-1 space-y-3">
              <p className="text-xs font-medium text-[#D6A23A] tracking-wider uppercase">
                Atendimento Directo WhatsApp
              </p>
              <div className="flex flex-wrap gap-2.5">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={getWhatsAppUrl(phone.raw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-[#071630] border border-[#D6A23A]/35 hover:border-[#E9A000] text-xs font-medium text-white hover:text-[#E9A000] transition-colors rounded-[9px] tabular-nums"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#E9A000] shrink-0" />
                    <span>{phone.display}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>

              {verifiedSocialLinks.length > 0 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-medium text-[#D6A23A] tracking-wider uppercase">
                    Redes Sociais
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {verifiedSocialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} da Sheiza Servers`}
                        title={social.label}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-[#071630] border border-white/15 hover:border-[#E9A000] text-xs font-medium text-white/85 hover:text-[#E9A000] transition-colors rounded-[9px]"
                      >
                        {social.id === 'linkedin' && <Share2 className="w-3.5 h-3.5 text-[#E9A000]" />}
                        {social.id === 'facebook' && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-[#E9A000] shrink-0"
                          >
                            <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                          </svg>
                        )}
                        {social.id === 'instagram' && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-[#E9A000] shrink-0"
                          >
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                          </svg>
                        )}
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-5">
              Links Rápidos
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Início', path: '/' },
                { label: 'Sobre Nós', path: '/sobre-nos' },
                { label: 'Serviços', path: '/servicos' },
                { label: 'Sectores', path: '/sectores-de-actuacao' },
                { label: 'Contactos', path: '/contactos' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="text-white/75 hover:text-[#E9A000] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-5">
              Serviços
            </h3>
            <ul className="space-y-3 text-sm">
              {CORPORATE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(service.route);
                    }}
                    className="text-white/75 hover:text-[#E9A000] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-5">
              Contactos
            </h3>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E9A000] shrink-0 mt-1" />
                <div className="space-y-1 tabular-nums">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.tel}
                      className="block hover:text-[#E9A000] transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E9A000] shrink-0 mt-1" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#E9A000] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E9A000] shrink-0 mt-1" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© Sheiza Servers S.U. Lda. Todos os direitos reservados.</p>
          <p className="tabular-nums">
            NUIT: {COMPANY_INFO.nuit} · Maputo, Moçambique
          </p>
        </div>
      </div>
    </footer>
  );
}
