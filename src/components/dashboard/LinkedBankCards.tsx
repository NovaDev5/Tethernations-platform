import { Building2, Trash2 } from "lucide-react";

interface LinkedBankCardProps {
  bankName: string;
  accountNumber: string;
  accountName: string;
  country: string;
  onDelete?: () => void;
}

const LinkedBankCard = ({
  bankName,
  accountNumber,
  accountName,
  country,
  onDelete,
}: LinkedBankCardProps) => (
  <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
      <Building2 className="w-5 h-5 text-primary" strokeWidth={1.8} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-foreground">{bankName}</p>
      <p className="text-xs text-muted-foreground mt-0.5">
        {accountName} • {accountNumber}
      </p>
      <p className="text-xs text-muted-foreground">{country}</p>
    </div>
    {onDelete && (
      <button
        onClick={onDelete}
        className="p-2 rounded-lg hover:bg-destructive/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
        aria-label="Remove bank"
      >
        <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive transition-colors" />
      </button>
    )}
  </div>
);

export default LinkedBankCard;
