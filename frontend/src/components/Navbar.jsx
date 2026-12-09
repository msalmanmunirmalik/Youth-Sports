import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  Button,
  Avatar,
  Dropdown,
  Badge,
  Space,
  Tag,
  Drawer,
  Typography
} from 'antd';
import {
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SwapOutlined,
  TrophyOutlined,
  MenuOutlined,
  CompassOutlined,
  GlobalOutlined,
  ThunderboltOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  VideoCameraOutlined,
  ShopOutlined,
  BankOutlined,
  DashboardOutlined,
  EditOutlined,
  SolutionOutlined
} from '@ant-design/icons';
import { useAuth, ROLE_LABELS } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';
import { useNotifications } from '../context/NotificationContext';
import { BRAND } from '../theme/themeConfig';

const { Text } = Typography;

export const Navbar = ({ onOpenAuthModal }) => {
  const { user, isAuthenticated, activeRole, switchRole, logout } = useAuth();
  const { lang, toggleLanguage, t } = useLocale();
  const { unreadCount, setIsDrawerOpen } = useNotifications();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Public Links
  const publicNavItems = [
    { key: '/', label: t('home'), icon: <ThunderboltOutlined /> },
    { key: '/discover', label: t('discover'), icon: <CompassOutlined /> },
    { key: '/watch', label: t('watch'), icon: <VideoCameraOutlined /> },
    { key: '/community', label: t('community'), icon: <UserOutlined /> },
    { key: '/pathways', label: t('pathways'), icon: <SolutionOutlined /> },
    { key: '/marketplace', label: t('marketplace'), icon: <ShopOutlined /> }
  ];

  // Role Switcher Menu Items
  const roleMenuItems = [
    { key: 'player', label: 'Player (Athlete)', icon: <UserOutlined /> },
    { key: 'team_manager', label: 'Team Manager', icon: <TeamOutlined /> },
    { key: 'tournament_organizer', label: 'Tournament Organizer', icon: <TrophyOutlined /> },
    { key: 'coach', label: 'Coach / Trainer', icon: <UserOutlined /> },
    { key: 'academy', label: 'Sports Academy', icon: <BankOutlined /> },
    { key: 'facility_owner', label: 'Facility Owner', icon: <CompassOutlined /> },
    { key: 'content_creator', label: 'Content Creator', icon: <VideoCameraOutlined /> },
    { key: 'business', label: 'Sports Business', icon: <ShopOutlined /> },
    { key: 'advisor', label: 'Pathway Advisor', icon: <SolutionOutlined /> },
    { key: 'partner', label: 'Pathway Partner', icon: <BankOutlined /> },
    { key: 'admin', label: 'System Admin Panel', icon: <SafetyCertificateOutlined /> }
  ];

  const handleRoleSelect = ({ key }) => {
    switchRole(key);
    if (key === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const userDropdownItems = [
    {
      key: 'user_info',
      label: (
        <div style={{ padding: '4px 0' }}>
          <Text strong style={{ display: 'block', color: '#1A1814' }}>{user?.name}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>{user?.email}</Text>
          <div style={{ marginTop: 6 }}>
            <Tag color={ROLE_LABELS[activeRole]?.color || '#1F7A45'} style={{ margin: 0, fontWeight: 600 }}>
              {ROLE_LABELS[activeRole]?.label || activeRole}
            </Tag>
          </div>
        </div>
      ),
      disabled: true
    },
    { type: 'divider' },
    {
      key: 'dashboard',
      label: 'My Dashboard',
      icon: <DashboardOutlined />,
      onClick: () => navigate('/dashboard')
    },
    {
      key: 'profile',
      label: 'My Profile',
      icon: <UserOutlined />,
      onClick: () => navigate('/profile')
    },
    {
      key: 'edit_profile',
      label: 'Edit Profile',
      icon: <EditOutlined />,
      onClick: () => navigate('/profile#edit')
    },
    {
      key: 'switch_role_group',
      label: 'Switch Role Mode',
      icon: <SwapOutlined />,
      children: roleMenuItems.map((r) => ({
        key: r.key,
        label: r.label,
        icon: r.icon,
        onClick: () => handleRoleSelect({ key: r.key })
      }))
    },
    {
      key: 'admin_panel',
      label: 'Platform Admin Panel',
      icon: <SafetyCertificateOutlined />,
      onClick: () => navigate('/admin')
    },
    { type: 'divider' },
    {
      key: 'logout',
      label: 'Log Out',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: logout
    }
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: '#FFFCF8',
        borderTop: '3px solid #1F7A45',
        borderBottom: '1px solid #E2D9C8',
        boxShadow: '0 8px 24px rgba(26, 24, 20, 0.04)'
      }}
    >
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '0 20px',
          height: '76px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: '#1A1814' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: '#1F7A45',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Fraunces, Georgia, serif',
              fontWeight: 680,
              fontSize: '15px',
              letterSpacing: '-0.04em',
              color: '#FFFFFF'
            }}
          >
            PSP
          </div>
          <div>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '17px', fontWeight: 680, color: '#1A1814', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Pakistan Sports Portal
            </div>
            <div style={{ fontSize: '12px', color: '#5E584E', fontWeight: 600, marginTop: 2 }}>
              Health is wealth.
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {publicNavItems.map((item) => {
            const isActive = location.pathname === item.key;
            return (
              <Link
                key={item.key}
                to={item.key}
                style={{
                  color: isActive ? '#1F7A45' : '#1A1814',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: isActive ? 700 : 500,
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: isActive ? 'rgba(31, 122, 69, 0.10)' : 'transparent',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language Toggle (EN / UR) */}
          <Button
            type="text"
            icon={<GlobalOutlined />}
            onClick={toggleLanguage}
            style={{ color: '#1A1814', fontWeight: 600 }}
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </Button>

          {/* Notifications Bell */}
          {isAuthenticated && (
            <Badge count={unreadCount} size="small" offset={[-2, 4]}>
              <Button
                type="text"
                shape="circle"
                icon={<BellOutlined style={{ fontSize: '18px', color: '#1A1814' }} />}
                onClick={() => setIsDrawerOpen(true)}
              />
            </Badge>
          )}

          {/* User Profile / Auth State */}
          {isAuthenticated ? (
            <Dropdown menu={{ items: userDropdownItems }} placement="bottomRight" arrow>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: '24px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2D9C8'
                }}
              >
                <Avatar src={user?.avatar} size={34} style={{ border: '2px solid #1F7A45' }}>
                  {user?.name?.charAt(0)}
                </Avatar>
                <div style={{ display: 'flex', flexDirection: 'column', paddingRight: '4px' }}>
                  <Text style={{ color: '#1A1814', fontSize: '13px', fontWeight: 600, lineHeight: 1.2 }}>
                    {user?.name?.split(' ')[0]}
                  </Text>
                  <span style={{ color: '#1F7A45', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>
                    {ROLE_LABELS[activeRole]?.label || activeRole}
                  </span>
                </div>
              </div>
            </Dropdown>
          ) : (
            <Space>
              <Button
                ghost
                style={{ color: '#1A1814', borderColor: '#1A1814' }}
                onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
              >
                {t('login')}
              </Button>
              <Button
                type="primary"
                style={{
                  backgroundColor: '#1F7A45',
                  borderColor: '#1F7A45',
                  color: '#FFFFFF'
                }}
                onClick={() => onOpenAuthModal && onOpenAuthModal('register')}
              >
                {t('register')}
              </Button>
            </Space>
          )}

          {/* Mobile Menu Hamburger */}
          <Button
            type="text"
            className="mobile-hamburger"
            icon={<MenuOutlined style={{ fontSize: '20px', color: '#1A1814' }} />}
            onClick={() => setMobileMenuOpen(true)}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>Pakistan Sports Portal</span>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        bodyStyle={{ padding: '16px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {publicNavItems.map((item) => (
            <Link
              key={item.key}
              to={item.key}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                padding: '12px 16px',
                fontSize: '15px',
                fontWeight: 600,
                color: location.pathname === item.key ? '#1F7A45' : '#1A1814',
                background: location.pathname === item.key ? 'rgba(31, 122, 69, 0.10)' : 'transparent',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}

          {isAuthenticated && (
            <>
              <div style={{ borderTop: '1px solid #E2D9C8', margin: '12px 0' }} />
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1A1814',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <DashboardOutlined /> Dashboard
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1A1814',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <UserOutlined /> My Profile
              </Link>
              <Link
                to="/profile#edit"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1A1814',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <EditOutlined /> Edit Profile
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1A1814',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <SafetyCertificateOutlined /> Platform Admin Panel
              </Link>
            </>
          )}
        </div>
      </Drawer>
    </header>
  );
};

export default Navbar;
