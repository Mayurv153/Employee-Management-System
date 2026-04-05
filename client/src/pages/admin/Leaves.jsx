import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Check, X } from "lucide-react";
import toast from "react-hot-toast";

const Leaves = () => {
    const { axios, backendUrl } = useAppContext();
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaves = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/leave/all`);
            if (data.success) {
                setLeaves(data.leaves);
            }
        } catch (error) {
            console.error("Leaves fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const handleStatusChange = async (id, status) => {
        try {
            const { data } = await axios.put(`${backendUrl}/leave/update-status/${id}`, { status });
            if (data.success) {
                toast.success(`Leave ${status.toLowerCase()}`);
                fetchLeaves();
            }
        } catch (error) {
            toast.error("Failed to update leave status");
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "APPROVED": return "badge-success";
            case "REJECTED": return "badge-danger";
            default: return "badge-warning";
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
                <h1 className="page-title">Leave Requests</h1>
                <p className="page-subtitle">Manage employee leave applications</p>
            </div>

            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaves.map((leave) => (
                            <tr key={leave._id}>
                                <td>
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {leave.employee?.firstName} {leave.employee?.lastName}
                                        </p>
                                        <p className="text-xs text-slate-500">{leave.employee?.department}</p>
                                    </div>
                                </td>
                                <td className="text-slate-600">{leave.type}</td>
                                <td className="text-slate-600">{new Date(leave.startDate).toLocaleDateString()}</td>
                                <td className="text-slate-600">{new Date(leave.endDate).toLocaleDateString()}</td>
                                <td className="text-slate-600 max-w-[200px] truncate">{leave.reason}</td>
                                <td>
                                    <span className={`badge ${getStatusBadge(leave.status)}`}>{leave.status}</span>
                                </td>
                                <td>
                                    {leave.status === "PENDING" ? (
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => handleStatusChange(leave._id, "APPROVED")}
                                                className="p-1.5 rounded-md hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors"
                                                title="Approve"
                                            >
                                                <Check size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(leave._id, "REJECTED")}
                                                className="p-1.5 rounded-md hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                                                title="Reject"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-slate-400">—</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {leaves.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center py-8 text-slate-400">No leave requests</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaves;
