import { useEffect, useState } from 'react';
import { Activity, Plane, AlertTriangle, MapPin } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import DroneCard from '../components/DroneCard';
import MapView from '../components/MapView';
import { dashboardStats, drones, incidents, species } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const stats = [
        {
            title: 'Mouflon Count',
            value: dashboardStats.mouflonCount,
            icon: Activity,
            trend: 'up',
            trendValue: '+12%',
            color: 'primary'
        },
        {
            title: 'Active Drones',
            value: dashboardStats.activeDrones,
            icon: Plane,
            trend: 'neutral',
            color: 'info'
        },
        {
            title: 'Recent Incidents',
            value: dashboardStats.recentIncidents,
            icon: AlertTriangle,
            trend: 'down',
            trendValue: '-25%',
            color: 'warning'
        },
        {
            title: 'Coverage Area',
            value: dashboardStats.coverageArea,
            icon: MapPin,
            color: 'primary'
        }
    ];

    return (
        <div className="dashboard">
            <div className="dashboard__header">
                <div className="dashboard__title-section">
                    <h1 className="dashboard__title">Dashboard</h1>
                    <p className="dashboard__subtitle">
                        Real-time monitoring of wildlife protection activities
                    </p>
                </div>
                <div className="dashboard__time">
                    <span className="time-label">Last updated</span>
                    <span className="time-value">{currentTime.toLocaleTimeString('fr-FR')}</span>
                </div>
            </div>

            <section className="dashboard__stats">
                {stats.map((stat, index) => (
                    <div key={stat.title} className={`animate-fadeIn stagger-${index + 1}`}>
                        <StatsCard {...stat} />
                    </div>
                ))}
            </section>

            <div className="dashboard__main">
                <section className="dashboard__map-section">
                    <div className="section-header">
                        <h2 className="section-title">Real-Time Map</h2>
                        <div className="section-controls">
                            <select className="select">
                                <option>All Zones</option>
                                <option>Zone Nord</option>
                                <option>Zone Sud</option>
                                <option>Zone Est</option>
                                <option>Zone Ouest</option>
                            </select>
                        </div>
                    </div>
                    <MapView drones={drones} />
                </section>

                <aside className="dashboard__sidebar">
                    <section className="drone-feeds">
                        <div className="section-header">
                            <h3 className="section-title">Live Drone Feeds</h3>
                            <span className="drone-count">{drones.length} Active</span>
                        </div>
                        <div className="drone-grid">
                            {drones.map((drone) => (
                                <DroneCard key={drone.id} drone={drone} />
                            ))}
                        </div>
                    </section>

                    <section className="species-section">
                        <div className="section-header">
                            <h3 className="section-title">Species Detected</h3>
                        </div>
                        <div className="species-list">
                            {species.slice(0, 4).map((s) => (
                                <div key={s.id} className="species-item">
                                    <div className="species-info">
                                        <span className="species-name">{s.name}</span>
                                        <span className="species-confidence">{s.confidence}% confidence</span>
                                    </div>
                                    <span className="species-count">{s.count}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="alerts-preview">
                        <div className="section-header">
                            <h3 className="section-title">Recent Alerts</h3>
                            <a href="/incidents" className="view-all-link">View all</a>
                        </div>
                        <div className="alerts-list">
                            {incidents.slice(0, 3).map((incident) => (
                                <div key={incident.id} className={`alert-item alert-item--${incident.status}`}>
                                    <AlertTriangle className="alert-icon" />
                                    <div className="alert-content">
                                        <span className="alert-text">{incident.alert}</span>
                                        <span className="alert-time">{incident.location}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
};

export default Dashboard;
