import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { getWorkingHoursDisplay, getDayTypeDisplay } from "../../assets/assets";

const Attendance = () => {
    const { axios, backendUrl } = useAppContext();
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const { data } = await axios.get(`${backendUrl}/attendance/all`);
                if (data.success) {
                    setAttendance(data.attendance);
                }
            } catch (error) {
                console.error("Attendance fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAttendance();
    }, []);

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
                <h1 className="page-title">Attendance</h1>
                <p className="page-subtitle">Track employee attendance records</p>
            </div>

            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Employee</th>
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
                                    <td>
                                        <div>
                                            <p className="font-medium text-slate-900">
                                                {record.employee?.firstName} {record.employee?.lastName}
                                            </p>
                                            <p className="text-xs text-slate-500">{record.employee?.department}</p>
                                        </div>
                                    </td>
                                    <td className="text-slate-600">
                                        {new Date(record.date).toLocaleDateString()}
                                    </td>
                                    <td className="text-slate-600">
                                        {record.checkIn ? new Date(record.checkIn).toLocaleTimeString() : "—"}
                                    </td>
                                    <td className="text-slate-600">
                                        {record.checkOut ? new Date(record.checkOut).toLocaleTimeString() : "—"}
                                    </td>
                                    <td className="text-slate-600">{getWorkingHoursDisplay(record)}</td>
                                    <td>
                                        <span className={`badge ${dayType.className}`}>{dayType.label}</span>
                                    </td>
                                    <td>
                                        <span className="badge badge-success">{record.status}</span>
                                    </td>
                                </tr>
                            );
                        })}
                        {attendance.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center py-8 text-slate-400">No attendance records</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Attendance;
