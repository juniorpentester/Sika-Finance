import { useBusiness } from "../../hooks/useBusiness";
import BusinessStatCard from "../../components/businessdashboard/BusinessStatCard";
import RealisticTreasuryCard from "../../components/businessdashboard/RealisticTreasuryCard";

const BusinessOverview = () => {
  const { stats, isLoading } = useBusiness();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-secondary font-semibold text-sm tracking-wide mb-1">
          KENTE STUDIO
        </p>
        <h2 className="text-4xl font-bold text-base-content">
          Your treasury, without surprises.
        </h2>
        <p className="text-base-content/60 mt-2">
          A realistic reading of what your business can actually spend.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BusinessStatCard
          type="receivable"
          amount={stats.totalReceivable.toLocaleString()}
          subtitle="Total amount owed to you"
        />
        <BusinessStatCard
          type="payable"
          amount={stats.totalPayable.toLocaleString()}
          subtitle="Total amount you owe"
        />
      </div>

      {/* Hero Card */}
      <RealisticTreasuryCard
        totalReceivable={stats.totalReceivable.toLocaleString()}
        riskProvision={stats.riskProvision.toLocaleString()}
        realisticIncome={stats.realisticIncome.toLocaleString()}
        reliabilityScore={stats.reliabilityScore}
      />
    </div>
  );
};

export default BusinessOverview;
