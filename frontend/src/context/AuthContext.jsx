
import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const register = async (userData) => {
        const response = await API.post("/auth/register", userData);
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        return response.data;
    };

    const login = async (credentials) => {
        const response = await API.post("/auth/login", credentials);
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        return response.data;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
