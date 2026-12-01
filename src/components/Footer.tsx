import { useState } from 'react';
import { Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';
import { SheizaLogo } from './SheizaLogo';

export function Footer() {
  const { navigate } = useRouter();
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialClick = (label: string, href: string) => {
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    setSocialNotice(`${label}: canal institucional disponível mediante solicitação directa.`);
    setTimeout(() => setSocialNotice(null), 4000);
  };

  return (
    <footer className="bg-[#020B24] text-white border-t border-[#D6A23A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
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
              Soluções integradas para apoiar a conformidade, eficiência e crescimento
              sustentável das empresas.
            </p>
            <div className="pt-2">
              <p className="text-xs font-medium text-[#D6A23A] tracking-wider uppercase mb-3">
                Canais Institucionais
              </p>
              <div className="flex items-center gap-3">
                {COMPANY_INFO.socialLinks.map((social) => (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => handleSocialClick(social.label, social.href)}
                    aria-label={social.label}
                    title={social.label}
                    className="w-10 h-10 flex items-center justify-center border border-white/15 hover:border-[#E9A000] text-white/75 hover:text-[#E9A000] transition-colors rounded-[9px] cursor-pointer"
                  >
                    {social.id === 'linkedin' && <Share2 className="w-4 h-4" />}
                    {social.id === 'facebook' && <Globe className="w-4 h-4" />}
                    {social.id === 'instagram' && <Mail className="w-4 h-4" />}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p className="mt-2.5 text-xs text-[#D6A23A]" role="status">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-[#E9A000] mb-5">
              Links Rápidos
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Início', path: '/' },
                { label: 'Sobre Nós', path: '/sobre-nos' },
                { label: 'Serviços', path: '/servicos' },
                { label: 'Portfólio', path: '/portfolio' },
                { label: 'Sectores de Actuação', path: '/sectores-de-actuacao' },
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
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-[#E9A000] mb-5">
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
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-[#E9A000] mb-5">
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

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© Sheiza Servers S.U. Lda. Todos os direitos reservados.</p>
          <p>Maputo, Moçambique</p>
        </div>
      </div>
    </footer>
  );
}
