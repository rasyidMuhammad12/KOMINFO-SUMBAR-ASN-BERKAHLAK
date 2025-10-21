// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import Loader from "./Components/Loader";
import ProtectedRoute from "./Service/ProtectedRoute";
// Pages
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import LoginPage from "./Pages/Loginpage";
import Preview from "./Pages/Preview";
import Berita from "./Pages/Berita";
import AllNews from "./Pages/AllNews";
import AdminDashboard from "./Pages/dashboard/Admin/AdminDashboard";
import AdminOpdDashboard from "./Pages/dashboard/AdminOpdDashboard/AdminOpdDashboard";
import TimVerifikasiDashboard from "./Pages/dashboard/TimVerifikasi/TimVerifikasiDashboard";
import VerifikasiDetail from "./Pages/dashboard/TimVerifikasi/VerifikasiDetail";




// Wrapper untuk handle loader setiap route berubah
const AppContent = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true); // mulai loading saat route berubah
    const timeout = setTimeout(() => setLoading(false), 800); // stop loader (simulate delay)
    return () => clearTimeout(timeout);
  }, [location]);

  return (
    <>
      {loading && <Loader />}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Protected routes */}
        <Route
          path="/dashboard/AdminDashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/AdminOpdDashboard"
          element={
            <ProtectedRoute allowedRoles={["admin_opd"]}>
              <AdminOpdDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/TimVerifikasiDashboard"
          element={
            <ProtectedRoute allowedRoles={["tim_verifikasi"]}>
              <TimVerifikasiDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/detail/:id"
          element={
            <ProtectedRoute>
              <VerifikasiDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/preview/:id"
          element={
            <ProtectedRoute>
              <Preview />
            </ProtectedRoute>
          }
        />

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
        <Route path="/berita/:id" element={<Berita />} />
        <Route path="/AllNews" element={<AllNews />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
