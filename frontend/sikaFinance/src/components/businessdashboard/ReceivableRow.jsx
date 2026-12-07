import {
  MessageCircle,
  AlertTriangle,
  Scale,
  Pencil,
  Trash2,
} from "lucide-react";

const ReceivableRow = ({
  transaction,
  onRemind,
  onLegalNotice,
  onEdit,
  onDelete,
}) => {
  // --- FONCTION DE DATE SÉCURISÉE ---
  const formatDate = (dateString) => {
    if (!dateString) return "No date";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "No date";
    return date.toLocaleDateString("en-GB", { timeZone: "UTC" });
  };

  const hasDate =
    transaction.dueDate && !isNaN(new Date(transaction.dueDate).getTime());
  const daysLate = hasDate
    ? Math.floor(
        (new Date() - new Date(transaction.dueDate)) / (1000 * 60 * 60 * 24),
      )
    : 0;
  const isLate = daysLate > 0 && !transaction.isPaid;
  const isSeverelyOverdue =
    daysLate >= 60 || transaction.riskLevel === "critical";

  const getRiskBadge = (riskLevel) => {
    switch (riskLevel) {
      case "low":
        return "bg-success/10 text-success";
      case "medium":
        return "bg-warning/10 text-warning";
      case "high":
        return "bg-error/10 text-error";
      case "critical":
        return "bg-error text-white";
      default:
        return "bg-base-200 text-base-content";
    }
  };

  return (
    <div className="grid grid-cols-12 gap-2 p-4 border-b border-base-300/50 items-center hover:bg-base-200/30 transition-colors group">
      {/* Client Info */}
      <div className="col-span-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-base-200 rounded-full flex items-center justify-center font-bold text-base-content/60 shrink-0">
          {transaction.personName.charAt(0).toUpperCase()}
        </div>
        <div className="truncate">
          <p className="font-semibold text-base-content truncate">
            {transaction.personName}
          </p>
          <p className="text-xs text-base-content/50 truncate">
            {transaction.description || "No description"}
          </p>
        </div>
      </div>

      {/* Due Date */}
      <div className="col-span-3">
        <p className="font-medium text-base-content">
          {formatDate(transaction.dueDate)}
        </p>
        <p
          className={`text-xs ${isLate ? "text-error font-semibold flex items-center gap-1" : "text-base-content/50"}`}
        >
          {isLate ? (
            <>
              <AlertTriangle size={12} /> {daysLate}d late
            </>
          ) : (
            "Upcoming"
          )}
        </p>
      </div>

      {/* Risk */}
      <div className="col-span-1">
        <span
          className={`badge border-none font-medium py-2 px-2 rounded-lg text-[10px] ${getRiskBadge(transaction.riskLevel)}`}
        >
          {transaction.riskLevel.toUpperCase()}
        </span>
      </div>

      {/* Amount & Main Action */}
      <div className="col-span-2 flex items-center justify-end gap-2">
        <span className="font-bold text-base-content whitespace-nowrap text-sm">
          {transaction.amount.toLocaleString()} GHS
        </span>

        {transaction.isPaid ? (
          <span className="badge badge-success badge-sm text-white">Paid</span>
        ) : isSeverelyOverdue ? (
          <button
            onClick={() => onLegalNotice(transaction)}
            className="btn btn-xs btn-error text-white rounded-lg px-2"
          >
            <Scale size={14} />
          </button>
        ) : (
          <button
            onClick={() => onRemind(transaction)}
            className="btn btn-xs btn-outline border-base-300 rounded-lg px-2 hover:bg-primary hover:text-white hover:border-primary"
          >
            <MessageCircle size={14} />
          </button>
        )}
      </div>

      {/* Edit/Delete Actions */}
      <div className="col-span-2 flex justify-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(transaction)}
          className="btn btn-ghost btn-xs btn-circle text-base-content/70 hover:bg-base-300"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => {
            if (window.confirm("Delete this transaction?"))
              onDelete(transaction._id);
          }}
          className="btn btn-ghost btn-xs btn-circle text-error/70 hover:bg-error/10 hover:text-error"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default ReceivableRow;
