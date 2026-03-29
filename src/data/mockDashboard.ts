export interface Transaction {
  id: string;
  type: "sent" | "received" | "deposit" | "withdrawal";
  amount: number;
  currency: string;
  counterparty: string;
  timestamp: string;
  status: "completed" | "pending" | "failed";
}

export const mockUser = {
  name: "Alex Morgan",
  username: "alexmorgan",
  avatar: "",
  initials: "AM",
};

export const mockBalance = {
  local: 24_850.75,
  usdt: 24_850.75,
  usd: 24_850.75,
};

export const mockStats = {
  totalSent: 12_340.0,
  totalReceived: 31_280.5,
  pendingCount: 3,
};

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "received",
    amount: 2500,
    currency: "USD",
    counterparty: "Sarah Chen",
    timestamp: "2h ago",
    status: "completed",
  },
  {
    id: "2",
    type: "sent",
    amount: 850,
    currency: "USD",
    counterparty: "James Wilson",
    timestamp: "5h ago",
    status: "completed",
  },
  {
    id: "3",
    type: "deposit",
    amount: 5000,
    currency: "USD",
    counterparty: "To self",
    timestamp: "1d ago",
    status: "completed",
  },
  {
    id: "4",
    type: "withdrawal",
    amount: 1200,
    currency: "USD",
    counterparty: "****4829",
    timestamp: "2d ago",
    status: "pending",
  },
  {
    id: "5",
    type: "received",
    amount: 340,
    currency: "USD",
    counterparty: "Emily Park",
    timestamp: "3d ago",
    status: "completed",
  },
  {
    id: "6",
    type: "sent",
    amount: 125,
    currency: "USD",
    counterparty: "Mike Torres",
    timestamp: "4d ago",
    status: "completed",
  },
];
