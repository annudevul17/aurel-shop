import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { Link, usePageMeta } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { DemoOrder } from '../types';
import { cn, FREE_SHIPPING_THRESHOLD, formatPrice } from '../utils';
import { EditorialImage } from '../components/EditorialImage';

const DELIVERY_OPTIONS = [
  {
    id: 'complimentary' as const,
    label: 'Insured Standard Courier',
    eta: '3–5 business days',
    cost: 0,
    minSubtotal: FREE_SHIPPING_THRESHOLD,
    fallbackCost: 25,
  },
  {
    id: 'express' as const,
    label: 'Priority Air Express',
    eta: '1–2 business days',
    cost: 45,
    minSubtotal: Infinity,
    fallbackCost: 45,
  },
  {
    id: 'atelier' as const,
    label: 'White-Glove Salon Collection',
    eta: 'Ready within 24 hours',
    cost: 0,
    minSubtotal: 0,
    fallbackCost: 0,
  },
];

const PAYMENT_OPTIONS = [
  {
    id: 'card' as const,
    label: 'Simulated Payment Card',
    desc: 'Demo authorization — no real card details collected.',
  },
  {
    id: 'wire' as const,
    label: 'Simulated Private Wire',
    desc: 'Generates a placeholder order reservation receipt.',
  },
  {
    id: 'digital' as const,
    label: 'Simulated Digital Wallet',
    desc: 'Instant portfolio demo confirmation flow.',
  },
];

