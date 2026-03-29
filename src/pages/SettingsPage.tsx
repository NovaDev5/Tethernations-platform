import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Moon,
  Sun,
  EyeOff,
  Eye,
  Building2,
  Trash2,
  UserCircle,
} from "lucide-react";
import { useDashboard } from "@/contexts/DashboardContext";
import SettingRow from "@/components/dashboard/SettingRow";
import DeleteAccountSheet from "@/components/dashboard/DeleteAccountSheet";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import { Switch } from "@/components/ui/switch";
import { useEffect } from "react";

const SettingsPage = () => {
  const navigate = useNavigate();
  const { balanceHidden, toggleBalanceHidden } = useDashboard();
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-2xl lg:max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-lg hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
        </div>

        {/* Preferences */}
        <div className="rounded-2xl border border-border bg-card p-2 shadow-sm">
          <SettingRow
            icon={dark ? Sun : Moon}
            label={dark ? "Light Mode" : "Dark Mode"}
            description="Switch appearance"
            onClick={toggleTheme}
            rightElement={
              <Switch checked={dark} onCheckedChange={toggleTheme} />
            }
          />
          <SettingRow
            icon={balanceHidden ? Eye : EyeOff}
            label={balanceHidden ? "Show Balance" : "Hide Balance"}
            description="Toggle balance visibility"
            onClick={toggleBalanceHidden}
            rightElement={
              <Switch
                checked={balanceHidden}
                onCheckedChange={toggleBalanceHidden}
              />
            }
          />
        </div>

        {/* Account */}
        <div className="rounded-2xl border border-border bg-card p-2 shadow-sm">
          <SettingRow
            icon={UserCircle}
            label="Profile Settings"
            description="Name, username, country"
            onClick={() => navigate("/settings/profile-update")}
          />
          <SettingRow
            icon={Building2}
            label="Linked Banks"
            description="Manage bank accounts"
            onClick={() => navigate("/settings/linked-banks")}
          />
        </div>

        {/* Danger */}
        <div className="rounded-2xl border border-border bg-card p-2 shadow-sm">
          <SettingRow
            icon={Trash2}
            label="Delete Account"
            description="Permanently remove your account"
            onClick={() => setDeleteOpen(true)}
            destructive
          />
        </div>
      </div>

      <DeleteAccountSheet open={deleteOpen} onOpenChange={setDeleteOpen} />
      <BottomNavbar />
      <div className="h-24" />
    </div>
  );
};

export default SettingsPage;
