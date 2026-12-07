import { useState } from "react";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useVictories } from "../../hooks/useVictories";
import VictoryItem from "../../components/personaldashboard/VictoryItem";
import VictoryModal from "../../components/personaldashboard/VictoryModal";

const PersonalVictories = () => {
  const {
    victories,
    totalProtected,
    streak,
    isLoading,
    isSubmitting,
    addNewVictory,
    removeVictory,
  } = useVictories();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-secondary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* ... Header ... */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
          <Sparkles size={32} />
        </div>
        <p className="text-secondary font-semibold text-sm tracking-wide mb-2">
          YOUR DISCIPLINE BECOMES VISIBLE
        </p>
        <h2 className="text-4xl font-bold text-base-content mb-4">
          Every "no" brings you closer to a bigger "yes".
        </h2>
        <p className="text-lg text-base-content/60">
          You have already protected{" "}
          <span className="font-bold text-base-content">
            {totalProtected.toLocaleString()} GHS
          </span>{" "}
          from impulse buys this month.
        </p>
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="btn btn-secondary w-full h-16 rounded-2xl text-lg mb-12 shadow-lg shadow-secondary/30 group flex justify-between px-8"
      >
        <span className="flex items-center gap-3">
          <CheckCircle2 size={24} /> I resisted today
        </span>
        <ArrowRight
          size={20}
          className="group-hover:translate-x-2 transition-transform"
        />
      </button>

      <div className="space-y-4">
        <div className="flex justify-between items-center mb-2 px-2">
          <h3 className="font-bold text-base-content text-lg">Victory Log</h3>
          <span className="badge badge-success bg-success/10 border-none text-success font-medium">
            {streak} day streak
          </span>
        </div>

        {victories.length === 0 ? (
          <p className="text-center text-base-content/50 py-10">
            No victories logged yet. Start today!
          </p>
        ) : (
          victories.map((victory) => (
            <VictoryItem
              key={victory._id}
              id={victory._id} // <--- 3. PASS THE ID HERE
              title={victory.description}
              time={new Date(victory.createdAt).toLocaleDateString()}
              amount={victory.amount}
              onDelete={removeVictory} // <--- 4. PASS THE FUNCTION DIRECTLY
            />
          ))
        )}
      </div>

      <VictoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addNewVictory}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default PersonalVictories;
