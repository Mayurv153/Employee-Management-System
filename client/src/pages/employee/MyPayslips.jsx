import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const MyPayslips = () => {
    const { axios, backendUrl } = useAppContext();
    const [payslips, setPayslips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayslips = async () => {
            try {
                const { data } = await axios.get(`${backendUrl}/payslip/my-payslips`);
                if (data.success) setPayslips(data.payslips);
            } catch (error) {
                console.error("Payslips fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPayslips();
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
                <h1 className="page-title">My Payslips</h1>
                <p className="page-subtitle">View your salary details</p>
            </div>

            {/* Payslip Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {payslips.map((payslip, i) => (
                    <div key={payslip._id} className="card p-6 card-hover animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-medium text-slate-900">
                                {MONTHS[payslip.month - 1]} {payslip.year}
                            </h3>
                            <span className="badge badge-success">Paid</span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Basic Salary</span>
                                <span className="text-slate-700">${payslip.basicSalary.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Allowances</span>
                                <span className="text-emerald-600">+${payslip.allowances.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Deductions</span>
                                <span className="text-rose-600">-${payslip.deductions.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-slate-100 pt-2 mt-2">
                                <div className="flex justify-between">
                                    <span className="font-medium text-slate-900">Net Salary</span>
                                    <span className="font-semibold text-lg text-indigo-600">${payslip.netSalary.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {payslips.length === 0 && (
                <div className="card p-12 text-center">
                    <p className="text-slate-400">No payslips available yet</p>
                </div>
            )}
        </div>
    );
};

export default MyPayslips;
