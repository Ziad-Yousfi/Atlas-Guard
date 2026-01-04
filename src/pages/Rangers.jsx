import {
    User,
    MapPin,
    Phone,
    Radio,
    Clock,
    CheckCircle,
    XCircle,
    Coffee
} from 'lucide-react';
import { rangers } from '../data/mockData';
import './Rangers.css';

const extendedRangers = [
    {
        id: 1,
        name: 'Ahmed Benali',
        status: 'available',
        zone: 'Zone Nord',
        phone: '+212 6XX XXX XXX',
        shift: '06:00 - 18:00',
        avatar: null,
        missions: 24
    },
    {
        id: 2,
        name: 'Mohamed Khalid',
        status: 'on-mission',
        zone: 'Zone Est',
        phone: '+212 6XX XXX XXX',
        shift: '06:00 - 18:00',
        avatar: null,
        missions: 31
    },
    {
        id: 3,
        name: 'Youssef Mansouri',
        status: 'available',
        zone: 'Zone Sud',
        phone: '+212 6XX XXX XXX',
        shift: '06:00 - 18:00',
        avatar: null,
        missions: 18
    },
    {
        id: 4,
        name: 'Hassan Tazi',
        status: 'off-duty',
        zone: 'Zone Ouest',
        phone: '+212 6XX XXX XXX',
        shift: '18:00 - 06:00',
        avatar: null,
        missions: 42
    },
    {
        id: 5,
        name: 'Karim Essaadi',
        status: 'on-mission',
        zone: 'Zone Nord-Est',
        phone: '+212 6XX XXX XXX',
        shift: '06:00 - 18:00',
        avatar: null,
        missions: 27
    },
    {
        id: 6,
        name: 'Omar Benjelloun',
        status: 'available',
        zone: 'Zone Centre',
        phone: '+212 6XX XXX XXX',
        shift: '06:00 - 18:00',
        avatar: null,
        missions: 35
    }
];

const Rangers = () => {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'available':
                return <CheckCircle className="status-icon" />;
            case 'on-mission':
                return <Radio className="status-icon" />;
            case 'off-duty':
                return <Coffee className="status-icon" />;
            default:
                return <XCircle className="status-icon" />;
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'available':
                return 'Available';
            case 'on-mission':
                return 'On Mission';
            case 'off-duty':
                return 'Off Duty';
            default:
                return 'Unknown';
        }
    };

    const statusCounts = {
        available: extendedRangers.filter(r => r.status === 'available').length,
        onMission: extendedRangers.filter(r => r.status === 'on-mission').length,
        offDuty: extendedRangers.filter(r => r.status === 'off-duty').length
    };

    return (
        <div className="rangers-page">
            <div className="rangers-header">
                <div className="rangers-title-section">
                    <h1 className="page-title">Rangers</h1>
                    <p className="page-subtitle">Team management and status tracking</p>
                </div>

                <div className="rangers-summary">
                    <div className="summary-item summary-item--available">
                        <span className="summary-value">{statusCounts.available}</span>
                        <span className="summary-label">Available</span>
                    </div>
                    <div className="summary-item summary-item--mission">
                        <span className="summary-value">{statusCounts.onMission}</span>
                        <span className="summary-label">On Mission</span>
                    </div>
                    <div className="summary-item summary-item--off">
                        <span className="summary-value">{statusCounts.offDuty}</span>
                        <span className="summary-label">Off Duty</span>
                    </div>
                </div>
            </div>

            <div className="rangers-grid">
                {extendedRangers.map((ranger, index) => (
                    <div
                        key={ranger.id}
                        className={`ranger-card ranger-card--${ranger.status}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="ranger-card__header">
                            <div className="ranger-avatar">
                                <User />
                            </div>
                            <div className={`ranger-status ranger-status--${ranger.status}`}>
                                {getStatusIcon(ranger.status)}
                                <span>{getStatusLabel(ranger.status)}</span>
                            </div>
                        </div>

                        <div className="ranger-card__body">
                            <h3 className="ranger-name">{ranger.name}</h3>

                            <div className="ranger-details">
                                <div className="ranger-detail">
                                    <MapPin size={14} />
                                    <span>{ranger.zone}</span>
                                </div>
                                <div className="ranger-detail">
                                    <Clock size={14} />
                                    <span>{ranger.shift}</span>
                                </div>
                                <div className="ranger-detail">
                                    <Phone size={14} />
                                    <span>{ranger.phone}</span>
                                </div>
                            </div>
                        </div>

                        <div className="ranger-card__footer">
                            <div className="missions-count">
                                <span className="missions-value">{ranger.missions}</span>
                                <span className="missions-label">Missions completed</span>
                            </div>
                            <button className="contact-btn">
                                <Radio size={16} />
                                Contact
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Rangers;
