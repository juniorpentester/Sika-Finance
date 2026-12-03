const RealisticTreasuryCard = ({
  totalReceivable,
  riskProvision,
  realisticIncome,
  reliabilityScore,
}) => {
  return (
    <div className="bg-primary p-8 rounded-3xl shadow-lg relative overflow-hidden text-white">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Left Side: Breakdown */}
        <div className="grow">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-white/60 font-medium text-sm tracking-wide">
              REALISTIC TREASURY
            </p>
          </div>
          <h3 className="text-2xl font-bold mb-6">
            What you can really count on
          </h3>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-6xl font-bold">{realisticIncome}</span>
            <span className="text-2xl text-white/50">GHS</span>
          </div>
          <p className="text-white/60 text-sm mb-8">after risk provision</p>

          {/* Formula Block */}
          <div className="flex flex-wrap gap-4 text-sm bg-black/10 p-4 rounded-xl backdrop-blur-sm  items-center">
            <div>
              <span className="text-white/50 block text-xs mb-1">
                Receivables
              </span>
              <span className="font-semibold">{totalReceivable} GHS</span>
            </div>
            <div className="text-white/30 px-2">-</div>
            <div>
              <span className="text-white/50 block text-xs mb-1">
                Risk provision
              </span>
              <span className="font-semibold text-secondary">
                {riskProvision} GHS
              </span>
            </div>
            <div className="text-white/30 px-2">=</div>
            <div>
              <span className="text-white/50 block text-xs mb-1">
                Realistic income
              </span>
              <span className="font-semibold">{realisticIncome} GHS</span>
            </div>
          </div>
        </div>

        {/* Right Side: Reliability Score */}
        <div className="flex flex-col items-center justify-center bg-black/10 p-6 rounded-full backdrop-blur-sm border border-white/10 w-32 h-32 shrink-0">
          <span className="text-2xl font-bold">{reliabilityScore}%</span>
          <span className="text-xs text-white/60">reliable</span>
        </div>
      </div>
    </div>
  );
};

export default RealisticTreasuryCard;
