import { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Leaf,
  LogOut,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";
import { useVictories } from "../../hooks/useVictories";

const DashboardHub = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    totalProtected,
    streak,
    victories,
    isLoading: victoriesLoading,
  } = useVictories();

  // --- EMOTIONAL POPUP (Kept from our previous logic) ---
  useEffect(() => {
    if (!victoriesLoading && victories.length > 0) {
      toast.custom(
        (t) => (
          <div
            className={`${t.visible ? "animate-enter" : "animate-leave"} max-w-md w-full bg-white shadow-lg rounded-2xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 border border-secondary/20`}
          >
            <div className="flex-1 w-0 p-4">
              <div className="flex items-start">
                <div className="shrink-0 pt-0.5">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                    <Sparkles size={20} />
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-bold text-base-content">
                    Welcome back, {user?.firstName || "Champion"}!
                  </p>
                  <p className="mt-1 text-sm text-base-content/70">
                    You have already protected{" "}
                    <span className="font-bold text-secondary">
                      {totalProtected} GHS
                    </span>{" "}
                    from impulse buys.
                    {streak > 0 && ` You are on a ${streak}-day streak!`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ),
        { duration: 6000, position: "top-center" },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [victoriesLoading]);

  // --- LOGOUT HANDLER ---
  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <header className="w-full p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
            S
          </div>
          <span className="text-2xl font-bold text-primary tracking-tight">
            Sika
          </span>
        </div>

        {/* DYNAMIC USER DROPDOWN */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="flex items-center gap-3 cursor-pointer hover:bg-base-300/50 p-2 rounded-xl transition-colors"
          >
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
              {user?.firstName?.charAt(0) || "U"}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-base-content">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-base-content/50">Free Account</p>
            </div>
          </div>

          <ul
            tabIndex={0}
            className="dropdown-content z-1 menu p-2 shadow-lg bg-base-100 rounded-box w-52 mt-4 border border-base-200"
          >
            <div className="px-4 py-3 border-b border-base-200 mb-2">
              <p className="text-sm font-bold text-base-content truncate">
                {user?.email}
              </p>
              <p className="text-xs text-base-content/50">{user?.profession}</p>
            </div>
            <li>
              <button
                onClick={handleLogout}
                className="text-error font-medium hover:bg-error/10"
              >
                <LogOut size={16} /> Log out
              </button>
            </li>
          </ul>
        </div>
      </header>

      <main className="grow flex flex-col items-center justify-center p-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          {/* DYNAMIC GREETING */}
          <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-4">
            Hello, {user?.firstName || "there"}
          </h1>
          <p className="text-lg text-base-content/60">
            Which space would you like to work in today?
          </p>
        </div>

        {/* The Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          <Link
            to="/personal"
            className="group relative bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-base-300/50 hover:border-primary/30 hover:shadow-[0_8px_40px_rgb(11,59,36,0.08)] transition-all duration-300 flex flex-col h-80"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
              <Leaf size={28} />
            </div>
            <h2 className="text-2xl font-bold text-base-content mb-2">
              My Personal Space
            </h2>
            <p className="text-base-content/60 grow">
              Manage your budget, track your goals and celebrate your financial
              victories.
            </p>
            <div className="flex items-center text-primary font-semibold mt-4">
              Enter
              <ArrowRight
                size={18}
                className="ml-2 group-hover:translate-x-2 transition-transform"
              />
            </div>
          </Link>

          <Link
            to="/business"
            className="group relative bg-primary p-8 rounded-3xl shadow-[0_8px_30px_rgb(11,59,36,0.15)] hover:shadow-[0_8px_40px_rgb(11,59,36,0.25)] transition-all duration-300 flex flex-col h-80 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />

            <div className="w-14 h-14 bg-white/10 rounded-2xl flex justify-center items-center  text-white mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
              <BriefcaseBusiness size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white relative z-10 mb-2">
              My Business
            </h2>
            <p className="text-white/50 grow relative z-10">
              Track your receivable, manage payables, and protect your cash
              flow.
            </p>
            <div className="flex items-center text-white font-semibold mt-4 relative z-10">
              Enter
              <ArrowRight
                size={18}
                className="ml-2 group-hover:translate-x-2 transition-transform"
              />
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DashboardHub;
