import { ArrowUpRight, ArrowDownLeft, Plus, ArrowDown } from "lucide-react";
import type { Transaction } from "@/data/mockDashboard";

const config = {
  sent: {
    icon: ArrowUpRight,
    bg: "bg-destructive/10",
    color: "text-destructive",
    sign: "-",
  },
  received: {
    icon: ArrowDownLeft,
    bg: "bg-primary/10",
    color: "text-primary",
    sign: "+",
  },
  deposit: {
    icon: Plus,
    bg: "bg-auth-warning/10",
    color: "text-auth-warning",
    sign: "+",
  },
  withdrawal: {
    icon: ArrowDown,
    bg: "bg-destructive/10",
    color: "text-destructive",
    sign: "-",
  },
} as const;

const TransactionItem = ({
  type,
  amount,
  currency,
  counterparty,
  timestamp,
  status,
}: Transaction) => {
  const c = config[type];
  const Icon = c.icon;
  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <button
      className="flex items-center justify-between w-full py-3 sm:py-4 px-1 rounded-lg hover:bg-secondary/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 text-left"
      aria-label={`${type} ${c.sign}$${formatted} ${counterparty}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${c.bg} flex items-center justify-center shrink-0`}
        >
          <Icon
            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${c.color}`}
            strokeWidth={2}
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {counterparty}
          </p>
          <p className="text-xs text-muted-foreground">
            {timestamp}
            {status === "pending" && (
              <span className="ml-1.5 text-auth-warning">· Pending</span>
            )}
          </p>
        </div>
      </div>
      <span className={`text-sm font-semibold ${c.color} shrink-0 ml-3`}>
        {c.sign}${formatted}
      </span>
    </button>
  );
};

export default TransactionItem;
