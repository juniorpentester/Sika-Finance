import { useState } from "react";
import { Plus } from "lucide-react";
import { useGoals } from "../../hooks/useGoals";
import ProjectCard from "../../components/personaldashboard/ProjectCard";
import GoalModal from "../../components/personaldashboard/GoalModal";
import FundGoalModal from "../../components/personaldashboard/FundGoalModal";
import AvailableBalanceBanner from "../../components/personaldashboard/AvailableBalanceBanner";

const PersonalProjects = () => {
  // 1. Destructure all functions from the hook, including transferToInvestment
  const {
    goals,
    balanceData,
    isLoading,
    isSubmitting,
    addGoal,
    editGoal,
    removeGoal,
    fundGoal,
    transferToInvestment,
  } = useGoals();

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [isFundModalOpen, setIsFundModalOpen] = useState(false);
  const [fundingGoal, setFundingGoal] = useState(null);

  const handleOpenCreate = () => {
    setEditingGoal(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleOpenFund = (goal) => {
    setFundingGoal(goal);
    setIsFundModalOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingGoal) return editGoal(editingGoal._id, formData);
    return addGoal(formData);
  };

  const handleFundSubmit = (amount) => {
    return fundGoal(fundingGoal._id, amount);
  };

  // NEW: Handler for the Investment Transfer
  const handleTransferToInvestment = async () => {
    // We pass the available balance to the transfer function
    await transferToInvestment(balanceData.available);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-secondary font-semibold text-sm tracking-wide mb-1">
            DREAM, THEN PLAN
          </p>
          <h2 className="text-4xl font-bold text-base-content">
            Your projects take shape.
          </h2>
          <p className="text-base-content/60 mt-2">
            Sika transforms every desire into a clear and achievable path.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="btn btn-primary rounded-xl h-12 px-6 shadow-lg shadow-primary/20"
        >
          <Plus size={18} /> New Project
        </button>
      </div>

      {/* The Balance Banner with the new onTransfer prop */}
      <AvailableBalanceBanner
        balanceData={balanceData}
        onTransfer={handleTransferToInvestment}
        isSubmitting={isSubmitting}
      />

      {/* List of Projects */}
      <div className="grid grid-cols-1 gap-4 mt-6">
        {goals.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-base-300/50">
            <p className="text-base-content/50 mb-4">
              You don't have any projects yet.
            </p>
            <button
              onClick={handleOpenCreate}
              className="btn btn-outline btn-primary rounded-xl"
            >
              Create your first project
            </button>
          </div>
        ) : (
          goals.map((goal) => (
            <ProjectCard
              key={goal._id}
              goal={goal}
              onEdit={handleOpenEdit}
              onDelete={removeGoal}
              onFund={handleOpenFund}
            />
          ))
        )}
      </div>

      {/* Modals */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        initialData={editingGoal}
      />

      <FundGoalModal
        isOpen={isFundModalOpen}
        onClose={() => setIsFundModalOpen(false)}
        onSubmit={handleFundSubmit}
        isSubmitting={isSubmitting}
        goal={fundingGoal}
        availableBalance={balanceData.available}
      />
    </div>
  );
};

export default PersonalProjects;
