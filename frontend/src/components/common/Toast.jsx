import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const styles = {
    success: "bg-green-600",
    error: "bg-red-600",
    warning: "bg-orange-500",
  };

  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
  };

  return (
    <div className="fixed right-5 top-5 z-[9999] animate-in slide-in-from-right duration-300">
      <div
        className={`flex min-w-[280px] max-w-sm items-center gap-3 rounded-xl px-4 py-3 text-white shadow-lg ${styles[type]}`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 font-bold">
          {icons[type]}
        </span>

        <p className="flex-1 text-sm font-medium">{message}</p>

        <button
          onClick={onClose}
          className="text-lg font-semibold text-white/80 hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;