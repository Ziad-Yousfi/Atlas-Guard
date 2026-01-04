// Mock data for Atlas Guard dashboard

export const dashboardStats = {
    mouflonCount: 45,
    activeDrones: 3,
    recentIncidents: 2,
    alertsCount: 5,
    coverageArea: "2,450 km²",
    lastUpdate: new Date().toLocaleTimeString('fr-FR')
};

export const drones = [
    {
        id: 'DRONE-001',
        name: 'Drone Feed 1',
        status: 'active',
        battery: 85,
        altitude: 150,
        speed: 25,
        location: { lat: 31.0862, lng: -7.9150 },
        lastSeen: '2 min ago'
    },
    {
        id: 'DRONE-002',
        name: 'Drone Feed 2',
        status: 'active',
        battery: 72,
        altitude: 200,
        speed: 30,
        location: { lat: 31.0901, lng: -7.9089 },
        lastSeen: '1 min ago'
    },
    {
        id: 'DRONE-003',
        name: 'Drone Feed 3',
        status: 'active',
        battery: 45,
        altitude: 180,
        speed: 22,
        location: { lat: 31.0789, lng: -7.9234 },
        lastSeen: '30 sec ago'
    }
];

export const incidents = [
    {
        id: 1,
        alert: 'Potential Braconnage Activity',
        status: 'high',
        ranger: null,
        timestamp: '2024-01-03T13:45:00',
        location: 'Zone Nord-Est',
        description: 'Mouvement suspect détecté près de la zone protégée'
    },
    {
        id: 2,
        alert: 'Drone Battery Low',
        status: 'medium',
        ranger: null,
        timestamp: '2024-01-03T13:30:00',
        location: 'DRONE-003',
        description: 'Batterie à 45%, retour base recommandé'
    },
    {
        id: 3,
        alert: 'Unidentified Flora Change',
        status: 'low',
        ranger: null,
        timestamp: '2024-01-03T12:15:00',
        location: 'Zone Sud',
        description: 'Changement de végétation détecté'
    },
    {
        id: 4,
        alert: 'Drone Battery Low',
        status: 'low',
        ranger: null,
        timestamp: '2024-01-03T11:00:00',
        location: 'DRONE-002',
        description: 'Batterie à 30%, maintenance requise'
    },
    {
        id: 5,
        alert: 'Drone Battery Low',
        status: 'low',
        ranger: null,
        timestamp: '2024-01-03T10:30:00',
        location: 'DRONE-001',
        description: 'Batterie faible, recharge nécessaire'
    }
];

export const species = [
    { id: 1, name: 'Mouflon à manchettes', count: 45, confidence: 98 },
    { id: 2, name: 'Gazelle de Cuvier', count: 23, confidence: 95 },
    { id: 3, name: 'Hyène rayée', count: 8, confidence: 87 },
    { id: 4, name: 'Renard roux', count: 15, confidence: 92 },
    { id: 5, name: 'Aigle royal', count: 4, confidence: 89 }
];

export const rangers = [
    { id: 1, name: 'Ahmed B.', status: 'available', zone: 'Zone Nord' },
    { id: 2, name: 'Mohamed K.', status: 'on-mission', zone: 'Zone Est' },
    { id: 3, name: 'Youssef M.', status: 'available', zone: 'Zone Sud' },
    { id: 4, name: 'Hassan T.', status: 'off-duty', zone: 'Zone Ouest' }
];

export const timelineEvents = [
    { time: '10:00', event: 'Patrol started' },
    { time: '10:30', event: 'Wildlife detected' },
    { time: '11:00', event: 'Zone scan complete' },
    { time: '14:00', event: 'Alert triggered' },
    { time: '18:00', event: 'Shift change' },
    { time: '22:00', event: 'Night patrol' }
];

export const mapData = {
    center: { lat: 31.0589, lng: -7.9176 },
    zoom: 12,
    parkName: 'Toubkal National Park',
    zones: [
        { name: 'Zone Nord', status: 'monitored', color: '#10b981' },
        { name: 'Zone Sud', status: 'alert', color: '#f59e0b' },
        { name: 'Zone Est', status: 'monitored', color: '#10b981' },
        { name: 'Zone Ouest', status: 'inactive', color: '#6b7280' }
    ]
};
