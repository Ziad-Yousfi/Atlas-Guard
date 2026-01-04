import { Battery, Signal, MapPin, Navigation } from 'lucide-react';
import './DroneCard.css';

const DroneCard = ({ drone, onClick }) => {
    const getBatteryColor = (level) => {
        if (level > 70) return 'good';
        if (level > 30) return 'warning';
        return 'critical';
    };

    return (
        <div className="drone-card" onClick={onClick}>
            <div className="drone-card__preview">
                <div className="drone-card__video">
                    <div className="drone-card__video-overlay">
                        <span className="live-badge">LIVE</span>
                    </div>
                    <div className="drone-card__placeholder">
                        <Navigation className="drone-placeholder-icon" />
                    </div>
                </div>
                <span className="drone-card__label">{drone.name}</span>
            </div>

            <div className="drone-card__info">
                <div className="drone-card__status">
                    <Signal className="status-icon active" />
                    <span className="status-text">Active</span>
                </div>

                <div className="drone-card__stats">
                    <div className="drone-stat">
                        <Battery className={`stat-icon ${getBatteryColor(drone.battery)}`} />
                        <span>{drone.battery}%</span>
                    </div>
                    <div className="drone-stat">
                        <MapPin className="stat-icon" />
                        <span>{drone.altitude}m</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DroneCard;
