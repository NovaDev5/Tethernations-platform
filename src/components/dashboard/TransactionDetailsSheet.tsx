import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { ArrowUpRight, ArrowDownLeft, Plus, ArrowDown } from "lucide-react";
import type { Transaction } from "@/data/mockDashboard";

const typeConfig = {
  sent: {
    icon: ArrowUpRight,
    label: "Sent",
    bg: "bg-destructive/10",
    color: "text-destructive",
  },
  received: {
    icon: ArrowDownLeft,
    label: "Received",
    bg: "bg-primary/10",
    color: "text-primary",
  },
  deposit: {
    icon: Plus,
    label: "Deposit",
    bg: "bg-auth-warning/10",
    color: "text-auth-warning",
  },
  withdrawal: {
    icon: ArrowDown,
    label: "Withdrawal",
    bg: "bg-destructive/10",
    color: "text-destructive",
  },
} as const;

const statusColors = {
  completed: "bg-primary/15 text-primary",
  pending: "bg-auth-warning/15 text-auth-warning",
  failed: "bg-destructive/15 text-destructive",
} as const;

interface Props {
  transaction: Transaction | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const Details = ({ transaction }: { transaction: Transaction }) => {
  const cfg = typeConfig[transaction.type];
  const Icon = cfg.icon;
  const sign =
    transaction.type === "sent" || transaction.type === "withdrawal"
      ? "-"
      : "+";
  const formatted = transaction.amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col items-center gap-3">
        <div
          className={`w-14 h-14 rounded-full ${cfg.bg} flex items-center justify-center`}
        >
          <Icon className={`w-6 h-6 ${cfg.color}`} strokeWidth={1.8} />
        </div>
        <p className={`text-2xl font-semibold ${cfg.color}`}>
          {sign}${formatted}
        </p>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${
            statusColors[transaction.status]
          }`}
        >
          {transaction.status.charAt(0).toUpperCase() +
            transaction.status.slice(1)}
        </span>
      </div>

      <div className="space-y-4">
        {[
          ["Type", cfg.label],
          ["Counterparty", transaction.counterparty],
          ["Currency", transaction.currency],
          ["Date", transaction.timestamp],
          ["Transaction ID", `#${transaction.id.padStart(6, "0")}`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between items-center py-2 border-b border-border last:border-0"
          >
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className="text-sm font-medium text-foreground">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TransactionDetailsSheet = ({
  transaction,
  open,
  onOpenChange,
}: Props) => {
  const isMobile = useIsMobile();

  if (!transaction) return null;

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Transaction Details</DrawerTitle>
          </DrawerHeader>
          <Details transaction={transaction} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[440px] sm:max-w-[440px]">
        <SheetHeader>
          <SheetTitle>Transaction Details</SheetTitle>
        </SheetHeader>
        <Details transaction={transaction} />
      </SheetContent>
    </Sheet>
  );
};

export default TransactionDetailsSheet;
