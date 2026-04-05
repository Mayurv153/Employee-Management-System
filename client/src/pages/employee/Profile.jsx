import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Save, Lock, User } from "lucide-react";
import toast from "react-hot-toast";

const Profile = () => {
    const { axios, backendUrl } = useAppContext();
    const [profile, setProfile] = useState(null);
    const [bio, setBio] = useState("");
    const [loading, setLoading] = useState(true);
    const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await axios.get(`${backendUrl}/employee/my-profile`);
                if (data.success) {
                    setProfile(data.employee);
                    setBio(data.employee.bio || "");
                }
            } catch (error) {
                console.error("Profile fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleBioUpdate = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put(`${backendUrl}/employee/update-bio`, { bio });
            if (data.success) {
                toast.success("Bio updated!");
            }
        } catch (error) {
            toast.error("Failed to update bio");
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put(`${backendUrl}/auth/change-password`, passwords);
            if (data.success) {
                toast.success("Password changed!");
                setPasswords({ currentPassword: "", newPassword: "" });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to change password");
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
                <h1 className="page-title">My Profile</h1>
                <p className="page-subtitle">Manage your personal information</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Profile Info */}
                <div className="card p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 text-2xl font-semibold">
                                {profile?.firstName?.[0]}{profile?.lastName?.[0]}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium text-slate-900">
                                {profile?.firstName} {profile?.lastName}
                            </h3>
                            <p className="text-sm text-slate-500">{profile?.email}</p>
                        </div>
                    </div>

                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-500">Department</span>
                            <span className="text-slate-900 font-medium">{profile?.department}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-500">Position</span>
                            <span className="text-slate-900 font-medium">{profile?.position}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-500">Phone</span>
                            <span className="text-slate-900 font-medium">{profile?.phone || "—"}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-500">Join Date</span>
                            <span className="text-slate-900 font-medium">
                                {profile?.joinDate ? new Date(profile.joinDate).toLocaleDateString() : "—"}
                            </span>
                        </div>
                        <div className="flex justify-between py-2">
                            <span className="text-slate-500">Status</span>
                            <span className={`badge ${profile?.employmentStatus === "ACTIVE" ? "badge-success" : "badge-danger"}`}>
                                {profile?.employmentStatus}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bio & Password */}
                <div className="space-y-6">
                    {/* Bio Update */}
                    <div className="card p-6">
                        <h3 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
                            <User size={18} />
                            Update Bio
                        </h3>
                        <form onSubmit={handleBioUpdate}>
                            <textarea
                                rows={4}
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Tell us about yourself..."
                            />
                            <button type="submit" className="btn-primary mt-3 flex items-center gap-2">
                                <Save size={16} />
                                Save Bio
                            </button>
                        </form>
                    </div>

                    {/* Change Password */}
                    <div className="card p-6">
                        <h3 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
                            <Lock size={18} />
                            Change Password
                        </h3>
                        <form onSubmit={handlePasswordChange} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Password</label>
                                <input
                                    type="password"
                                    value={passwords.currentPassword}
                                    onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                    placeholder="Enter current password"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
                                <input
                                    type="password"
                                    value={passwords.newPassword}
                                    onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                    placeholder="Enter new password"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary flex items-center gap-2">
                                <Lock size={16} />
                                Change Password
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
