import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, AtSign, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const ProfileUpdatePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "Alex Morgan",
    username: "alexmorgan",
    country: "United States",
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Profile updated");
    }, 1200);
  };

  const fields = [
    {
      key: "fullName",
      label: "Full Name",
      icon: User,
      placeholder: "Your full name",
      iconClass:
        "border-sky-500/35 bg-sky-500/15 text-sky-600 dark:text-sky-400",
    },
    {
      key: "username",
      label: "Username",
      icon: AtSign,
      placeholder: "Your username",
      iconClass:
        "border-violet-500/35 bg-violet-500/15 text-violet-600 dark:text-violet-400",
    },
    {
      key: "country",
      label: "Country",
      icon: Globe,
      placeholder: "Your country",
      iconClass:
        "border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
  ] as const;

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-2xl lg:max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/settings")}
            className="p-2 rounded-lg hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">
            Profile Settings
          </h1>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-8 shadow-sm space-y-5">
          <fieldset
            disabled={loading}
            className="space-y-5 border-0 p-0 min-w-0"
          >
            {fields.map(
              ({ key, label, icon: Icon, placeholder, iconClass }) => (
                <div key={key} className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">
                    {label}
                  </Label>
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-sm",
                        iconClass
                      )}
                      aria-hidden
                    >
                      <Icon className="w-5 h-5" strokeWidth={2.25} />
                    </div>
                    <Input
                      className="auth-input min-w-0 flex-1"
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, [key]: e.target.value }))
                      }
                      disabled={loading}
                    />
                  </div>
                </div>
              )
            )}
          </fieldset>
          <Button
            className="w-full h-12 rounded-xl mt-2"
            disabled={loading}
            onClick={handleSave}
          >
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <BottomNavbar />
      <div className="h-24" />
    </div>
  );
};

export default ProfileUpdatePage;
