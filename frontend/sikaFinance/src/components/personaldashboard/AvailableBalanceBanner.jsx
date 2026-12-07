import { Wallet, TrendingUp, CheckCircle2 } from "lucide-react";

const AvailableBalanceBanner = ({ balanceData, onTransfer, isSubmitting }) => {
  const hasFunds = balanceData.available > 0;

  return (
    <div className="bg-primary rounded-3xl p-6 shadow-lg shadow-primary/20 text-white flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative overflow-hidden gap-6">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

      <div className="relative z-10 flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
          <Wallet size={24} />
        </div>
        <div>
          <p className="text-white/70 text-sm font-medium">
            Available to Allocate
          </p>
          <h3 className="text-3xl font-bold">
            {balanceData.available.toLocaleString()}{" "}
            <span className="text-lg text-white/50">GHS</span>
          </h3>
          <p className="text-xs text-white/60">
            Includes {balanceData.walletBalance} GHS carried over
          </p>
        </div>
      </div>

      {hasFunds && (
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-4 w-full md:w-auto mt-4 md:mt-0 bg-black/10 p-3 rounded-2xl backdrop-blur-sm">
          <button
            onClick={() => onTransfer(balanceData.available)} // Pass the amount to transfer
            disabled={isSubmitting}
            className="btn btn-secondary btn-sm md:btn-md rounded-xl text-white font-bold w-full md:w-auto whitespace-nowrap"
          >
            <TrendingUp size={18} /> Invest Leftover
          </button>
        </div>
      )}
    </div>
  );
};

export default AvailableBalanceBanner;
