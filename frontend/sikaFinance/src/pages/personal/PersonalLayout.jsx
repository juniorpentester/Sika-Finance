import { Outlet } from "react-router-dom";
// 1. IMPORT THE GRADUATION CAP ICON
import { LayoutDashboard, Target, Sparkles, GraduationCap } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import CoachWidget from "../../components/personaldashboard/CoachWidget";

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
    // 2. ADD THE NEW PAGE TO THE ARRAY
    {
      name: "Learn & Grow",
      path: "/personal/learn",
      icon: <GraduationCap size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 flex">
      <Sidebar navItems={navItems} theme="light" />

      <div className="grow flex flex-col h-screen overflow-hidden">
        <Topbar
          title="My Dashboard"
          subtitle="Your money, finally clear."
          theme="light"
        />
        <main className="grow overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>

      {/* 3. THE COACH WIDGET */}
      <CoachWidget />
    </div>
  );
};

export default PersonalLayout;
