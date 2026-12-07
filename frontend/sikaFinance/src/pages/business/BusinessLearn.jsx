import { useState } from "react";
import {
  BookOpen,
  TrendingUp,
  AlertTriangle,
  Briefcase,
  Percent,
  Landmark,
  DollarSign,
  Package,
  ExternalLink,
} from "lucide-react";

const BusinessLearn = () => {
  // State for the Interactive Margin Calculator
  const [revenue, setRevenue] = useState(5000);
  const [costOfGoods, setCostOfGoods] = useState(2000);
  const [operatingExpenses, setOperatingExpenses] = useState(1000);

  // Calculations
  const grossProfit = revenue - costOfGoods;
  const netProfit = grossProfit - operatingExpenses;
  const grossMargin =
    revenue > 0 ? Math.round((grossProfit / revenue) * 100) : 0;
  const netMargin = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      {/* Page Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-teal-950">
          <BookOpen size={32} />
        </div>
        <h2 className="text-4xl font-bold text-teal-950 mb-4">
          Master Your Business.
        </h2>
        <p className="text-lg text-teal-950 max-w-2xl mx-auto">
          Revenue is vanity, profit is sanity, but cash is king. Let's learn the
          metrics that keep your business alive and growing.
        </p>
      </div>

      {/* --- PART 1: THE CASH GAP WARNING --- */}
      <div className="bg-secondary/10 border border-secondary/20 p-6 rounded-2xl flex flex-col md:flex-row items-start gap-4">
        <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary shrink-0">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h4 className="font-bold text-secondary text-lg mb-1">
            The Cash Gap (Le Décalage de Trésorerie)
          </h4>
          <p className="text-sm text-teal-950/80">
            In business, being "profitable" on paper doesn't mean you have cash.
            If you deliver goods today but get paid in 30 days, you still have
            to pay your suppliers *today*. Sika's **Realistic Treasury** feature
            helps you anticipate this gap so you never run out of cash.
          </p>
        </div>
      </div>

      {/* --- PART 2: INTERACTIVE MARGIN CALCULATOR --- */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-base-300/50">
        <div className="flex items-center gap-3 mb-4">
          <Percent className="text-primary" size={28} />
          <h3 className="text-2xl font-bold text-base-content">
            Gross vs. Net Margin
          </h3>
        </div>
        <p className="text-base-content/70 mb-8">
          Many entrepreneurs think they are making money because sales are high.
          But after paying for the goods and the operating costs (rent,
          transport, electricity), what is really left? Use this calculator to
          find your true margin.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Monthly Revenue (Sales)</span>
                <span className="text-primary font-bold">
                  {revenue.toLocaleString()} GHS
                </span>
              </label>
              <input
                type="range"
                min="1000"
                max="50000"
                step="500"
                value={revenue}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Cost of Goods Sold (Stock)</span>
                <span className="text-error font-bold">
                  {costOfGoods.toLocaleString()} GHS
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="30000"
                step="500"
                value={costOfGoods}
                onChange={(e) => setCostOfGoods(Number(e.target.value))}
                className="range range-error"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium mb-2">
                <span>Operating Expenses (Rent, Transport)</span>
                <span className="text-warning font-bold">
                  {operatingExpenses.toLocaleString()} GHS
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="20000"
                step="500"
                value={operatingExpenses}
                onChange={(e) => setOperatingExpenses(Number(e.target.value))}
                className="range range-warning"
              />
            </div>
          </div>

          {/* Results */}
          <div className="bg-base-200 rounded-2xl p-6 flex flex-col justify-center border border-base-300">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-xs text-base-content/60 mb-1">
                  Gross Profit
                </p>
                <p className="text-xl font-bold text-base-content">
                  {grossProfit.toLocaleString()} GHS
                </p>
                <p className="text-xs text-success font-bold">
                  {grossMargin}% Margin
                </p>
              </div>
              <div>
                <p className="text-xs text-base-content/60 mb-1">Net Profit</p>
                <p
                  className={`text-xl font-bold ${netProfit > 0 ? "text-success" : "text-error"}`}
                >
                  {netProfit.toLocaleString()} GHS
                </p>
                <p
                  className={`text-xs font-bold ${netProfit > 0 ? "text-success" : "text-error"}`}
                >
                  {netMargin}% Margin
                </p>
              </div>
            </div>

            <div className="border-t border-base-300 pt-4">
              <p className="text-xs text-base-content/60 mb-2">
                What this means:
              </p>
              <p className="text-sm text-base-content/80">
                For every 100 GHS you sell, you actually keep{" "}
                <strong>{netMargin} GHS</strong> in your pocket after all
                expenses.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- PART 3: KEY BUSINESS CONCEPTS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: CAC */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
            <DollarSign size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">
            Customer Acquisition Cost (CAC)
          </h4>
          <p className="text-sm text-base-content/70">
            How much does it cost you to get one new client? If you spend 50 GHS
            on transport and calls to get a client, but that client only buys 30
            GHS of goods, you are losing money. Your CAC must always be lower
            than your Customer Lifetime Value (LTV).
          </p>
        </div>

        {/* Card 2: Inventory Turnover */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-warning/10 text-warning rounded-xl flex items-center justify-center mb-4">
            <Package size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">
            Inventory Turnover (Rotation de Stock)
          </h4>
          <p className="text-sm text-base-content/70">
            Your money should not sleep in a warehouse. Buy only what you can
            sell quickly. If you buy 100 bags of rice but sell only 10 per
            month, your cash is locked for 10 months. Fast turnover = more cash
            flow.
          </p>
        </div>

        {/* Card 3: Working Capital */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-success/10 text-success rounded-xl flex items-center justify-center mb-4">
            <Briefcase size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">
            Working Capital (Fonds de Roulement)
          </h4>
          <p className="text-sm text-base-content/70">
            This is the money you have available to run your daily operations.
            If you have 5,000 GHS in receivables (clients who owe you) but only
            500 GHS in cash, you are "rich on paper" but cannot pay your
            suppliers tomorrow.
          </p>
        </div>

        {/* Card 4: Leverage */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-base-300/50">
          <div className="w-10 h-10 bg-error/10 text-error rounded-xl flex items-center justify-center mb-4">
            <TrendingUp size={20} />
          </div>
          <h4 className="font-bold text-lg mb-2">
            The Danger of Leverage (Dette)
          </h4>
          <p className="text-sm text-base-content/70">
            Borrowing money to grow is good, but only if the return on that
            investment is higher than the interest rate. If you borrow at 25%
            but your profit margin is only 15%, you are working for the bank,
            not for yourself.
          </p>
        </div>
      </div>

      {/* --- PART 4: WHERE TO LEARN MORE --- */}
      <div className="bg-base-200 p-6 rounded-2xl border border-base-300/50">
        <div className="flex items-center gap-3 mb-4">
          <Landmark className="text-primary" size={24} />
          <h4 className="font-bold text-lg">Continue Learning</h4>
        </div>
        <p className="text-sm text-base-content/70 mb-4">
          Trusted resources for Ghanaian entrepreneurs:
        </p>

        <div className="space-y-3">
          <a
            href="https://www.gabe.org.gh"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-base-100 transition-colors border border-base-300"
          >
            <span className="font-medium text-sm">
              Ghana Association of Bankers (Business Loans)
            </span>
            <ExternalLink size={16} className="text-primary" />
          </a>
          <a
            href="https://www.nef.com.gh"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-base-100 transition-colors border border-base-300"
          >
            <span className="font-medium text-sm">
              National Entrepreneurship & Innovation Plan (NEIP)
            </span>
            <ExternalLink size={16} className="text-primary" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default BusinessLearn;
