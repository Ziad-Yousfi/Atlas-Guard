import { useState, useEffect } from 'react';
import {
    TrendingUp,
    Clock,
    Eye,
    AlertTriangle,
    Plane,
    Wifi
} from 'lucide-react';
import './Activity.css';

const activityData = [
    {
        id: 1,
        type: 'detection',
        icon: Eye,
        title: 'Wildlife Detection',
        description: 'Mouflon à manchettes spotted in Zone Nord',
        time: '2 minutes ago',
        status: 'success'
    },
    {
        id: 2,
        type: 'alert',
        icon: AlertTriangle,
        title: 'Alert Triggered',
        description: 'Potential braconnage activity detected',
        time: '15 minutes ago',
        status: 'danger'
    },
    {
        id: 3,
        type: 'drone',
        icon: Plane,
        title: 'Drone Status Update',
        description: 'DRONE-003 battery level at 45%',
        time: '23 minutes ago',
        status: 'warning'
    },
    {
        id: 4,
        type: 'system',
        icon: Wifi,
        title: 'System Update',
        description: 'All sensors online and operational',
        time: '1 hour ago',
        status: 'info'
    },
    {
        id: 5,
        type: 'detection',
        icon: Eye,
        title: 'Wildlife Detection',
        description: 'Gazelle de Cuvier group identified',
        time: '1 hour ago',
        status: 'success'
    },
    {
        id: 6,
        type: 'drone',
        icon: Plane,
        title: 'Drone Patrol Complete',
        description: 'DRONE-001 completed Zone Est patrol',
        time: '2 hours ago',
        status: 'info'
    },
    {
        id: 7,
        type: 'alert',
        icon: AlertTriangle,
        title: 'Flora Change Detected',
        description: 'Vegetation anomaly in Zone Sud',
        time: '3 hours ago',
        status: 'warning'
    },
    {
        id: 8,
        type: 'system',
        icon: TrendingUp,
        title: 'Daily Report Generated',
        description: 'Wildlife activity report ready for review',
        time: '5 hours ago',
        status: 'info'
    }
];

const Activity = () => {
    const [filter, setFilter] = useState('all');
    const [activities, setActivities] = useState(activityData);

    const filterTypes = [
        { value: 'all', label: 'All Activities' },
        { value: 'detection', label: 'Detections' },
        { value: 'alert', label: 'Alerts' },
        { value: 'drone', label: 'Drones' },
        { value: 'system', label: 'System' }
    ];

    const filteredActivities = filter === 'all'
        ? activities
        : activities.filter(a => a.type === filter);

    return (
        <div className="activity-page">
            <div className="activity-header">
                <div className="activity-title-section">
                    <h1 className="page-title">Activity Log</h1>
                    <p className="page-subtitle">Real-time activity monitoring and event history</p>
                </div>
            </div>

            <div className="activity-filters">
                {filterTypes.map(type => (
                    <button
                        key={type.value}
                        className={`filter-btn ${filter === type.value ? 'active' : ''}`}
                        onClick={() => setFilter(type.value)}
                    >
                        {type.label}
                    </button>
                ))}
            </div>

            <div className="activity-list">
                {filteredActivities.map((activity, index) => (
                    <div
                        key={activity.id}
                        className={`activity-item activity-item--${activity.status}`}
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <div className={`activity-icon activity-icon--${activity.status}`}>
                            <activity.icon />
                        </div>
                        <div className="activity-content">
                            <div className="activity-header-row">
                                <span className="activity-title">{activity.title}</span>
                                <span className="activity-time">
                                    <Clock size={12} />
                                    {activity.time}
                                </span>
                            </div>
                            <p className="activity-description">{activity.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Activity;
