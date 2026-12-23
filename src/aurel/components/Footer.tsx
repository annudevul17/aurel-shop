import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { useAurelStore } from '../store/useAurelStore';

export const Footer: React.FC = () => {
  const { showToast } = useAurelStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Aurel Private Dispatch.');
  };

  return (
    <footer className="border-t border-[#292929] bg-[#090909] text-[#F3F0E9]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              to="/demo/aurel"
              className="aurel-serif text-3xl tracking-[0.28em] text-[#F3F0E9]"
            >
              AUREL
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#92908B]">
              Objects of quiet permanence crafted in limited editions across Geneva, Milan, Grasse, and Sabae.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 max-w-sm" noValidate>
              <label
                htmlFor="footer-newsletter"
                className="block text-[11px] tracking-[0.2em] text-[#92908B] uppercase"
              >
                Private Dispatch
              </label>
              {subscribed ? (
                <p className="mt-3 text-sm text-[#B99B72]">
                  You are registered for seasonal releases and private previews.
                </p>
              ) : (
                <>
                  <div className="mt-3 flex items-center border-b border-[#292929] pb-2 focus-within:border-[#B99B72]">
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Email address"
                      className="w-full bg-transparent text-sm text-[#F3F0E9] placeholder-[#92908B]/70 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="pl-3 text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                  {error && <p className="mt-2 text-xs text-[#C97B63]">{error}</p>}
                </>
              )}
            </form>
          </div>

          {/* Shop column */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            <div>
              <h3 className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                Catalog
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F3F0E9]/85">
                <li>
                  <Link to="/demo/aurel/shop" className="aurel-link-underline">
                    All Objects
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/shop?category=Watches"
                    className="aurel-link-underline"
                  >
                    Watches
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/shop?category=Bags"
                    className="aurel-link-underline"
                  >
                    Leather Bags
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/shop?category=Footwear"
                    className="aurel-link-underline"
                  >
                    Footwear
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/shop?category=Fragrances"
                    className="aurel-link-underline"
                  >
                    Fragrances
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/shop?category=Accessories"
                    className="aurel-link-underline"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                Editions
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F3F0E9]/85">
                <li>
                  <Link
                    to="/demo/aurel/collections/timeless-objects"
                    className="aurel-link-underline"
                  >
                    Timeless Objects
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/collections/modern-essentials"
                    className="aurel-link-underline"
                  >
                    Modern Essentials
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/collections/the-signature-edit"
                    className="aurel-link-underline"
                  >
                    The Signature Edit
                  </Link>
                </li>
                <li>
                  <Link
                    to="/demo/aurel/collections/new-perspectives"
                    className="aurel-link-underline"
                  >
                    New Perspectives
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                Maison
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F3F0E9]/85">
                <li>
                  <Link to="/demo/aurel/about" className="aurel-link-underline">
                    Brand Story
                  </Link>
                </li>
                <li>
                  <Link to="/demo/aurel/contact" className="aurel-link-underline">
                    Client Services
                  </Link>
                </li>
                <li>
                  <Link to="/demo/aurel/wishlist" className="aurel-link-underline">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/demo/aurel/checkout" className="aurel-link-underline">
                    Checkout
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#292929] pt-8 text-xs text-[#92908B] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} AUREL Maison</span>
            <span aria-hidden="true">·</span>
            <span>Portfolio demonstration storefront (simulated checkout)</span>
          </div>
          <Link
            to="/"
            className="text-[11px] tracking-[0.18em] text-[#F3F0E9]/80 uppercase transition-colors hover:text-[#B99B72]"
          >
            Back to Agency Site
          </Link>
        </div>
      </div>
    </footer>
  );
};