export const CheckoutPage: React.FC = () => {
  usePageMeta(
    'Checkout (Demo) — AUREL',
    'Simulated checkout flow for the Aurel portfolio ecommerce experience.'
  );

  const { cart, cartSubtotal, recordOrder } = useAurelStore();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [street, setStreet] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [deliveryMethod, setDeliveryMethod] = useState<DemoOrder['deliveryMethod']>('complimentary');
  const [paymentMethod, setPaymentMethod] = useState<DemoOrder['paymentMethod']>('card');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const activeDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryMethod) ?? DELIVERY_OPTIONS[0];
  const shippingCost =
    cartSubtotal >= activeDelivery.minSubtotal ? activeDelivery.cost : activeDelivery.fallbackCost;
  const total = cartSubtotal + shippingCost;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Valid email address is required.';
    }
    if (!firstName.trim()) next.firstName = 'First name is required.';
    if (!lastName.trim()) next.lastName = 'Last name is required.';
    if (!street.trim()) next.street = 'Street address is required.';
    if (!city.trim()) next.city = 'City is required.';
    if (!stateRegion.trim()) next.stateRegion = 'State or region is required.';
    if (!postalCode.trim()) next.postalCode = 'Postal code is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const paymentObj = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)!;
    const orderNumber = `ARL-${Math.floor(100000 + Math.random() * 899999)}`;

    const order: DemoOrder = {
      orderNumber,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      email: email.trim(),
      phone: phone.trim(),
      customerName: `${firstName.trim()} ${lastName.trim()}`,
      shippingAddress: {
        street: street.trim(),
        apartment: apartment.trim() || undefined,
        city: city.trim(),
        state: stateRegion.trim(),
        postalCode: postalCode.trim(),
        country,
      },
      deliveryMethod,
      deliveryLabel: activeDelivery.label,
      paymentMethod,
      paymentLabel: paymentObj.label,
      items: cart,
      subtotal: cartSubtotal,
      shippingCost,
      total,
    };

    recordOrder(order);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirmation Receipt
  if (confirmedOrder) {
    return (
      <div className="min-h-screen bg-[#090909] pt-32 pb-24 text-[#F3F0E9]">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className="border border-[#292929] bg-[#111111] p-8 md:p-14">
            <CheckCircle2 className="h-9 w-9 text-[#B99B72]" strokeWidth={1.3} />
            <p className="mt-6 text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              Demo Order Confirmed
            </p>
            <h1 className="aurel-serif mt-2 text-4xl font-light text-[#F3F0E9] md:text-5xl">
              Thank you, {confirmedOrder.customerName.split(' ')[0]}.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#92908B]">
              Order <span className="aurel-tabular text-[#F3F0E9]">{confirmedOrder.orderNumber}</span> has been recorded locally for this portfolio demonstration. No payment was processed and no real shipment has been dispatched.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#292929] py-8 text-sm sm:grid-cols-2">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                  Shipping Destination
                </p>
                <p className="mt-2 leading-relaxed text-[#F3F0E9]">
                  {confirmedOrder.customerName}
                  <br />
                  {confirmedOrder.shippingAddress.street}
                  {confirmedOrder.shippingAddress.apartment
                    ? `, ${confirmedOrder.shippingAddress.apartment}`
                    : ''}
                  <br />
                  {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state}{' '}
                  {confirmedOrder.shippingAddress.postalCode}
                  <br />
                  {confirmedOrder.shippingAddress.country}
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                    Delivery Method
                  </p>
                  <p className="mt-1 text-[#F3F0E9]">{confirmedOrder.deliveryLabel}</p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                    Payment Simulation
                  </p>
                  <p className="mt-1 text-[#F3F0E9]">{confirmedOrder.paymentLabel}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {confirmedOrder.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-14 overflow-hidden bg-[#181818]">
                      <EditorialImage preset={item.image} className="h-full w-full" />
                    </div>
                    <div>
                      <p className="text-[#F3F0E9]">{item.name}</p>
                      <p className="text-xs text-[#92908B]">
                        {item.variantLabel}
                        {item.size ? ` · ${item.size}` : ''} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="aurel-tabular text-[#F3F0E9]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-2 border-t border-[#292929] pt-6 text-sm">
              <div className="flex justify-between text-[#92908B]">
                <span>Subtotal</span>
                <span className="aurel-tabular">{formatPrice(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#92908B]">
                <span>Shipping</span>
                <span className="aurel-tabular">
                  {confirmedOrder.shippingCost === 0
                    ? 'Complimentary'
                    : formatPrice(confirmedOrder.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-3 text-base text-[#F3F0E9]">
                <span className="tracking-[0.14em] uppercase">Total</span>
                <span className="aurel-tabular font-medium">
                  {formatPrice(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/demo/aurel"
                className="bg-[#F3F0E9] px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
              >
                Return to Flagship
              </Link>
              <Link
                to="/demo/aurel/shop"
                className="border border-[#292929] px-8 py-4 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors hover:border-[#B99B72]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag State
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#090909] px-6 pt-32 text-center">
        <h1 className="aurel-serif text-4xl font-light text-[#F3F0E9]">
          Your bag is currently empty.
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#92908B]">
          Add an object from the Aurel collection before proceeding to checkout.
        </p>
        <Link
          to="/demo/aurel/shop"
          className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909]"
        >
          Discover Collection
        </Link>
      </div>
    );
  }

  const inputClass = (field: string) =>
    cn(
      'w-full border bg-[#111111] px-4 py-3.5 text-sm text-[#F3F0E9] placeholder-[#92908B]/60 focus:outline-none',
      errors[field]
        ? 'border-[#C97B63] focus:border-[#C97B63]'
        : 'border-[#292929] focus:border-[#B99B72]'
    );

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#292929] pb-8 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/demo/aurel/shop"
              className="mb-5 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#92908B] uppercase hover:text-[#F3F0E9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Continue Shopping
            </Link>
            <h1 className="aurel-serif text-4xl font-light md:text-5xl">Checkout</h1>
          </div>
          <div className="flex items-center gap-2 border border-[#B99B72]/40 bg-[#181818] px-4 py-2.5 text-[11px] tracking-[0.14em] text-[#B99B72] uppercase">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
            Demo Checkout — Simulated Payment Only
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 gap-14 lg:grid-cols-12"
        >
          {/* Left: Form fields */}
          <div className="space-y-12 lg:col-span-7">
            {/* Contact */}
            <section>
              <h2 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                01. Contact Information
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-email" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="chk-phone" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Phone (Optional)
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className={inputClass('phone')}
                  />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                02. Shipping Address
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-first" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    First Name *
                  </label>
                  <input
                    id="chk-first"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={inputClass('firstName')}
                  />
                  {errors.firstName && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="chk-last" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Last Name *
                  </label>
                  <input
                    id="chk-last"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={inputClass('lastName')}
                  />
                  {errors.lastName && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.lastName}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="chk-street" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Street Address *
                  </label>
                  <input
                    id="chk-street"
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className={inputClass('street')}
                  />
                  {errors.street && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.street}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="chk-apt" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Suite / Apartment (Optional)
                  </label>
                  <input
                    id="chk-apt"
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    className={inputClass('apartment')}
                  />
                </div>
                <div>
                  <label htmlFor="chk-city" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    City *
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputClass('city')}
                  />
                  {errors.city && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="chk-state" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    State / Region *
                  </label>
                  <input
                    id="chk-state"
                    type="text"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    className={inputClass('stateRegion')}
                  />
                  {errors.stateRegion && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.stateRegion}</p>}
                </div>
                <div>
                  <label htmlFor="chk-zip" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Postal Code *
                  </label>
                  <input
                    id="chk-zip"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className={inputClass('postalCode')}
                  />
                  {errors.postalCode && <p className="mt-1.5 text-xs text-[#C97B63]">{errors.postalCode}</p>}
                </div>
                <div>
                  <label htmlFor="chk-country" className="mb-2 block text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
                    Country
                  </label>
                  <select
                    id="chk-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputClass('country')}
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Switzerland</option>
                    <option>France</option>
                    <option>Italy</option>
                    <option>Japan</option>
                    <option>Canada</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Delivery */}
            <section>
              <h2 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                03. Delivery Method
              </h2>
              <div className="mt-6 space-y-3">
                {DELIVERY_OPTIONS.map((opt) => {
                  const cost =
                    cartSubtotal >= opt.minSubtotal ? opt.cost : opt.fallbackCost;
                  const active = deliveryMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeliveryMethod(opt.id)}
                      className={cn(
                        'flex w-full items-center justify-between border px-5 py-4 text-left transition-colors',
                        active
                          ? 'border-[#B99B72] bg-[#181818]'
                          : 'border-[#292929] bg-[#111111] hover:border-[#92908B]'
                      )}
                    >
                      <div>
                        <p className="text-sm text-[#F3F0E9]">{opt.label}</p>
                        <p className="mt-0.5 text-xs text-[#92908B]">{opt.eta}</p>
                      </div>
                      <span className="aurel-tabular text-sm text-[#F3F0E9]">
                        {cost === 0 ? 'Complimentary' : formatPrice(cost)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Simulated Payment */}
            <section>
              <h2 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                04. Simulated Payment Method
              </h2>
              <p className="mt-2 text-xs text-[#92908B]">
                This demonstration does not request or transmit credit card numbers or real financial credentials.
              </p>
              <div className="mt-6 space-y-3">
                {PAYMENT_OPTIONS.map((opt) => {
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={cn(
                        'flex w-full items-start justify-between border px-5 py-4 text-left transition-colors',
                        active
                          ? 'border-[#B99B72] bg-[#181818]'
                          : 'border-[#292929] bg-[#111111] hover:border-[#92908B]'
                      )}
                    >
                      <div>
                        <p className="text-sm text-[#F3F0E9]">{opt.label}</p>
                        <p className="mt-0.5 text-xs text-[#92908B]">{opt.desc}</p>
                      </div>
                      <span
                        className={cn(
                          'mt-1 text-[10px] tracking-[0.16em] uppercase',
                          active ? 'text-[#B99B72]' : 'text-[#92908B]'
                        )}
                      >
                        {active ? 'Selected' : 'Select'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5">
            <div className="border border-[#292929] bg-[#111111] p-7 md:p-9 lg:sticky lg:top-28">
              <h2 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                Order Summary
              </h2>
              <div className="mt-6 divide-y divide-[#292929]">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-4 py-4">
                    <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#181818]">
                      <EditorialImage preset={item.image} className="h-full w-full" />
                    </div>
                    <div className="flex flex-1 justify-between gap-2 text-sm">
                      <div>
                        <p className="text-[#F3F0E9]">{item.name}</p>
                        <p className="mt-0.5 text-xs text-[#92908B]">
                          {item.variantLabel}
                          {item.size ? ` · ${item.size}` : ''}
                        </p>
                        <p className="aurel-tabular mt-1 text-xs text-[#92908B]">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <span className="aurel-tabular text-[#F3F0E9]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#292929] pt-6 text-sm">
                <div className="flex justify-between text-[#92908B]">
                  <span>Subtotal</span>
                  <span className="aurel-tabular text-[#F3F0E9]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#92908B]">
                  <span>Courier</span>
                  <span className="aurel-tabular text-[#F3F0E9]">
                    {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#292929] pt-4 text-base text-[#F3F0E9]">
                  <span className="tracking-[0.14em] uppercase">Total</span>
                  <span className="aurel-tabular font-medium">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full bg-[#F3F0E9] py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
              >
                Place Demo Order — {formatPrice(total)}
              </button>
              <p className="mt-3 text-center text-[11px] text-[#92908B]">
                Portfolio simulation — no real charge will occur.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
