import React, { useState, useMemo } from "react";
import { nationalCoins, regions, NationalCoin } from "@/data/currencies";
import { Search, Globe, ArrowRight, ChevronDown, X } from "lucide-react";

const CoinCard: React.FC<{ coin: NationalCoin; onClick: () => void }> = ({
  coin,
  onClick,
}) => (
  <button
    onClick={onClick}
    className="group bg-[#0a0a0a] rounded-2xl border border-white/5 p-4 hover:border-tether-500/30 hover:shadow-lg hover:shadow-tether-500/5 transition-all duration-300 hover:-translate-y-0.5 text-left w-full"
  >
    <div className="flex items-start justify-between mb-3">
      <span className="text-2xl">{coin.flag}</span>
      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-tether-500/10 text-tether-400 opacity-0 group-hover:opacity-100 transition-opacity">
        1:1
      </span>
    </div>
    <h3 className="text-lg font-bold text-white mb-0.5">{coin.tetherCode}</h3>
    <p className="text-sm text-gray-500 mb-2">{coin.tetherName}</p>
    <div className="flex items-center gap-2 text-xs text-gray-600">
      <span className="bg-white/5 px-2 py-0.5 rounded">{coin.code}</span>
      <span>{coin.symbol}</span>
    </div>
    <div className="mt-3 pt-3 border-t border-white/5">
      <p className="text-xs text-gray-500">{coin.country}</p>
    </div>
  </button>
);

const CoinDetailModal: React.FC<{
  coin: NationalCoin;
  onClose: () => void;
}> = ({ coin, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    />
    <div className="relative bg-[#111] rounded-3xl shadow-2xl max-w-md w-full p-8 border border-white/10">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-xl transition-colors"
      >
        <X className="w-5 h-5 text-gray-500" />
      </button>

      <div className="text-center mb-6">
        <span className="text-5xl mb-4 block">{coin.flag}</span>
        <h3 className="text-2xl font-bold text-white">{coin.tetherCode}</h3>
        <p className="text-gray-400">{coin.tetherName}</p>
      </div>

      <div className="space-y-4">
        <div className="bg-black/50 rounded-xl p-4 border border-white/5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">National Currency</p>
              <p className="font-semibold text-white">
                {coin.code} ({coin.symbol})
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Country</p>
              <p className="font-semibold text-white">{coin.country}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Region</p>
              <p className="font-semibold text-white">{coin.region}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Peg Ratio</p>
              <p className="font-semibold text-tether-400">1:1</p>
            </div>
          </div>
        </div>

        <div className="bg-tether-500/10 rounded-xl p-4 border border-tether-500/20">
          <p className="text-xs font-bold text-tether-400 mb-2">How it works</p>
          <div className="flex items-center gap-3">
            <div className="text-center">
              <p className="text-lg font-bold text-white">100 {coin.code}</p>
              <p className="text-xs text-gray-500">In your bank</p>
            </div>
            <ArrowRight className="w-5 h-5 text-tether-500 flex-shrink-0" />
            <div className="text-center">
              <p className="text-lg font-bold text-tether-400">
                100 {coin.tetherCode}
              </p>
              <p className="text-xs text-gray-500">In Tether Nations</p>
            </div>
          </div>
        </div>

        <div className="bg-tether-500/5 rounded-xl p-4 border border-tether-500/10">
          <p className="text-xs font-bold text-tether-400 mb-1">Rate to USD</p>
          <p className="text-lg font-bold text-white">
            1 {coin.code} = $
            {coin.sampleRate.toFixed(coin.sampleRate < 0.01 ? 6 : 4)} USD
          </p>
        </div>
      </div>
    </div>
  </div>
);

const CurrencyShowcase: React.FC<{ fullPage?: boolean }> = ({
  fullPage = false,
}) => {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCoin, setSelectedCoin] = useState<NationalCoin | null>(null);
  const [showAll, setShowAll] = useState(fullPage);

  const filteredCoins = useMemo(() => {
    let coins = nationalCoins;
    if (selectedRegion !== "All")
      coins = coins.filter((c) => c.region === selectedRegion);
    if (search) {
      const q = search.toLowerCase();
      coins = coins.filter(
        (c) =>
          c.tetherCode.toLowerCase().includes(q) ||
          c.tetherName.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q),
      );
    }
    return coins;
  }, [search, selectedRegion]);

  const displayCoins = showAll ? filteredCoins : filteredCoins.slice(0, 16);

  return (
    <section
      className={`py-20 ${fullPage ? "pt-24" : ""} bg-black relative overflow-hidden`}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-tether-500/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-tether-500/10 border border-tether-500/20 rounded-full px-4 py-1.5 mb-6">
            <Globe className="w-4 h-4 text-tether-500" />
            <span className="text-sm font-medium text-tether-400">
              195+ National Coins
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
            One Coin for Every Nation
          </h2>
          <p className="text-lg text-gray-400">
            Each national coin is pegged 1:1 to its country's currency. Your
            money, your denomination, everywhere.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={"coins_search_placeholder"}
              className="w-full pl-12 pr-4 py-3.5 bg-[#0a0a0a] border border-white/10 rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-tether-500/20 focus:border-tether-500/40 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-gray-500 hover:text-white" />
              </button>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  selectedRegion === region
                    ? "bg-tether-500 text-white shadow-lg shadow-tether-500/25"
                    : "bg-[#0a0a0a] border border-white/10 text-gray-400 hover:border-tether-500/30 hover:text-tether-400"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            {"coins_showing"}{" "}
            <span className="font-semibold text-gray-300">
              {displayCoins.length}
            </span>{" "}
            {"coins_of"}{" "}
            <span className="font-semibold text-gray-300">
              {filteredCoins.length}
            </span>{" "}
            {"nav_currencies"}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {displayCoins.map((coin) => (
            <CoinCard
              key={coin.tetherCode}
              coin={coin}
              onClick={() => setSelectedCoin(coin)}
            />
          ))}
        </div>

        {!showAll && filteredCoins.length > 16 && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 bg-white/5 border border-white/10 text-gray-300 font-semibold rounded-xl hover:border-tether-500/30 hover:bg-tether-500/5 transition-all inline-flex items-center gap-2"
            >
              View all ({filteredCoins.length})
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {filteredCoins.length === 0 && (
          <div className="text-center py-16">
            <Globe className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-400">
              {"coins_none"}
            </p>
            <p className="text-sm text-gray-600">{"coins_none_help"}</p>
          </div>
        )}
      </div>

      {selectedCoin && (
        <CoinDetailModal
          coin={selectedCoin}
          onClose={() => setSelectedCoin(null)}
        />
      )}
    </section>
  );
};

export default CurrencyShowcase;
