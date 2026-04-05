import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { CalendarCheck, CalendarOff, Receipt, Briefcase } from "lucide-react";

const EmployeeDashboard = () => {
    const { axios, backendUrl, user } = useAppContext();
    const [dashData, setDashData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [attRes, leaveRes, payslipRes, profileRes] = await Promise.all([
                    axios.get(`${backendUrl}/attendance/my-attendance`),
                    axios.get(`${backendUrl}/leave/my-leaves`),
                    axios.get(`${backendUrl}/payslip/latest`),
                    axios.get(`${backendUrl}/employee/my-profile`),
                ]);

                // Count current month attendance
                const now = new Date();
                const currentMonthAtt = attRes.data.attendance?.filter((a) => {
                    const d = new Date(a.date);
                    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                }) || [];

                const pendingLeaves = leaveRes.data.leaves?.filter((l) => l.status === "PENDING") || [];

                setDashData({
                    currentMonthAttendance: currentMonthAtt.length,
                    pendingLeaves: pendingLeaves.length,
                    latestPayslip: payslipRes.data.payslip,
                    employee: profileRes.data.employee,
                });
            } catch (error) {
                console.error("Dashboard fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    const stats = [
        {
            label: "This Month Attendance",
            value: dashData?.currentMonthAttendance || 0,
            icon: CalendarCheck,
            bg: "bg-indigo-50",
            iconColor: "text-indigo-600",
        },
        {
            label: "Pending Leaves",
            value: dashData?.pendingLeaves || 0,
            icon: CalendarOff,
            bg: "bg-amber-50",
            iconColor: "text-amber-600",
        },
        {
            label: "Latest Payslip",
            value: dashData?.latestPayslip ? `$${dashData.latestPayslip.netSalary?.toLocaleString()}` : "N/A",
            icon: Receipt,
            bg: "bg-emerald-50",
            iconColor: "text-emerald-600",
        },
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
            {/* Employee Info Card */}
            {dashData?.employee && (
                <div className="card p-6 mb-8 animate-slide-up">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 text-xl font-semibold">
                                {dashData.employee.firstName[0]}{dashData.employee.lastName[0]}
                            </span>
                        </div>
                        <div>
                            <h2 className="text-xl font-medium text-slate-900">
                                {dashData.employee.firstName} {dashData.employee.lastName}
                            </h2>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-sm text-slate-500 flex items-center gap-1">
                                    <Briefcase size={14} />
                                    {dashData.employee.position}
                                </span>
                                <span className="text-sm text-indigo-600">{dashData.employee.department}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Your personal overview</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {stats.map((stat, i) => (
                    <div key={i} className="card card-hover p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                                <stat.icon size={20} className={stat.iconColor} />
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

export default EmployeeDashboard;
