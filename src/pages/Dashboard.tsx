import { useState, useEffect } from "react";
import UserOverviewCard from "@/components/dashboard/UserOverviewCard";
import SummaryCard from "@/components/dashboard/SummaryCard";
import TransactionsList from "@/components/dashboard/TransactionsList";
import BottomNavbar from "@/components/dashboard/BottomNavbar";
import {
  mockUser,
  mockBalance,
  mockStats,
  mockTransactions,
} from "@/data/mockDashboard";

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="w-full max-w-2xl lg:max-w-5xl mx-auto px-4 py-6 sm:py-10 lg:py-14 space-y-4 sm:space-y-6 lg:space-y-8">
        <UserOverviewCard
          user={mockUser}
          balance={mockBalance}
          loading={loading}
        />
        <SummaryCard {...mockStats} loading={loading} />
        <TransactionsList transactions={mockTransactions} loading={loading} />
      </div>
      <div className="h-24" />
      <BottomNavbar />
    </div>
  );
};

export default DashboardPage;
