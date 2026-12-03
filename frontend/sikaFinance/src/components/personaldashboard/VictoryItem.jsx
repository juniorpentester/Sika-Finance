import { CheckCircle2 } from "lucide-react";

const VictoryItem = ({ title, time, amount }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-base-300/50 flex items-center justify-between hover:border-success/30 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center text-success">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <p className="font-semibold text-base-content">{title}</p>
          <p className="text-xs text-base-content/50">{time}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-base-content">{amount} GHS</p>
        <p className="text-xs text-success font-medium">protected</p>
      </div>
    </div>
  );
};

export default VictoryItem;
