"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calculator, TrendingUp, Home } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/animations/Counter";

type Tab = "roi" | "mortgage";

export default function InvestmentCalculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState<Tab>("roi");

  const [roiInputs, setRoiInputs] = useState({
    investment: 50000000,
    annualAppreciation: 8,
    rentalYield: 4,
    years: 5,
  });

  const [mortgageInputs, setMortgageInputs] = useState({
    propertyValue: 100000000,
    downPayment: 25,
    interestRate: 8.5,
    tenure: 20,
  });

  const calculateROI = () => {
    const { investment, annualAppreciation, rentalYield, years } = roiInputs;
    const appreciationGain =
      investment * Math.pow(1 + annualAppreciation / 100, years) - investment;
    const rentalIncome = investment * (rentalYield / 100) * years;
    const totalReturn = appreciationGain + rentalIncome;
    const roiPercent = (totalReturn / investment) * 100;
    return { totalReturn, roiPercent, appreciationGain, rentalIncome };
  };

  const calculateMortgage = () => {
    const { propertyValue, downPayment, interestRate, tenure } = mortgageInputs;
    const loanAmount = propertyValue * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const months = tenure * 12;
    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - loanAmount;
    return { emi, totalPayment, totalInterest, loanAmount };
  };

  const roi = calculateROI();
  const mortgage = calculateMortgage();

  const formatCr = (amount: number) =>
    `₹${(amount / 10000000).toFixed(2)} Cr`;

  return (
    <section id="calculator" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-deep/20 via-transparent to-emerald-deep/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Smart Investment"
          title="Investment Calculator"
          description="Make informed decisions with our advanced ROI and mortgage calculators."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-strong luxury-shadow mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-3xl"
        >
          <div className="flex border-b border-gold/10">
            {[
              { id: "roi" as Tab, label: "ROI Calculator", shortLabel: "ROI", icon: TrendingUp },
              { id: "mortgage" as Tab, label: "Mortgage Calculator", shortLabel: "Mortgage", icon: Home },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 items-center justify-center gap-1.5 py-4 text-xs transition-all sm:gap-2 sm:py-5 sm:text-sm ${
                  activeTab === tab.id
                    ? "bg-gold/10 text-gold border-b-2 border-gold"
                    : "text-soft-gray/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6 md:p-10">
            {activeTab === "roi" ? (
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Investment Amount (₹)
                    </label>
                    <Input
                      type="number"
                      value={roiInputs.investment}
                      onChange={(e) =>
                        setRoiInputs({ ...roiInputs, investment: +e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Annual Appreciation (%)
                    </label>
                    <Input
                      type="number"
                      value={roiInputs.annualAppreciation}
                      onChange={(e) =>
                        setRoiInputs({
                          ...roiInputs,
                          annualAppreciation: +e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Rental Yield (%)
                    </label>
                    <Input
                      type="number"
                      value={roiInputs.rentalYield}
                      onChange={(e) =>
                        setRoiInputs({ ...roiInputs, rentalYield: +e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Investment Period (Years)
                    </label>
                    <Input
                      type="number"
                      value={roiInputs.years}
                      onChange={(e) =>
                        setRoiInputs({ ...roiInputs, years: +e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="rounded-2xl border border-gold/20 bg-gold/5 p-8 text-center">
                    <Calculator className="mx-auto h-8 w-8 text-gold mb-4" />
                    <p className="text-xs tracking-wider text-soft-gray/50 uppercase">
                      Total Return
                    </p>
                    <p className="mt-2 font-serif text-3xl text-gold sm:text-4xl">
                      {formatCr(roi.totalReturn)}
                    </p>
                    <p className="mt-2 text-lg text-white">
                      {roi.roiPercent.toFixed(1)}% ROI
                    </p>
                    <div className="mt-6 space-y-2 text-left text-sm">
                      <div className="flex justify-between text-soft-gray/60">
                        <span>Appreciation Gain</span>
                        <span className="text-white">{formatCr(roi.appreciationGain)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/60">
                        <span>Rental Income</span>
                        <span className="text-white">{formatCr(roi.rentalIncome)}</span>
                      </div>
                    </div>
                    <div className="mt-6 h-2 overflow-hidden rounded-full bg-emerald-deep">
                      <motion.div
                        className="h-full gold-gradient"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${Math.min(roi.roiPercent, 100)}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Property Value (₹)
                    </label>
                    <Input
                      type="number"
                      value={mortgageInputs.propertyValue}
                      onChange={(e) =>
                        setMortgageInputs({
                          ...mortgageInputs,
                          propertyValue: +e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Down Payment (%)
                    </label>
                    <Input
                      type="number"
                      value={mortgageInputs.downPayment}
                      onChange={(e) =>
                        setMortgageInputs({
                          ...mortgageInputs,
                          downPayment: +e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Interest Rate (%)
                    </label>
                    <Input
                      type="number"
                      step="0.1"
                      value={mortgageInputs.interestRate}
                      onChange={(e) =>
                        setMortgageInputs({
                          ...mortgageInputs,
                          interestRate: +e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                      Loan Tenure (Years)
                    </label>
                    <Input
                      type="number"
                      value={mortgageInputs.tenure}
                      onChange={(e) =>
                        setMortgageInputs({
                          ...mortgageInputs,
                          tenure: +e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="rounded-2xl border border-gold/20 bg-gold/5 p-8 text-center">
                    <Home className="mx-auto h-8 w-8 text-gold mb-4" />
                    <p className="text-xs tracking-wider text-soft-gray/50 uppercase">
                      Monthly EMI
                    </p>
                    <p className="mt-2 font-serif text-3xl text-gold sm:text-4xl">
                      ₹{Math.round(mortgage.emi).toLocaleString("en-IN")}
                    </p>
                    <div className="mt-6 space-y-2 text-left text-sm">
                      <div className="flex justify-between text-soft-gray/60">
                        <span>Loan Amount</span>
                        <span className="text-white">{formatCr(mortgage.loanAmount)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/60">
                        <span>Total Interest</span>
                        <span className="text-white">{formatCr(mortgage.totalInterest)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/60">
                        <span>Total Payment</span>
                        <span className="text-white">{formatCr(mortgage.totalPayment)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <Button variant="outline" data-cursor="pointer">
                Get Detailed Report
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
