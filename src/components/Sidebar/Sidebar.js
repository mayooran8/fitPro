import React, { useState } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  Calendar, 
  UserCircle, 
  Settings, 
  TrendingUp, 
  Video, 
  CreditCard,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const [isOpen, setIsOpen] = useState(true);

  const getLinks = () => {
    const common = [
      { path: '/settings', icon: Settings, label: 'Settings' }
    ];

    const adminLinks = [
      { path: '/admin', icon: LayoutDashboard, label: 'Overview' },
      { path: '/admin/vendors', icon: Users, label: 'Manage Vendors' },
      { path: '/admin/finance', icon: CreditCard, label: 'Revenue' },
      ...common
    ];

    const trainerLinks = [
      { path: '/trainer', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/trainer/schedule', icon: Calendar, label: 'Schedule' },
      { path: '/trainer/live', icon: Video, label: 'Live Sessions' },
      { path: '/trainer/clients', icon: Users, label: 'My Clients' },
      ...common
    ];

    const userLinks = [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Progress' },
      { path: '/book', icon: Calendar, label: 'Book Trainer' },
      { path: '/profile', icon: UserCircle, label: 'Profile' },
      ...common
    ];

    switch(role) {
      case 'admin': return adminLinks;
      case 'trainer': return trainerLinks;
      default: return userLinks;
    }
  };

  const links = getLinks();

  return (
    <>
      <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className={`sidebar glass ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <TrendingUp className="logo-icon" />
            <span className="logo-text">Fit<span className="gradient-text">Pro</span></span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path} 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
              <ChevronRight className="chevron" size={16} />
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
