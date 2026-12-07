import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Hub
import DashboardHub from "./pages/hub/DashboardHub";

// Personal Layout & Pages
import PersonalLayout from "./pages/personal/PersonalLayout";
import PersonalOverview from "./pages/personal/PersonalOverview";
import PersonalProjects from "./pages/personal/PersonalProjects";
import PersonalVictories from "./pages/personal/PersonalVictories";
import PersonalLearn from "./pages/personal/PersonalLearn";

// Business Layout & Pages
import BusinessLayout from "./pages/business/BusinessLayout";
import BusinessOverview from "./pages/business/BusinessOverview";
import BusinessReceivables from "./pages/business/BusinessReceivables";
import BusinessPayables from "./pages/business/BusinessPayables";
import BusinessLearn from "./pages/business/BusinessLearn";

// --- THE BOUNCER ---
// This component wraps any page that requires a login.
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  // 1. While the app is fetching the cookie from the backend, show a loader
  // (This prevents a "flash" of the login page before the user is recognized)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // 2. If the check is done and there is no user, kick them to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If they are logged in, let them see the page
  return children;
};

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* PROTECTED ROUTES (Wrap everything inside ProtectedRoute) */}

      {/* THE HUB */}
      <Route
        path="/hub"
        element={
          <ProtectedRoute>
            <DashboardHub />
          </ProtectedRoute>
        }
      />

      {/* PERSONAL SPACE */}
      <Route
        path="/personal"
        element={
          <ProtectedRoute>
            <PersonalLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<PersonalOverview />} />
        <Route path="projects" element={<PersonalProjects />} />
        <Route path="victories" element={<PersonalVictories />} />
        <Route path="learn" element={<PersonalLearn />} />
      </Route>

      {/* BUSINESS SPACE */}
      <Route
        path="/business"
        element={
          <ProtectedRoute>
            <BusinessLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<BusinessOverview />} />
        <Route path="receivables" element={<BusinessReceivables />} />
        <Route path="payables" element={<BusinessPayables />} />
        <Route path="learn" element={<BusinessLearn />} />
      </Route>

      {/* DEFAULT REDIRECTS */}
      <Route path="/" element={<Navigate to="/hub" replace />} />
      <Route path="*" element={<Navigate to="/hub" replace />} />
    </Routes>
  );
}

export default App;
