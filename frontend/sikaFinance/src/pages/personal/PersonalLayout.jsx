import { Outlet } from "react-router-dom";
import { LayoutDashboard, Target, Sparkles } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import CoachWidget from "../../components/personaldashboard/CoachWidget"; // <--- IMPORT HERE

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

      {/* THE COACH FLOATING WIDGET */}
      <CoachWidget />
    </div>
  );
};

export default PersonalLayout;
