import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { featuredCoins } from "@/data/currencies";
import { ArrowRight, Shield, Zap, Globe, Lock} from "lucide-react";

const LOGO_URL =
  "https://d64gsuwffb70l.cloudfront.net/699ddded0329fb3676590f51_1772129833011_1ac1930e.jpg";

const AnimatedGlobe: React.FC = () => {
  const [activeLines, setActiveLines] = useState<number[]>([0, 3, 6]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLines((prev) => prev.map((i) => (i + 1) % 10));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square">
      <div className="absolute inset-8 rounded-full bg-tether-500/5 border border-tether-500/10 animate-pulse" />
      <div className="absolute inset-16 rounded-full bg-tether-500/8 border border-tether-500/15" />
      <div className="absolute inset-24 rounded-full bg-tether-500/10 border border-tether-500/20 flex items-center justify-center">
        <Globe className="w-16 h-16 text-tether-500/40" />
      </div>

      {featuredCoins.slice(0, 8).map((coin, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 42;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        const isActive = activeLines.includes(i);

        return (
          <div
            key={coin.tetherCode}
            className="absolute transition-all duration-1000"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold shadow-lg transition-all duration-500 ${
                isActive
                  ? "bg-gradient-to-br from-tether-500 to-tether-600 text-white scale-110 shadow-tether-500/40"
                  : "bg-[#111] text-gray-400 border border-white/10"
              }`}
            >
              {coin.tetherCode.slice(0, 3)}
            </div>
            {isActive && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-0.5 h-16 bg-gradient-to-b from-tether-500/60 to-transparent origin-top"
                  style={{
                    transform: `rotate(${(angle * 180) / Math.PI + 180}deg)`,
                  }}
                />
              </div>
            )}
          </div>
        );
      })}

      <div
        className="absolute top-4 right-8 bg-[#111] rounded-xl shadow-lg border border-white/10 px-3 py-2 animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-tether-500 rounded-full" />
          <span className="text-xs font-medium text-gray-300">
            500 CANT → 295 GBPT
          </span>
        </div>
      </div>
      <div
        className="absolute bottom-8 left-4 bg-[#111] rounded-xl shadow-lg border border-white/10 px-3 py-2 animate-bounce"
        style={{ animationDuration: "4s", animationDelay: "1s" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-tether-400 rounded-full" />
          <span className="text-xs font-medium text-gray-300">
            10,000 JPYT → 50 EURT
          </span>
        </div>
      </div>
    </div>
  );
};

const LiveTicker: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const coins = featuredCoins;

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % (coins.length * 200));
    }, 30);
    return () => clearInterval(interval);
  }, [coins.length]);

  return (
    <div className="overflow-hidden bg-[#060606] border-y border-white/5 py-3">
      <div
        className="flex gap-8 whitespace-nowrap"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {[...coins, ...coins, ...coins].map((coin, i) => (
          <div
            key={`${coin.tetherCode}-${i}`}
            className="flex items-center gap-2 text-sm"
          >
            <span className="text-lg">{coin.flag}</span>
            <span className="font-semibold text-white">{coin.tetherCode}</span>
            <span className="text-gray-600">1:1</span>
            <span className="text-tether-500 font-medium">{coin.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [txCount, setTxCount] = useState(2847391);

  useEffect(() => {
    const interval = setInterval(() => {
      setTxCount((prev) => prev + Math.floor(Math.random() * 5) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-tether-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-tether-500/3 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tether-500/3 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-tether-500/10 border border-tether-500/20 rounded-full px-4 py-1.5">
              <div className="w-2 h-2 bg-tether-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-tether-400">
                195+ National Coins Live
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight">
              <span className="text-white">Send Money</span>
              <br />
              <span className="bg-gradient-to-r from-tether-400 via-tether-500 to-tether-300 bg-clip-text text-transparent">
                Globally in
              </span>
              <br />
              <span className="relative text-white">
                2 Minutes
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 2 150 2 198 8"
                    stroke="url(#tetherGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="tetherGrad"
                      x1="0"
                      y1="0"
                      x2="200"
                      y2="0"
                    >
                      <stop stopColor="#26A17B" />
                      <stop offset="1" stopColor="#33bf7d" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              Every nation, one ecosystem. Your money travels as national
              tethered coins — pegged 1:1 to your local currency. No crypto
              knowledge needed. Just send and receive in your own currency.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/signup")}
                className="group px-8 py-4 bg-gradient-to-r from-tether-500 to-tether-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-tether-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                className="px-8 py-4 bg-white/5 border border-white/10 text-gray-300 font-semibold rounded-2xl hover:border-tether-500/30 hover:bg-tether-500/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Globe className="w-5 h-5" />
                Explore 195+ Coins
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-tether-500" />
                <span className="text-sm font-medium text-gray-400">
                  Bank-Level Security
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-tether-400" />
                <span className="text-sm font-medium text-gray-400">
                  2-Min Transfers
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-tether-500" />
                <span className="text-sm font-medium text-gray-400">
                  Fully Regulated
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5">
              <div>
                <p className="text-2xl font-bold text-white">
                  {txCount.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Transactions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">195+</p>
                <p className="text-sm text-gray-500">National Coins</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">$0.99</p>
                <p className="text-sm text-gray-500">Starting Fee</p>
              </div>
            </div>
          </div>

          {/* Right - Animated Globe */}
          <div className="hidden lg:block">
            <AnimatedGlobe />
          </div>
        </div>
      </div>

      <LiveTicker />
    </section>
  );
};

export default Hero;
