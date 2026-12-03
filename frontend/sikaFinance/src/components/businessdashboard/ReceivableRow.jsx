import { MessageCircle, AlertTriangle, Scale } from "lucide-react";

const ReceivableRow = ({ transaction, onRemind, onLegalNotice }) => {
  const getRiskBadge = (riskLevel) => {
    switch (riskLevel) {
      case "Low":
        return "bg-success/10 text-success";
      case "Medium":
        return "bg-warning/10 text-warning";
      case "High":
        return "bg-error/10 text-error";
      case "Critical":
        return "bg-error text-white";
      default:
        return "bg-base-200 text-base-content";
    }
  };

  // Calculate days late
  const daysLate = Math.floor(
    (new Date() - new Date(transaction.dueDate)) / (1000 * 60 * 60 * 24),
  );
  const isLate = daysLate > 0 && !transaction.isPaid;
  const isSeverelyOverdue =
    daysLate >= 60 || transaction.riskLevel === "Critical";

  return (
    <div className="grid grid-cols-12 gap-4 p-4 border-b border-base-300/50 items-center hover:bg-base-200/30 transition-colors">
      <div className="col-span-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-base-200 rounded-full flex items-center justify-center font-bold text-base-content/60">
          {transaction.personName.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-base-content">
            {transaction.personName}
          </p>
          <p className="text-xs text-base-content/50">
            {transaction.description || "No description"}
          </p>
        </div>
      </div>

      <div className="col-span-3">
        <p className="font-medium text-base-content">
          {new Date(transaction.dueDate).toLocaleDateString()}
        </p>
        <p
          className={`text-xs ${isLate ? "text-error font-semibold flex items-center gap-1" : "text-base-content/50"}`}
        >
          {isLate ? (
            <>
              <AlertTriangle size={12} /> {daysLate} days late
            </>
          ) : (
            "Upcoming"
          )}
        </p>
      </div>

      <div className="col-span-2">
        <span
          className={`badge border-none font-medium py-3 px-3 rounded-lg ${getRiskBadge(transaction.riskLevel)}`}
        >
          {transaction.riskLevel}
        </span>
      </div>

      <div className="col-span-3 flex items-center justify-end gap-4">
        <span className="font-bold text-base-content">
          {transaction.amount.toLocaleString()} GHS
        </span>

        {transaction.isPaid ? (
          <span className="badge badge-success text-white">Paid</span>
        ) : isSeverelyOverdue ? (
          // Show Legal Notice for severe cases
          <button
            onClick={() => onLegalNotice(transaction)}
            className="btn btn-sm btn-error text-white rounded-lg"
          >
            <Scale size={16} /> Legal Notice
          </button>
        ) : (
          // Show normal reminder for everyone else
          <button
            onClick={() => onRemind(transaction)}
            className="btn btn-sm btn-outline border-base-300 rounded-lg hover:bg-primary hover:text-white hover:border-primary"
          >
            <MessageCircle size={16} /> Remind
          </button>
        )}
      </div>
    </div>
  );
};

export default ReceivableRow;
