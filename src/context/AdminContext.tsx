import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AdminContextType {
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Admin password - in production, this should be stored securely (environment variable, backend, etc.)
// In Vite, env vars are exposed via import.meta.env
const ADMIN_PASSWORD =
  (typeof import.meta !== 'undefined' &&
    (import.meta as any).env &&
    (import.meta as any).env.VITE_ADMIN_PASSWORD) ||
  'admin123';

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    // Check if admin session exists in localStorage (safely)
    if (typeof window !== 'undefined') {
      try {
        const adminSession = localStorage.getItem('admin_session');
        return adminSession === 'true';
      } catch (error) {
        console.warn('Error accessing localStorage:', error);
        return false;
      }
    }
    return false;
  });

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('admin_session', 'true');
        } catch (error) {
          console.warn('Error saving to localStorage:', error);
        }
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('admin_session');
      } catch (error) {
        console.warn('Error removing from localStorage:', error);
      }
    }
  };

  // Sync admin state from localStorage after mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const adminSession = localStorage.getItem('admin_session');
        if (adminSession === 'true' && !isAdmin) {
          setIsAdmin(true);
        } else if (adminSession !== 'true' && isAdmin) {
          setIsAdmin(false);
        }
      } catch (error) {
        console.warn('Error syncing admin state:', error);
      }
    }
  }, []); // Only run on mount

  return (
    <AdminContext.Provider value={{ isAdmin, setIsAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = (): AdminContextType => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
