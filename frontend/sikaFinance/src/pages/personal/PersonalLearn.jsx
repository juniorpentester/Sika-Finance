import { useState } from "react";
import {
  GraduationCap,
  TrendingUp,
  ShieldAlert,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const PersonalLearn = () => {
  // State for the TVM Calculator
  const [monthlySaving, setMonthlySaving] = useState(200);
  const [years, setYears] = useState(5);
  const [interestRate, setInterestRate] = useState(10);

  // Time Value of Money Calculation (Compound Interest Formula)
  // Future Value = P * (((1 + r)^n - 1) / r)
  const calculateFutureValue = () => {
    const r = interestRate / 100 / 12; // monthly rate
    const n = years * 12; // total months
    if (r === 0) return monthlySaving * n;
    return monthlySaving * ((Math.pow(1 + r, n) - 1) / r);
  };

  const futureValue = Math.round(calculateFutureValue());
  const totalInvested = monthlySaving * years * 12;
  const interestEarned = futureValue - totalInvested;

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
          <GraduationCap size={32} />
        </div>
        <h2 className="text-4xl font-bold text-base-content mb-4">
          Master Your Money.
        </h2>
        <p className="text-lg text-base-content/60 max-w-2xl mx-auto">
          Financial freedom isn't about how much you make; it's about how much
          you keep and how hard your money works for you.
        </p>
      </div>

      {/* Interactive TVM Calculator */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-base-300/50">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-primary" size={28} />
          <h3 className="text-2xl font-bold text-base-content">
            The Magic of Compounding (TVM)
          </h3>
        </div>
        <p className="text-base-content/70 mb-8">
          The Time Value of Money means that a Cedi today is worth more than a
          Cedi tomorrow. If you invest your money, it grows over time through
          compound interest. Move the sliders to see your money grow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Monthly Investment</span>
                <span className="text-primary font-bold">
                  {monthlySaving} GHS
                </span>
              </label>
              <input
                type="range"
                min="50"
                max="2000"
                step="50"
                value={monthlySaving}
                onChange={(e) => setMonthlySaving(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Years to Invest</span>
                <span className="text-primary font-bold">{years} Years</span>
              </label>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Expected Interest Rate</span>
                <span className="text-primary font-bold">{interestRate}%</span>
              </label>
              <input
                type="range"
                min="5"
                max="25"
                step="1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="range range-primary"
              />
            </div>
          </div>

          {/* Results */}
          <div className="bg-primary/5 rounded-2xl p-6 flex flex-col justify-center border border-primary/10">
            <p className="text-sm text-base-content/60 mb-1">Future Value</p>
            <h4 className="text-4xl font-bold text-primary mb-4">
              {futureValue.toLocaleString()}{" "}
              <span className="text-xl">GHS</span>
            </h4>

            <div className="space-y-2 text-sm text-base-content/70 border-t border-primary/10 pt-4">
              <div className="flex justify-between">
                <span>Total Invested:</span>
                <span className="font-bold text-base-content">
                  {totalInvested.toLocaleString()} GHS
                </span>
              </div>
              <div className="flex justify-between text-success">
                <span>Interest Earned:</span>
                <span className="font-bold">
                  +{interestEarned.toLocaleString()} GHS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: The Sika Method */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-success/10 text-success rounded-xl flex items-center justify-center mb-4">
            <ShieldAlert size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">Why protect 20% first?</h4>
          <p className="text-sm text-base-content/70">
            The "Pay Yourself First" principle is the golden rule of finance. By
            moving 20% of your income (10% to an emergency fund, 10% to
            investments) before you pay bills, you ensure that your future self
            is taken care of, no matter what happens today.
          </p>
        </div>

        {/* Card 2: Treasury Bills */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center mb-4">
            <Sparkles size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">What is a Treasury Bill?</h4>
          <p className="text-sm text-base-content/70">
            A Treasury Bill (T-Bill) is a safe way to invest your money with the
            government for a short period (usually 91, 182, or 364 days). You
            buy it at a discount, and when it matures, you get the full amount
            back plus interest. It is the safest way to beat inflation in Ghana.
          </p>
        </div>

        {/* Card 3: The Rule of 72 */}
        <div className="bg-primary text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-bold text-lg mb-2">The Rule of 72</h4>
            <p className="text-sm text-white/80 mb-4">
              Want to know how long it will take to double your money? Just
              divide 72 by your annual interest rate.
            </p>
            <div className="bg-white/10 p-3 rounded-xl text-center font-mono text-sm backdrop-blur-sm">
              72 ÷ 10% Interest = 7.2 Years
            </div>
          </div>
        </div>

        {/* Card 4: CTA */}
        <div className="bg-base-200 p-6 rounded-2xl border border-base-300/50 flex flex-col justify-center">
          <h4 className="font-bold text-lg mb-2">Ready to grow?</h4>
          <p className="text-sm text-base-content/70 mb-4">
            Now that you understand the power of time and money, let's look at
            your own numbers.
          </p>
          <a
            href="/personal/overview"
            className="btn btn-sm btn-primary w-fit rounded-lg"
          >
            Go to Overview <ArrowRight size={16} className="ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonalLearn;
