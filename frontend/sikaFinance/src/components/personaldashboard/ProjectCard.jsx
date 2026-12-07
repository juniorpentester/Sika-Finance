import { MoreHorizontal, Plus } from "lucide-react";

const ProjectCard = ({ goal, onEdit, onDelete, onFund }) => {
  // 1. Use the real saved amount from the database
  const saved = goal.savedAmount || 0;

  // 2. Calculate the actual progress
  const progress = Math.min(Math.round((saved / goal.targetAmount) * 100), 100);

  // 3. Timeframe logic
  const standardMonthsMap = {
    this_month: 1,
    within_3_months: 3,
    within_6_months: 6,
    within_9_months: 9,
    within_12_months: 12,
  };
  const months =
    goal.timeFrame === "custom_long_term"
      ? goal.customMonths || 24
      : standardMonthsMap[goal.timeFrame] || 1;
  const monthlySaving = Math.round(goal.targetAmount / months);
  const icon = goal.isNecessity ? "🛡️" : "✨";
  const isCompleted = progress >= 100;

  // 4. Find the most recent allocation to show the user when they last contributed
  const lastAllocation =
    goal.allocations && goal.allocations.length > 0
      ? goal.allocations[goal.allocations.length - 1]
      : null;

  // Helper to convert month number to month name
  const getMonthName = (monthNumber) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return months[monthNumber - 1] || "";
  };

  return (
    <div
      className={`bg-white p-6 rounded-2xl shadow-sm border ${
        isCompleted ? "border-success" : "border-base-300/50"
      } flex flex-col md:flex-row items-center gap-6 hover:shadow-md transition-shadow`}
    >
      <div className="w-16 h-16 bg-base-200 rounded-2xl flex items-center justify-center text-3xl shrink-0">
        {isCompleted ? "🏆" : icon}
      </div>

      <div className="grow w-full">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-lg text-base-content">{goal.title}</h3>
          <span
            className={`text-sm font-semibold ${
              isCompleted ? "text-success" : "text-primary"
            }`}
          >
            {progress}%
          </span>
        </div>

        {/* The Progress Bar */}
        <div className="w-full bg-base-200 rounded-full h-2 mb-2">
          <div
            className={`h-2 rounded-full transition-all duration-1000 ${
              isCompleted ? "bg-success" : "bg-primary"
            }`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-2">
          <p className="text-sm text-base-content/50">
            {saved.toLocaleString()} GHS saved out of{" "}
            {goal.targetAmount.toLocaleString()} GHS
          </p>

          {/* NEW: Show the last allocation month */}
          {lastAllocation && (
            <p className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-md">
              Latest: {lastAllocation.amount} GHS (
              {getMonthName(lastAllocation.month)} {lastAllocation.year})
            </p>
          )}
        </div>
      </div>

      <div className="text-right shrink-0 w-full md:w-auto mt-4 md:mt-0 flex md:flex-col justify-between items-center md:items-end border-t md:border-t-0 md:border-l border-base-200 pt-4 md:pt-0 md:pl-6">
        <div className="flex flex-col items-end">
          <span className="text-lg font-bold text-base-content block">
            {months} month{months > 1 ? "s" : ""}
          </span>
          <span className="text-xs text-base-content/50 mb-3">
            at {monthlySaving.toLocaleString()} GHS/month
          </span>

          {/* Fund Button */}
          <button
            onClick={() => onFund(goal)}
            disabled={isCompleted}
            className="btn btn-sm btn-primary rounded-lg w-full"
          >
            {isCompleted ? (
              "Goal Reached!"
            ) : (
              <>
                <Plus size={16} /> Add Funds
              </>
            )}
          </button>
        </div>

        <div className="dropdown dropdown-end mt-2">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle btn-sm text-base-content/40 m-1"
          >
            <MoreHorizontal size={20} />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content z-1 menu p-2 shadow bg-base-100 rounded-box w-40 border border-base-200"
          >
            <li>
              <button
                onClick={() => onEdit(goal)}
                className="text-base-content"
              >
                Edit
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  if (window.confirm("Delete this project?"))
                    onDelete(goal._id);
                }}
                className="text-error"
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
