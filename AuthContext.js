// AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const signin = async (userData) => {
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
    };


    const userUpdate = async (userData) => {
        // Save user data to AsyncStorage
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = async (navigation) => {
        await AsyncStorage.removeItem('userData');
        setUser(null);
    };

    // Check AsyncStorage for user data when the app starts
    const checkUserAsyncStorage = async () => {
        const storedUserData = await AsyncStorage.getItem('userData');
        if (storedUserData) {
            setUser(JSON.parse(storedUserData));
        }
    };

    useEffect(() => {
        checkUserAsyncStorage();
    }, []);

    return (
        <AuthContext.Provider value={{ user, logout, signin, userUpdate, }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
