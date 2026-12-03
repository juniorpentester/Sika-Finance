import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const BusinessStatCard = ({ type, amount, subtitle }) => {
  const isReceivable = type === "receivable";

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-base-300/50 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-6">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isReceivable
              ? "bg-success/10 text-success"
              : "bg-secondary/10 text-secondary"
          }`}
        >
          {isReceivable ? (
            <ArrowDownRight size={24} />
          ) : (
            <ArrowUpRight size={24} />
          )}
        </div>
      </div>
      <div>
        <p className="text-base-content/60 font-medium mb-2 uppercase tracking-wide text-sm">
          {isReceivable ? "TOTAL RECEIVABLE" : "TOTAL PAYABLE"}
        </p>
        <h3 className="text-4xl font-bold text-base-content mb-2">
          {amount} <span className="text-xl text-base-content/50">GHS</span>
        </h3>
        <p className="text-sm text-base-content/50">{subtitle}</p>
      </div>
    </div>
  );
};

export default BusinessStatCard;
