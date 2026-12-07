import { useState } from "react";
import { Briefcase, Plus, X } from "lucide-react";

const StepCharges = ({
  fixedCharges,
  addCharge,
  removeCharge,
  totalCharges,
}) => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (name && amount) {
      addCharge(name, amount);
      setName(""); // Reset fields
      setAmount("");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-base-300/50 shadow-sm relative">
      <div className="flex justify-between items-start mb-6">
        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold">
          03
        </div>
        <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
          <Briefcase size={20} />
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <div>
          <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mb-2">
            YOUR OBLIGATIONS
          </p>
          <h3 className="text-2xl font-bold text-base-content mb-2">
            Add your fixed charges
          </h3>
        </div>
        <span className="font-bold text-lg text-base-content">
          {totalCharges.toLocaleString()} GHS
        </span>
      </div>

      {/* Input Row */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Ex. Rent"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="grow px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/20 text-base-content placeholder-base-content/40 text-sm"
        />
        <div className="relative w-32">
          <input
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-base-200 border-none outline-none focus:ring-2 focus:ring-primary/20 text-base-content placeholder-base-content/40 text-sm"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-base-content/40">
            GHS
          </span>
        </div>
        <button
          onClick={handleAdd}
          className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* List of added charges */}
      <div className="space-y-2 mb-4">
        {fixedCharges.map((charge, index) => (
          <div
            key={charge.id || index}
            className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg"
          >
            <span className="text-sm font-medium text-base-content">
              {charge.name}
            </span>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-base-content">
                {charge.amount} GHS
              </span>
              <button
                onClick={() => removeCharge(charge.id)}
                className="text-base-content/30 hover:text-error transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepCharges;
