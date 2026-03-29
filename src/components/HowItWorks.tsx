import React, { useState } from "react";
import {
  Wallet,
  ArrowDownUp,
  Cpu,
  Building2,
  CheckCircle2,
  ArrowRight,
  Clock,
  Shield,
  Zap,
} from "lucide-react";
import {t as translate } from "@/lib/i18n";


const t = (key: string, vars?: Record<string, string | number>) =>
  translate("en", key, vars);

const getSteps = (t: (key: string) => string) => [
  {
    icon: Wallet,
    title: "Send In Your Currency",
    description:
      "Enter thr amount in your national coin. your 100 CAD becomes 100 CANT, pegged 1:1 to your local currency ",
    detail: "how_step_1_detail",
    color: "from-tether-500 to-tether-600",
    bgColor: "bg-tether-500/10",
    borderColor: "border-tether-500/20",
  },
  {
    icon: ArrowDownUp,
    title: "Smart Contract Conversion",
    description:
      "Behind the scenes, smart contracts convert your national coin to USDT — completely invisible to you.",
    detail:
      "Behind the scenes, smart contracts convert your national coin to USDT — completely invisible to you.",
    color: "from-tether-400 to-tether-500",
    bgColor: "bg-tether-400/10",
    borderColor: "border-tether-400/20",
  },
  {
    icon: Cpu,
    title: "Blockchain Transfer",
    description:
      "USDT travels across the blockchain network at lightning speed — the fastest way to move money globally.",
    detail: "how_step_3_detail",
    color: "from-tether-500 to-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: Building2,
    title: "Exchange & Depsoit",
    description:
      "USDT is sold for USD at an exchange hub, then deposited directly into the recipient's linked bank account.",
    detail: "how_step_4_detail",
    color: "from-emerald-500 to-tether-500",
    bgColor: "bg-tether-500/10",
    borderColor: "border-tether-500/20",
  },
  {
    icon: CheckCircle2,
    title: "Received in Local Currency",
    description:
      "The recipient sees the money in their national coin — their bank converts USD to their local currency automatically.",
    detail: "how_step_5_detail",
    color: "from-tether-400 to-tether-600",
    bgColor: "bg-tether-500/10",
    borderColor: "border-tether-500/20",
  },
];

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = getSteps(t);

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tether-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-tether-500/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-tether-500/10 border border-tether-500/20 rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-tether-500" />
            <span className="text-sm font-medium text-tether-400">
              5-Stage Process
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
            How Your Money Travels the World
          </h2>
          <p className="text-lg text-gray-400">
            Crypto-powered, human-friendly. The blockchain does the heavy
            lifting while you enjoy a seamless experience.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                  activeStep === i
                    ? `${step.bgColor} ${step.borderColor} tether-glow`
                    : "bg-[#0a0a0a] border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      activeStep === i
                        ? `bg-gradient-to-br ${step.color} text-white shadow-lg`
                        : "bg-white/5 text-gray-500"
                    }`}
                  >
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          activeStep === i
                            ? "bg-tether-500/20 text-tether-400"
                            : "bg-white/5 text-gray-500"
                        }`}
                      >
                        Step {i + 1}
                      </span>
                      {i < steps.length - 1 && activeStep > i && (
                        <CheckCircle2 className="w-4 h-4 text-tether-500" />
                      )}
                    </div>
                    <h3
                      className={`text-lg font-bold mb-1 ${
                        activeStep === i ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        activeStep === i ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right - Detail Card */}
          <div className="lg:sticky lg:top-24">
            <div
              className={`rounded-3xl p-8 bg-[#0a0a0a] border ${steps[activeStep].borderColor} transition-all duration-500 tether-glow`}
            >
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center mb-6 shadow-xl`}
              >
                {React.createElement(steps[activeStep].icon, {
                  className: "w-10 h-10 text-white",
                })}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {steps[activeStep].title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                {steps[activeStep].detail}
              </p>

              <div className="bg-black/50 rounded-2xl p-6 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Transfer Progress
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>
                      ~{activeStep < 2 ? "30s" : activeStep < 4 ? "1m" : "2m"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {steps.map((_, i) => (
                    <React.Fragment key={i}>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          i <= activeStep
                            ? `bg-gradient-to-br ${steps[i].color} text-white`
                            : "bg-white/5 text-gray-600"
                        }`}
                      >
                        {i + 1}
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                            i < activeStep
                              ? "bg-gradient-to-r from-tether-500 to-tether-400"
                              : "bg-white/5"
                          }`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-black/50 rounded-xl p-4 border border-white/5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Example Transfer
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">100 CANT</p>
                    <p className="text-xs text-gray-500">Canada</p>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <ArrowRight className="w-4 h-4" />
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        activeStep >= 1 && activeStep <= 3
                          ? "bg-tether-500/20 text-tether-400"
                          : "bg-white/5 text-gray-600"
                      }`}
                    >
                      {activeStep >= 1 && activeStep <= 3 ? "USDT" : "..."}
                    </div>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">5,850 RUST</p>
                    <p className="text-xs text-gray-500">Russia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
