import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Users, Building2, CalendarCheck, CalendarOff } from "lucide-react";
import { DEPARTMENTS } from "../../assets/assets";

const AdminDashboard = () => {
    const { axios, backendUrl } = useAppContext();
    const [dashData, setDashData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {
        try {
            const [empRes, attRes, leaveRes] = await Promise.all([
                axios.get(`${backendUrl}/employee/all`),
                axios.get(`${backendUrl}/attendance/today-count`),
                axios.get(`${backendUrl}/leave/pending-count`),
            ]);

            setDashData({
                totalEmployees: empRes.data.employees?.length || 0,
                totalDepartments: DEPARTMENTS.length,
                todayAttendance: attRes.data.count || 0,
                pendingLeaves: leaveRes.data.count || 0,
            });
        } catch (error) {
            console.error("Dashboard fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const stats = [
        { label: "Total Employees", value: dashData?.totalEmployees || 0, icon: Users, color: "from-indigo-500 to-indigo-600", bg: "bg-indigo-50" },
        { label: "Departments", value: dashData?.totalDepartments || 0, icon: Building2, color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50" },
        { label: "Today's Attendance", value: dashData?.todayAttendance || 0, icon: CalendarCheck, color: "from-amber-500 to-amber-600", bg: "bg-amber-50" },
        { label: "Pending Leaves", value: dashData?.pendingLeaves || 0, icon: CalendarOff, color: "from-rose-500 to-rose-600", bg: "bg-rose-50" },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Overview of your organization</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat, i) => (
                    <div key={i} className="card card-hover p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                                <stat.icon size={20} className={`text-${stat.color.includes('indigo') ? 'indigo' : stat.color.includes('emerald') ? 'emerald' : stat.color.includes('amber') ? 'amber' : 'rose'}-600`} />
                            </div>
                        </div>
                        <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
                        <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
