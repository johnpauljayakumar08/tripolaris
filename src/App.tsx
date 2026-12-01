/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';

const CONTACT_EMAIL = 'contact@tripolaris.co.in';
const LOGO_SRC = '/assets/aistudio/image_f915db4f.png';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [emailInput, setEmailInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('tripolaris_notify_email');
    } catch {
      return null;
    }
  });
  const [copied, setCopied] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleNotifySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = emailInput.trim();

    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage('Please enter a valid email address.');
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    setSubmittedEmail(trimmed);
    setEmailInput('');

    try {
      window.localStorage.setItem('tripolaris_notify_email', trimmed);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handleResetSubscription = () => {
    setSubmittedEmail(null);
    setErrorMessage(null);
    try {
      window.localStorage.removeItem('tripolaris_notify_email');
    } catch {
      // Ignore storage errors
    }
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleCopyEmail = async () => {
    let didCopy = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const helper = document.createElement('textarea');
        helper.value = CONTACT_EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen flex flex-col justify-between bg-[#F4F8FC] text-[#0A1E3B] relative overflow-x-hidden selection:bg-[#1D4ED8]/15 selection:text-[#0A1E3B]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(37, 99, 235, 0.055) 0%, transparent 48%), radial-gradient(circle at 82% 78%, rgba(14, 165, 233, 0.05) 0%, transparent 45%)',
        }}
      >
        {/* Minimal Top Header */}
        <header className="w-full max-w-6xl mx-auto px-6 sm:px-10 pt-6 pb-4 flex items-center justify-between gap-8">
          <a
            href="/"
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#0A1E3B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded"
          >
            Tripolaris Technologies
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] bg-white border border-[#DCE6F2] hover:border-[#BFDBFE] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </header>

        {/* Main Minimalist Centerpiece */}
        <main className="flex-1 flex items-center justify-center w-full max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-16">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Brand Logo Showcase Surface */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative bg-white border border-[#DCE6F2] rounded-2xl p-8 sm:p-12 flex items-center justify-center aspect-square max-w-[420px] mx-auto shadow-[0_12px_36px_-18px_rgba(10,30,59,0.12)] overflow-hidden">
                {/* Subtle architectural blue blueprint rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full border border-[#EEF4FB]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-14 rounded-full border border-[#F3F7FC]"
                />

                {!logoFailed ? (
                  <img
                    src={LOGO_SRC}
                    alt="Tripolaris Technologies logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="relative z-10 w-full max-w-[270px] sm:max-w-[300px] h-auto object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center text-center gap-3">
                    <div className="w-16 h-16 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#1D4ED8] font-display text-2xl font-bold">
                      T
                    </div>
                    <span className="font-display text-lg font-semibold tracking-tight text-[#0A1E3B]">
                      Tripolaris Technologies
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Editorial Coming Soon Content & Contact */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              <p className="text-xs sm:text-sm font-medium text-[#486581] mb-4">
                <span>Tripolaris Technologies</span>
                <span aria-hidden="true" className="mx-2 text-[#9FB3C8]">
                  ·
                </span>
                <span>Coming Soon</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight leading-[1.1] text-[#0A1E3B] text-balance max-w-2xl">
                Our new website is currently in preparation.
              </h1>

              <p className="mt-5 text-[15px] sm:text-base leading-[1.65] text-[#3B526B] max-w-xl">
                We are building a refined digital experience for Tripolaris Technologies. Leave your
                email to be notified at launch, or reach our team directly below.
              </p>

              {/* Launch Notification Form */}
              <div className="w-full max-w-md mt-8">
                {submittedEmail ? (
                  <div
                    role="status"
                    className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start sm:items-center gap-2.5 text-sm text-[#0A1E3B]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5 sm:mt-0"
                        aria-hidden="true"
                      />
                      <span>
                        We will notify <strong className="font-medium">{submittedEmail}</strong> at launch.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetSubscription}
                      className="min-h-[36px] px-2.5 py-1 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
                    >
                      Change email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleNotifySubmit} noValidate className="w-full">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label htmlFor="notify-email" className="sr-only">
                        Email address for launch updates
                      </label>
                      <input
                        ref={inputRef}
                        id="notify-email"
                        type="email"
                        autoComplete="email"
                        value={emailInput}
                        onChange={(e) => {
                          setEmailInput(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Enter your email address"
                        aria-invalid={errorMessage ? 'true' : 'false'}
                        aria-describedby={errorMessage ? 'notify-email-error' : undefined}
                        className={`min-h-[44px] flex-1 px-4 py-2.5 text-sm text-[#0A1E3B] placeholder:text-[#627D98] bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 ${
                          errorMessage
                            ? 'border-[#DC2626] focus:border-[#DC2626]'
                            : 'border-[#CBD8E6] focus:border-[#1D4ED8]'
                        }`}
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                      >
                        Notify Me
                      </button>
                    </div>
                    {errorMessage && (
                      <p
                        id="notify-email-error"
                        role="alert"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errorMessage}</span>
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Direct Email Contact Block */}
              <div className="w-full mt-10 pt-7 border-t border-[#DCE6F2]">
                <p className="text-xs font-medium text-[#526B84] mb-2.5">
                  Direct Inquiries
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="min-h-[44px] inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold text-[#0A1E3B] hover:text-[#1D4ED8] transition-colors underline decoration-[#CBD8E6] underline-offset-4 hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded"
                  >
                    <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy contact email address'}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#243B53] bg-white hover:bg-[#EFF6FF] hover:text-[#1D4ED8] border border-[#DCE6F2] hover:border-[#BFDBFE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#526B84]" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        {/* Quiet Minimal Footer */}
        <footer className="w-full max-w-6xl mx-auto px-6 sm:px-10">
          <div className="border-t border-[#DCE6F2] py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#526B84]">
            <p>© {new Date().getFullYear()} Tripolaris Technologies. All rights reserved.</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#0A1E3B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
