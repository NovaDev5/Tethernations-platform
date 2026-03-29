import { useState } from "react";
import {
  ArrowLeft,
  Loader2,
  DollarSign,
  Landmark,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import { toast } from "sonner";

const WithdrawalPage = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);

  const isValid = amount && parseFloat(amount) > 0 && method;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Withdrawal request successful", {
        description: `$${amount} via ${method}`,
      });
      setAmount("");
      setMethod("");
      setReference("");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-md mx-auto px-4 py-6 sm:py-10 space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-lg hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Withdrawal</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-5"
        >
          <fieldset disabled={loading} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Amount
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-600 shadow-sm dark:text-emerald-400"
                  aria-hidden
                >
                  <DollarSign className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="auth-input min-w-0 flex-1"
                  min="0"
                  step="0.01"
                  disabled={loading}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Withdrawal Method
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-700 shadow-sm dark:text-amber-400"
                  aria-hidden
                >
                  <Landmark className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <div className="min-w-0 flex-1">
                  <Select
                    value={method}
                    onValueChange={setMethod}
                    disabled={loading}
                  >
                    <SelectTrigger className="h-12 w-full rounded-xl">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank">Bank Transfer</SelectItem>
                      <SelectItem value="crypto">Crypto Withdrawal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Reference (optional)
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/15 text-violet-600 shadow-sm dark:text-violet-400"
                  aria-hidden
                >
                  <FileText className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <Input
                  placeholder="Add a note"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="auth-input min-w-0 flex-1"
                  disabled={loading}
                />
              </div>
            </div>
          </fieldset>
          <Button
            type="submit"
            className="w-full h-12 rounded-xl"
            disabled={!isValid || loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Process Withdrawal
          </Button>
        </form>
      </div>

      <BottomNavbar />
      <div className="h-24" />
    </div>
  );
};

export default WithdrawalPage;
