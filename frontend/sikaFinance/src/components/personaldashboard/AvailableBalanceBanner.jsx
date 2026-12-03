import { Wallet } from "lucide-react";

const AvailableBalanceBanner = ({ balanceData }) => {
  return (
    <div className="bg-primary rounded-3xl p-6 shadow-lg shadow-primary/20 text-white flex flex-col md:flex-row justify-between items-center mb-8 relative overflow-hidden">
      {/* Decorative blur */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

      <div className="relative z-10 flex items-center gap-4 mb-4 md:mb-0">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
          <Wallet size={24} />
        </div>
        <div>
          <p className="text-white/70 text-sm font-medium">
            Available Free Money
          </p>
          <h3 className="text-3xl font-bold">
            {balanceData.available.toLocaleString()}{" "}
            <span className="text-lg text-white/50">GHS</span>
          </h3>
        </div>
      </div>

      <div className="relative z-10 flex gap-6 text-sm bg-black/10 px-6 py-3 rounded-xl backdrop-blur-sm">
        <div>
          <p className="text-white/50 mb-1">Total Free Money</p>
          <p className="font-bold text-white">
            {balanceData.totalFreeMoney.toLocaleString()} GHS
          </p>
        </div>
        <div className="w-px bg-white/20"></div>
        <div>
          <p className="text-white/50 mb-1">Allocated</p>
          <p className="font-bold text-secondary">
            {balanceData.totalAllocated.toLocaleString()} GHS
          </p>
        </div>
      </div>
    </div>
  );
};

export default AvailableBalanceBanner;
