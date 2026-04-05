import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const Payslips = () => {
    const { axios, backendUrl } = useAppContext();
    const [payslips, setPayslips] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        employeeId: "",
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        basicSalary: "",
        allowances: "",
        deductions: "",
    });

    const fetchData = async () => {
        try {
            const [payslipRes, empRes] = await Promise.all([
                axios.get(`${backendUrl}/payslip/all`),
                axios.get(`${backendUrl}/employee/all`),
            ]);
            if (payslipRes.data.success) setPayslips(payslipRes.data.payslips);
            if (empRes.data.success) setEmployees(empRes.data.employees);
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${backendUrl}/payslip/create`, formData);
            if (data.success) {
                toast.success("Payslip created!");
                setShowForm(false);
                setFormData({ employeeId: "", month: new Date().getMonth() + 1, year: new Date().getFullYear(), basicSalary: "", allowances: "", deductions: "" });
                fetchData();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create payslip");
        }
    };

    // When employee is selected, prefill salary fields
    const handleEmployeeSelect = (e) => {
        const empId = e.target.value;
        setFormData((prev) => ({ ...prev, employeeId: empId }));
        const emp = employees.find((e) => e._id === empId);
        if (emp) {
            setFormData((prev) => ({
                ...prev,
                employeeId: empId,
                basicSalary: emp.basicSalary,
                allowances: emp.allowances,
                deductions: emp.deductions,
            }));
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
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="page-title">Payslips</h1>
                    <p className="page-subtitle">Manage employee salary slips</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus size={16} />
                    Create Payslip
                </button>
            </div>

            {/* Create Form */}
            {showForm && (
                <div className="card p-6 mb-6 animate-slide-up">
                    <h3 className="text-lg font-medium text-slate-900 mb-4">New Payslip</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Employee</label>
                            <select value={formData.employeeId} onChange={handleEmployeeSelect} required>
                                <option value="">Select Employee</option>
                                {employees.map((emp) => (
                                    <option key={emp._id} value={emp._id}>{emp.firstName} {emp.lastName}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Month</label>
                            <select value={formData.month} onChange={(e) => setFormData({ ...formData, month: e.target.value })}>
                                {MONTHS.map((m, i) => (
                                    <option key={i} value={i + 1}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Year</label>
                            <input type="number" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Basic Salary</label>
                            <input type="number" value={formData.basicSalary} onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })} required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Allowances</label>
                            <input type="number" value={formData.allowances} onChange={(e) => setFormData({ ...formData, allowances: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Deductions</label>
                            <input type="number" value={formData.deductions} onChange={(e) => setFormData({ ...formData, deductions: e.target.value })} />
                        </div>
                        <div className="md:col-span-3 flex gap-3">
                            <button type="submit" className="btn-primary">Create</button>
                            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Table */}
            <div className="card overflow-hidden">
                <table className="table-modern">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Month/Year</th>
                            <th>Basic Salary</th>
                            <th>Allowances</th>
                            <th>Deductions</th>
                            <th>Net Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payslips.map((payslip) => (
                            <tr key={payslip._id}>
                                <td>
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {payslip.employee?.firstName} {payslip.employee?.lastName}
                                        </p>
                                        <p className="text-xs text-slate-500">{payslip.employee?.department}</p>
                                    </div>
                                </td>
                                <td className="text-slate-600">{MONTHS[payslip.month - 1]} {payslip.year}</td>
                                <td className="text-slate-600">${payslip.basicSalary.toLocaleString()}</td>
                                <td className="text-emerald-600">+${payslip.allowances.toLocaleString()}</td>
                                <td className="text-rose-600">-${payslip.deductions.toLocaleString()}</td>
                                <td className="font-semibold text-slate-900">${payslip.netSalary.toLocaleString()}</td>
                            </tr>
                        ))}
                        {payslips.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-8 text-slate-400">No payslips found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Payslips;
