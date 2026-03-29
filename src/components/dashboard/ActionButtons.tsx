import {
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SendFundsSheet from "./SendFundsSheet";

const ActionButtons = () => {
  const [sendOpen, setSendOpen] = useState(false);
  const navigate = useNavigate();

  const actions = [
    { label: "Send", icon: ArrowUpRight, onClick: () => setSendOpen(true) },
    { label: "Deposit", icon: Plus, onClick: () => navigate("/deposit") },
    {
      label: "Withdraw",
      icon: ArrowDownLeft,
      onClick: () => navigate("/withdrawal"),
    },
  ];

  return (
    <>
      <div className="flex justify-between gap-3 sm:gap-6 pt-2">
        {actions.map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            onClick={onClick}
            className="flex flex-col items-center gap-1.5 group focus-visible:outline-none"
            aria-label={label}
          >
            <div className="w-[52px] h-[52px] sm:w-16 sm:h-16 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center transition-colors duration-200 group-hover:bg-white/25 group-focus-visible:ring-2 group-focus-visible:ring-white/30 active:scale-95 transition-transform">
              <Icon
                className="w-5 h-5 sm:w-6 sm:h-6 text-dashboard-hero-foreground"
                strokeWidth={1.8}
              />
            </div>
            <span className="text-xs text-white/80 group-hover:text-dashboard-hero-foreground transition-colors">
              {label}
            </span>
          </button>
        ))}
      </div>
      <SendFundsSheet open={sendOpen} onOpenChange={setSendOpen} />
    </>
  );
};

export default ActionButtons;
