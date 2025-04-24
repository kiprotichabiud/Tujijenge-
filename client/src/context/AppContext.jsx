import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';


export const AppContent = createContext();

export const AppContextProvider = ({ children }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    const getAuthState = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(backendUrl + '/api/auth/is-auth', {
                withCredentials: true
            });
            setIsLoggedIn(data.isAuthenticated);
            if (data.success) {
                setIsLoggedIn(true)
                getUserData();
            }
        } catch (error) {
            toast.error(error.message);
            
        } 
    };

    const getUserData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/data', {
                withCredentials: true
            });
            if (data.success) {
                setUserData(data.userData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        getAuthState();
    }, []);

    const value = {
        backendUrl,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        loading,
        getAuthState,
        getUserData
    };

    return (
        <AppContent.Provider value={value}>
            {!loading && children}
        </AppContent.Provider>
    );
};