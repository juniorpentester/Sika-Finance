import { Shield } from "lucide-react";

const StepProtection = ({ calculations }) => {
  const { emergencyFund, investment, protectionAmount } = calculations;

  return (
    <div className="bg-success/5 rounded-3xl p-8 border-2 border-success/20 relative">
      <div className="flex justify-between items-start mb-6">
        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold">
          02
        </div>
        <div className="w-10 h-10 bg-success/20 text-success rounded-xl flex items-center justify-center">
          <Shield size={20} />
        </div>
      </div>

      <p className="text-xs font-bold text-success uppercase tracking-wider mb-2">
        PAY YOURSELF FIRST
      </p>
      <h3 className="text-2xl font-bold text-base-content mb-2">
        20% is automatically protected
      </h3>
      <p className="text-sm text-base-content/60 mb-6">
        Before paying anyone else, secure yourself for today and tomorrow.
      </p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between bg-white/60 p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-success" />
            <p className="font-bold text-sm text-base-content">
              Emergency Fund · 10%
            </p>
          </div>
          <span className="font-bold text-base-content/70">
            {emergencyFund.toLocaleString()} GHS
          </span>
        </div>

        <div className="flex items-center justify-between bg-white/60 p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <svg
              className="text-warning"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3v18h18" />
              <path d="m19 9-5 5-4-4-3 3" />
            </svg>
            <p className="font-bold text-sm text-base-content">
              Investment · 10%
            </p>
          </div>
          <span className="font-bold text-base-content/70">
            {investment.toLocaleString()} GHS
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-success/20 pt-4">
        <span className="text-sm text-base-content/50">Total protected</span>
        <span className="font-bold text-base-content/70">
          {protectionAmount.toLocaleString()} GHS
        </span>
      </div>
    </div>
  );
};

export default StepProtection;
