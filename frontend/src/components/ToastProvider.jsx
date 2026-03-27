import { AnimatePresence, motion } from "framer-motion";
import { createContext, useContext, useMemo, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function pushToast(toast) {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { ...toast, id }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 3200);
  }

  const value = useMemo(
    () => ({
      success(title, message = "") {
        pushToast({ title, message, tone: "success" });
      },
      error(title, message = "") {
        pushToast({ title, message, tone: "error" });
      },
      info(title, message = "") {
        pushToast({ title, message, tone: "info" });
      },
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[120] space-y-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              className={`w-[320px] rounded-[24px] border px-4 py-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl ${
                toast.tone === "error"
                  ? "border-red-500/25 bg-[#180f0f]/95 text-white"
                  : toast.tone === "success"
                    ? "border-[#22D3EE]/25 bg-[#0e1826]/95 text-white"
                    : "border-white/10 bg-[#111111]/95 text-white"
              }`}
            >
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.message ? <p className="mt-1 text-sm text-[#a1a1a1]">{toast.message}</p> : null}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}
