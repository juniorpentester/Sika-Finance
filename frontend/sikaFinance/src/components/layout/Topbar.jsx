const Topbar = ({ title, subtitle, theme = "light" }) => {
  const isDark = theme === "dark";

  return (
    <header
      className={`border-b h-20 flex items-center justify-between px-8 shrink-0 ${
        isDark ? "bg-white border-base-300" : "bg-white border-base-300"
      }`}
    >
      <div>
        <h1 className="text-xl font-bold text-base-content">{title}</h1>
        <p className="text-sm text-base-content/50">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            isDark ? "bg-primary text-white" : "bg-primary/10 text-primary"
          }`}
        >
          A
        </div>
      </div>
    </header>
  );
};

export default Topbar;
