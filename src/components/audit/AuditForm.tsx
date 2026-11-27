'use client';

import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const AuditForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    websiteUrl: '',
    businessTypeAndCity: '',
    botcheck: '', // Honeypot
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const whatsappPrefillUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappPrefillMessage
  )}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot
    if (formData.botcheck) {
      setIsSuccess(true);
      return;
    }

    // Validation matching reference: name, email, whatsapp, businessTypeAndCity are required
    if (!formData.name.trim() || !formData.email.trim() || !formData.whatsapp.trim() || !formData.businessTypeAndCity.trim()) {
      setErrorMsg('Please fill in your name, email, WhatsApp number, and business type and city.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    const saveLeadLocally = () => {
      try {
        if (typeof window !== 'undefined') {
          const raw = localStorage.getItem('whistlenaut_admin_leads');
          const existing = raw ? JSON.parse(raw) : [];
          const newLead = {
            id: `lead_${Date.now()}`,
            name: formData.name.trim(),
            email: formData.email.trim(),
            whatsapp: formData.whatsapp.trim(),
            websiteUrl: formData.websiteUrl?.trim() || '',
            businessTypeAndCity: formData.businessTypeAndCity.trim(),
            date: new Date().toISOString(),
            status: 'new',
            notes: 'Submitted via Free Consultation form on website.',
            source: 'Free Consultation Form',
          };
          localStorage.setItem('whistlenaut_admin_leads', JSON.stringify([newLead, ...existing]));
        }
      } catch {
        // Ignore client storage error
      }
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `New Free Consultation Request: ${formData.name}`,
          from_name: 'Whistlenaut Website Form',
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          website_url: formData.websiteUrl || 'Not provided / No website yet',
          business_type_and_city: formData.businessTypeAndCity,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        saveLeadLocally();
        setIsSuccess(true);
      } else {
        // If running in development with placeholder key, simulate success gracefully
        if (siteConfig.web3formsAccessKey === '[WEB3FORMS_ACCESS_KEY]') {
          console.info('Simulated submission on placeholder key.');
          saveLeadLocally();
          setIsSuccess(true);
        } else {
          setErrorMsg(result.message || 'There was an issue submitting your request. Please try again or email us directly.');
        }
      }
    } catch {
      if (siteConfig.web3formsAccessKey === '[WEB3FORMS_ACCESS_KEY]') {
        saveLeadLocally();
        setIsSuccess(true);
      } else {
        setErrorMsg(`Could not connect to the form server. Please email your request directly to ${siteConfig.email}.`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-8 shadow-card">
      {isSuccess ? (
        <div id="ok" className="block text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-2xl flex items-center justify-center mx-auto mb-1">
            ✓
          </div>
          <h2 className="font-serif text-2xl font-semibold text-navy leading-snug">
            Thank you. Whistlenaut will email you to schedule your consultation.
          </h2>
          <p className="text-[#4A5E7A] text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Your request has been received. Whistlenaut will review your business details and email your recommendations or consultation plan to <span className="font-semibold text-navy">{formData.email}</span>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setFormData({
                  name: '',
                  email: '',
                  whatsapp: '',
                  websiteUrl: '',
                  businessTypeAndCity: '',
                  botcheck: '',
                });
              }}
              className="text-xs font-semibold text-[#2F6B50] hover:underline"
            >
              Submit another request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot field */}
          <input
            type="text"
            id="botcheck"
            name="botcheck"
            value={formData.botcheck}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* Name */}
          <div>
            <label htmlFor="name" className="block font-semibold text-sm sm:text-base text-navy mb-1.5">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full font-inherit text-navy bg-[#F8F2E7] border-[1.5px] border-[#E6DCC6] rounded-[14px] p-3 focus:bg-[#FFFDF8] focus:outline-none transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block font-semibold text-sm sm:text-base text-navy mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@yourbusiness.com"
              className="w-full font-inherit text-navy bg-[#F8F2E7] border-[1.5px] border-[#E6DCC6] rounded-[14px] p-3 focus:bg-[#FFFDF8] focus:outline-none transition-colors"
            />
          </div>

          {/* WhatsApp Number */}
          <div>
            <label htmlFor="whatsapp" className="block font-semibold text-sm sm:text-base text-navy mb-1.5">
              WhatsApp number
            </label>
            <input
              id="whatsapp"
              type="tel"
              required
              autoComplete="tel"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="e.g. +1 555 123 4567"
              className="w-full font-inherit text-navy bg-[#F8F2E7] border-[1.5px] border-[#E6DCC6] rounded-[14px] p-3 focus:bg-[#FFFDF8] focus:outline-none transition-colors"
            />
          </div>

          {/* Website URL */}
          <div>
            <label htmlFor="websiteUrl" className="block font-semibold text-sm sm:text-base text-navy mb-1.5">
              Website URL <small className="font-normal text-[#4A5E7A] block sm:inline">(optional, leave empty if you have no site yet)</small>
            </label>
            <input
              id="websiteUrl"
              type="url"
              value={formData.websiteUrl}
              onChange={handleChange}
              placeholder="https://yourbusiness.com"
              className="w-full font-inherit text-navy bg-[#F8F2E7] border-[1.5px] border-[#E6DCC6] rounded-[14px] p-3 focus:bg-[#FFFDF8] focus:outline-none transition-colors"
            />
          </div>

          {/* Business type and city */}
          <div>
            <label htmlFor="businessTypeAndCity" className="block font-semibold text-sm sm:text-base text-navy mb-1.5">
              Business type and city
            </label>
            <input
              id="businessTypeAndCity"
              type="text"
              required
              value={formData.businessTypeAndCity}
              onChange={handleChange}
              placeholder="e.g. dental clinic, your city"
              className="w-full font-inherit text-navy bg-[#F8F2E7] border-[1.5px] border-[#E6DCC6] rounded-[14px] p-3 focus:bg-[#FFFDF8] focus:outline-none transition-colors"
            />
          </div>

          {/* Error Message */}
          {errorMsg && (
            <p id="er" role="alert" className="text-[#2F6B50] font-semibold text-sm mt-3">
              {errorMsg}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 flex-wrap pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform disabled:opacity-75 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  <span>Submitting request...</span>
                </>
              ) : (
                'Request my free consultation'
              )}
            </button>

            <a
              href={whatsappPrefillUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn o inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full font-semibold text-[1rem] bg-transparent text-navy shadow-[inset_0_0_0_1.5px_#17305B] hover:translate-y-[-2px] transition-transform"
            >
              Prefer WhatsApp?
            </a>
          </div>
        </form>
      )}
    </div>
  );
};
