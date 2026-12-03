import { Outlet } from "react-router-dom";
import { LayoutDashboard, Target, Sparkles } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

const PersonalLayout = () => {
  const navItems = [
    {
      name: "Overview",
      path: "/personal/overview",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "My Projects",
      path: "/personal/projects",
      icon: <Target size={20} />,
    },
    {
      name: "My Victories",
      path: "/personal/victories",
      icon: <Sparkles size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 flex">
      {/* 1. The Sidebar */}
      <Sidebar navItems={navItems} theme="light" />

      {/* 2. The Main Area */}
      <div className="grow flex flex-col h-screen overflow-hidden">
        {/* 3. The Topbar */}
        <Topbar
          title="My Dashboard"
          subtitle="Your money, finally clear."
          theme="light"
        />

        {/* 4. The Page Content */}
        <main className="grow overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PersonalLayout;
