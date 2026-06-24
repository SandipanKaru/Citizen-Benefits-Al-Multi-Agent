/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CitizenProfileData {
  fullName: string;
  age: number;
  income: number; // yearly income in INR
  state: string;
  category: string; // General, OBC, SC, ST
  disabilityStatus: string; // None, Visual, Hearing, Locomotor
  dependents: number;
  education: string; // Graduate, Under-Graduate, Higher Secondary, Metric, Illiterate
  occupation: string; // Farmer, Self-Employed, Private Job, Unemployed, Student
  verifiedAadhaar: boolean;
  verifiedPAN: boolean;
  verifiedIncomeCert: boolean;
}

const DEFAULT_PROFILE: CitizenProfileData = {
  fullName: 'Sandipan Karu',
  age: 34,
  income: 380000,
  state: 'West Bengal',
  category: 'OBC',
  disabilityStatus: 'None',
  dependents: 2,
  education: 'Graduate',
  occupation: 'Self-Employed',
  verifiedAadhaar: true,
  verifiedPAN: true,
  verifiedIncomeCert: false, // will require uploading income cert for complete verification
};

interface AuthContextType {
  isAuthenticated: boolean;
  user: CitizenProfileData | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (fullName: string, email: string, state: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<CitizenProfileData>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('citizen_auth') === 'true';
  });

  const [user, setUser] = useState<CitizenProfileData | null>(() => {
    const saved = localStorage.getItem('citizen_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('citizen_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('citizen_profile');
    }
  }, [user]);

  const login = async (_email: string, _password: string): Promise<boolean> => {
    setIsAuthenticated(true);
    localStorage.setItem('citizen_auth', 'true');
    setUser(user || DEFAULT_PROFILE);
    return true;
  };

  const register = async (fullName: string, _email: string, state: string): Promise<boolean> => {
    setIsAuthenticated(true);
    localStorage.setItem('citizen_auth', 'true');
    setUser({
      ...DEFAULT_PROFILE,
      fullName,
      state,
    });
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('citizen_auth');
  };

  const updateProfile = (data: Partial<CitizenProfileData>) => {
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, ...data };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
