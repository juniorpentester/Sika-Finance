import { useState } from "react";
import { X, Sparkles } from "lucide-react";

const VictoryModal = ({ isOpen, onClose, onSubmit, isSubmitting }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit(description, amount);
    if (success) {
      setDescription("");
      setAmount("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-base-content/40 hover:text-base-content"
        >
          <X size={24} />
        </button>

        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
          <Sparkles size={24} />
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-2">
          A small win is still a win.
        </h2>
        <p className="text-base-content/60 mb-6 text-sm">
          What did you resist buying today?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                What was it?
              </span>
            </label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex. New pair of shoes"
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-secondary/50 text-base-content"
            />
          </div>
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                How much did you save?
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-secondary/50 text-base-content"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
                GHS
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-secondary w-full mt-4 h-12 rounded-xl text-white disabled:opacity-70"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Log Victory"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VictoryModal;
