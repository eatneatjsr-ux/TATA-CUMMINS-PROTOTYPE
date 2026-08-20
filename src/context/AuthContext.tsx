import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { DEMO_USERS } from '../mockData';

interface AuthContextType {
  currentUser: User;
  isAuthenticated: boolean;
  switchDemoUser: (role: UserRole) => void;
  login: (employeeId: string, role?: UserRole) => boolean;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
  isManagerOrAbove: boolean;
  isSafetyOfficerOrAbove: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS[0]); // Default to Employee (Rajesh)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  const switchDemoUser = (role: UserRole) => {
    const targetUser = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
    setCurrentUser(targetUser);
    setIsAuthenticated(true);
  };

  const login = (employeeId: string, preferredRole?: UserRole) => {
    const found = DEMO_USERS.find(
      (u) => u.employeeId.toLowerCase() === employeeId.toLowerCase() || (preferredRole && u.role === preferredRole)
    );
    if (found) {
      setCurrentUser(found);
      setIsAuthenticated(true);
      return true;
    }
    // Generic fallback user
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: 'Shift Personnel',
      employeeId: employeeId || 'EMP-TEMP',
      role: preferredRole || 'employee',
      department: 'Assembly Line 1',
      email: `${employeeId || 'employee'}@safety360.internal`,
      plantLocation: 'Plant 1 - Jamshedpur Concept Facility',
      isDemo: true,
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const hasRole = (roles: UserRole[]) => {
    return roles.includes(currentUser.role);
  };

  const isSafetyOfficerOrAbove = ['safety_officer', 'hse_manager', 'admin'].includes(currentUser.role);
  const isManagerOrAbove = ['supervisor', 'safety_officer', 'hse_manager', 'admin'].includes(currentUser.role);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        switchDemoUser,
        login,
        logout,
        hasRole,
        isManagerOrAbove,
        isSafetyOfficerOrAbove,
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
