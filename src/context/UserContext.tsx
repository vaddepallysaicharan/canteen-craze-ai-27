import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'student' | 'vendor';
  balance?: number;
  vendorCategory?: 'lunch' | 'desserts' | 'drinks';
}

interface UserContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateBalance: (amount: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const updateBalance = (amount: number) => {
    if (user && user.balance !== undefined) {
      setUser({ ...user, balance: user.balance + amount });
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateBalance }}>
      {children}
    </UserContext.Provider>
  );
};