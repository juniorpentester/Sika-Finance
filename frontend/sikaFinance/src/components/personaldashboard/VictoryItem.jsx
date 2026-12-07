import { CheckCircle2, Trash2 } from "lucide-react";

// 1. Accept 'id' as a prop
const VictoryItem = ({ id, title, time, amount, onDelete }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-base-300/50 flex items-center justify-between group hover:border-error/30 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center text-success">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <p className="font-semibold text-base-content">{title}</p>
          <p className="text-xs text-base-content/50">{time}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-bold text-base-content">{amount} GHS</p>
          <p className="text-xs text-success font-medium">protected</p>
        </div>

        {/* 2. Pass 'id' to onDelete */}
        <button
          onClick={() => {
            if (window.confirm("Delete this victory?")) onDelete(id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-base-content/30 hover:text-error p-2"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default VictoryItem;
