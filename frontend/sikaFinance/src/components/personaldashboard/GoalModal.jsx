import { useState, useEffect } from "react";
import { X, Target } from "lucide-react";

const GoalModal = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  initialData,
}) => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [isNecessity, setIsNecessity] = useState(true);
  const [timeFrame, setTimeFrame] = useState("this_month");
  const [customMonths, setCustomMonths] = useState(""); // NEW STATE

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setTargetAmount(initialData.targetAmount);
      setIsNecessity(initialData.isNecessity);
      setTimeFrame(initialData.timeFrame);
      setCustomMonths(initialData.customMonths || "");
    } else {
      setTitle("");
      setTargetAmount("");
      setIsNecessity(true);
      setTimeFrame("this_month");
      setCustomMonths("");
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit({
      title,
      targetAmount: Number(targetAmount),
      isNecessity,
      timeFrame,
      customMonths:
        timeFrame === "custom_long_term" ? Number(customMonths) : null,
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

        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
          <Target size={24} />
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-2">
          {initialData ? "Update your project" : "What are you dreaming of?"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          {/* Title & Amount inputs... (Keep as they were) */}
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                Project Name
              </span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. Land"
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                Target Amount
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
                GHS
              </span>
            </div>
          </div>

          {/* Necessity Radio buttons... (Keep as they were) */}
          <div className="bg-base-200/50 p-4 rounded-xl space-y-3">
            <p className="text-sm font-bold text-base-content mb-2">
              Is this a necessity or a desire?
            </p>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="necessity"
                  checked={isNecessity === true}
                  onChange={() => setIsNecessity(true)}
                  className="radio radio-primary radio-sm"
                />
                <span className="text-sm">Necessity</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="necessity"
                  checked={isNecessity === false}
                  onChange={() => setIsNecessity(false)}
                  className="radio radio-secondary radio-sm"
                />
                <span className="text-sm">Desire</span>
              </label>
            </div>
          </div>

          {/* Timeframe Dropdown + Custom Months Input */}
          <div>
            <label className="label pb-1">
              <span className="label-text font-medium text-sm">
                How soon do you want it?
              </span>
            </label>
            <select
              value={timeFrame}
              onChange={(e) => setTimeFrame(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="this_month">This Month</option>
              <option value="within_3_months">Within 3 Months</option>
              <option value="within_6_months">Within 6 Months</option>
              <option value="within_9_months">Within 9 Months</option>
              <option value="within_12_months">Within 12 Months</option>
              <option value="custom_long_term">
                More than a year (Custom)
              </option>
            </select>
          </div>

          {/* Conditional Custom Months Input */}
          {timeFrame === "custom_long_term" && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-200">
              <label className="label pb-1">
                <span className="label-text font-medium text-sm text-primary">
                  How many months exactly?
                </span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  required
                  min="13"
                  value={customMonths}
                  onChange={(e) => setCustomMonths(e.target.value)}
                  placeholder="e.g. 36 (3 years)"
                  className="w-full px-4 py-3 rounded-xl bg-primary/5 border border-primary/20 outline-none focus:ring-2 focus:ring-primary/50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-base-content/40">
                  Months
                </span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full mt-4 h-12 rounded-xl"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : initialData ? (
              "Save Changes"
            ) : (
              "Create Project"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GoalModal;
