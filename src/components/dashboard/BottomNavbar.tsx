import { useNavigate, useLocation } from "react-router-dom";
import { Plus, LayoutDashboard, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: Plus, label: "Deposit", path: "/deposit" },
  { icon: LayoutDashboard, label: "Home", path: "/dashboard" },
  { icon: ArrowDown, label: "Withdraw", path: "/withdrawal" },
];

const BottomNavbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-card/80 backdrop-blur-xl border border-border rounded-2xl px-4 py-2 shadow-lg">
        {items.map(({ icon: Icon, label, path }) => {
          const active = pathname === path;
          const isCenter = label === "Home";

          return (
            <motion.button
              key={path}
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={label}
            >
              <div
                className={`flex items-center justify-center ${
                  isCenter
                    ? "w-11 h-11 -mt-4 rounded-full bg-primary text-primary-foreground shadow-md"
                    : ""
                }`}
              >
                <Icon
                  className={isCenter ? "w-5 h-5" : "w-5 h-5"}
                  strokeWidth={1.8}
                />
              </div>
              <span
                className={`text-[10px] font-medium ${
                  isCenter ? "-mt-0.5" : ""
                }`}
              >
                {label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavbar;
