import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiGrid, 
  FiHome, 
  FiBookOpen, 
  FiClock,
  FiUpload
} from 'react-icons/fi';
import './Sidebar.css';

interface NavItem {
  path: string;
  icon: React.ReactNode;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/home', icon: <FiUpload size={20} />, label: 'Home' },
  { path: '/dashboard', icon: <FiGrid size={20} />, label: 'Dashboard' },
  { path: '/schools', icon: <FiHome size={20} />, label: 'Schools' },
  { path: '/programs', icon: <FiBookOpen size={20} />, label: 'Programs' },
  { path: '/history', icon: <FiClock size={20} />, label: 'History' },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
