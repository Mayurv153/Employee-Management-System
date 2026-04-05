import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import AddEmployee from "./pages/admin/AddEmployee";
import Attendance from "./pages/admin/Attendance";
import Leaves from "./pages/admin/Leaves";
import Payslips from "./pages/admin/Payslips";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import MyAttendance from "./pages/employee/MyAttendance";
import ApplyLeave from "./pages/employee/ApplyLeave";
import MyPayslips from "./pages/employee/MyPayslips";
import Profile from "./pages/employee/Profile";

// Layout wrapper with sidebar + navbar
const DashboardLayout = () => {
    return (
        <div className="flex min-h-screen bg-slate-50/50">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="flex-1 p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

// Protected Route
const ProtectedRoute = ({ allowedRole }) => {
    const { user, loading } = useAppContext();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to={user.role === "ADMIN" ? "/admin-dashboard" : "/employee-dashboard"} replace />;
    }

    return <DashboardLayout />;
};

function App() {
    const { user, loading } = useAppContext();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="w-10 h-10 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-sm text-slate-500">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <BrowserRouter>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#fff",
                        color: "#1e293b",
                        fontSize: "14px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        borderRadius: "8px",
                    },
                }}
            />
            <Routes>
                {/* Login */}
                <Route
                    path="/"
                    element={
                        user ? (
                            <Navigate to={user.role === "ADMIN" ? "/admin-dashboard" : "/employee-dashboard"} replace />
                        ) : (
                            <Login />
                        )
                    }
                />

                {/* Admin Routes */}
                <Route path="/admin-dashboard" element={<ProtectedRoute allowedRole="ADMIN" />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="employees" element={<Employees />} />
                    <Route path="add-employee" element={<AddEmployee />} />
                    <Route path="edit-employee/:id" element={<AddEmployee />} />
                    <Route path="attendance" element={<Attendance />} />
                    <Route path="leaves" element={<Leaves />} />
                    <Route path="payslips" element={<Payslips />} />
                </Route>

                {/* Employee Routes */}
                <Route path="/employee-dashboard" element={<ProtectedRoute allowedRole="EMPLOYEE" />}>
                    <Route index element={<EmployeeDashboard />} />
                    <Route path="attendance" element={<MyAttendance />} />
                    <Route path="leaves" element={<ApplyLeave />} />
                    <Route path="payslips" element={<MyPayslips />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
