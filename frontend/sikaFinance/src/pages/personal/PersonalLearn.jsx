import { useState } from "react";
import {
  GraduationCap,
  TrendingUp,
  ShieldAlert,
  Landmark,
  PiggyBank,
  Briefcase,
  AlertCircle,
  Shield,
  Zap,
  ExternalLink,
  BookOpen,
} from "lucide-react";

const PersonalLearn = () => {
  // State for the TVM Calculator
  const [presentValue, setPresentValue] = useState(500);
  const [years, setYears] = useState(5);
  const [interestRate, setInterestRate] = useState(15);

  // The Correct TVM Formula: FV = PV * (1 + r)^t
  const calculateFutureValue = () => {
    const r = interestRate / 100;
    const futureValue = presentValue * Math.pow(1 + r, years);
    return Math.round(futureValue);
  };

  const futureValue = calculateFutureValue();
  const interestEarned = futureValue - presentValue;

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      {/* Page Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
          <GraduationCap size={32} />
        </div>
        <h2 className="text-4xl font-bold text-base-content mb-4">
          Master Your Money.
        </h2>
        <p className="text-lg text-base-content/60 max-w-2xl mx-auto">
          Financial freedom isn't about how much you make; it's about how you
          structure it. Let's build your personal treasury.
        </p>
      </div>

      {/* --- PART 1: THE 3-ACCOUNT SYSTEM --- */}
      <div>
        <h3 className="text-2xl font-bold text-base-content mb-6">
          The 3-Account Architecture
        </h3>
        <p className="text-base-content/70 mb-6">
          Just like a business, you need a treasury. Every cedi you earn should
          flow into one of these three distinct buckets.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Account 1: Savings/Free Money */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
              <PiggyBank size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2">1. The Savings Account</h4>
            <p className="text-sm text-base-content/70 mb-3">
              This is your <strong>Free Money</strong>. After paying yourself a
              salary and deducting fixed charges, this is what you use to fund
              your personal projects (laptops, clothes, outings).
            </p>
            <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded">
              Used in: Projects Page
            </span>
          </div>

          {/* Account 2: Investment */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
            <div className="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center mb-4">
              <TrendingUp size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2">2. Long-Term Investment</h4>
            <p className="text-sm text-base-content/70 mb-3">
              This is your <strong>Wealth Engine</strong>.{" "}
              <span className="text-error font-bold">
                Money sitting idle here does not grow.
              </span>{" "}
              It must be deployed into assets to generate revenue.
            </p>
            <span className="text-xs font-bold text-success bg-success/5 px-2 py-1 rounded">
              Used in: TVM Calculator
            </span>
          </div>

          {/* Account 3: Emergency */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
            <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center mb-4">
              <ShieldAlert size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2">3. Emergency Fund</h4>
            <p className="text-sm text-base-content/70 mb-3">
              This is your <strong>Safety Net</strong>. It covers unexpected
              life events (medical bills, job loss). It is mandatory (10%) and
              must be kept in highly liquid, safe assets.
            </p>
            <span className="text-xs font-bold text-secondary bg-secondary/5 px-2 py-1 rounded">
              Used in: Protection Step
            </span>
          </div>
        </div>
      </div>

      {/* --- PART 2: THE TVM CALCULATOR --- */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-base-300/50">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="text-primary" size={28} />
          <h3 className="text-2xl font-bold text-base-content">
            The Time Value of Money (TVM)
          </h3>
        </div>
        <p className="text-base-content/70 mb-8">
          Now look at your <strong>Long-Term Investment Account</strong>. The
          TVM means a Cedi today is worth more than a Cedi tomorrow. If you
          invest your <strong>10% mandatory investment</strong> into an asset,
          it grows exponentially. Move the sliders to see your Future Value
          (FV).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Present Value (Your 10% Investment)</span>
                <span className="text-primary font-bold">
                  {presentValue.toLocaleString()} GHS
                </span>
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={presentValue}
                onChange={(e) => setPresentValue(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Years Invested</span>
                <span className="text-primary font-bold">{years} Years</span>
              </label>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Expected Interest Rate (T-Bill)</span>
                <span className="text-primary font-bold">{interestRate}%</span>
              </label>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="range range-primary"
              />
            </div>
          </div>

          {/* Results */}
          <div className="bg-primary/5 rounded-2xl p-6 flex flex-col justify-center border border-primary/10">
            <p className="text-sm text-base-content/60 mb-1">
              Future Value (FV)
            </p>
            <h4 className="text-4xl font-bold text-primary mb-4">
              {futureValue.toLocaleString()}{" "}
              <span className="text-xl">GHS</span>
            </h4>

            <div className="space-y-2 text-sm text-base-content/70 border-t border-primary/10 pt-4">
              <div className="flex justify-between">
                <span>Present Value (PV):</span>
                <span className="font-bold text-base-content">
                  {presentValue.toLocaleString()} GHS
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

      {/* --- PART 3: HOW TO INVEST --- */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-base-content">
          How to find Investment Opportunities
        </h3>
        <p className="text-base-content/70 mb-4">
          Now that you have money in your Investment Account, where do you put
          it? Here are the 3 most common options in Ghana, ranked by risk.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Low Risk */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-success/30">
            <div className="flex items-center gap-2 text-success mb-3">
              <Shield size={20} />
              <span className="font-bold text-sm uppercase">Low Risk</span>
            </div>
            <h4 className="font-bold mb-2">Treasury Bills (T-Bills)</h4>
            <p className="text-sm text-base-content/70 mb-3">
              Loans you give to the Government of Ghana. Backed by the state.
              Currently offering ~15-25% interest.
            </p>
            <span className="text-xs font-medium text-success">
              Best for: Emergency Funds
            </span>
          </div>

          {/* Medium Risk */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-warning/30">
            <div className="flex items-center gap-2 text-warning mb-3">
              <Zap size={20} />
              <span className="font-bold text-sm uppercase">Medium Risk</span>
            </div>
            <h4 className="font-bold mb-2">Mutual Funds</h4>
            <p className="text-sm text-base-content/70 mb-3">
              A pool of money managed by professionals. They invest in a mix of
              stocks and bonds. Returns vary.
            </p>
            <span className="text-xs font-medium text-warning">
              Best for: Long-Term goals
            </span>
          </div>

          {/* High Risk */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-error/30">
            <div className="flex items-center gap-2 text-error mb-3">
              <AlertCircle size={20} />
              <span className="font-bold text-sm uppercase">High Risk</span>
            </div>
            <h4 className="font-bold mb-2">Stocks / Crypto</h4>
            <p className="text-sm text-base-content/70 mb-3">
              Buying shares in companies (GSE) or digital assets. High potential
              returns, but you can lose your money.
            </p>
            <span className="text-xs font-medium text-error">
              Best for: Aggressive growth
            </span>
          </div>
        </div>
      </div>

      {/* --- PART 4: WHERE TO LEARN MORE --- */}
      <div className="bg-base-200 p-6 rounded-2xl border border-base-300/50">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="text-primary" size={24} />
          <h4 className="font-bold text-lg">Continue Learning</h4>
        </div>
        <p className="text-sm text-base-content/70 mb-4">
          Before you invest, always do your own research. Here are trusted
          resources in Ghana:
        </p>

        <div className="space-y-3">
          <a
            href="https://www.bog.gov.gh"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-base-100 transition-colors border border-base-300"
          >
            <span className="font-medium text-sm">
              Bank of Ghana (T-Bill Rates)
            </span>
            <ExternalLink size={16} className="text-primary" />
          </a>
          <a
            href="https://sec.gov.gh"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-base-100 transition-colors border border-base-300"
          >
            <span className="font-medium text-sm">
              Securities & Exchange Commission (Licensed Dealers)
            </span>
            <ExternalLink size={16} className="text-primary" />
          </a>
          <a
            href="https://gse.com.gh"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-base-100 transition-colors border border-base-300"
          >
            <span className="font-medium text-sm">Ghana Stock Exchange</span>
            <ExternalLink size={16} className="text-primary" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonalLearn;
