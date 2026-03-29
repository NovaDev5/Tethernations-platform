import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Transaction } from "@/data/mockDashboard";
import TransactionItem from "./TransactionItem";
import TransactionDetailsSheet from "./TransactionDetailsSheet";
import { Skeleton } from "@/components/ui/skeleton";

interface TransactionsListProps {
  transactions: Transaction[];
  loading?: boolean;
}

const TransactionsList = ({ transactions, loading }: TransactionsListProps) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Transaction | null>(null);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm sm:text-base font-semibold text-foreground">
          Recent Transactions
        </h2>
        <button
          onClick={() => navigate("/transactions")}
          className="text-xs sm:text-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 rounded"
        >
          View all
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Skeleton className="w-9 h-9 sm:w-10 sm:h-10 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm text-muted-foreground">No transactions yet</p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {transactions.map((tx) => (
            <div key={tx.id} onClick={() => setSelected(tx)}>
              <TransactionItem {...tx} />
            </div>
          ))}
        </div>
      )}

      <TransactionDetailsSheet
        transaction={selected}
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </div>
  );
};

export default TransactionsList;
