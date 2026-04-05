import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

const ApplyLeave = () => {
    const { axios, backendUrl } = useAppContext();
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        type: "CASUAL",
        startDate: "",
        endDate: "",
        reason: "",
    });

    const fetchLeaves = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/leave/my-leaves`);
            if (data.success) setLeaves(data.leaves);
        } catch (error) {
            console.error("Leaves fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${backendUrl}/leave/apply`, formData);
            if (data.success) {
                toast.success("Leave application submitted!");
                setFormData({ type: "CASUAL", startDate: "", endDate: "", reason: "" });
                fetchLeaves();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to apply leave");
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
                <h1 className="page-title">Leave Management</h1>
                <p className="page-subtitle">Apply for leave and track your requests</p>
            </div>

            {/* Apply Form */}
            <div className="card p-6 mb-8">
                <h3 className="text-lg font-medium text-slate-900 mb-4">Apply for Leave</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Leave Type</label>
                        <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                            <option value="CASUAL">Casual</option>
                            <option value="SICK">Sick</option>
                            <option value="ANNUAL">Annual</option>
                        </select>
                    </div>
                    <div></div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Start Date</label>
                        <input type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">End Date</label>
                        <input type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason</label>
                        <textarea
                            rows={3}
                            value={formData.reason}
                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            placeholder="Describe your reason for leave..."
                            required
                        />
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" className="btn-primary flex items-center gap-2">
                            <Send size={16} />
                            Submit Application
                        </button>
                    </div>
                </form>
            </div>

            {/* Leave History */}
            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Applied On</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaves.map((leave) => (
                            <tr key={leave._id}>
                                <td className="text-slate-600">{leave.type}</td>
                                <td className="text-slate-600">{new Date(leave.startDate).toLocaleDateString()}</td>
                                <td className="text-slate-600">{new Date(leave.endDate).toLocaleDateString()}</td>
                                <td className="text-slate-600 max-w-[200px] truncate">{leave.reason}</td>
                                <td><span className={`badge ${getStatusBadge(leave.status)}`}>{leave.status}</span></td>
                                <td className="text-slate-600">{new Date(leave.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                        {leaves.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-8 text-slate-400">No leave records</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApplyLeave;
