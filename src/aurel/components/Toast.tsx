import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAurelStore } from '../store/useAurelStore';

export const Toast: React.FC = () => {
  const { toastMessage } = useAurelStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2"
          role="status"
          aria-live="polite"
        >
          <div className="border border-[#B99B72]/50 bg-[#111111]/95 px-6 py-3 text-[11px] tracking-[0.18em] text-[#F3F0E9] uppercase backdrop-blur-md whitespace-nowrap">
            {toastMessage}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
