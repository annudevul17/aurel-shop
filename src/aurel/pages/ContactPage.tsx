import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { usePageMeta } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { cn } from '../utils';
import { Reveal } from '../components/Reveal';

const FAQS = [
  {
    q: 'How long does insured courier dispatch take?',
    a: 'In-stock references depart our Geneva or Milan vaults within 24–48 business hours. Orders over $450 qualify for complimentary insured express shipping (3–5 business days).',
  },
  {
    q: 'Can I return or exchange an object?',
    a: 'Yes. Unworn objects in original archival packaging may be returned or exchanged within 30 days of delivery. Fragrances remain eligible provided the outer protective seal is unbroken.',
  },
  {
    q: 'Is this checkout flow processing live payments?',
    a: 'No. This AUREL storefront is a portfolio demonstration experience. Checkout uses clearly labeled simulated payment methods and stores orders solely in your browser.',
  },
  {
    q: 'How do I care for unlacquered bronze and vegetable-tanned leather?',
    a: 'Both materials develop a distinctive natural patina over time. Avoid prolonged immersion in water and store inside the supplied brushed-cotton dust bags. Lifetime conditioning is available via our salons.',
  },
];

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Client Services — AUREL',
    'Connect with Aurel Client Services, book a private salon appointment, or browse frequently asked questions.'
  );

  const { showToast } = useAurelStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your inquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Inquiry received by Client Services.');
  };

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal className="border-b border-[#292929] pb-12">
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            Client Services
          </p>
          <h1 className="aurel-serif mt-4 text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.02]">
            At Your Service
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#92908B] md:text-base">
            Our specialists are available Monday through Saturday for sizing advice, horological care, private salon viewings, and order inquiries.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <h2 className="aurel-serif text-3xl font-light">Send an Inquiry</h2>
            {submitted ? (
              <div className="mt-8 border border-[#B99B72]/50 bg-[#111111] p-8">
                <p className="text-[11px] tracking-[0.2em] text-[#B99B72] uppercase">
                  Message Recorded
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3F0E9]/85">
                  Thank you for writing to Aurel. In a live storefront, a dedicated client advisor would respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 border border-[#292929] px-6 py-3 text-[11px] tracking-[0.18em] text-[#F3F0E9] uppercase hover:border-[#B99B72]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cnt-name" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                      Full Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#292929] bg-[#111111] px-4 py-3.5 text-sm text-[#F3F0E9] focus:border-[#B99B72] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                      Email Address *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#292929] bg-[#111111] px-4 py-3.5 text-sm text-[#F3F0E9] focus:border-[#B99B72] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-topic" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Subject
                  </label>
                  <select
                    id="cnt-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-[#292929] bg-[#111111] px-4 py-3.5 text-sm text-[#F3F0E9] focus:border-[#B99B72] focus:outline-none"
                  >
                    <option>Private Consultation</option>
                    <option>Order & Courier Inquiry</option>
                    <option>Horological & Leather Care</option>
                    <option>Press & Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cnt-msg" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Message *
                  </label>
                  <textarea
                    id="cnt-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none border border-[#292929] bg-[#111111] px-4 py-3.5 text-sm text-[#F3F0E9] focus:border-[#B99B72] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-[#C97B63]">{error}</p>}

                <button
                  type="submit"
                  className="bg-[#F3F0E9] px-10 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
                >
                  Transmit Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Salons & Direct Info */}
          <div className="space-y-10 lg:col-span-5">
            <div className="border border-[#292929] bg-[#111111] p-8">
              <h2 className="aurel-serif text-2xl font-light">Direct Channels</h2>
              <div className="mt-6 space-y-4 text-sm text-[#92908B]">
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#B99B72]" strokeWidth={1.5} />
                  concierge@aurel-maison.example
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#B99B72]" strokeWidth={1.5} />
                  +41 22 518 0190 (Mon–Sat, 09:00–19:00 CET)
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-[#292929] pt-8 text-sm">
                {[
                  { city: 'Geneva Salon', addr: 'Rue du Rhône 42, 1204 Genève' },
                  { city: 'Milan Flagship', addr: 'Via Brera 19, 20121 Milano MI' },
                  { city: 'Paris Showroom', addr: '14 Rue de Turenne, 75004 Paris' },
                ].map((salon) => (
                  <div key={salon.city} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B72]" strokeWidth={1.5} />
                    <div>
                      <p className="text-[#F3F0E9]">{salon.city}</p>
                      <p className="text-xs text-[#92908B]">{salon.addr}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="mt-24 border-t border-[#292929] pt-20">
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            Frequently Asked
          </p>
          <h2 className="aurel-serif mt-3 text-4xl font-light">Questions & Guidance</h2>
          <div className="mt-10 max-w-3xl divide-y divide-[#292929] border-y border-[#292929]">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left text-base text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-[#92908B] transition-transform duration-300',
                        open && 'rotate-180 text-[#B99B72]'
                      )}
                      strokeWidth={1.5}
                    />
                  </button>
                  {open && (
                    <p className="pb-6 text-sm leading-[1.8] text-[#92908B]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
