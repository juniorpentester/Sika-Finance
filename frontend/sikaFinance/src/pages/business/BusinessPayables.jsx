import { useState } from "react";
import { Plus } from "lucide-react";
import { useBusiness } from "../../hooks/useBusiness";
import PayableRow from "../../components/businessdashboard/PayableRow";
import LiquidityWarning from "../../components/businessdashboard/LiquidityWarning";
import TransactionModal from "../../components/businessdashboard/TransactionModal";

const BusinessPayables = () => {
  const {
    transactions,
    stats,
    isLoading,
    isSubmitting,
    addTransaction,
    markPaid,
  } = useBusiness();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter only payables
  const payables = transactions.filter((t) => t.type === "payable");

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-secondary font-semibold text-sm tracking-wide mb-1">
            {payables.length} SUPPLIERS · {stats.totalPayable.toLocaleString()}{" "}
            GHS
          </p>
          <h2 className="text-4xl font-bold text-base-content">
            Pay at the right time.
          </h2>
          <p className="text-base-content/60 mt-2">
            Preserve your supplier relationships without weakening your
            treasury.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-primary rounded-xl h-12 px-6 shadow-lg shadow-primary/20"
        >
          <Plus size={18} /> Add Payable
        </button>
      </div>

      {/* Liquidity Warning */}
      <LiquidityWarning
        totalPayable={stats.totalPayable}
        availableCash={stats.realisticIncome} // We use realistic income as the available cash pool
      />

      {/* Data Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-base-300/50 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 p-4 bg-base-200/50 text-xs font-semibold text-base-content/50 uppercase tracking-wider">
          <div className="col-span-5">Supplier</div>
          <div className="col-span-3">Due Date</div>
          <div className="col-span-4 text-right">Amount</div>
        </div>

        {/* Table Body */}
        <div>
          {payables.length === 0 ? (
            <p className="text-center text-base-content/50 py-10">
              No payables yet. You are all caught up!
            </p>
          ) : (
            payables.map((t) => (
              <PayableRow key={t._id} transaction={t} onMarkPaid={markPaid} />
            ))
          )}
        </div>
      </div>

      {/* The Add Payable Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addTransaction}
        isSubmitting={isSubmitting}
        type="payable" // This tells the modal to hide the Risk Level input
      />
    </div>
  );
};

export default BusinessPayables;
