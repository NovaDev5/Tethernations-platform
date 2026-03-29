import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SettingRowProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  onClick?: () => void;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

const SettingRow = ({
  icon: Icon,
  label,
  description,
  onClick,
  rightElement,
  destructive,
}: SettingRowProps) => (
  <button
    onClick={onClick}
    className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 group"
  >
    <div
      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
        destructive ? "bg-destructive/10" : "bg-primary/10"
      }`}
    >
      <Icon
        className={`w-4 h-4 ${
          destructive ? "text-destructive" : "text-primary"
        }`}
        strokeWidth={1.8}
      />
    </div>
    <div className="flex-1 text-left min-w-0">
      <p
        className={`text-sm font-medium ${
          destructive ? "text-destructive" : "text-foreground"
        }`}
      >
        {label}
      </p>
      {description && (
        <p className="text-xs text-muted-foreground mt-0.5 truncate">
          {description}
        </p>
      )}
    </div>
    {rightElement || (
      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:translate-x-0.5 transition-transform" />
    )}
  </button>
);

export default SettingRow;
