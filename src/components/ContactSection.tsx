import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Radio,
  Mail,
  MapPin,
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    projectType: preselectedService || 'MUSIC PRODUCTION',
    budget: '€10,000 — €25,000',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      newErrors.name = 'Please enter your name or artist/agency alias.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      newErrors.email = 'Please enter a valid contact email address.';
    }
    if (!values.projectType) {
      newErrors.projectType = 'Please select a project discipline.';
    }
    if (!values.budget) {
      newErrors.budget = 'Please select an estimated production budget.';
    }
    if (!values.message.trim() || values.message.trim().length < 12) {
      newErrors.message =
        'Please share a brief overview of your project, timeline, or sonic references (min 12 characters).';
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      soundEngine.playUiClick(240);
      // WCAG / ui-ux-pro-max guideline: move focus to top Error Summary container on failed submit
      window.setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 50);
      return;
    }

    setErrors({});
    setStatus('submitting');
    soundEngine.playUiClick(960);

    window.setTimeout(() => {
      setStatus('success');
      soundEngine.playUiClick(1120);
    }, 900);
  };

  const errorList = Object.entries(errors) as [keyof FormErrors, string][];

  const fieldIdMap: Record<keyof FormErrors, string> = {
    name: 'contact-name',
    email: 'contact-email',
    projectType: 'contact-project-type',
    budget: 'contact-budget',
    message: 'contact-message',
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              07
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              COMMISSION // INITIATE SIGNAL
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-acid uppercase">
            BOOKING Q1/Q2 SESSIONS · LONDON / BERLIN / NYC
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left 5 Columns: Monumental Headline & Studio Desks */}
          <div className="lg:col-span-5 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Exact Required Headline: "LET'S MAKE SOMETHING LOUD." */}
              <h2
                id="contact-heading"
                className="font-display font-extrabold text-5xl sm:text-6xl xl:text-7xl text-bone uppercase tracking-tight leading-[0.9]"
              >
                <span className="block">LET&apos;S MAKE</span>
                <span className="block text-acid mt-1">SOMETHING LOUD.</span>
              </h2>

              {/* Exact Required Text */}
              <p className="mt-6 font-sans text-lg sm:text-xl text-bone/90 font-light leading-relaxed">
                Have a project in mind? Let&apos;s turn your vision into sound.
              </p>

              <p className="mt-4 font-sans text-sm text-ash leading-relaxed">
                Direct line to our Executive Producers and Lead Sound Designers. We respond to all
                project briefs within 24 hours with studio availability and a tailored production
                roadmap.
              </p>
            </motion.div>

            {/* Studio Booking Desks */}
            <div className="bg-charcoal border border-gridline divide-y divide-gridline">
              <div className="p-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-acid shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-slate uppercase">
                    NEW COMMISSIONS &amp; DEMOS
                  </div>
                  <a
                    href="mailto:studio@klangwerk-sound.demo"
                    className="font-mono text-sm text-bone hover:text-acid transition-colors"
                  >
                    studio@klangwerk-sound.demo
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-acid shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2 w-full">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-slate uppercase">
                    STUDIO RESIDENCES
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs text-bone">
                    <div>
                      <span className="text-acid block">LONDON</span>
                      <span className="text-ash text-[11px]">Berwick St, Soho</span>
                    </div>
                    <div>
                      <span className="text-acid block">BERLIN</span>
                      <span className="text-ash text-[11px]">Köpenicker, Xberg</span>
                    </div>
                    <div>
                      <span className="text-acid block">NEW YORK</span>
                      <span className="text-ash text-[11px]">Cortlandt, Tribeca</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels Strip */}
            <div>
              <div className="font-mono text-xs tracking-[0.2em] text-slate uppercase mb-4">
                CONNECT ACROSS CHANNELS
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { name: 'INSTAGRAM', href: 'https://instagram.com' },
                  { name: 'SPOTIFY', href: 'https://open.spotify.com' },
                  { name: 'YOUTUBE', href: 'https://youtube.com' },
                  { name: 'SOUNDCLOUD', href: 'https://soundcloud.com' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-3 py-2.5 bg-charcoal border border-gridline hover:border-acid text-bone hover:text-acid font-mono text-xs tracking-wider uppercase flex items-center justify-between transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Accessible, Validated Project Inquiry Form */}
          <div className="lg:col-span-7 bg-charcoal border border-gridline p-6 sm:p-10 relative">
            {/* Top Form Telemetry Header */}
            <div className="flex items-center justify-between pb-5 mb-8 border-b border-gridline">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-bone uppercase">
                <Radio className="w-4 h-4 text-acid" aria-hidden="true" />
                <span>PROJECT BRIEF TRANSMISSION</span>
              </div>
              <span className="font-mono text-[11px] text-slate">ENCRYPTED // DIRECT TO EP</span>
            </div>

            {/* WCAG 2.2 / ui-ux-pro-max Focusable Error Summary */}
            {errorList.length > 0 && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                aria-labelledby="form-error-summary-title"
                className="mb-8 p-5 bg-obsidian border-2 border-signal text-bone"
              >
                <div className="flex items-center gap-2.5 text-signal font-mono text-xs font-bold tracking-widest uppercase">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 id="form-error-summary-title">
                    PLEASE RESOLVE {errorList.length} SIGNAL ERROR
                    {errorList.length > 1 ? 'S' : ''} BEFORE TRANSMITTING
                  </h3>
                </div>
                <ul className="mt-3 space-y-1.5 font-sans text-xs sm:text-sm">
                  {errorList.map(([fieldKey, errMsg]) => (
                    <li key={fieldKey}>
                      <a
                        href={`#${fieldIdMap[fieldKey]}`}
                        className="text-acid underline hover:text-bone transition-colors"
                      >
                        {errMsg}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="py-12 px-6 bg-obsidian border border-acid text-center space-y-6"
              >
                <div className="w-14 h-14 mx-auto bg-acid/15 border border-acid flex items-center justify-center text-acid">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-xs tracking-[0.2em] text-acid uppercase">
                    TRANSMISSION CONFIRMED // REF #KW-2026
                  </span>
                  <h3 className="font-display text-3xl font-extrabold text-bone uppercase">
                    WE RECEIVED YOUR SONIC BRIEF.
                  </h3>
                  <p className="font-sans text-sm text-ash max-w-md mx-auto">
                    Thank you, <strong className="text-bone">{values.name}</strong>. Our Executive
                    Producer in charge of <strong className="text-acid">{values.projectType}</strong>{' '}
                    will review your brief and reply to <strong className="text-bone">{values.email}</strong>{' '}
                    within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setValues({
                      name: '',
                      email: '',
                      projectType: 'MUSIC PRODUCTION',
                      budget: '€10,000 — €25,000',
                      message: '',
                    });
                  }}
                  className="min-h-[44px] px-6 py-3 bg-charcoal border border-gridline hover:border-acid font-mono text-xs font-bold tracking-[0.18em] text-bone uppercase transition-colors cursor-pointer"
                >
                  SEND ANOTHER BRIEF
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* 1. Nombre */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs tracking-[0.18em] text-bone uppercase mb-2"
                    >
                      01. NAME / ARTIST OR BRAND <span className="text-acid">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="e.g. Elena Vance / Studio Noir"
                      className={`w-full min-h-[48px] px-4 py-3 bg-obsidian border font-sans text-sm text-bone placeholder:text-slate/60 transition-colors ${
                        errors.name ? 'border-signal' : 'border-gridline focus:border-acid'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 font-mono text-xs text-signal"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* 2. Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs tracking-[0.18em] text-bone uppercase mb-2"
                    >
                      02. EMAIL ADDRESS <span className="text-acid">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="name@domain.com"
                      className={`w-full min-h-[48px] px-4 py-3 bg-obsidian border font-sans text-sm text-bone placeholder:text-slate/60 transition-colors ${
                        errors.email ? 'border-signal' : 'border-gridline focus:border-acid'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 font-mono text-xs text-signal"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* 3. Tipo de proyecto */}
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block font-mono text-xs tracking-[0.18em] text-bone uppercase mb-2"
                    >
                      03. PROJECT TYPE <span className="text-acid">*</span>
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={values.projectType}
                      onChange={(e) => setValues({ ...values, projectType: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 bg-obsidian border border-gridline focus:border-acid font-mono text-xs tracking-wider text-bone uppercase cursor-pointer"
                    >
                      <option value="MUSIC PRODUCTION">01 — MUSIC PRODUCTION</option>
                      <option value="SOUND DESIGN">02 — SOUND DESIGN</option>
                      <option value="MIXING & MASTERING">03 — MIXING &amp; MASTERING</option>
                      <option value="ORIGINAL MUSIC">04 — ORIGINAL MUSIC</option>
                      <option value="AUDIO BRANDING">05 — AUDIO BRANDING</option>
                      <option value="ARTIST DEVELOPMENT">06 — ARTIST DEVELOPMENT</option>
                    </select>
                  </div>

                  {/* 4. Presupuesto aproximado */}
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block font-mono text-xs tracking-[0.18em] text-bone uppercase mb-2"
                    >
                      04. APPROXIMATE BUDGET <span className="text-acid">*</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={values.budget}
                      onChange={(e) => setValues({ ...values, budget: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 bg-obsidian border border-gridline focus:border-acid font-mono text-xs tracking-wider text-bone uppercase cursor-pointer"
                    >
                      <option value="€3,000 — €10,000">€3,000 — €10,000 (EP / MASTERING)</option>
                      <option value="€10,000 — €25,000">€10,000 — €25,000 (PRODUCTION / SCORE)</option>
                      <option value="€25,000 — €60,000">€25,000 — €60,000 (SONIC BRANDING)</option>
                      <option value="€60,000+">€60,000+ (GLOBAL CAMPAIGN / LP)</option>
                    </select>
                  </div>
                </div>

                {/* 5. Mensaje */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs tracking-[0.18em] text-bone uppercase mb-2"
                  >
                    05. PROJECT BRIEF &amp; SONIC REFERENCES <span className="text-acid">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about your artistic direction, target release window, deliverables, or reference tracks..."
                    className={`w-full p-4 bg-obsidian border font-sans text-sm text-bone placeholder:text-slate/60 transition-colors ${
                      errors.message ? 'border-signal' : 'border-gridline focus:border-acid'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 font-mono text-xs text-signal"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Required Primary Button: START A PROJECT */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    data-cursor="TRANSMIT"
                    className="min-h-[54px] px-9 py-4 bg-acid hover:bg-bone text-obsidian font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase inline-flex items-center justify-center gap-3 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>TRANSMITTING SIGNAL...</span>
                      </>
                    ) : (
                      <>
                        <span>START A PROJECT</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <span className="font-mono text-[11px] text-slate">
                    NDA PROTECTED · 24H RESPONSE SLA
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

