import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Trash2, Edit3 } from "lucide-react";
import toast from "react-hot-toast";

const Employees = () => {
    const { axios, backendUrl } = useAppContext();
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/employee/all`);
            if (data.success) {
                setEmployees(data.employees);
            }
        } catch (error) {
            toast.error("Failed to fetch employees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            const { data } = await axios.delete(`${backendUrl}/employee/delete/${id}`);
            if (data.success) {
                toast.success("Employee deleted");
                fetchEmployees();
            }
        } catch (error) {
            toast.error("Failed to delete employee");
        }
    };

    const filteredEmployees = employees.filter(
        (emp) =>
            emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="page-title">Employees</h1>
                    <p className="page-subtitle">Manage your team members</p>
                </div>
                <button onClick={() => navigate("/admin-dashboard/add-employee")} className="btn-primary flex items-center gap-2">
                    <Plus size={16} />
                    Add Employee
                </button>
            </div>

            {/* Search */}
            <div className="mb-6 max-w-sm">
                <div className="relative">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="!pl-10"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Department</th>
                            <th>Position</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEmployees.map((emp) => (
                            <tr key={emp._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
                                            <span className="text-indigo-600 text-sm font-semibold">
                                                {emp.firstName[0]}{emp.lastName[0]}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">{emp.firstName} {emp.lastName}</p>
                                            <p className="text-xs text-slate-500">{emp.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="text-slate-600">{emp.department}</td>
                                <td className="text-slate-600">{emp.position}</td>
                                <td>
                                    <span className={`badge ${emp.employmentStatus === "ACTIVE" ? "badge-success" : "badge-danger"}`}>
                                        {emp.employmentStatus}
                                    </span>
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => navigate(`/admin-dashboard/edit-employee/${emp._id}`)}
                                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-indigo-600 transition-colors"
                                        >
                                            <Edit3 size={15} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(emp._id)}
                                            className="p-1.5 rounded-md hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredEmployees.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-slate-400">
                                    No employees found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Employees;
