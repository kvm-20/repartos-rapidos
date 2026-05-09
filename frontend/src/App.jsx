import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import PaginaRastreo from './pages/PaginaRastreo';
import Toast from './components/Toast';

function ProtectedRoute({ children }) {
  const { currentUser, loading } = useApp();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-500 text-sm font-medium">Cargando Repartos Rápidos...</p>
      </div>
    </div>
  );
  return currentUser ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { toast } = useApp();
  return (
    <>
      {toast && <Toast msg={toast.msg} type={toast.type} />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/rastreo" element={<PaginaRastreo />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/rastreo" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
