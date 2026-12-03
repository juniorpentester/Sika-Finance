const StepFreeMoney = ({ income, calculations }) => {
  const { totalCharges, protectionAmount, freeMoney } = calculations;
  const categories = [
    "Housing",
    "Gadgets",
    "Clothing",
    "Outings",
    "Shoes",
    "Other projects",
  ];

  return (
    <div className="bg-primary rounded-3xl p-8 shadow-lg text-white relative overflow-hidden">
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">
              YOUR FREE MONEY
            </p>
            <h3 className="text-2xl font-bold mb-2">
              Here is what you have left.
            </h3>
            <p className="text-sm text-white/70 max-w-md">
              This is what remains to fund your personal projects without
              touching your emergency fund or your investment.
            </p>
          </div>
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-white/70">
            04
          </div>
        </div>

        {/* Calculation Row */}
        <div className="bg-black/10 p-6 rounded-2xl backdrop-blur-sm flex flex-wrap gap-6 justify-between items-center mb-8">
          <div>
            <p className="text-xs text-white/50 mb-1">Income</p>
            <p className="font-bold text-lg">{income.toLocaleString()}</p>
          </div>
          <span className="text-white/30 text-xl">-</span>
          <div>
            <p className="text-xs text-white/50 mb-1">Protection</p>
            <p className="font-bold text-lg">
              {protectionAmount.toLocaleString()}
            </p>
          </div>
          <span className="text-white/30 text-xl">-</span>
          <div>
            <p className="text-xs text-white/50 mb-1">Charges</p>
            <p className="font-bold text-lg">{totalCharges.toLocaleString()}</p>
          </div>
          <span className="text-white/30 text-xl">=</span>
          <div>
            <p className="text-xs text-secondary mb-1 font-bold">Free Money</p>
            <p className="font-bold text-3xl text-white">
              {freeMoney.toLocaleString()}{" "}
              <span className="text-sm font-normal text-white/50">GHS</span>
            </p>
          </div>
        </div>

        {/* Spending Categories */}
        <div className="flex flex-wrap gap-3">
          {categories.map((cat, i) => (
            <button
              key={i}
              className="px-4 py-2 rounded-full border border-white/20 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StepFreeMoney;
