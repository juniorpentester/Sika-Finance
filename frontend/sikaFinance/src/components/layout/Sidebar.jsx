import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SikaLogo from "../ui/SikaLogo";

const Sidebar = ({ navItems, theme = "light" }) => {
  const isDark = theme === "dark";

  return (
    <aside
      className={`w-64 flex flex-col  md:flex border-r ${
        isDark
          ? "bg-primary text-white border-white/10"
          : "bg-white border-base-300"
      }`}
    >
      <div
        className={`p-6 border-b ${isDark ? "border-white/10" : "border-base-300/50"}`}
      >
        <Link
          to="/hub"
          className={`flex items-center gap-2 text-sm font-medium mb-6 transition-colors ${
            isDark
              ? "text-white/60 hover:text-white"
              : "text-base-content/50 hover:text-primary"
          }`}
        >
          <ArrowLeft size={16} /> Back to hub
        </Link>
        <SikaLogo variant={isDark ? "light" : "default"} />
      </div>

      <nav className="grow p-4 space-y-2">
        <p
          className={`px-4 text-xs font-semibold uppercase tracking-wider mb-4 mt-2 ${
            isDark ? "text-white/40" : "text-base-content/40"
          }`}
        >
          {isDark ? "My Business" : "My Space"}
        </p>

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            // The className function receives { isActive }
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? isDark
                    ? "bg-white/10 text-white font-semibold"
                    : "bg-primary/10 text-primary font-semibold"
                  : isDark
                    ? "text-white/60 hover:bg-white/5 hover:text-white"
                    : "text-base-content/60 hover:bg-base-200 hover:text-base-content"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
