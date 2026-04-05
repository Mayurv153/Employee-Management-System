import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { LogIn, LogOut } from "lucide-react";
import { getWorkingHoursDisplay, getDayTypeDisplay } from "../../assets/assets";
import toast from "react-hot-toast";

const MyAttendance = () => {
    const { axios, backendUrl } = useAppContext();
    const [attendance, setAttendance] = useState([]);
    const [todayStatus, setTodayStatus] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [attRes, statusRes] = await Promise.all([
                axios.get(`${backendUrl}/attendance/my-attendance`),
                axios.get(`${backendUrl}/attendance/today-status`),
            ]);
            if (attRes.data.success) setAttendance(attRes.data.attendance);
            setTodayStatus(statusRes.data.attendance);
        } catch (error) {
            console.error("Attendance fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCheckIn = async () => {
        try {
            const { data } = await axios.post(`${backendUrl}/attendance/check-in`);
            if (data.success) {
                toast.success("Checked in successfully!");
                fetchData();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Check-in failed");
        }
    };

    const handleCheckOut = async () => {
        try {
            const { data } = await axios.put(`${backendUrl}/attendance/check-out`);
            if (data.success) {
                toast.success("Checked out successfully!");
                fetchData();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Check-out failed");
        }
    };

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
                <h1 className="page-title">My Attendance</h1>
                <p className="page-subtitle">Track your daily attendance</p>
            </div>

            {/* Check-in/out Card */}
            <div className="card p-6 mb-8">
                <h3 className="text-lg font-medium text-slate-900 mb-4">Today's Status</h3>
                <div className="flex items-center gap-4">
                    {!todayStatus ? (
                        <button onClick={handleCheckIn} className="btn-primary flex items-center gap-2">
                            <LogIn size={16} />
                            Check In
                        </button>
                    ) : todayStatus.checkIn && !todayStatus.checkOut ? (
                        <div className="flex items-center gap-4">
                            <div className="text-sm">
                                <span className="text-slate-500">Checked in at: </span>
                                <span className="font-medium text-slate-900">
                                    {new Date(todayStatus.checkIn).toLocaleTimeString()}
                                </span>
                            </div>
                            <button onClick={handleCheckOut} className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-2.5 rounded-md text-sm transition-all duration-200 flex items-center gap-2">
                                <LogOut size={16} />
                                Check Out
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <span className="badge badge-success">Completed</span>
                            <span className="text-sm text-slate-500">
                                {new Date(todayStatus.checkIn).toLocaleTimeString()} → {new Date(todayStatus.checkOut).toLocaleTimeString()}
                            </span>
                            <span className="text-sm font-medium text-slate-700">{getWorkingHoursDisplay(todayStatus)}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Attendance History */}
            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Working Hours</th>
                            <th>Day Type</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendance.map((record) => {
                            const dayType = getDayTypeDisplay(record);
                            return (
                                <tr key={record._id}>
                                    <td className="text-slate-600">{new Date(record.date).toLocaleDateString()}</td>
                                    <td className="text-slate-600">{record.checkIn ? new Date(record.checkIn).toLocaleTimeString() : "—"}</td>
                                    <td className="text-slate-600">{record.checkOut ? new Date(record.checkOut).toLocaleTimeString() : "—"}</td>
                                    <td className="text-slate-600">{getWorkingHoursDisplay(record)}</td>
                                    <td><span className={`badge ${dayType.className}`}>{dayType.label}</span></td>
                                    <td><span className="badge badge-success">{record.status}</span></td>
                                </tr>
                            );
                        })}
                        {attendance.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-8 text-slate-400">No attendance records</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyAttendance;
