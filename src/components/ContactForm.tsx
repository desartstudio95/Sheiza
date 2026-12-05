import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Consultoria Empresarial',
  'Legalização de Empresas',
  'Recursos Humanos',
  'Contabilidade',
  'Auditoria',
  'Mentoria de Vendas',
  'Processos Administrativos',
  'Outros',
];

interface ContactFormProps {
  defaultService?: string;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string; // honeypot
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ defaultService }: ContactFormProps) {
  const [formLoadedAt] = useState(() => Date.now());
  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service:
      defaultService && SERVICE_OPTIONS.includes(defaultService)
        ? defaultService
        : 'Consultoria Empresarial',
    message: '',
    website: '',
  });

  useEffect(() => {
    if (defaultService && SERVICE_OPTIONS.includes(defaultService)) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Indique o seu nome completo.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = 'Introduza um endereço de email válido.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      errors.phone = 'Introduza um número de telefone válido (ex: +258 84 ...).';
    }
    if (!SERVICE_OPTIONS.includes(form.service)) {
      errors.service = 'Seleccione um serviço pretendido.';
    }
    if (form.message.trim().length < 10) {
      errors.message =
        'Por favor, descreva a necessidade da sua empresa (mínimo de 10 caracteres).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMessage('');

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitStatus('error');
      setServerMessage('Verifique os campos assinalados antes de enviar.');
      return;
    }

    setSubmitStatus('submitting');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          formLoadedAt,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitStatus('error');
        setServerMessage(
          payload.error ||
            'Não foi possível processar a sua solicitação. Tente novamente.'
        );
        return;
      }

      setSubmitStatus('success');
      setReferenceId(payload.referenceId || '');
      setServerMessage(
        payload.message ||
          'Solicitação recebida com sucesso. A nossa equipa entrará em contacto brevemente.'
      );
      setForm({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        service: 'Consultoria Empresarial',
        message: '',
        website: '',
      });
      setFieldErrors({});
    } catch {
      setSubmitStatus('error');
      setServerMessage(
        'Falha na ligação ao servidor. Verifique a sua ligação à internet ou contacte-nos via WhatsApp.'
      );
    }
  };

  const inputBase =
    'w-full px-3.5 py-2.5 bg-[#F5F6F8] border text-[#111827] text-sm rounded-[10px] transition-colors focus:outline-none focus:bg-white focus:border-[#020B24]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E8EBF0] p-5 sm:p-7 rounded-[14px] shadow-sm"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#D6A23A] mb-1.5">
          Formulário de Contacto Corporativo
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#020B24] tracking-tight">
          Solicite uma Proposta ou Reunião
        </h2>
        <p className="text-sm text-[#111827]/70 mt-1.5">
          Preencha os seus dados para que a equipa da Sheiza Servers analise as
          necessidades da sua organização.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {submitStatus === 'success' && (
        <div
          role="status"
          className="mb-6 p-4 bg-[#071630] text-white border border-[#D6A23A] rounded-[10px] flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-semibold text-[#E9A000]">
              Solicitação Enviada com Sucesso
            </p>
            <p className="text-white/90">{serverMessage}</p>
            {referenceId && (
              <p className="text-xs text-white/70 font-mono tabular-nums pt-1">
                Referência de registo: {referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      {submitStatus === 'error' && serverMessage && (
        <div
          role="alert"
          className="mb-6 p-4 bg-red-50 text-red-900 border border-red-200 rounded-[10px] flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <p className="text-sm">{serverMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Nome Completo <span className="text-[#E9A000]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Ex: Carlos Mondlane"
            value={form.fullName}
            onChange={(e) => {
              setForm({ ...form, fullName: e.target.value });
              if (fieldErrors.fullName) {
                setFieldErrors((prev) => ({ ...prev, fullName: '' }));
              }
            }}
            className={`${inputBase} ${
              fieldErrors.fullName ? 'border-red-500' : 'border-[#E8EBF0]'
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Nome da Empresa
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Ex: Empresa Lda (opcional)"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className={`${inputBase} border-[#E8EBF0]`}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Email <span className="text-[#E9A000]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="nome@empresa.co.mz"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: '' }));
              }
            }}
            className={`${inputBase} ${
              fieldErrors.email ? 'border-red-500' : 'border-[#E8EBF0]'
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Número de Telefone <span className="text-[#E9A000]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+258 84 000 0000"
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (fieldErrors.phone) {
                setFieldErrors((prev) => ({ ...prev, phone: '' }));
              }
            }}
            className={`${inputBase} tabular-nums ${
              fieldErrors.phone ? 'border-red-500' : 'border-[#E8EBF0]'
            }`}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Serviço Pretendido <span className="text-[#E9A000]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={`${inputBase} border-[#E8EBF0] cursor-pointer`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#020B24] mb-2"
          >
            Mensagem <span className="text-[#E9A000]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Descreva os objectivos ou necessidades da sua empresa..."
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: '' }));
              }
            }}
            className={`${inputBase} resize-y ${
              fieldErrors.message ? 'border-red-500' : 'border-[#E8EBF0]'
            }`}
          />
          {fieldErrors.message && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#111827]/60">
          Os dados fornecidos são tratados com confidencialidade pela Sheiza Servers S.U. Lda.
        </p>
        <button
          type="submit"
          disabled={submitStatus === 'submitting'}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#E9A000] hover:bg-[#D6A23A] disabled:opacity-60 text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitStatus === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>A Enviar...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Enviar Solicitação</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
