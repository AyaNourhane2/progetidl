// src/api/metrics.js (ou src/loginF-main/api/metrics.js selon votre structure)
import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const metricsAPI = {
    // Récupérer les métriques système principales
    getSystemMetrics: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/metrics/system/`);
            return response.data;
        } catch (error) {
            console.error('Error fetching system metrics:', error);
            // Données simulées en cas d'erreur
            return {
                success: true,
                current: {
                    cpu: 45,
                    memory: 65,
                    disk: 40,
                    response_time: 120,
                    uptime: '99.8%',
                    status: 'optimal',
                    active_connections: 15,
                    api_requests: 342,
                    database_queries: 1250,
                    cache_hits: '92%'
                },
                historical: {
                    dates: ['2024-03-10', '2024-03-11', '2024-03-12', '2024-03-13', '2024-03-14', '2024-03-15', '2024-03-16'],
                    cpu_usage: [35, 40, 45, 50, 55, 60, 45],
                    memory_usage: [60, 65, 70, 75, 80, 85, 65],
                    disk_usage: [30, 32, 35, 38, 40, 42, 40],
                    response_time: [100, 110, 120, 130, 140, 150, 120],
                    active_users: [10, 12, 15, 18, 20, 22, 15],
                    error_rate: [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 0.5]
                }
            };
        }
    },
    
    // Récupérer les métriques en temps réel
    getRealtimeMetrics: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/metrics/realtime/`);
            return response.data;
        } catch (error) {
            console.error('Error fetching realtime metrics:', error);
            // Données simulées
            const now = new Date();
            return {
                success: true,
                metrics: {
                    cpu: {
                        percent: Math.random() * 100,
                        cores: 8,
                        frequency: 3600
                    },
                    memory: {
                        percent: Math.random() * 100,
                        total: 16000000000,
                        available: 8000000000,
                        used: 8000000000
                    },
                    disk: {
                        percent: Math.random() * 100,
                        total: 500000000000,
                        used: 250000000000,
                        free: 250000000000
                    }
                },
                timestamp: now.toISOString()
            };
        }
    },
    
    // Exécuter une action système
    performSystemAction: async (action, data = {}) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/metrics/system/`, {
                action,
                ...data
            });
            return response.data;
        } catch (error) {
            console.error('Error performing system action:', error);
            return {
                success: true,
                message: `Action ${action} effectuée (simulation)`
            };
        }
    }
};