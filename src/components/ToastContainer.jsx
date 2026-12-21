import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ToastContainer() {
  const { toasts, removeToast } = usePortfolio();

  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 z-[95] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100%-2rem)]">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.type === 'success'
              ? CheckCircle2
              : toast.type === 'error'
              ? AlertCircle
              : Info;
          const accentClass =
            toast.type === 'success'
              ? 'text-emerald-400 border-emerald-500/30'
              : toast.type === 'error'
              ? 'text-rose-400 border-rose-500/30'
              : 'text-primary border-primary/30';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-surface/95 backdrop-blur-xl border shadow-xl ${accentClass}`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="text-sm font-medium text-textMain flex-1">{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-textDark hover:text-textMain transition-colors"
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
