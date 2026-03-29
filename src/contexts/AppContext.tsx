import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';;
import { NationalCoin, nationalCoins, getCoinByTetherCode } from '@/data/currencies';
import { Locale, locales, t as translate } from '@/lib/i18n';

export type AppView = 'landing' | 'dashboard' | 'send' | 'history' | 'banks' | 'security' | 'currencies';
export type OnboardingStep = 'none' | 'register' | 'identity' | 'bank' | 'complete';
export type TransactionStatus = 'initiated' | 'converting' | 'blockchain' | 'exchange' | 'deposited' | 'complete';

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  country: string;
  currency: NationalCoin;
  isPrimary: boolean;
  verified: boolean;
  balance: number;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive';
  amount: number;
  senderCoin: NationalCoin;
  receiverCoin: NationalCoin;
  senderName: string;
  receiverName: string;
  status: TransactionStatus;
  timestamp: Date;
  convertedUSD: number;
  fee: number;
}

export interface UserProfile {
  id: string;
  name: string;
  /** Display handle; shown on dashboard when set */
  username?: string;
  email: string;
  phone: string;
  country: string;
  verified: boolean;
  twoFactorEnabled: boolean;
  biometricEnabled: boolean;
  dailyLimit: number;
  monthlyLimit: number;
}

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  onboardingStep: OnboardingStep;
  setOnboardingStep: (step: OnboardingStep) => void;
  showOnboarding: boolean;
  setShowOnboarding: (v: boolean) => void;
  userProfile: UserProfile | null;
  setUserProfile: (p: UserProfile) => void;
  bankAccounts: BankAccount[];
  activeCoin: NationalCoin | null;
  primaryBank: BankAccount | null;
  walletBalance: number;
  sendMoneyOpen: boolean;
  setSendMoneyOpen: (v: boolean) => void;
  loginModalOpen: boolean;
  setLoginModalOpen: (v: boolean) => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('none');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([{ id: 'cant-balance', bankName: 'Tether Nations Wallet', accountNumber: 'CANT0001', routingNumber: '000000', country: 'US', currency: getCoinByTetherCode('CANT') || nationalCoins[0], isPrimary: true, verified: true, balance: 1000 }]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [sendMoneyOpen, setSendMoneyOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [dbUserId, setDbUserId] = useState<string | null>(null);
  const [locale, setLocale] = useState<Locale>('en');

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  // Helper to map DB bank row to BankAccount
  const mapBankRow = (row: any): BankAccount => {
    const coin = nationalCoins.find(c => c.tetherCode === row.currency_code) || nationalCoins[0];
    return {
      id: row.id,
      bankName: row.bank_name,
      accountNumber: row.account_number,
      routingNumber: row.routing_number || '',
      country: row.country,
      currency: coin,
      isPrimary: row.is_primary,
      verified: row.verified,
      balance: Number(row.balance) || 0,
    };
  };

  // Helper to map DB transaction row to Transaction
  const mapTxRow = (row: any): Transaction => {
    const senderCoin = getCoinByTetherCode(row.sender_coin_code) || nationalCoins[0];
    const receiverCoin = getCoinByTetherCode(row.receiver_coin_code) || nationalCoins[0];
    return {
      id: row.id,
      type: row.type,
      amount: Number(row.amount),
      senderCoin,
      receiverCoin,
      senderName: row.sender_name,
      receiverName: row.receiver_name,
      status: row.status as TransactionStatus,
      timestamp: new Date(row.created_at),
      convertedUSD: Number(row.converted_usd),
      fee: Number(row.fee),
    };
  };

  

  // Register


  // Set user profile (also updates DB)
  const setUserProfile = (p: UserProfile) => {
    setUserProfileState(p);
  };

  
  // Set primary bank
 
  const primaryBank = bankAccounts.find(b => b.isPrimary) || null;
  const activeCoin = primaryBank?.currency || null;
  const walletBalance = primaryBank?.balance || 0;

  const t = (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        currentView,
        setCurrentView,
        isLoggedIn,
        setIsLoggedIn,
        onboardingStep,
        setOnboardingStep,
        showOnboarding,
        setShowOnboarding,
        userProfile,
        setUserProfile,
        bankAccounts,
        activeCoin,
        primaryBank,
        walletBalance,
        sendMoneyOpen,
        setSendMoneyOpen,
        loginModalOpen,
        setLoginModalOpen,
        locale,
        setLocale,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
