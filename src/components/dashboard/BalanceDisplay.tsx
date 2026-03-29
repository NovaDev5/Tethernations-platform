import { motion, AnimatePresence } from "framer-motion";
import { useDashboard } from "@/contexts/DashboardContext";

interface BalanceDisplayProps {
  local: number;
  usdt: number;
  usd: number;
}

const MaskedText = ({ className }: { className?: string }) => (
  <span className={className}>******</span>
);

const BalanceDisplay = ({ local, usdt, usd }: BalanceDisplayProps) => {
  const { balanceHidden } = useDashboard();
  const formatted = local.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="space-y-1">
      <p className="text-xs text-white/60 uppercase tracking-wider">
        Total Balance
      </p>
      <div className="flex items-baseline gap-2">
        <AnimatePresence mode="wait">
          <motion.span
            key={balanceHidden ? "hidden" : "visible"}
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.25 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-dashboard-hero-foreground tracking-tight"
          >
            {balanceHidden ? "$ ******" : `$${formatted}`}
          </motion.span>
        </AnimatePresence>
        <span className="text-sm text-white/60">USDT</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={balanceHidden ? "h" : "v"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-sm text-white/70"
        >
          {balanceHidden
            ? "≈ $ ****** USD"
            : `≈ $${usd.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })} USD`}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default BalanceDisplay;
