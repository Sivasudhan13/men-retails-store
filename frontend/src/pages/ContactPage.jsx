import { useState } from 'react';
import { Instagram, Mail, MessageCircle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import { useStoreConfig } from '../context/StoreConfigContext';
import { buildWhatsAppOrderUrl } from '../utils/format';

export function ContactPage() {
  const {
    instagramUrl,
    instagramHandle,
    contactEmail,
    whatsappOrderNumber,
    brandName,
    address,
    location
  } = useStoreConfig();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitContact(form);
      setSentRef(res.referenceId || 'received');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setError(
        err.details?.[0]?.message || err.message || 'Unable to send your message.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappHref = buildWhatsAppOrderUrl(
    whatsappOrderNumber,
    'Hello WHITE HOUSE, I have an enquiry regarding your collection.'
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      <div className="border-b border-[#E5E5E3] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          Client Support
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Contact Us
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Info */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <h2 className="text-2xl font-extrabold uppercase">Direct Channels</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">
              Reach out for sizing advice, drop availability, or order assistance.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F6F6F4] p-5 transition-colors hover:border-[#111111]"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#1B4332]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Email
                  </p>
                  <p className="text-sm font-bold text-[#111111]">{contactEmail}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#666666]" />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F6F6F4] p-5 transition-colors hover:border-[#111111]"
            >
              <div className="flex items-center gap-3">
                <Instagram className="h-5 w-5 text-[#1B4332]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Instagram
                  </p>
                  <p className="text-sm font-bold text-[#111111]">{instagramHandle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#666666]" />
            </a>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#CBE7D5] bg-[#D7EFE0]/60 p-5 transition-colors hover:bg-[#D7EFE0]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-[#143D28]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#143D28]">
                      WhatsApp Concierge
                    </p>
                    <p className="text-sm font-bold text-[#111111]">Chat With Us</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#143D28]" />
              </a>
            )}
          </div>

          <div className="rounded-xl border border-[#E5E5E3] bg-[#FAFAFA] p-6 text-xs leading-relaxed text-[#666666]">
            <p className="font-bold uppercase tracking-[0.14em] text-[#111111]">
              {brandName} Studio Information
            </p>
            <p className="mt-2">{address}</p>
            <p className="mt-1 font-medium text-[#111111]">{location}</p>
            {whatsappOrderNumber && (
              <p className="mt-1">Phone / WhatsApp: +{whatsappOrderNumber}</p>
            )}
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          {sentRef ? (
            <div className="rounded-2xl border border-[#CBE7D5] bg-[#F6F6F4] p-8 sm:p-10">
              <CheckCircle2 className="h-10 w-10 text-[#1B4332]" />
              <h2 className="mt-4 text-2xl font-extrabold uppercase">Message Received</h2>
              <p className="mt-2 text-sm text-[#666666]">
                Thank you for contacting WHITE HOUSE. Our team will get back to you
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setSentRef('')}
                className="mt-6 rounded-full border border-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#111111] hover:text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-[#E5E5E3] bg-[#F6F6F4] p-6 sm:p-8"
            >
              <h2 className="text-xl font-extrabold uppercase">Send an Enquiry</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Phone (Optional)
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Sizing, Order Enquiry..."
                    className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Message *
                </label>
                <textarea
                  required
                  minLength={10}
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#1B4332] py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2D6A4F] disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
