import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// USER PAGES
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import ReportIssuePage from "./pages/ReportIssuePage";
import MyIssuesPage from "./pages/MyIssuesPage";
import IssueDetailPage from "./pages/IssueDetailPage";
import FeedbackPage from "./pages/FeedbackPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";




// PUBLIC
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// ADMIN
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminIssueList from "./admin/pages/AdminIssueList";
import AdminFeedback from "./admin/pages/AdminFeedback";

// DEPARTMENT
import DeptDashboard from "./department/DeptDashboard";

// COMPONENT
import Complaints from "./components/Complaints";

/* ---------------- AUTH HELPERS ---------------- */

const getToken = () => localStorage.getItem("token");
const getRole = () => localStorage.getItem("role"); 

const isLoggedIn = () => !!getToken();
const isAdmin = () => getRole() === "admin";
const isDepartment = () => getRole() === "dept"; 

/* ---------------- ROUTE GUARDS ---------------- */


const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  return token ? <>{children}</> : <Navigate to="/auth" replace />;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Use toLowerCase() to be safe against DB formatting
  return token && role?.toLowerCase() === "admin" 
    ? <>{children}</> 
    : <Navigate to="/auth" replace />;
};

const DepartmentRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return token && role?.toLowerCase() === "dept" 
    ? <>{children}</> 
    : <Navigate to="/auth" replace />;
};

/* ---------------- APP ROUTES ---------------- */

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/categories/:categoryId" element={<CategoryDetailPage />} />
        <Route path="/report-issue" element={<ReportIssuePage />} />
        <Route path="/my-issues" element={<MyIssuesPage />} />
        <Route path="/issue/:id" element={<IssueDetailPage />} />
        

        {/* USER */}
        <Route
          path="/dashboard"
          element={<PrivateRoute><Dashboard /></PrivateRoute>}
        />

        <Route
          path="/report"
          element={<PrivateRoute><ReportIssuePage /></PrivateRoute>}
        />

        <Route
          path="/my-issues"
          element={<PrivateRoute><MyIssuesPage /></PrivateRoute>}
        />

        <Route
          path="/issue/:id"
          element={<PrivateRoute><IssueDetailPage /></PrivateRoute>}
        />

        <Route
          path="/feedback"
          element={<PrivateRoute><FeedbackPage /></PrivateRoute>}
          
        />

        <Route
          path="/feedback/:issueId"
          element={<PrivateRoute><FeedbackPage /></PrivateRoute>}
        />

        <Route
          path="/complaints"
          element={<PrivateRoute><Complaints /></PrivateRoute>}
        />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={<AdminRoute><AdminDashboard /></AdminRoute>}
        />

        <Route
          path="/admin/issues"
          element={<AdminRoute><AdminIssueList /></AdminRoute>}
        />

        <Route
          path="/admin/feedback"
          element={<AdminRoute><AdminFeedback /></AdminRoute>}
        />

        {/* DEPARTMENT */}
        <Route
          path="/department/dashboard"
          element={<DepartmentRoute><DeptDashboard /></DepartmentRoute>}
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

        

      </Routes>
    </BrowserRouter>
  );
};

export default App;