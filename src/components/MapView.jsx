import { MapPin, Layers, Navigation, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { useState } from 'react';
import './MapView.css';

const MapView = ({ drones, selectedSpecies, showTimeline = true }) => {
    const [zoom, setZoom] = useState(12);

    const zones = [
        { id: 1, name: 'Zone Nord', x: 30, y: 20, status: 'active' },
        { id: 2, name: 'Zone Est', x: 70, y: 40, status: 'alert' },
        { id: 3, name: 'Zone Sud', x: 40, y: 70, status: 'active' },
        { id: 4, name: 'Zone Ouest', x: 15, y: 50, status: 'inactive' },
    ];

    return (
        <div className="map-view">
            <div className="map-container">
                {/* Map background with terrain effect */}
                <div className="map-terrain">
                    <div className="terrain-grid"></div>

                    {/* Contour lines effect */}
                    <svg className="contour-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="zoneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgba(16, 185, 129, 0.3)" />
                                <stop offset="100%" stopColor="rgba(16, 185, 129, 0.1)" />
                            </linearGradient>
                        </defs>

                        {/* Highlighted zone polygon */}
                        <path
                            d="M 20 30 Q 30 20, 45 25 Q 55 28, 50 45 Q 48 55, 35 55 Q 22 52, 20 40 Z"
                            fill="url(#zoneGradient)"
                            stroke="#10b981"
                            strokeWidth="0.5"
                            className="zone-highlight"
                        />

                        {/* Contour lines */}
                        <path d="M 10 30 Q 25 15, 50 25 Q 75 35, 90 30" fill="none" stroke="rgba(139, 92, 42, 0.3)" strokeWidth="0.3" />
                        <path d="M 5 50 Q 30 35, 60 45 Q 85 55, 95 50" fill="none" stroke="rgba(139, 92, 42, 0.3)" strokeWidth="0.3" />
                        <path d="M 10 70 Q 40 55, 70 65 Q 90 75, 95 70" fill="none" stroke="rgba(139, 92, 42, 0.3)" strokeWidth="0.3" />
                    </svg>

                    {/* Drone markers */}
                    {drones?.map((drone, index) => (
                        <div
                            key={drone.id}
                            className="drone-marker"
                            style={{
                                left: `${25 + index * 25}%`,
                                top: `${35 + index * 15}%`
                            }}
                        >
                            <div className="drone-marker__pulse"></div>
                            <Navigation className="drone-marker__icon" />
                            <span className="drone-marker__label">{drone.id}</span>
                        </div>
                    ))}

                    {/* Zone labels */}
                    {zones.map(zone => (
                        <div
                            key={zone.id}
                            className={`zone-label zone-label--${zone.status}`}
                            style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                        >
                            <MapPin className="zone-icon" />
                            <span>{zone.name}</span>
                        </div>
                    ))}

                    {/* Park name overlay */}
                    <div className="park-name">
                        <span>Toubkal</span>
                        <span>National Park</span>
                    </div>
                </div>

                {/* Map controls */}
                <div className="map-controls">
                    <button className="map-control-btn" onClick={() => setZoom(z => Math.min(z + 1, 18))}>
                        <ZoomIn />
                    </button>
                    <button className="map-control-btn" onClick={() => setZoom(z => Math.max(z - 1, 5))}>
                        <ZoomOut />
                    </button>
                    <button className="map-control-btn">
                        <Maximize />
                    </button>
                    <button className="map-control-btn">
                        <Layers />
                    </button>
                </div>

                {/* Detection popup */}
                <div className="detection-popup">
                    <div className="detection-popup__image">
                        <div className="thermal-effect">
                            <div className="animal-silhouette"></div>
                        </div>
                    </div>
                    <div className="detection-popup__info">
                        <span className="detection-popup__species">Mouflon à manchettes</span>
                        <span className="detection-popup__confidence">98%</span>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            {showTimeline && (
                <div className="timeline-container">
                    <span className="timeline-label">Timeline</span>
                    <div className="timeline">
                        <div className="timeline-track">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="timeline-marker"></div>
                            ))}
                        </div>
                        <div className="timeline-labels">
                            <span>10:00</span>
                            <span>14:00</span>
                            <span>18:00</span>
                            <span>22:00</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MapView;
