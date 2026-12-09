import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, getStoredUser, setStoredUser, setAuthToken, removeAuthToken } from '../api/apiClient';
import { message } from 'antd';

const AuthContext = createContext();

export const ROLE_LABELS = {
  player: { label: 'Player', labelUr: 'کھلاڑی', color: '#1A1814', icon: 'UserOutlined' },
  team_manager: { label: 'Team Manager', labelUr: 'ٹیم مینیجر', color: '#1A1814', icon: 'TeamOutlined' },
  tournament_organizer: { label: 'Tournament Organizer', labelUr: 'ٹورنامنٹ منتظم', color: '#1A1814', icon: 'TrophyOutlined' },
  coach: { label: 'Coach / Trainer', labelUr: 'کوچ / ٹرینر', color: '#1A1814', icon: 'AuditOutlined' },
  academy: { label: 'Sports Academy', labelUr: 'اسپورٹس اکیڈمی', color: '#1A1814', icon: 'BankOutlined' },
  facility_owner: { label: 'Facility Owner', labelUr: 'میدان کا مالک', color: '#1A1814', icon: 'EnvironmentOutlined' },
  content_creator: { label: 'Content Creator', labelUr: 'کنٹینٹ کریئٹر', color: '#1A1814', icon: 'VideoCameraOutlined' },
  business: { label: 'Sports Business', labelUr: 'اسپورٹس بزنس', color: '#1A1814', icon: 'ShopOutlined' },
  advisor: { label: 'Pathway Advisor', labelUr: 'راہنما', color: '#1A1814', icon: 'SolutionOutlined' },
  partner: { label: 'Pathway Partner', labelUr: 'پارٹنر', color: '#1A1814', icon: 'BankOutlined' },
  admin: { label: 'Administrator', labelUr: 'ایڈمنسٹریٹر', color: '#1A1814', icon: 'SafetyCertificateOutlined' }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredUser());
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeRole, setActiveRole] = useState(() => getStoredUser()?.activeRole || 'player');

  useEffect(() => {
    if (user) {
      setStoredUser(user);
      setActiveRole(user.activeRole || user.roles?.[0] || 'player');
    }
  }, [user]);

  const login = async (email, password) => {
    try {
      const res = await apiClient.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (res.success && res.data?.user) {
        setUser(res.data.user);
        setIsAuthenticated(true);
        setActiveRole(res.data.user.activeRole || res.data.user.roles[0] || 'player');
        message.success(`Welcome back, ${res.data.user.name}!`);
        return true;
      }
    } catch (err) {
      message.error(err.message || 'Login failed');
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const res = await apiClient.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
      if (res.success && res.data?.user) {
        setUser(res.data.user);
        setIsAuthenticated(true);
        setActiveRole(res.data.user.activeRole || userData.role || 'player');
        message.success(`Welcome to Pakistan Sports Portal, ${res.data.user.name}!`);
        return true;
      }
    } catch (err) {
      message.error(err.message || 'Registration failed');
      return false;
    }
  };

  const switchRole = (newRole) => {
    if (!user) return;
    const updated = { ...user, activeRole: newRole };
    if (!updated.roles.includes(newRole)) {
      updated.roles.push(newRole);
    }
    setUser(updated);
    setActiveRole(newRole);
    message.info(`Switched view to: ${ROLE_LABELS[newRole]?.label || newRole}`);
  };

  const updateProfile = (account, roleFields) => {
    setUser((current) => {
      if (!current) return current;
      const role = current.activeRole || 'player';
      const next = {
        ...current,
        ...account,
        roleProfiles: {
          ...(current.roleProfiles || {}),
          [role]: { ...(current.roleProfiles?.[role] || {}), ...roleFields }
        }
      };
      if (role === 'player') {
        Object.assign(next, roleFields);
      }
      return next;
    });
    message.success('Profile saved');
  };

  const logout = () => {
    removeAuthToken();
    localStorage.removeItem('khelhub_user');
    setUser(null);
    setIsAuthenticated(false);
    message.info('Logged out from Pakistan Sports Portal');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        activeRole,
        switchRole,
        login,
        register,
        logout,
        updateProfile,
        availableRoles: user?.roles || ['player']
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
