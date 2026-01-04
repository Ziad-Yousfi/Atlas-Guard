import { NavLink, useLocation } from 'react-router-dom';
import {
    Shield,
    LayoutDashboard,
    Map,
    AlertTriangle,
    Activity,
    Settings,
    HelpCircle,
    ChevronLeft,
    Bell,
    Users
} from 'lucide-react';
import { useState } from 'react';
import './Sidebar.css';

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const menuItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/map', icon: Map, label: 'Real-Time Map' },
        { path: '/incidents', icon: AlertTriangle, label: 'Incidents' },
        { path: '/activity', icon: Activity, label: 'Activity' },
        { path: '/rangers', icon: Users, label: 'Rangers' },
    ];

    const bottomItems = [
        { path: '/settings', icon: Settings, label: 'Settings' },
        { path: '/help', icon: HelpCircle, label: 'Help' },
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <Shield className="logo-icon" />
                    {!collapsed && <span className="logo-text">ATLAS GUARD</span>}
                </div>
                <button
                    className="collapse-btn"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label="Toggle sidebar"
                >
                    <ChevronLeft className={`collapse-icon ${collapsed ? 'rotated' : ''}`} />
                </button>
            </div>

            <nav className="sidebar-nav">
                <ul className="nav-list">
                    {menuItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            >
                                <item.icon className="nav-icon" />
                                {!collapsed && <span className="nav-label">{item.label}</span>}
                                {item.path === '/incidents' && !collapsed && (
                                    <span className="badge-notification">2</span>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="sidebar-footer">
                <ul className="nav-list">
                    {bottomItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            >
                                <item.icon className="nav-icon" />
                                {!collapsed && <span className="nav-label">{item.label}</span>}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {!collapsed && (
                    <div className="sidebar-status">
                        <div className="status-indicator">
                            <div className="status-dot"></div>
                            <span>System Online</span>
                        </div>
                        <span className="status-time">{new Date().toLocaleTimeString('fr-FR')}</span>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
