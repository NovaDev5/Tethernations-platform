import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface DashboardState {
  balanceHidden: boolean;
  toggleBalanceHidden: () => void;
}

const DashboardContext = createContext<DashboardState | null>(null);

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
};

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const [balanceHidden, setBalanceHidden] = useState(() => {
    try {
      return localStorage.getItem("balance-hidden") === "true";
    } catch {
      return false;
    }
  });

  const toggleBalanceHidden = useCallback(() => {
    setBalanceHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("balance-hidden", String(next));
      } catch {}
      return next;
    });
  }, []);

  return (
    <DashboardContext.Provider value={{ balanceHidden, toggleBalanceHidden }}>
      {children}
    </DashboardContext.Provider>
  );
};
