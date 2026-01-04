import IncidentTable from '../components/IncidentTable';
import { incidents, rangers } from '../data/mockData';
import './Incidents.css';

const Incidents = () => {
    return (
        <div className="incidents-page">
            <div className="incidents-header">
                <div className="incidents-title-section">
                    <h1 className="page-title">Incident Management</h1>
                    <p className="page-subtitle">Monitor and manage all alerts and incidents</p>
                </div>

                <div className="incidents-stats">
                    <div className="incident-stat-card incident-stat-card--danger">
                        <span className="stat-value">1</span>
                        <span className="stat-label">High Priority</span>
                    </div>
                    <div className="incident-stat-card incident-stat-card--warning">
                        <span className="stat-value">1</span>
                        <span className="stat-label">Medium</span>
                    </div>
                    <div className="incident-stat-card incident-stat-card--success">
                        <span className="stat-value">3</span>
                        <span className="stat-label">Low</span>
                    </div>
                </div>
            </div>

            <div className="incidents-content glass-effect">
                <IncidentTable incidents={incidents} rangers={rangers} />
            </div>
        </div>
    );
};

export default Incidents;
