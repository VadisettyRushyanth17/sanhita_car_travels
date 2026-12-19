import React, { useState } from 'react';
import { Check, Copy, Info, MessageCircle, X } from 'lucide-react';
import { hasConfiguredWhatsApp, siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  className?: string;
  variant?: 'solid' | 'outline' | 'floating' | 'ghost';
  iconOnly?: boolean;
  ariaLabel?: string;
}

/**
 * Smart WhatsApp conversion component.
 * - When `siteConfig.whatsappNumber` is configured with a real Indian number,
 *   opens WhatsApp directly with the URL-encoded enquiry message.
 * - When unconfigured, never links to a fake or broken number; instead opens
 *   a helpful modal containing the pre-formatted ready-to-copy message so the
 *   customer (or site owner testing the flow) has a working experience.
 */
export function WhatsAppButton({
  message,
  label = 'WhatsApp',
  className = '',
  variant = 'solid',
  iconOnly = false,
  ariaLabel,
}: WhatsAppButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const isConfigured = hasConfiguredWhatsApp();
  const waUrl = buildWhatsAppUrl(message);

  const baseStyles: Record<string, string> = {
    solid:
      'inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#166534] active:scale-[0.99] min-h-[44px] cursor-pointer',
    outline:
      'inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#15803D]/35 bg-white px-4 py-2.5 text-sm font-semibold text-[#15803D] transition hover:bg-[#15803D]/5 active:scale-[0.99] min-h-[44px] cursor-pointer',
    ghost:
      'inline-flex items-center justify-center gap-1.5 rounded-[10px] px-3 py-2 text-sm font-medium text-[#15803D] transition hover:bg-[#15803D]/8 min-h-[40px] cursor-pointer',
    floating:
      'fixed right-4 bottom-20 lg:bottom-6 lg:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#102A43]/20 transition hover:bg-[#166534] hover:-translate-y-0.5 cursor-pointer min-h-[48px]',
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!isConfigured || !waUrl) {
      e.preventDefault();
      setShowModal(true);
    }
  };

  const buttonNode =
    isConfigured && waUrl ? (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel || `${label} ${siteConfig.brandName}`}
        className={`${baseStyles[variant]} ${className}`}
      >
        <MessageCircle className={iconOnly ? 'h-5 w-5' : 'h-4 w-4 shrink-0'} />
        {!iconOnly && <span>{label}</span>}
      </a>
    ) : (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel || `${label} enquiry message`}
        className={`${baseStyles[variant]} ${className}`}
      >
        <MessageCircle className={iconOnly ? 'h-5 w-5' : 'h-4 w-4 shrink-0'} />
        {!iconOnly && <span>{label}</span>}
      </button>
    );

  return (
    <>
      {buttonNode}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15803D]/10 text-[#15803D]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 id="wa-modal-title" className="text-lg font-bold text-[#102A43]">
                    Your WhatsApp Enquiry Is Ready
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Pre-filled message prepared for {siteConfig.brandName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#102A43]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/60 p-3 text-xs leading-relaxed text-[#102A43]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
              <span>
                The business WhatsApp number has not been configured yet in{' '}
                <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                  src/config/siteConfig.ts
                </code>
                . Once added, this button will open WhatsApp directly. For now, copy your
                formatted enquiry message below.
              </span>
            </div>

            <div className="mt-4">
              <label
                htmlFor="wa-preview-msg"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#64748B]"
              >
                Formatted Enquiry Message
              </label>
              <textarea
                id="wa-preview-msg"
                readOnly
                value={message}
                rows={8}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3 text-xs leading-relaxed text-[#172B4D] font-mono focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="min-h-[44px] rounded-[10px] border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#172B4D] hover:bg-[#F7F9FC] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#102A43] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1B3E60] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Message'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
