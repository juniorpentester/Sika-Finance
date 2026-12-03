import { usePersonalFinance } from "../../hooks/usePersonalFinance.js";
import StepIncome from "../../components/personaldashboard/StepIncome";
import StepProtection from "../../components/personaldashboard/StepProtection";
import StepCharges from "../../components/personaldashboard/StepCharges";
import StepFreeMoney from "../../components/personaldashboard/StepFreeMoney";

const PersonalOverview = () => {
  const {
    income,
    setIncome,
    fixedCharges,
    addCharge,
    removeCharge,
    calculations,
    isLoading,
    isSaving,
    saveProfile,
  } = usePersonalFinance();

  // Show a loading state while fetching initial data
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <p className="text-secondary font-semibold text-sm tracking-wide mb-1">
            PERSONAL SPACE
          </p>
          <h2 className="text-4xl font-bold text-base-content">
            Make your money flow in the right order.
          </h2>
          <p className="text-base-content/60 mt-2">
            Follow the path: each step calculates and explains the next
            decision.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-base-300/50 shadow-sm flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-secondary">✦</span>
          <span className="font-bold text-sm text-base-content/70 tracking-wide">
            THE SIKA METHOD
          </span>
        </div>
        <div className="badge badge-success bg-success/10 border-none text-success py-3 px-4 rounded-full font-medium">
          Protect first · Pay yourself · Plan next
        </div>
      </div>

      <StepIncome income={income} setIncome={setIncome} />
      <StepProtection calculations={calculations} />
      <StepCharges
        fixedCharges={fixedCharges}
        addCharge={addCharge}
        removeCharge={removeCharge}
        totalCharges={calculations.totalCharges}
      />
      <StepFreeMoney income={income} calculations={calculations} />

      {/* The Save Button */}
      <div className="flex justify-end pt-4 pb-12">
        <button
          onClick={saveProfile}
          disabled={isSaving}
          className="btn btn-primary rounded-xl h-12 px-8 shadow-lg shadow-primary/20 disabled:opacity-70"
        >
          {isSaving ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            "Save My Plan"
          )}
        </button>
      </div>
    </div>
  );
};

export default PersonalOverview;
