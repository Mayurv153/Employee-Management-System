import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { DEPARTMENTS } from "../../assets/assets";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

const AddEmployee = () => {
    const { axios, backendUrl } = useAppContext();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: DEPARTMENTS[0],
        position: "",
        basicSalary: "",
        allowances: "",
        deductions: "",
        joinDate: "",
        password: "",
    });

    // Fetch employee data if editing
    useEffect(() => {
        if (isEdit) {
            const fetchEmployee = async () => {
                try {
                    const { data } = await axios.get(`${backendUrl}/employee/get/${id}`);
                    if (data.success) {
                        const emp = data.employee;
                        setFormData({
                            firstName: emp.firstName,
                            lastName: emp.lastName,
                            email: emp.email,
                            phone: emp.phone,
                            department: emp.department,
                            position: emp.position,
                            basicSalary: emp.basicSalary,
                            allowances: emp.allowances,
                            deductions: emp.deductions,
                            joinDate: emp.joinDate ? emp.joinDate.split("T")[0] : "",
                            password: "",
                        });
                    }
                } catch (error) {
                    toast.error("Failed to fetch employee");
                }
            };
            fetchEmployee();
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isEdit) {
                const { data } = await axios.put(`${backendUrl}/employee/update/${id}`, formData);
                if (data.success) {
                    toast.success("Employee updated!");
                    navigate("/admin-dashboard/employees");
                }
            } else {
                const { data } = await axios.post(`${backendUrl}/employee/add`, formData);
                if (data.success) {
                    toast.success("Employee added!");
                    navigate("/admin-dashboard/employees");
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Operation failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate(-1)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                    <ArrowLeft size={20} className="text-slate-600" />
                </button>
                <div>
                    <h1 className="page-title">{isEdit ? "Edit Employee" : "Add Employee"}</h1>
                    <p className="page-subtitle">{isEdit ? "Update employee details" : "Create a new employee account"}</p>
                </div>
            </div>

            <div className="card p-8 max-w-3xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First name" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last name" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email address" required disabled={isEdit} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Department</label>
                            <select name="department" value={formData.department} onChange={handleChange}>
                                {DEPARTMENTS.map((dept) => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Position</label>
                            <input name="position" value={formData.position} onChange={handleChange} placeholder="Job position" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Basic Salary</label>
                            <input name="basicSalary" type="number" value={formData.basicSalary} onChange={handleChange} placeholder="Basic salary" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Allowances</label>
                            <input name="allowances" type="number" value={formData.allowances} onChange={handleChange} placeholder="Allowances" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Deductions</label>
                            <input name="deductions" type="number" value={formData.deductions} onChange={handleChange} placeholder="Deductions" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Join Date</label>
                            <input name="joinDate" type="date" value={formData.joinDate} onChange={handleChange} />
                        </div>
                        {!isEdit && (
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                                <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Employee login password" required />
                            </div>
                        )}
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button type="submit" disabled={isLoading} className="btn-primary flex items-center gap-2">
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : null}
                            {isEdit ? "Update Employee" : "Add Employee"}
                        </button>
                        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;
