import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { mockTransactions } from "@/data/mockDashboard";
import TransactionItem from "@/components/dashboard/TransactionItem";
import TransactionDetailsSheet from "@/components/dashboard/TransactionDetailsSheet";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import type { Transaction } from "@/data/mockDashboard";

const TransactionsPage = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Transaction | null>(null);

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-2xl lg:max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-lg hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">
            All Transactions
          </h1>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          {mockTransactions.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-12">
              No transactions yet
            </p>
          ) : (
            <div className="divide-y divide-border">
              {mockTransactions.map((tx) => (
                <div key={tx.id} onClick={() => setSelected(tx)}>
                  <TransactionItem {...tx} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <TransactionDetailsSheet
        transaction={selected}
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
      <BottomNavbar />
      <div className="h-24" />
    </div>
  );
};

export default TransactionsPage;
