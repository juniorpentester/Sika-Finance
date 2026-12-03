import { useState, useEffect } from "react";
import { X, Briefcase } from "lucide-react";

const TransactionModal = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  type,
}) => {
  const [personName, setPersonName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [riskLevel, setRiskLevel] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  // Reset fields when the modal opens
  useEffect(() => {
    if (isOpen) {
      setPersonName("");
      setAmount("");
      setDescription("");
      setRiskLevel("Low");
      setDueDate("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isReceivable = type === "receivable";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit({
      type,
      personName,
      amount: Number(amount),
      description,
      riskLevel: isReceivable ? riskLevel : "Low", // Payables don't have risk levels
      dueDate,
    });
    if (success) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-base-content/40 hover:text-base-content"
        >
          <X size={24} />
        </button>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isReceivable ? "bg-success/10 text-success" : "bg-secondary/10 text-secondary"}`}
        >
          <Briefcase size={24} />
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-2">
          Add {isReceivable ? "Receivable" : "Payable"}
        </h2>
        <p className="text-base-content/60 mb-6 text-sm">
          {isReceivable ? "Who owes you money?" : "Who do you owe money to?"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                Client/Supplier Name
              </span>
            </label>
            <input
              type="text"
              required
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">Amount</span>
            </label>
            <div className="relative">
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
                GHS
              </span>
            </div>
          </div>

          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">Due Date</span>
            </label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                Description
              </span>
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex. Invoice #104"
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Only show Risk Level for Receivables */}
          {isReceivable && (
            <div className="bg-base-200/50 p-4 rounded-xl">
              <label className="label pb-1">
                <span className="label-text font-medium text-sm">
                  Risk Level
                </span>
              </label>
              <select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-base-300 outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="Low">Low Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="High">High Risk</option>
                <option value="Critical">Critical Risk</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full mt-4 h-12 rounded-xl"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Save Transaction"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
