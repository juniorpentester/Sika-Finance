import { useState } from "react";
import { Plus } from "lucide-react";
import { useBusiness } from "../../hooks/useBusiness";
import ReceivableRow from "../../components/businessdashboard/ReceivableRow";
import TransactionModal from "../../components/businessdashboard/TransactionModal";
import LegalNoticeModal from "../../components/businessdashboard/LegalNoticeModal";

const BusinessReceivables = () => {
  const {
    transactions,
    stats,
    isLoading,
    isSubmitting,
    addTransaction,
    editTransaction,
    removeTransaction,
  } = useBusiness();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [legalNoticeTarget, setLegalNoticeTarget] = useState(null);

  const receivables = transactions.filter((t) => t.type === "receivable");

  const handleRemind = (transaction) => {
    const message = `Hello ${transaction.personName}, this is a friendly reminder regarding the outstanding balance of ${transaction.amount} GHS for ${transaction.description}. Thank you!`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleOpenCreate = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };
  const handleOpenEdit = (t) => {
    setEditingTransaction(t);
    setIsModalOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingTransaction)
      return editTransaction(editingTransaction._id, formData);
    return addTransaction(formData);
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-secondary font-semibold text-sm tracking-wide mb-1">
            {receivables.length} CLIENTS ·{" "}
            {stats.totalReceivable.toLocaleString()} GHS
          </p>
          <h2 className="text-4xl font-bold text-base-content">
            Get paid, without friction.
          </h2>
        </div>
        <button
          onClick={handleOpenCreate}
          className="btn btn-primary rounded-xl h-12 px-6 shadow-lg shadow-primary/20"
        >
          <Plus size={18} /> Add Receivable
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-base-300/50 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-base-200/50 text-xs font-semibold text-base-content/50 uppercase tracking-wider">
          <div className="col-span-4">Client</div>
          <div className="col-span-3">Due Date</div>
          <div className="col-span-2">Risk</div>
          <div className="col-span-3 text-right">Amount</div>
        </div>

        <div>
          {receivables.length === 0 ? (
            <p className="text-center text-base-content/50 py-10">
              No receivables yet.
            </p>
          ) : (
            receivables.map((t) => (
              <ReceivableRow
                key={t._id}
                transaction={t}
                onRemind={handleRemind}
                onLegalNotice={setLegalNoticeTarget}
                onEdit={handleOpenEdit}
                onDelete={removeTransaction}
              />
            ))
          )}
        </div>
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        type="receivable"
        initialData={editingTransaction}
      />

      <LegalNoticeModal
        isOpen={!!legalNoticeTarget}
        onClose={() => setLegalNoticeTarget(null)}
        transaction={legalNoticeTarget}
      />
    </div>
  );
};

export default BusinessReceivables;
