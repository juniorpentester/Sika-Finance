import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const VictoryCard = ({ streak }) => {
  return (
    <div className="col-span-1 bg-white rounded-3xl p-8 shadow-sm border border-base-300/50 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
          <Sparkles size={24} />
        </div>
        <span className="badge badge-warning badge-outline bg-warning/10 border-none text-warning py-3 px-4 rounded-full font-medium">
          {streak} days
        </span>
      </div>
      <div>
        <h4 className="text-3xl font-bold text-base-content mb-1">
          {streak} days
        </h4>
        <p className="text-base-content/60 mb-6">Without impulse buying.</p>
        <Link
          to="/personal/victories"
          className="btn btn-secondary w-full rounded-xl"
        >
          I Resisted Today
        </Link>
      </div>
    </div>
  );
};

export default VictoryCard;
