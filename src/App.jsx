
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import ApplicationDetail from "./pages/ApplicationDetail";
import EditApplication from "./pages/EditApplication";
import ExploreJobs from "./pages/ExploreJobs";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Header />

        <main className="p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <ProtectedRoute>
            <Layout>
              <Applications />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-application"
        element={
          <ProtectedRoute>
            <Layout>
              <AddApplication />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications/:id/edit"
        element={
          <ProtectedRoute>
            <Layout>
              <EditApplication />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications/:id"
        element={
          <ProtectedRoute>
            <Layout>
              <ApplicationDetail />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/explore-jobs"
        element={
          <ProtectedRoute>
            <Layout>
              <ExploreJobs />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
