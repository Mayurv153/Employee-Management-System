import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AppContext = createContext();

// Axios instance
axios.defaults.withCredentials = true;
const backendUrl = "/api";

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check auth on mount
    const getProfile = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/auth/profile`);
            if (data.success) {
                setUser(data.user);
            }
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    // Login
    const login = async (email, password) => {
        try {
            const { data } = await axios.post(`${backendUrl}/auth/login`, { email, password });
            if (data.success) {
                toast.success("Login successful!");
                await getProfile();
                return data.user;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
            return null;
        }
    };

    // Logout
    const logout = async () => {
        try {
            await axios.post(`${backendUrl}/auth/logout`);
            setUser(null);
            toast.success("Logged out successfully");
        } catch (error) {
            toast.error("Logout failed");
        }
    };

    const value = {
        user,
        setUser,
        loading,
        login,
        logout,
        backendUrl,
        axios,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
