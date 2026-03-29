import { Skeleton } from "@/components/ui/skeleton";

interface SummaryCardProps {
  totalSent: number;
  totalReceived: number;
  pendingCount: number;
  loading?: boolean;
}

const fmt = (n: number) =>
  "$" +
  n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const SummaryCard = ({
  totalSent,
  totalReceived,
  pendingCount,
  loading,
}: SummaryCardProps) => {
  const metrics = [
    { label: "Sent", value: fmt(totalSent), color: "text-destructive" },
    { label: "Received", value: fmt(totalReceived), color: "text-primary" },
    {
      label: "Pending",
      value: String(pendingCount),
      color: "text-auth-warning",
    },
  ];

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-0">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`space-y-2 ${
              i === 3 ? "col-span-2 sm:col-span-1" : ""
            } ${i > 1 ? "sm:border-l sm:border-border sm:pl-6" : ""}`}
          >
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-6 w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-0">
      {metrics.map((m, i) => (
        <div
          key={m.label}
          className={`${i === 2 ? "col-span-2 sm:col-span-1" : ""} ${
            i > 0 ? "sm:border-l sm:border-border sm:pl-6" : ""
          }`}
        >
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
            {m.label}
          </p>
          <p className={`text-lg sm:text-xl font-semibold ${m.color}`}>
            {m.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCard;
