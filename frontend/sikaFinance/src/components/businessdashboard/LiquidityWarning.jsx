import { ShieldAlert } from "lucide-react";

const LiquidityWarning = ({ totalPayable, availableCash }) => {
  // Logic: If paying all current payables leaves less than 1,000 GHS, show warning
  const remainingAfterPayments = availableCash - totalPayable;
  const isDanger = remainingAfterPayments < 1000 && totalPayable > 0;

  if (!isDanger) return null;

  return (
    <div className="bg-secondary/10 border border-secondary/20 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary shrink-0">
        <ShieldAlert size={24} />
      </div>

      <div className="grow">
        <p className="font-bold text-secondary mb-1">Watch your liquidity</p>
        <p className="text-sm text-secondary/80">
          Paying all your suppliers today would leave you with only{" "}
          <span className="font-bold">
            {Math.max(0, remainingAfterPayments).toLocaleString()} GHS
          </span>{" "}
          available. Consider waiting for incoming payments before paying
          non-urgent bills.
        </p>
      </div>
    </div>
  );
};

export default LiquidityWarning;
