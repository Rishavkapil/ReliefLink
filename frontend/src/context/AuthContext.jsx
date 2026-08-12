import { createContext, useContext, useEffect, useState } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('relieflink_token');
        if (!token) {
            setLoading(false);
            return;
        }
        api.me()
            .then(setUser)
            .catch(() => localStorage.removeItem('relieflink_token'))
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const data = await api.login({ email, password });
        localStorage.setItem('relieflink_token', data.access_token);
        setUser(data.user);
        return data.user;
    };

    const signup = async (name, email, password) => {
        const data = await api.signup({ name, email, password });
        localStorage.setItem('relieflink_token', data.access_token);
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem('relieflink_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
};
