import { useAppContext } from "../context/AppContext";
import { Bell } from "lucide-react";

const Navbar = () => {
    const { user } = useAppContext();

    return (
        <div className="h-16 bg-white border-b border-slate-200/70 flex items-center justify-between px-8">
            <div>
                <h2 className="text-sm font-medium text-slate-700">
                    Welcome back, <span className="text-indigo-600">{user?.employee?.firstName || user?.email?.split("@")[0] || "Admin"}</span>
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <Bell size={18} className="text-slate-500" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                        <span className="text-indigo-600 text-sm font-semibold">
                            {(user?.employee?.firstName?.[0] || user?.email?.[0] || "A").toUpperCase()}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-700">
                            {user?.employee ? `${user.employee.firstName} ${user.employee.lastName}` : user?.email}
                        </p>
                        <span className={`badge text-[10px] ${user?.role === "ADMIN" ? "badge-danger" : "badge-success"}`}>
                            {user?.role}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
