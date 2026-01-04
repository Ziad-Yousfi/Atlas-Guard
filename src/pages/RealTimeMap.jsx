import { useState } from 'react';
import MapView from '../components/MapView';
import { drones, species } from '../data/mockData';
import './RealTimeMap.css';

const RealTimeMap = () => {
    const [selectedSpecies, setSelectedSpecies] = useState('all');
    const [selectedDrone, setSelectedDrone] = useState('all');

    return (
        <div className="realtime-map-page">
            <div className="map-page-header">
                <h1 className="page-title">Real-Time Map</h1>
                <p className="page-subtitle">Live surveillance of Toubkal National Park</p>
            </div>

            <div className="map-layout">
                <div className="map-main">
                    <MapView drones={drones} selectedSpecies={selectedSpecies} showTimeline={true} />
                </div>

                <aside className="map-sidebar glass-effect">
                    <div className="filter-section">
                        <h3 className="filter-title">Filter</h3>

                        <div className="filter-group">
                            <label className="filter-label">Species</label>
                            <select
                                className="select"
                                value={selectedSpecies}
                                onChange={(e) => setSelectedSpecies(e.target.value)}
                            >
                                <option value="all">All Species</option>
                                {species.map(s => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Drone ID</label>
                            <select
                                className="select"
                                value={selectedDrone}
                                onChange={(e) => setSelectedDrone(e.target.value)}
                            >
                                <option value="all">All Drones</option>
                                {drones.map(d => (
                                    <option key={d.id} value={d.id}>{d.id}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="legend-section">
                        <h3 className="filter-title">Legend</h3>
                        <div className="legend-items">
                            <div className="legend-item">
                                <span className="legend-dot legend-dot--active"></span>
                                <span>Active Zone</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-dot legend-dot--alert"></span>
                                <span>Alert Zone</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-dot legend-dot--inactive"></span>
                                <span>Inactive Zone</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-drone"></span>
                                <span>Active Drone</span>
                            </div>
                        </div>
                    </div>

                    <div className="detection-stats">
                        <h3 className="filter-title">Detection Stats</h3>
                        <div className="detection-grid">
                            {species.slice(0, 3).map(s => (
                                <div key={s.id} className="detection-stat-item">
                                    <span className="detection-species">{s.name}</span>
                                    <div className="detection-bar">
                                        <div
                                            className="detection-bar-fill"
                                            style={{ width: `${s.confidence}%` }}
                                        ></div>
                                    </div>
                                    <span className="detection-value">{s.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default RealTimeMap;
