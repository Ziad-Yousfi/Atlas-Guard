import { useState } from 'react';
import { Eye, ChevronDown, User } from 'lucide-react';
import './IncidentTable.css';

const IncidentTable = ({ incidents, rangers }) => {
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');

    const getStatusBadge = (status) => {
        const statusMap = {
            high: { label: 'High Priority', class: 'badge-danger' },
            medium: { label: 'Medium', class: 'badge-warning' },
            low: { label: 'Low', class: 'badge-success' }
        };
        return statusMap[status] || statusMap.low;
    };

    const filteredIncidents = incidents.filter(incident => {
        if (priorityFilter !== 'all' && incident.status !== priorityFilter) return false;
        return true;
    });

    return (
        <div className="incident-table-container">
            <div className="incident-filters">
                <div className="filter-group">
                    <label className="filter-label">Status</label>
                    <div className="select-wrapper">
                        <select
                            className="select"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All</option>
                            <option value="open">Open</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                        </select>
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Priority</label>
                    <div className="select-wrapper">
                        <select
                            className="select"
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                        >
                            <option value="all">All</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="table-container">
                <table className="table incident-table">
                    <thead>
                        <tr>
                            <th>Alert</th>
                            <th>Status</th>
                            <th>Ranger</th>
                            <th>History</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredIncidents.map((incident, index) => {
                            const statusBadge = getStatusBadge(incident.status);
                            return (
                                <tr key={incident.id} style={{ animationDelay: `${index * 0.05}s` }}>
                                    <td>
                                        <div className="alert-cell">
                                            <span className="alert-title">{incident.alert}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${statusBadge.class}`}>
                                            {statusBadge.label}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="ranger-select">
                                            <button className="ranger-assign-btn">
                                                <User className="ranger-icon" />
                                                <span>Assign</span>
                                                <ChevronDown className="chevron-icon" />
                                            </button>
                                        </div>
                                    </td>
                                    <td>
                                        <button className="history-btn">
                                            <Eye className="history-icon" />
                                            <span>View full history</span>
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default IncidentTable;
