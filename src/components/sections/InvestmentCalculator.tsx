import { Calculator, TrendingUp, Home } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/SectionHeading";

type SearchParams = Record<string, string | string[] | undefined>;

function num(params: SearchParams, key: string, fallback: number) {
  const raw = params[key];
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatCr(amount: number) {
  return `₹${(amount / 10000000).toFixed(2)} Cr`;
}

export default function InvestmentCalculator({
  params = {},
}: {
  params?: SearchParams;
}) {
  const calc = (Array.isArray(params.calc) ? params.calc[0] : params.calc) === "mortgage"
    ? "mortgage"
    : "roi";

  const investment = num(params, "investment", 50000000);
  const annualAppreciation = num(params, "annualAppreciation", 8);
  const rentalYield = num(params, "rentalYield", 4);
  const years = num(params, "years", 5);

  const propertyValue = num(params, "propertyValue", 100000000);
  const downPayment = num(params, "downPayment", 25);
  const interestRate = num(params, "interestRate", 8.5);
  const tenure = num(params, "tenure", 20);

  const appreciationGain =
    investment * Math.pow(1 + annualAppreciation / 100, years) - investment;
  const rentalIncome = investment * (rentalYield / 100) * years;
  const totalReturn = appreciationGain + rentalIncome;
  const roiPercent = (totalReturn / investment) * 100;

  const loanAmount = propertyValue * (1 - downPayment / 100);
  const monthlyRate = interestRate / 100 / 12;
  const months = tenure * 12;
  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - loanAmount;

  const labelClass = "mb-2 block text-xs tracking-wider text-gold uppercase";

  return (
    <section id="calculator" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-deep/20 via-transparent to-emerald-deep/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Smart Investment"
          title="Investment Calculator"
          description="Make informed decisions with our advanced ROI and mortgage calculators."
        />

        <div className="glass-strong luxury-shadow mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-3xl">
          <div className="flex border-b border-gold/10">
            <a
              href="/?calc=roi#calculator"
              className={`flex flex-1 items-center justify-center gap-1.5 py-4 text-xs sm:gap-2 sm:py-5 sm:text-sm ${
                calc === "roi"
                  ? "border-b-2 border-gold bg-gold/10 text-gold"
                  : "text-soft-gray/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="sm:hidden">ROI</span>
              <span className="hidden sm:inline">ROI Calculator</span>
            </a>
            <a
              href="/?calc=mortgage#calculator"
              className={`flex flex-1 items-center justify-center gap-1.5 py-4 text-xs sm:gap-2 sm:py-5 sm:text-sm ${
                calc === "mortgage"
                  ? "border-b-2 border-gold bg-gold/10 text-gold"
                  : "text-soft-gray/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="sm:hidden">Mortgage</span>
              <span className="hidden sm:inline">Mortgage Calculator</span>
            </a>
          </div>

          <form action="/#calculator" method="get" className="p-5 sm:p-6 md:p-10">
            <input type="hidden" name="calc" value={calc} />

            {calc === "roi" ? (
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <label htmlFor="investment" className={labelClass}>
                      Investment Amount (₹)
                    </label>
                    <Input id="investment" name="investment" type="number" defaultValue={investment} />
                  </div>
                  <div>
                    <label htmlFor="annualAppreciation" className={labelClass}>
                      Annual Appreciation (%)
                    </label>
                    <Input
                      id="annualAppreciation"
                      name="annualAppreciation"
                      type="number"
                      defaultValue={annualAppreciation}
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalYield" className={labelClass}>
                      Rental Yield (%)
                    </label>
                    <Input id="rentalYield" name="rentalYield" type="number" defaultValue={rentalYield} />
                  </div>
                  <div>
                    <label htmlFor="years" className={labelClass}>
                      Investment Period (Years)
                    </label>
                    <Input id="years" name="years" type="number" defaultValue={years} />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="rounded-2xl border border-gold/20 bg-gold/5 p-8 text-center">
                    <Calculator className="mx-auto mb-4 h-8 w-8 text-gold" />
                    <p className="text-xs tracking-wider text-soft-gray/80 uppercase">
                      Total Return
                    </p>
                    <p className="mt-2 font-serif text-3xl text-gold sm:text-4xl">
                      {formatCr(totalReturn)}
                    </p>
                    <p className="mt-2 text-lg text-white">{roiPercent.toFixed(1)}% ROI</p>
                    <div className="mt-6 space-y-2 text-left text-sm">
                      <div className="flex justify-between text-soft-gray/80">
                        <span>Appreciation Gain</span>
                        <span className="text-white">{formatCr(appreciationGain)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/80">
                        <span>Rental Income</span>
                        <span className="text-white">{formatCr(rentalIncome)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <label htmlFor="propertyValue" className={labelClass}>
                      Property Value (₹)
                    </label>
                    <Input id="propertyValue" name="propertyValue" type="number" defaultValue={propertyValue} />
                  </div>
                  <div>
                    <label htmlFor="downPayment" className={labelClass}>
                      Down Payment (%)
                    </label>
                    <Input id="downPayment" name="downPayment" type="number" defaultValue={downPayment} />
                  </div>
                  <div>
                    <label htmlFor="interestRate" className={labelClass}>
                      Interest Rate (%)
                    </label>
                    <Input
                      id="interestRate"
                      name="interestRate"
                      type="number"
                      step="0.1"
                      defaultValue={interestRate}
                    />
                  </div>
                  <div>
                    <label htmlFor="tenure" className={labelClass}>
                      Loan Tenure (Years)
                    </label>
                    <Input id="tenure" name="tenure" type="number" defaultValue={tenure} />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="rounded-2xl border border-gold/20 bg-gold/5 p-8 text-center">
                    <Home className="mx-auto mb-4 h-8 w-8 text-gold" />
                    <p className="text-xs tracking-wider text-soft-gray/80 uppercase">
                      Monthly EMI
                    </p>
                    <p className="mt-2 font-serif text-3xl text-gold sm:text-4xl">
                      ₹{Math.round(emi).toLocaleString("en-IN")}
                    </p>
                    <div className="mt-6 space-y-2 text-left text-sm">
                      <div className="flex justify-between text-soft-gray/80">
                        <span>Loan Amount</span>
                        <span className="text-white">{formatCr(loanAmount)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/80">
                        <span>Total Interest</span>
                        <span className="text-white">{formatCr(totalInterest)}</span>
                      </div>
                      <div className="flex justify-between text-soft-gray/80">
                        <span>Total Payment</span>
                        <span className="text-white">{formatCr(totalPayment)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-8 text-sm font-medium text-emerald-deep transition-colors hover:bg-gold-champagne"
              >
                Calculate
              </button>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-gold/40 px-8 text-sm font-medium text-gold transition-colors hover:bg-gold/10"
              >
                Get Detailed Report
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
