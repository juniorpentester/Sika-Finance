import { Outlet } from "react-router-dom";
import { LayoutDashboard, Users, CreditCard, BookOpen } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

const BusinessLayout = () => {
  const navItems = [
    {
      name: "Overview",
      path: "/business/overview",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Receivables",
      path: "/business/receivables",
      icon: <Users size={20} />,
    },
    {
      name: "Payables",
      path: "/business/payables",
      icon: <CreditCard size={20} />,
    },

    {
      name: "Learn & Grow",
      path: "/business/learn",
      icon: <BookOpen size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 flex">
      {/* Dark Theme Sidebar */}
      <Sidebar navItems={navItems} theme="dark" />

      <div className="grow flex flex-col h-screen overflow-hidden">
        <Topbar
          title="Business Overview"
          subtitle="Your treasury, without surprises."
          theme="dark"
        />

        <main className="grow overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BusinessLayout;
