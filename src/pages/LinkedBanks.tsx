import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, Plus } from "lucide-react";
import LinkedBankCard from "@/components/dashboard/LinkedBankCards";
import AddBankSheet from "@/components/dashboard/AddBankSheet";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const mockBanks = [
  {
    id: "1",
    bankName: "Chase Bank",
    accountNumber: "****4829",
    accountName: "Alex Morgan",
    country: "United States",
  },
  {
    id: "2",
    bankName: "First Bank",
    accountNumber: "****7612",
    accountName: "Alex Morgan",
    country: "Nigeria",
  },
];

const LinkedBanksPage = () => {
  const navigate = useNavigate();
  const [banks, setBanks] = useState(mockBanks);
  const [addOpen, setAddOpen] = useState(false);

  const handleDelete = (id: string) => {
    setBanks((prev) => prev.filter((b) => b.id !== id));
    toast.success("Bank account removed");
  };

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-2xl lg:max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/settings")}
              className="p-2 rounded-lg hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">
              Linked Banks
            </h1>
          </div>
          <Button
            size="sm"
            className="rounded-xl gap-1.5"
            onClick={() => setAddOpen(true)}
          >
            <Plus className="w-4 h-4" /> Add
          </Button>
        </div>

        {banks.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 sm:p-14 flex flex-col items-center gap-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Building2 className="w-8 h-8 text-primary" strokeWidth={1.5} />
            </div>
            <div className="text-center space-y-1">
              <p className="text-sm font-medium text-foreground">
                No banks linked
              </p>
              <p className="text-xs text-muted-foreground">
                Add a bank account to get started
              </p>
            </div>
            <Button
              className="rounded-xl gap-1.5 mt-2"
              onClick={() => setAddOpen(true)}
            >
              <Plus className="w-4 h-4" /> Add Bank Account
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {banks.map((bank) => (
              <LinkedBankCard
                key={bank.id}
                {...bank}
                onDelete={() => handleDelete(bank.id)}
              />
            ))}
          </div>
        )}
      </div>

      <AddBankSheet open={addOpen} onOpenChange={setAddOpen} />
      <BottomNavbar />
      <div className="h-24" />
    </div>
  );
};

export default LinkedBanksPage;
