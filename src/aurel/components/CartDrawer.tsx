import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../utils';
import { EditorialImage } from './EditorialImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    freeShippingRemaining,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useAurelStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, closeCart]);

  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <div
            className="absolute inset-0 bg-[#090909]/75 backdrop-blur-sm"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-md flex-col border-l border-[#292929] bg-[#0F0F0F] text-[#F3F0E9]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#292929] px-7 py-6">
              <div>
                <h2 className="aurel-serif text-2xl font-light tracking-[0.04em]">
                  Your Bag
                </h2>
                <p className="aurel-tabular mt-0.5 text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                  {cartCount} {cartCount === 1 ? 'Object' : 'Objects'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="flex h-10 w-10 items-center justify-center text-[#92908B] transition-colors hover:text-[#F3F0E9]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="border-b border-[#292929] px-7 py-4">
                <p className="text-[11px] tracking-[0.12em] text-[#92908B]">
                  {freeShippingRemaining === 0
                    ? 'Complimentary insured express courier unlocked.'
                    : `Add ${formatPrice(freeShippingRemaining)} for complimentary express courier.`}
                </p>
                <div className="mt-2.5 h-px w-full bg-[#292929]">
                  <motion.div
                    className="h-full bg-[#B99B72]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag className="h-8 w-8 text-[#292929]" strokeWidth={1.2} />
                <h3 className="aurel-serif mt-6 text-2xl font-light text-[#F3F0E9]">
                  Your bag is empty.
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#92908B]">
                  Explore timeless timepieces, structured leather goods, and extrait de parfum.
                </p>
                <Link
                  to="/demo/aurel/shop"
                  onClick={closeCart}
                  className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909]"
                >
                  Discover Objects
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-[#292929] overflow-y-auto px-7">
                  {cart.map((item) => (
                    <div key={item.key} className="flex gap-5 py-6">
                      <Link
                        to={`/demo/aurel/product/${item.slug}`}
                        onClick={closeCart}
                        className="h-28 w-22 shrink-0 overflow-hidden bg-[#181818]"
                      >
                        <EditorialImage
                          preset={item.image}
                          className="h-full w-full"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/demo/aurel/product/${item.slug}`}
                              onClick={closeCart}
                              className="text-sm font-medium text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="p-0.5 text-[#92908B] transition-colors hover:text-[#F3F0E9]"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#92908B]">
                            {item.variantLabel}
                            {item.size ? ` · ${item.size}` : ''}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center border border-[#292929]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center text-[#92908B] transition-colors hover:text-[#F3F0E9]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                            <span className="aurel-tabular w-8 text-center text-xs text-[#F3F0E9]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center text-[#92908B] transition-colors hover:text-[#F3F0E9]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                          </div>

                          <span className="aurel-tabular text-sm text-[#F3F0E9]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer summary */}
                <div className="border-t border-[#292929] bg-[#090909] px-7 py-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="tracking-[0.14em] text-[#92908B] uppercase">
                      Subtotal
                    </span>
                    <span className="aurel-tabular text-base font-medium text-[#F3F0E9]">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#92908B]">
                    Duties, packaging, and shipping calculated at checkout.
                  </p>
                  <Link
                    to="/demo/aurel/checkout"
                    onClick={closeCart}
                    className="mt-6 flex w-full items-center justify-center gap-2 bg-[#F3F0E9] py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-3 w-full py-2 text-[11px] tracking-[0.18em] text-[#92908B] uppercase transition-colors hover:text-[#F3F0E9]"
                  >
                    Continue Exploring
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
