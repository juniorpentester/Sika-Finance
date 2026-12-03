import { Wallet } from "lucide-react";

const StepIncome = ({ income, setIncome }) => {
  return (
    <div className="bg-white rounded-3xl p-8 border border-base-300/50 shadow-sm relative">
      <div className="flex justify-between items-start mb-6">
        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold">
          01
        </div>
        <div className="w-10 h-10 bg-success/10 text-success rounded-xl flex items-center justify-center">
          <Wallet size={20} />
        </div>
      </div>

      <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mb-2">
        YOUR STARTING POINT
      </p>
      <h3 className="text-2xl font-bold text-base-content mb-2">
        What income did you receive?
      </h3>
      <p className="text-sm text-base-content/60 mb-6">
        Use the amount actually available, not expected income.
      </p>

      <div className="relative">
        <input
          type="number"
          value={income === 0 ? "" : income} // Show empty if 0 for better UX
          onChange={(e) => setIncome(Number(e.target.value))}
          placeholder="0"
          className="w-full text-3xl font-bold px-6 py-4 rounded-2xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/20 text-base-content placeholder-base-content/30"
        />
        <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
          GHS
        </span>
      </div>
    </div>
  );
};

export default StepIncome;
