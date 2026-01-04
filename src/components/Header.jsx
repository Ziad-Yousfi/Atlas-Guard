import { Search, Bell, Menu, User } from 'lucide-react';
import './Header.css';

const Header = ({ title, onMenuClick }) => {
    return (
        <header className="header">
            <div className="header-left">
                <button className="menu-btn mobile-only" onClick={onMenuClick}>
                    <Menu />
                </button>
                <h1 className="page-title">{title}</h1>
            </div>

            <div className="header-center">
                <div className="search-container">
                    <Search className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search zones, drones, species..."
                        className="search-input"
                    />
                </div>
            </div>

            <div className="header-right">
                <button className="header-btn notification-btn">
                    <Bell />
                    <span className="notification-badge">3</span>
                </button>

                <div className="user-menu">
                    <div className="user-avatar">
                        <User />
                    </div>
                    <div className="user-info">
                        <span className="user-name">Admin</span>
                        <span className="user-role">Ranger Chief</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
