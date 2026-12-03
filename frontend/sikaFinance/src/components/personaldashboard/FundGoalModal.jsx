import { useState, useEffect } from "react";
import { X, PiggyBank } from "lucide-react";

const FundGoalModal = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  goal,
  availableBalance,
}) => {
  const [amount, setAmount] = useState("");

  useEffect(() => {
    setAmount("");
  }, [isOpen]);

  if (!isOpen || !goal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit(amount);
    if (success) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-base-content/40 hover:text-base-content"
        >
          <X size={24} />
        </button>

        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
          <PiggyBank size={24} />
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-2">
          Fund this project
        </h2>
        <p className="text-base-content/60 mb-6 text-sm">
          How much do you want to allocate to <strong>{goal.title}</strong>?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="label-text font-medium text-sm">
                Amount to add
              </label>
              {/* Show the available balance! */}
              <span className="text-xs font-bold text-primary">
                Available: {availableBalance} GHS
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                required
                max={availableBalance} // HTML validation to prevent over-allocating
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
                GHS
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full mt-4 h-12 rounded-xl"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Confirm Allocation"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FundGoalModal;
