import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, CalendarCheck, CalendarOff, Receipt, UserCircle, LogOut } from "lucide-react";
import { useAppContext } from "../context/AppContext";

const Sidebar = () => {
    const { user, logout } = useAppContext();

    const adminLinks = [
        { to: "/admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/admin-dashboard/employees", label: "Employees", icon: Users },
        { to: "/admin-dashboard/attendance", label: "Attendance", icon: CalendarCheck },
        { to: "/admin-dashboard/leaves", label: "Leaves", icon: CalendarOff },
        { to: "/admin-dashboard/payslips", label: "Payslips", icon: Receipt },
    ];

    const employeeLinks = [
        { to: "/employee-dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/employee-dashboard/attendance", label: "Attendance", icon: CalendarCheck },
        { to: "/employee-dashboard/leaves", label: "Leaves", icon: CalendarOff },
        { to: "/employee-dashboard/payslips", label: "Payslips", icon: Receipt },
        { to: "/employee-dashboard/profile", label: "Profile", icon: UserCircle },
    ];

    const links = user?.role === "ADMIN" ? adminLinks : employeeLinks;

    return (
        <div className="w-64 min-h-screen bg-white border-r border-slate-200/70 flex flex-col">
            {/* Logo */}
            <div className="px-6 py-6 border-b border-slate-100">
                <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
                    <span className="text-indigo-600">Quick</span>EMS
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">{user?.role === "ADMIN" ? "Admin Panel" : "Employee Portal"}</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === "/admin-dashboard" || link.to === "/employee-dashboard"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? "bg-indigo-50 text-indigo-700 shadow-sm"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }`
                        }
                    >
                        <link.icon size={18} />
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 py-4 border-t border-slate-100">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200 w-full"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
