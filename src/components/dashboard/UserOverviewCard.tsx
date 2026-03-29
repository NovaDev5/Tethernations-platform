import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import BalanceDisplay from "./BalanceDisplay";
import ActionButtons from "./ActionButtons";
import SettingsDropdown from "./SettingsDropdown";
import { Skeleton } from "@/components/ui/skeleton";

interface UserOverviewCardProps {
  user: { name: string; initials: string; username: string };
  balance: { local: number; usdt: number; usd: number };
  loading?: boolean;
}

const UserOverviewCard = ({
  user,
  balance,
  loading,
}: UserOverviewCardProps) => {
  const [copied, setCopied] = useState(false);
  const username = "alexmorgan25";

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(username);
      setCopied(true);
      toast.success("Username copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy username");
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="w-10 h-10 sm:w-12 sm:h-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-9 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-3 sm:gap-6 pt-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <Skeleton className="w-[52px] h-[52px] sm:w-16 sm:h-16 rounded-xl" />
              <Skeleton className="h-3 w-8" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-dashboard-hero to-primary/80 p-5 sm:p-8 shadow-md space-y-6 text-dashboard-hero-foreground">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
            <AvatarFallback className="bg-white/20 text-dashboard-hero-foreground text-sm font-medium">
              {user.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-dashboard-hero-foreground text-sm sm:text-base">
              {user.name}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-white/85 font-medium">
                {username}
              </span>
              <button
                type="button"
                onClick={() => void handleCopyUsername()}
                className="rounded-md p-1 text-white/75 hover:text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label="Copy username"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-200" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
        <SettingsDropdown />
      </div>

      <BalanceDisplay {...balance} />
      <ActionButtons />
    </div>
  );
};

export default UserOverviewCard;
