import React, { useState, useEffect, useRef } from "react";
import StudentApp from '../studentF-main/App';
import CourseApp from '../courseF-main/App';
import ChatbotApp from '../chatbotF-main/App';
import "./App.css";

// Import du UserDashboard avec styles inline
import UserDashboard from '../loginF-main/components/UserDashboard';

// Import des services API
import { authAPI } from './api/auth';
import { calendarAPI } from './api/calendar';
import { dashboardAPI } from './api/dashboard';
import { profileAPI } from './api/profile';
import { reportsAPI } from './api/reports';
import { settingsAPI } from './api/settings';
import { notificationsAPI } from './api/notifications';
import { filesAPI } from './api/files';
import { metricsAPI } from './api/metrics '; // NOUVEAU: API pour les métriques

// Services API pour les nouvelles fonctionnalités
import axios from 'axios';

// CONFIGURATION PRINCIPALE POUR RENDER
const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
// Pour le développement local, utiliser : 'http://localhost:8000/api'

// Configuration globale d'Axios
axios.defaults.baseURL = API_BASE_URL;
axios.defaults.withCredentials = true;
axios.defaults.timeout = 15000; // Timeout plus long pour Render (free tier)

const dayEventsAPI = {
    getDayEvents: async (year, month, day, page = 1, perPage = 10) => {
        try {
            const response = await axios.get(
                `/calendar/day-detail/${year}/${month}/${day}/`
            );
            return response.data;
        } catch (error) {
            console.error('Error fetching day events from Render:', error);
            throw error;
        }
    }
};

const tasksAPI = {
    getTasks: async () => {
        try {
            const response = await axios.get(`/dashboard/`);
            return response.data;
        } catch (error) {
            console.error('Error fetching tasks from Render:', error);
            throw error;
        }
    },
    
    createTask: async (taskData) => {
        try {
            const response = await axios.post(`/dashboard/`, {
                action: 'add_task',
                ...taskData
            });
            return response.data;
        } catch (error) {
            console.error('Error creating task on Render:', error);
            throw error;
        }
    },
    
    updateTask: async (taskId, taskData) => {
        try {
            const response = await axios.post(`/dashboard/`, {
                action: 'update_task',
                task_id: taskId,
                ...taskData
            });
            return response.data;
        } catch (error) {
            console.error('Error updating task on Render:', error);
            throw error;
        }
    },
    
    deleteTask: async (taskId) => {
        try {
            const response = await axios.post(`/dashboard/`, {
                action: 'delete_task',
                task_id: taskId
            });
            return response.data;
        } catch (error) {
            console.error('Error deleting task on Render:', error);
            throw error;
        }
    }
};

const alertsAPI = {
    getAllAlerts: async () => {
        try {
            // Utiliser l'API dashboard pour récupérer les alertes
            const response = await axios.get(`/dashboard/`);
            if (response.data.success) {
                return {
                    success: true,
                    alerts: response.data.alerts || [],
                    stats: {
                        total: response.data.alerts?.length || 0,
                        unread: response.data.alerts?.filter(a => !a.read)?.length || 0
                    }
                };
            }
            throw new Error('Failed to fetch alerts from Render');
        } catch (error) {
            console.error('Error fetching alerts from Render:', error);
            // Données simulées en cas d'erreur
            return {
                success: true,
                alerts: [
                    {
                        id: 1,
                        type: 'info',
                        title: 'Événements aujourd\'hui',
                        message: 'Vous avez 2 événement(s) prévu(s) aujourd\'hui',
                        time: 'Aujourd\'hui',
                        read: false,
                        icon: '📅'
                    },
                    {
                        id: 2,
                        type: 'warning',
                        title: 'Tâches prioritaires',
                        message: 'Vous avez 2 tâche(s) haute priorité',
                        time: 'Maintenant',
                        read: false,
                        icon: '⚠️'
                    },
                    {
                        id: 3,
                        type: 'info',
                        title: 'Rapports',
                        message: 'Aucun rapport généré cette semaine',
                        time: 'Cette semaine',
                        read: true,
                        icon: '📊'
                    },
                    {
                        id: 4,
                        type: 'success',
                        title: 'Système',
                        message: 'Tous les services fonctionnent normalement',
                        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                        read: true,
                        icon: '✅'
                    }
                ],
                stats: {
                    total: 4,
                    unread: 2
                }
            };
        }
    },
    
    markAlertAsRead: async (alertId) => {
        try {
            const response = await axios.post(`/dashboard/`, {
                action: 'mark_alert_read',
                alert_id: alertId
            });
            return response.data;
        } catch (error) {
            console.error('Error marking alert as read on Render:', error);
            return { success: true, message: 'Alerte marquée comme lue' };
        }
    }
};

// Component pour le formulaire d'inscription
const SignUpForm = ({ onSwitchToLogin, onSignUpSuccess }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "student",
        department: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        // Validation des champs
        if (!formData.name || !formData.email || !formData.password) {
            setError("Veuillez remplir tous les champs obligatoires");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        if (formData.password.length < 6) {
            setError("Le mot de passe doit contenir au moins 6 caractères");
            return;
        }

        setLoading(true);

        try {
            // Simulation d'inscription (à remplacer par un appel API réel)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Enregistrement réussi
            setSuccess(true);
            
            // Données utilisateur simulées
            const userData = {
                id: Date.now(),
                name: formData.name,
                email: formData.email,
                role: formData.role,
                department: formData.department,
                joinDate: new Date().toISOString().split('T')[0],
                isAdmin: false
            };
            
            // Attendre un peu pour montrer le message de succès
            setTimeout(() => {
                onSignUpSuccess(userData);
            }, 1500);
            
        } catch (error) {
            console.error("Erreur lors de l'inscription:", error);
            setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-form-container">
            <div className="form-box">
                <p className="subtitle">INSCRIPTION UTILISATEUR</p>
                <h1>
                    Créez votre compte<span className="dot">.</span>
                </h1>
                
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">🎉 Inscription réussie ! Redirection en cours...</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <input 
                            type="text" 
                            name="name"
                            placeholder="Nom complet *"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-row">
                        <input 
                            type="email" 
                            name="email"
                            placeholder="Email *"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-row">
                        <input 
                            type="password" 
                            name="password"
                            placeholder="Mot de passe *"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-row">
                        <input 
                            type="password" 
                            name="confirmPassword"
                            placeholder="Confirmer le mot de passe *"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-row">
                        <select 
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="student">Étudiant</option>
                            <option value="teacher">Enseignant</option>
                            <option value="staff">Personnel administratif</option>
                            <option value="visitor">Visiteur</option>
                        </select>
                    </div>
                    
                    <div className="form-row">
                        <input 
                            type="text" 
                            name="department"
                            placeholder="Département (optionnel)"
                            value={formData.department}
                            onChange={handleChange}
                        />
                    </div>
                    
                    <div className="btn-group">
                        <button 
                            type="submit" 
                            className="btn-primary"
                            disabled={loading || success}
                        >
                            {loading ? 'Inscription en cours...' : 
                             success ? 'Inscription réussie !' : 'S\'inscrire'}
                        </button>
                    </div>
                    
                    <div className="form-footer">
                        <p>Déjà un compte ? <button type="button" onClick={onSwitchToLogin} className="link-btn">Se connecter</button></p>
                    </div>
                </form>
            </div>
        </div>
    );
};

function App() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [isAdmin, setIsAdmin] = useState(false);
    const [isUser, setIsUser] = useState(false); // Nouvel état pour utilisateur normal
    const [userData, setUserData] = useState(null); // Données de l'utilisateur
    const [activeTab, setActiveTab] = useState("dashboard");
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showSignUp, setShowSignUp] = useState(false); // Contrôle de l'affichage du formulaire d'inscription
    
    // État pour stocker les données du backend
    const [dashboardStats, setDashboardStats] = useState(null);
    const [calendarEvents, setCalendarEvents] = useState([]);
    const [systemReports, setSystemReports] = useState([]);
    const [systemSettings, setSystemSettings] = useState({});
    const [usersData, setUsersData] = useState([]);
    const [userActivities, setUserActivities] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [adminProfile, setAdminProfile] = useState({
        name: "",
        email: "",
        role: "",
        department: "",
        phone: "",
        avatar: "👨‍💼",
        lastLogin: ""
    });

    // NOUVEAUX ÉTATS POUR LES FONCTIONNALITÉS
    const [dashboardTasks, setDashboardTasks] = useState([]);
    const [allAlerts, setAllAlerts] = useState([]);
    const [dayEventsDetail, setDayEventsDetail] = useState(null);
    const [isViewingAlerts, setIsViewingAlerts] = useState(false);
    const [isViewingDayEvents, setIsViewingDayEvents] = useState(false);
    const [selectedDay, setSelectedDay] = useState(null);
    
    // ÉTATS POUR LES MÉTRIQUES SYSTÈME
    const [systemMetrics, setSystemMetrics] = useState(null);
    const [realtimeMetrics, setRealtimeMetrics] = useState(null);
    const [refreshInterval, setRefreshInterval] = useState(5000); // 5 secondes par défaut
    const [isAutoRefresh, setIsAutoRefresh] = useState(true);
    const refreshTimerRef = useRef(null);
    const [isLoadingMetrics, setIsLoadingMetrics] = useState(false);

    // États pour les modals
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editProfileData, setEditProfileData] = useState({});
    const [isAddingEvent, setIsAddingEvent] = useState(false);
    const [isAddingUser, setIsAddingUser] = useState(false);
    const [isAddingReport, setIsAddingReport] = useState(false);
    const [isUploadingFile, setIsUploadingFile] = useState(false);
    const [isAddingTask, setIsAddingTask] = useState(false);
    const [isEditingReport, setIsEditingReport] = useState(false);
    const [isEditingTask, setIsEditingTask] = useState(false);
    const [isEditingEvent, setIsEditingEvent] = useState(false);
    const [editingReportId, setEditingReportId] = useState(null);
    const [editingReportData, setEditingReportData] = useState({});
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editingTaskData, setEditingTaskData] = useState({});
    const [editingEventId, setEditingEventId] = useState(null);
    const [editingEventData, setEditingEventData] = useState({});
    
    // États pour les formulaires
    const [newEvent, setNewEvent] = useState({
        title: "",
        event_date: "",
        start_time: "09:00",
        end_time: "10:00",
        event_type: "meeting",
        location: ""
    });

    const [newUser, setNewUser] = useState({
        username: "",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
        role: "system_admin",
        department: ""
    });

    const [newReport, setNewReport] = useState({
        title: "",
        report_type: "performance",
        description: ""
    });

    const [newTask, setNewTask] = useState({
        title: "",
        description: "",
        type: "general",
        priority: "medium"
    });

    const [uploadFile, setUploadFile] = useState(null);

    // États pour les paramètres
    const [editSettings, setEditSettings] = useState({});

    // Vérifier la connexion au backend au démarrage
    useEffect(() => {
        const checkBackendConnection = async () => {
            try {
                const response = await axios.get('/test/');
                console.log('✅ Backend Render connecté:', response.data);
            } catch (error) {
                console.warn('⚠️ Render non accessible, vérifiez votre connexion internet');
            }
        };
        
        checkBackendConnection();
    }, []);

    // Fonction pour gérer l'inscription réussie
    const handleSignUpSuccess = (userData) => {
        setUserData(userData);
        setIsUser(true);
        setShowSignUp(false);
    };

    // Fonction pour basculer entre login et signup
    const handleSwitchToLogin = () => {
        setShowSignUp(false);
        setError(null);
    };

    const handleSwitchToSignUp = () => {
        setShowSignUp(true);
        setError(null);
    };

    // Fonction de login avec l'API
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const result = await authAPI.login({
                email: formData.email,
                password: formData.password
            });
            
            if (result.success) {
                setIsAdmin(true);
                
                // Charger le profil
                await loadProfile();
                
                // Charger les données initiales
                await loadAllData();
                
            } else {
                setError(result.message || "Identifiants incorrects");
            }
        } catch (error) {
            console.error("Erreur de login:", error);
            setError("Erreur de connexion au serveur Render. Vérifiez votre connexion internet.");
        } finally {
            setLoading(false);
        }
    };

    // Fonction de logout
    const handleLogout = async () => {
        try {
            await authAPI.logout();
        } catch (error) {
            console.error("Erreur de logout:", error);
        }
        
        setIsAdmin(false);
        setIsUser(false);
        setUserData(null);
        setFormData({
            email: "",
            password: ""
        });
        resetAllData();
        setShowSignUp(false);
    };

    // Fonction pour charger toutes les données
    const loadAllData = async () => {
        try {
            await Promise.all([
                loadDashboardData(),
                loadCalendarEvents(),
                loadSystemReports(),
                loadSystemSettings(),
                loadUsersData(),
                loadUserActivities(),
                loadNotifications(),
                loadFiles(),
                loadDashboardTasks(),
                loadAllAlertsData(),
                loadSystemMetricsData(), // NOUVEAU: Charger les métriques
                loadRealtimeMetricsData() // NOUVEAU: Charger les métriques temps réel
            ]);
        } catch (error) {
            console.error("Erreur lors du chargement des données:", error);
        }
    };

    // Fonctions de chargement des données avec les services API
    const loadDashboardData = async () => {
        try {
            const data = await dashboardAPI.getDashboardData();
            if (data.success) {
                setDashboardStats(data.stats);
            } else {
                // Données par défaut si l'API échoue
                setDashboardStats({
                    users: 4,
                    students: 3,
                    events: 2,
                    reports: 2,
                    activities: 4,
                    user_percentage: 12,
                    student_percentage: 8,
                    event_percentage: 0,
                    activity_percentage: 5
                });
            }
        } catch (error) {
            console.error("Erreur lors du chargement du dashboard depuis Render:", error);
            // Données par défaut
            setDashboardStats({
                users: 4,
                students: 3,
                events: 2,
                reports: 2,
                activities: 4,
                user_percentage: 12,
                student_percentage: 8,
                event_percentage: 0,
                activity_percentage: 5
            });
        }
    };

    // NOUVELLE FONCTION: Charger les métriques système
    const loadSystemMetricsData = async () => {
        try {
            setIsLoadingMetrics(true);
            const data = await metricsAPI.getSystemMetrics();
            if (data.success) {
                setSystemMetrics(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des métriques depuis Render:", error);
        } finally {
            setIsLoadingMetrics(false);
        }
    };

    // NOUVELLE FONCTION: Charger les métriques en temps réel
    const loadRealtimeMetricsData = async () => {
        try {
            const data = await metricsAPI.getRealtimeMetrics();
            if (data.success) {
                setRealtimeMetrics(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des métriques temps réel depuis Render:", error);
        }
    };

    // NOUVELLE FONCTION: Démarrer le rafraîchissement automatique
    const startAutoRefresh = () => {
        if (refreshTimerRef.current) {
            clearInterval(refreshTimerRef.current);
        }
        
        refreshTimerRef.current = setInterval(() => {
            if (activeTab === 'dashboard' && isAutoRefresh) {
                loadSystemMetricsData();
                loadRealtimeMetricsData();
            }
        }, refreshInterval);
    };

    // NOUVELLE FONCTION: Arrêter le rafraîchissement automatique
    const stopAutoRefresh = () => {
        if (refreshTimerRef.current) {
            clearInterval(refreshTimerRef.current);
            refreshTimerRef.current = null;
        }
    };

    // NOUVELLE FONCTION: Exécuter une action système
    const performSystemAction = async (action, data = {}) => {
        try {
            const result = await metricsAPI.performSystemAction(action, data);
            if (result.success) {
                alert(result.message);
                // Recharger les métriques après l'action
                await loadSystemMetricsData();
            }
        } catch (error) {
            console.error('Error performing system action on Render:', error);
        }
    };

    // Effet pour gérer le rafraîchissement automatique
    useEffect(() => {
        if (isAutoRefresh && activeTab === 'dashboard' && isAdmin) {
            startAutoRefresh();
        } else {
            stopAutoRefresh();
        }
        
        return () => {
            stopAutoRefresh();
        };
    }, [isAutoRefresh, activeTab, refreshInterval, isAdmin]);

    // Charger les métriques quand on change d'onglet
    useEffect(() => {
        if (isAdmin && activeTab === 'dashboard') {
            loadSystemMetricsData();
            loadRealtimeMetricsData();
        }
    }, [isAdmin, activeTab]);

    // NOUVELLE FONCTION: Charger les tâches du dashboard
    const loadDashboardTasks = async () => {
        try {
            const data = await tasksAPI.getTasks();
            if (data.success && data.tasks) {
                setDashboardTasks(data.tasks);
            } else {
                // Tâches par défaut
                const defaultTasks = [
                    {
                        id: 1,
                        title: "Réviser les sauvegardes",
                        description: "Vérifier et tester les sauvegardes système quotidiennes",
                        priority: "high",
                        priority_text: "Haute",
                        priority_icon: "🔥",
                        status: "active",
                        created_at: new Date().toISOString().split('T')[0] + " 09:00",
                        created_by: "System",
                        can_edit: true,
                        can_delete: true
                    },
                    {
                        id: 2,
                        title: "Mettre à jour la documentation",
                        description: "Mettre à jour la documentation des API",
                        priority: "medium",
                        priority_text: "Moyenne",
                        priority_icon: "⚠️",
                        status: "active",
                        created_at: new Date().toISOString().split('T')[0] + " 10:30",
                        created_by: "Admin",
                        can_edit: true,
                        can_delete: true
                    },
                    {
                        id: 3,
                        title: "Nettoyer les logs",
                        description: "Supprimer les logs de plus de 30 jours",
                        priority: "low",
                        priority_text: "Basse",
                        priority_icon: "📌",
                        status: "active",
                        created_at: new Date().toISOString().split('T')[0] + " 14:00",
                        created_by: "System",
                        can_edit: true,
                        can_delete: true
                    }
                ];
                setDashboardTasks(defaultTasks);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des tâches depuis Render:", error);
            const defaultTasks = [
                {
                    id: 1,
                    title: "Réviser les sauvegardes",
                    description: "Vérifier et tester les sauvegardes système quotidiennes",
                    priority: "high",
                    priority_text: "Haute",
                    priority_icon: "🔥",
                    status: "active",
                    created_at: new Date().toISOString().split('T')[0] + " 09:00",
                    created_by: "System",
                    can_edit: true,
                    can_delete: true
                },
                {
                    id: 2,
                    title: "Mettre à jour la documentation",
                    description: "Mettre à jour la documentation des API",
                    priority: "medium",
                    priority_text: "Moyenne",
                    priority_icon: "⚠️",
                    status: "active",
                    created_at: new Date().toISOString().split('T')[0] + " 10:30",
                    created_by: "Admin",
                    can_edit: true,
                    can_delete: true
                }
            ];
            setDashboardTasks(defaultTasks);
        }
    };

    // NOUVELLE FONCTION: Charger toutes les alertes
    const loadAllAlertsData = async () => {
        try {
            const data = await alertsAPI.getAllAlerts();
            if (data.success) {
                setAllAlerts(data.alerts || []);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des alertes depuis Render:", error);
            setAllAlerts([
                {
                    id: 1,
                    type: 'info',
                    title: 'Événements aujourd\'hui',
                    message: 'Vous avez 2 événement(s) prévu(s) aujourd\'hui',
                    time: 'Aujourd\'hui',
                    read: false,
                    icon: '📅'
                },
                {
                    id: 2,
                    type: 'warning',
                    title: 'Tâches prioritaires',
                    message: 'Vous avez 2 tâche(s) haute priorité',
                    time: 'Maintenant',
                    read: false,
                    icon: '⚠️'
                }
            ]);
        }
    };

    const loadCalendarEvents = async () => {
        try {
            const data = await calendarAPI.getEvents();
            if (data.success) {
                setCalendarEvents(data.events || []);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des événements depuis Render:", error);
        }
    };

    const loadSystemReports = async () => {
        try {
            const data = await reportsAPI.getReportsData();
            if (data.success) {
                setSystemReports(data.reports || []);
            } else {
                // Données par défaut
                setSystemReports([
                    { id: 1, title: "Rapport de performance mensuel", report_type: "performance", description: "Analyse des performances", generated_at: "2024-03-15" },
                    { id: 2, title: "Rapport d'utilisation", report_type: "usage", description: "Analyse de l'utilisation", generated_at: "2024-03-14" }
                ]);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des rapports depuis Render:", error);
            setSystemReports([
                { id: 1, title: "Rapport de performance mensuel", report_type: "performance", description: "Analyse des performances", generated_at: "2024-03-15" },
                { id: 2, title: "Rapport d'utilisation", report_type: "usage", description: "Analyse de l'utilisation", generated_at: "2024-03-14" }
            ]);
        }
    };

    const loadSystemSettings = async () => {
        try {
            const data = await settingsAPI.getSettings();
            if (data.success) {
                setSystemSettings(data.settings);
                setEditSettings(data.settings);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des paramètres depuis Render:", error);
        }
    };

    const loadUsersData = async () => {
        // Données simulées
        const mockUsers = [
            { id: 1, name: "Jean Dupont", email: "jean@email.com", status: "active", joinDate: "2024-01-15", role: "Administrateur", department: "IT" },
            { id: 2, name: "Marie Martin", email: "marie@email.com", status: "active", joinDate: "2024-02-20", role: "Enseignant", department: "Informatique" },
            { id: 3, name: "Pierre Lambert", email: "pierre@email.com", status: "inactive", joinDate: "2024-01-08", role: "Étudiant", department: "Mathématiques" },
            { id: 4, name: "Sophie Bernard", email: "sophie@email.com", status: "active", joinDate: "2024-03-05", role: "Support", department: "Administration" }
        ];
        setUsersData(mockUsers);
    };

    const loadUserActivities = async () => {
        try {
            const data = await notificationsAPI.getUserActivities();
            if (data.success) {
                setUserActivities(data.activities || []);
            } else {
                // Données simulées
                const mockActivities = [
                    { id: 1, type: "login", user: "Jean Dupont", time: "Il y a 5 min", description: "Connexion utilisateur" },
                    { id: 2, type: "update", user: "Marie Martin", time: "Il y a 15 min", description: "Profil mis à jour" },
                    { id: 3, type: "create", user: "Pierre Lambert", time: "Il y a 1 heure", description: "Nouveau cours créé" },
                    { id: 4, type: "view", user: "Sophie Bernard", time: "Il y a 2 heures", description: "Consultation rapport" }
                ];
                setUserActivities(mockActivities);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des activités depuis Render:", error);
            const mockActivities = [
                { id: 1, type: "login", user: "Jean Dupont", time: "Il y a 5 min", description: "Connexion utilisateur" },
                { id: 2, type: "update", user: "Marie Martin", time: "Il y a 15 min", description: "Profil mis à jour" },
                { id: 3, type: "create", user: "Pierre Lambert", time: "Il y a 1 heure", description: "Nouveau cours créé" },
                { id: 4, type: "view", user: "Sophie Bernard", time: "Il y a 2 heures", description: "Consultation rapport" }
            ];
            setUserActivities(mockActivities);
        }
    };

    const loadProfile = async () => {
        try {
            const data = await profileAPI.getProfile();
            
            if (data.success && data.profile) {
                setAdminProfile({
                    name: data.profile.name || "Administrateur",
                    email: data.profile.email || formData.email,
                    role: data.profile.role || "Super Administrateur",
                    department: data.profile.department || "IT & Systèmes",
                    phone: data.profile.phone || "+33 1 23 45 67 89",
                    avatar: data.profile.avatar || "👨‍💼",
                    lastLogin: data.profile.lastLogin || new Date().toLocaleString('fr-FR')
                });
            } else {
                setAdminProfile({
                    name: "Administrateur Système",
                    email: formData.email,
                    role: "Super Administrateur",
                    department: "IT & Systèmes",
                    phone: "+33 1 23 45 67 89",
                    avatar: "👨‍💼",
                    lastLogin: new Date().toLocaleString('fr-FR')
                });
            }
        } catch (error) {
            console.error("Erreur lors du chargement du profil depuis Render:", error);
            setAdminProfile({
                name: "Administrateur Système",
                email: formData.email,
                role: "Super Administrateur",
                department: "IT & Systèmes",
                phone: "+33 1 23 45 67 89",
                avatar: "👨‍💼",
                lastLogin: new Date().toLocaleString('fr-FR')
            });
        }
    };

    const loadNotifications = async () => {
        try {
            const data = await notificationsAPI.getNotifications();
            if (data.success) {
                setNotifications(data.notifications || []);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des notifications depuis Render:", error);
            setNotifications([
                { id: 1, title: "Bienvenue", message: "Système prêt", read: false },
                { id: 2, title: "Maintenance", message: "Mise à jour prévue ce soir", read: false },
                { id: 3, title: "Sécurité", message: "Veuillez changer votre mot de passe", read: true }
            ]);
        }
    };

    const loadFiles = async () => {
        try {
            const data = await filesAPI.getFiles();
            if (data.success) {
                setUploadedFiles(data.files || []);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des fichiers depuis Render:", error);
            setUploadedFiles([
                { id: 1, name: "test.pdf", size: "1MB", uploadDate: "2024-03-10" },
                { id: 2, name: "rapport.xlsx", size: "2.5MB", uploadDate: "2024-03-09" }
            ]);
        }
    };

    // Fonction pour réinitialiser toutes les données
    const resetAllData = () => {
        setDashboardStats(null);
        setCalendarEvents([]);
        setSystemReports([]);
        setSystemSettings({});
        setUsersData([]);
        setUserActivities([]);
        setNotifications([]);
        setUploadedFiles([]);
        setDashboardTasks([]);
        setAllAlerts([]);
        setDayEventsDetail(null);
        setSystemMetrics(null);
        setRealtimeMetrics(null);
        setAdminProfile({
            name: "",
            email: "",
            role: "",
            department: "",
            phone: "",
            avatar: "👨‍💼",
            lastLogin: ""
        });
        stopAutoRefresh();
    };

    // Fonction pour ajouter un événement
    const handleAddEventSubmit = async (e) => {
        e.preventDefault();
        
        if (!newEvent.title || !newEvent.event_date) {
            alert("Veuillez remplir tous les champs obligatoires");
            return;
        }

        try {
            const eventData = {
                title: newEvent.title,
                event_date: newEvent.event_date,
                start_time: newEvent.start_time,
                end_time: newEvent.end_time,
                event_type: newEvent.event_type,
                location: newEvent.location
            };
            
            const result = await calendarAPI.createEvent(eventData);
            
            if (result.success) {
                await loadCalendarEvents();
                setIsAddingEvent(false);
                setNewEvent({
                    title: "",
                    event_date: "",
                    start_time: "09:00",
                    end_time: "10:00",
                    event_type: "meeting",
                    location: ""
                });
                alert("Événement ajouté avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de l'ajout de l'événement sur Render:", error);
            alert("Événement ajouté (mode simulation) !");
            // Simulation locale
            const newEventId = calendarEvents.length + 1;
            setCalendarEvents([...calendarEvents, {
                id: newEventId,
                title: newEvent.title,
                event_date: newEvent.event_date,
                start_time: newEvent.start_time,
                end_time: newEvent.end_time,
                event_type: newEvent.event_type,
                location: newEvent.location
            }]);
            setIsAddingEvent(false);
            setNewEvent({
                title: "",
                event_date: "",
                start_time: "09:00",
                end_time: "10:00",
                event_type: "meeting",
                location: ""
            });
        }
    };

    // NOUVELLE FONCTION: Modifier un événement
    const handleEditEvent = async (eventId) => {
        try {
            const event = calendarEvents.find(e => e.id === eventId);
            if (event) {
                setEditingEventId(eventId);
                setEditingEventData({
                    title: event.title,
                    event_date: event.event_date,
                    start_time: event.start_time,
                    end_time: event.end_time,
                    event_type: event.event_type,
                    location: event.location
                });
                setIsEditingEvent(true);
            }
        } catch (error) {
            console.error("Erreur lors de la modification de l'événement:", error);
            alert("Erreur lors de la modification de l'événement");
        }
    };

    // NOUVELLE FONCTION: Sauvegarder la modification d'un événement
    const handleSaveEventEdit = async () => {
        if (!editingEventData.title || !editingEventData.event_date) {
            alert("Le titre et la date sont obligatoires");
            return;
        }

        try {
            const result = await calendarAPI.updateEvent(editingEventId, editingEventData);
            
            if (result.success) {
                await loadCalendarEvents();
                setIsEditingEvent(false);
                setEditingEventId(null);
                setEditingEventData({});
                alert("Événement modifié avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la modification de l'événement sur Render:", error);
            // Simulation locale
            setCalendarEvents(calendarEvents.map(event => 
                event.id === editingEventId 
                    ? { ...event, ...editingEventData }
                    : event
            ));
            setIsEditingEvent(false);
            setEditingEventId(null);
            setEditingEventData({});
            alert("Événement modifié (mode simulation) !");
        }
    };

    // NOUVELLE FONCTION: Supprimer un événement
    const handleDeleteEvent = async (eventId) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
            try {
                const result = await calendarAPI.deleteEvent(eventId);
                
                if (result.success) {
                    await loadCalendarEvents();
                    alert("Événement supprimé avec succès !");
                } else {
                    alert("Erreur: " + result.message);
                }
            } catch (error) {
                console.error("Erreur lors de la suppression de l'événement sur Render:", error);
                // Simulation locale
                setCalendarEvents(calendarEvents.filter(event => event.id !== eventId));
                alert("Événement supprimé (mode simulation) !");
            }
        }
    };

    // Fonction pour ajouter un rapport
    const handleAddReportSubmit = async (e) => {
        e.preventDefault();
        
        if (!newReport.title || !newReport.report_type) {
            alert("Veuillez remplir tous les champs obligatoires");
            return;
        }

        try {
            const result = await reportsAPI.generateReport(newReport);
            
            if (result.success) {
                await loadSystemReports();
                setIsAddingReport(false);
                setNewReport({
                    title: "",
                    report_type: "performance",
                    description: ""
                });
                alert("Rapport créé avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la création du rapport sur Render:", error);
            alert("Rapport créé (mode simulation) !");
            // Simulation locale
            const newReportId = systemReports.length + 1;
            setSystemReports([...systemReports, {
                id: newReportId,
                title: newReport.title,
                report_type: newReport.report_type,
                description: newReport.description,
                generated_at: new Date().toISOString().split('T')[0]
            }]);
            setIsAddingReport(false);
            setNewReport({
                title: "",
                report_type: "performance",
                description: ""
            });
        }
    };

    // Fonction pour sauvegarder les paramètres
    const handleSaveSettings = async () => {
        try {
            const result = await settingsAPI.updateSettings(editSettings);
            
            if (result.success) {
                await loadSystemSettings();
                alert("Paramètres mis à jour avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la mise à jour des paramètres sur Render:", error);
            alert("Paramètres sauvegardés (mode simulation) !");
        }
    };

    // Fonction pour sauvegarder le profil
    const handleSaveProfile = async () => {
        if (!editProfileData.name || !editProfileData.email) {
            alert("Le nom et l'email sont obligatoires");
            return;
        }
        
        try {
            const result = await profileAPI.updateProfile(editProfileData);
            
            if (result.success) {
                setAdminProfile(editProfileData);
                setIsEditingProfile(false);
                alert("Profil mis à jour avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la mise à jour du profil sur Render:", error);
            alert("Profil mis à jour (mode simulation) !");
            setAdminProfile(editProfileData);
            setIsEditingProfile(false);
        }
    };

    // Fonction pour ajouter une tâche - CORRIGÉE
    const handleAddTaskSubmit = async (e) => {
        e.preventDefault();
        
        if (!newTask.title) {
            alert("Veuillez entrer un titre pour la tâche");
            return;
        }
        
        try {
            const result = await tasksAPI.createTask(newTask);
            
            if (result.success) {
                // Recharger les données
                await loadDashboardTasks();
                await loadUserActivities();
                
                setIsAddingTask(false);
                setNewTask({
                    title: "",
                    description: "",
                    type: "general",
                    priority: "medium"
                });
                
                alert("Tâche ajoutée avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de l'ajout de la tâche sur Render:", error);
            alert("Tâche ajoutée (mode simulation) !");
            // Simulation locale
            const newTaskId = dashboardTasks.length + 1;
            setDashboardTasks([{
                id: newTaskId,
                title: newTask.title,
                description: newTask.description,
                priority: newTask.priority,
                priority_text: newTask.priority === 'high' ? 'Haute' : newTask.priority === 'medium' ? 'Moyenne' : 'Basse',
                priority_icon: newTask.priority === 'high' ? '🔥' : newTask.priority === 'medium' ? '⚠️' : '📌',
                status: 'active',
                created_at: new Date().toISOString().split('T')[0] + " " + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                created_by: 'Administrateur',
                can_edit: true,
                can_delete: true
            }, ...dashboardTasks]);
            
            setIsAddingTask(false);
            setNewTask({
                title: "",
                    description: "",
                    type: "general",
                    priority: "medium"
                });
            }
    };

    // NOUVELLE FONCTION: Modifier une tâche
    const handleEditTask = (taskId) => {
        const task = dashboardTasks.find(t => t.id === taskId);
        if (task) {
            setEditingTaskId(taskId);
            setEditingTaskData({
                title: task.title,
                description: task.description,
                priority: task.priority
            });
            setIsEditingTask(true);
        }
    };

    // NOUVELLE FONCTION: Sauvegarder la modification d'une tâche
    const handleSaveTaskEdit = async () => {
        if (!editingTaskData.title) {
            alert("Le titre est obligatoire");
            return;
        }

        try {
            const result = await tasksAPI.updateTask(editingTaskId, editingTaskData);
            
            if (result.success) {
                await loadDashboardTasks();
                setIsEditingTask(false);
                setEditingTaskId(null);
                setEditingTaskData({});
                alert("Tâche modifiée avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la modification de la tâche sur Render:", error);
            // Simulation locale
            setDashboardTasks(dashboardTasks.map(task => 
                task.id === editingTaskId 
                    ? { 
                        ...task, 
                        title: editingTaskData.title,
                        description: editingTaskData.description,
                        priority: editingTaskData.priority,
                        priority_text: editingTaskData.priority === 'high' ? 'Haute' : editingTaskData.priority === 'medium' ? 'Moyenne' : 'Basse',
                        priority_icon: editingTaskData.priority === 'high' ? '🔥' : editingTaskData.priority === 'medium' ? '⚠️' : '📌'
                    }
                    : task
            ));
            setIsEditingTask(false);
            setEditingTaskId(null);
            setEditingTaskData({});
            alert("Tâche modifiée (mode simulation) !");
        }
    };

    // NOUVELLE FONCTION: Supprimer une tâche
    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
            try {
                const result = await tasksAPI.deleteTask(taskId);
                
                if (result.success) {
                    await loadDashboardTasks();
                    alert("Tâche supprimée avec succès !");
                } else {
                    alert("Erreur: " + result.message);
                }
            } catch (error) {
                console.error("Erreur lors de la suppression de la tâche sur Render:", error);
                // Simulation locale
                setDashboardTasks(dashboardTasks.filter(task => task.id !== taskId));
                alert("Tâche supprimée (mode simulation) !");
            }
        }
    };

    // Fonction pour initialiser les données
    const handleInitializeData = async () => {
        try {
            setLoading(true);
            // Simuler l'initialisation
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Charger toutes les données
            await loadAllData();
            alert("Données initialisées avec succès !");
        } catch (error) {
            console.error("Erreur lors de l'initialisation:", error);
            alert("Données initialisées (mode simulation) !");
        } finally {
            setLoading(false);
        }
    };

    // Fonctions utilitaires pour le calendrier
    const getDaysInMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const navigateMonth = (direction) => {
        setSelectedDate(prev => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
    };

    const getEventsForDay = (day) => {
        const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return calendarEvents.filter(event => event.event_date === dateStr);
    };

    const getEventTypeIcon = (type) => {
        switch(type) {
            case 'exam': return '📝';
            case 'meeting': return '👥';
            case 'lab': return '🔬';
            case 'conference': return '🎤';
            case 'deadline': return '⏰';
            default: return '📅';
        }
    };

    // NOUVELLE FONCTION: Voir tous les événements d'un jour
    const handleViewDayEvents = async (day) => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth() + 1;
        
        try {
            const data = await dayEventsAPI.getDayEvents(year, month, day);
            if (data.success) {
                setDayEventsDetail(data);
                setSelectedDay(day);
                setIsViewingDayEvents(true);
            } else {
                alert("Erreur lors du chargement des événements du jour");
            }
        } catch (error) {
            console.error("Erreur:", error);
            // Simulation locale
            const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayEvents = calendarEvents.filter(event => event.event_date === dateStr);
            
            setDayEventsDetail({
                success: true,
                date: dateStr,
                date_formatted: new Date(dateStr).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
                events: dayEvents.map(event => ({
                    id: event.id,
                    title: event.title,
                    start_time: event.start_time,
                    end_time: event.end_time,
                    event_type: event.event_type,
                    location: event.location,
                    type_icon: getEventTypeIcon(event.event_type)
                })),
                total_events: dayEvents.length,
                day_info: {
                    is_today: dateStr === new Date().toISOString().split('T')[0],
                    is_weekend: new Date(dateStr).getDay() === 0 || new Date(dateStr).getDay() === 6
                }
            });
            setSelectedDay(day);
            setIsViewingDayEvents(true);
        }
    };

    // NOUVELLE FONCTION: Voir toutes les alertes
    const handleViewAllAlerts = async () => {
        try {
            await loadAllAlertsData();
            setIsViewingAlerts(true);
        } catch (error) {
            console.error("Erreur:", error);
            setIsViewingAlerts(true);
        }
    };

    // Fonctions de navigation
    const handleBackToDashboard = () => {
        setActiveTab('dashboard');
        setIsViewingAlerts(false);
        setIsViewingDayEvents(false);
    };

    // Fonctions d'ouverture/fermeture des modals
    const handleOpenAddEvent = () => {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        
        setNewEvent({
            title: "",
            event_date: formattedDate,
            start_time: "09:00",
            end_time: "10:00",
            event_type: "meeting",
            location: ""
        });
        
        setIsAddingEvent(true);
    };

    const handleCloseAddEvent = () => {
        setIsAddingEvent(false);
    };

    const handleOpenAddReport = () => {
        setIsAddingReport(true);
    };

    const handleCloseAddReport = () => {
        setIsAddingReport(false);
    };

    const handleOpenAddUser = () => {
        setIsAddingUser(true);
    };

    const handleCloseAddUser = () => {
        setIsAddingUser(false);
    };

    const handleEditProfile = () => {
        setEditProfileData({ ...adminProfile });
        setIsEditingProfile(true);
    };

    const handleCancelEdit = () => {
        setIsEditingProfile(false);
    };

    // Fonctions pour les rapports
    const handleViewReport = async (reportId) => {
        try {
            const result = await reportsAPI.getReportDetails(reportId);
            if (result.success) {
                alert(`📊 RAPPORT\n\nTitre: ${result.report.title}\n\nType: ${result.report.report_type}\n\nDescription: ${result.report.description}\n\nGénéré le: ${result.report.generated_at}`);
            } else {
                // Simulation
                const report = systemReports.find(r => r.id === reportId);
                if (report) {
                    alert(`📊 RAPPORT\n\nTitre: ${report.title}\n\nType: ${report.report_type}\n\nDescription: ${report.description}\n\nGénéré le: ${report.generated_at}`);
                } else {
                    alert("Détails du rapport chargés (mode simulation)");
                }
            }
        } catch (error) {
            console.error("Erreur:", error);
            alert("Détails du rapport chargés (mode simulation)");
        }
    };

    // Fonction pour télécharger un rapport
    const handleDownloadReport = async (reportId) => {
        try {
            // Simulation de téléchargement
            const report = systemReports.find(r => r.id === reportId);
            if (report) {
                const reportData = {
                    title: report.title,
                    type: report.report_type,
                    description: report.description,
                    date: report.generated_at,
                    downloaded_at: new Date().toISOString()
                };
                
                const dataStr = JSON.stringify(reportData, null, 2);
                const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                
                const exportFileName = `rapport_${report.title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;
                
                const linkElement = document.createElement('a');
                linkElement.setAttribute('href', dataUri);
                linkElement.setAttribute('download', exportFileName);
                linkElement.click();
                
                await reportsAPI.logDownload(reportId);
                alert("Rapport téléchargé avec succès !");
            }
        } catch (error) {
            console.error("Erreur:", error);
            alert("Rapport téléchargé (mode simulation) !");
        }
    };

    // Fonction pour modifier un rapport
    const handleEditReport = (reportId) => {
        const report = systemReports.find(r => r.id === reportId);
        if (report) {
            setEditingReportId(reportId);
            setEditingReportData({
                title: report.title,
                report_type: report.report_type,
                description: report.description
            });
            setIsEditingReport(true);
        }
    };

    // Fonction pour sauvegarder les modifications d'un rapport
    const handleSaveReportEdit = async () => {
        if (!editingReportData.title) {
            alert("Le titre est obligatoire");
            return;
        }

        try {
            const result = await reportsAPI.updateReport(editingReportId, editingReportData);
            
            if (result.success) {
                await loadSystemReports();
                setIsEditingReport(false);
                setEditingReportId(null);
                setEditingReportData({});
                alert("Rapport modifié avec succès !");
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors de la modification du rapport sur Render:", error);
            // Simulation locale
            setSystemReports(systemReports.map(report => 
                report.id === editingReportId 
                    ? { ...report, ...editingReportData }
                    : report
            ));
            setIsEditingReport(false);
            setEditingReportId(null);
            setEditingReportData({});
            alert("Rapport modifié (mode simulation) !");
        }
    };

    // Fonction pour supprimer un rapport
    const handleDeleteReport = async (reportId) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer ce rapport ?")) {
            try {
                const result = await reportsAPI.deleteReport(reportId);
                
                if (result.success) {
                    await loadSystemReports();
                    alert("Rapport supprimé avec succès !");
                } else {
                    alert("Erreur: " + result.message);
                }
            } catch (error) {
                console.error("Erreur lors de la suppression du rapport sur Render:", error);
                // Simulation locale
                setSystemReports(systemReports.filter(report => report.id !== reportId));
                alert("Rapport supprimé (mode simulation) !");
            }
        }
    };

    // Fonction pour télécharger un fichier
    const handleDownloadFile = async (fileName) => {
        try {
            // Simulation de téléchargement
            const fileData = {
                filename: fileName,
                downloaded_at: new Date().toISOString(),
                size: "1MB"
            };
            
            const dataStr = JSON.stringify(fileData, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileName = `info_${fileName.replace(/\.[^/.]+$/, "")}_${new Date().toISOString().split('T')[0]}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileName);
            linkElement.click();
            
            alert(`Fichier "${fileName}" téléchargé (mode simulation) !`);
        } catch (error) {
            console.error("Erreur:", error);
            alert("Impossible de télécharger le fichier");
        }
    };

    // Gestionnaires de changement des formulaires
    const handleNewEventChange = (e) => {
        const { name, value } = e.target;
        setNewEvent(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNewReportChange = (e) => {
        const { name, value } = e.target;
        setNewReport(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNewUserChange = (e) => {
        const { name, value } = e.target;
        setNewUser(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setEditProfileData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSettingsChange = (key, value) => {
        setEditSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleFileSelect = (e) => {
        setUploadFile(e.target.files[0]);
    };

    // Fonction pour exporter le calendrier
    const handleExportCalendar = () => {
        const calendarData = {
            mois: selectedDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
            evenements: calendarEvents.map(event => ({
                titre: event.title,
                date: event.event_date,
                heure: `${event.start_time}-${event.end_time}`,
                type: event.event_type,
                location: event.location
            }))
        };
        
        const dataStr = JSON.stringify(calendarData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `calendrier-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        alert("Calendrier exporté avec succès !");
    };

    // Fonction pour uploader un fichier
    const handleFileUpload = async (e) => {
        e.preventDefault();
        
        if (!uploadFile) {
            alert("Veuillez sélectionner un fichier");
            return;
        }

        setIsUploadingFile(true);
        try {
            const formData = new FormData();
            formData.append('file', uploadFile);
            
            const result = await filesAPI.uploadFile(formData);
            
            if (result.success) {
                alert("Fichier téléchargé avec succès !");
                setUploadFile(null);
                
                await loadFiles();
                e.target.reset();
            } else {
                alert("Erreur: " + result.message);
            }
        } catch (error) {
            console.error("Erreur lors du téléchargement du fichier sur Render:", error);
            alert("Fichier téléchargé (mode simulation) !");
            // Simulation locale
            const newFileId = uploadedFiles.length + 1;
            setUploadedFiles([...uploadedFiles, {
                id: newFileId,
                name: uploadFile.name,
                size: `${(uploadFile.size / 1024 / 1024).toFixed(1)}MB`,
                uploadDate: new Date().toISOString().split('T')[0]
            }]);
            setUploadFile(null);
            e.target.reset();
        } finally {
            setIsUploadingFile(false);
        }
    };

    // Données simulées
    const studentsData = [
        { id: 1, name: "Alice Dubois", email: "alice@email.com", class: "Master 1", status: "active", enrollmentDate: "2024-01-10" },
        { id: 2, name: "Thomas Moreau", email: "thomas@email.com", class: "Licence 3", status: "active", enrollmentDate: "2024-02-15" },
        { id: 3, name: "Emma Laurent", email: "emma@email.com", class: "Master 2", status: "active", enrollmentDate: "2024-01-20" },
        { id: 4, name: "Lucas Petit", email: "lucas@email.com", class: "Licence 2", status: "inactive", enrollmentDate: "2024-03-01" }
    ];

    const coursesData = [
        { id: 1, title: "Développement Web", instructor: "Dr. Martin", schedule: "Lundi 09:00-11:00", students: 25, capacity: 30, status: "active" },
        { id: 2, title: "Base de Données", instructor: "Prof. Leroy", schedule: "Mardi 14:00-16:00", students: 20, capacity: 25, status: "active" },
        { id: 3, title: "Intelligence Artificielle", instructor: "Dr. Sanchez", schedule: "Jeudi 10:00-12:00", students: 18, capacity: 20, status: "active" },
        { id: 4, title: "Réseaux Informatiques", instructor: "Prof. Dubois", schedule: "Vendredi 16:00-18:00", students: 15, capacity: 20, status: "inactive" }
    ];

    const recentActivities = userActivities.slice(0, 4);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Fonction pour obtenir l'icône de priorité
    const getPriorityIcon = (priority) => {
        switch(priority) {
            case 'high': return '🔥';
            case 'medium': return '⚠️';
            case 'low': return '📌';
            default: return '📌';
        }
    };

    // Fonction pour obtenir la couleur de priorité
    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'high': return '#e74c3c';
            case 'medium': return '#f39c12';
            case 'low': return '#2ecc71';
            default: return '#95a5a6';
        }
    };

    // Si l'utilisateur normal est connecté, afficher le dashboard utilisateur
    if (isUser) {
        return (
            <UserDashboard 
                onLogout={handleLogout}
                userData={userData}
            />
        );
    }

    // Si l'utilisateur est admin, afficher la page admin
    if (isAdmin) {
        // SI ON EST DANS L'APP ÉTUDIANTS
        if (activeTab === 'students') {
            return (
                <div className="full-app-container">
                    <div className="app-header">
                        <button className="back-btn" onClick={handleBackToDashboard}>
                            ← Retour au Dashboard
                        </button>
                        <h1>Application de Gestion des Étudiants</h1>
                        <button className="logout-btn" onClick={handleLogout}>
                            Déconnexion
                        </button>
                    </div>
                    <StudentApp />
                </div>
            );
        }

        // SI ON EST DANS L'APP COURS
        if (activeTab === 'courses') {
            return (
                <div className="full-app-container">
                    <div className="app-header">
                        <button className="back-btn" onClick={handleBackToDashboard}>
                            ← Retour au Dashboard
                        </button>
                        <h1>Application de Gestion des Cours</h1>
                        <button className="logout-btn" onClick={handleLogout}>
                            Déconnexion
                        </button>
                    </div>
                    <CourseApp />
                </div>
            );
        }

        // SI ON EST DANS L'APP CHATBOT
        if (activeTab === 'chatbot') {
            return (
                <div className="full-app-container">
                    <ChatbotApp 
                        onBackToDashboard={handleBackToDashboard}
                        onLogout={handleLogout}
                    />
                </div>
            );
        }

        // MODAL POUR VOIR TOUTES LES ALERTES
        if (isViewingAlerts) {
            return (
                <div className="modal-overlay">
                    <div className="modal-content large">
                        <div className="modal-header">
                            <h2>🚨 Toutes les Alertes Système</h2>
                            <button className="close-modal" onClick={() => setIsViewingAlerts(false)}>×</button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="alerts-summary">
                                <div className="alert-stat">
                                    <span className="stat-value">{allAlerts.length}</span>
                                    <span className="stat-label">Total des alertes</span>
                                </div>
                                <div className="alert-stat">
                                    <span className="stat-value">{allAlerts.filter(a => !a.read).length}</span>
                                    <span className="stat-label">Non lues</span>
                                </div>
                            </div>
                            
                            <div className="alerts-list-detailed">
                                {allAlerts.map(alert => (
                                    <div key={alert.id} className={`alert-item-detailed ${alert.type}`}>
                                        <div className="alert-icon-detailed">
                                            {alert.icon}
                                        </div>
                                        <div className="alert-content-detailed">
                                            <div className="alert-header">
                                                <h3>{alert.title}</h3>
                                                <span className={`alert-type ${alert.type}`}>
                                                    {alert.type === 'info' && 'Information'}
                                                    {alert.type === 'warning' && 'Avertissement'}
                                                    {alert.type === 'success' && 'Succès'}
                                                    {alert.type === 'error' && 'Erreur'}
                                                </span>
                                            </div>
                                            <p className="alert-message">{alert.message}</p>
                                            <div className="alert-footer">
                                                <span className="alert-time">{alert.time}</span>
                                                <span className={`alert-read-status ${alert.read ? 'read' : 'unread'}`}>
                                                    {alert.read ? '✔️ Lu' : '🔵 Non lu'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="modal-footer">
                            <button className="btn-cancel" onClick={() => setIsViewingAlerts(false)}>
                                Fermer
                            </button>
                            <button className="btn-primary" onClick={() => {
                                alert("Toutes les alertes marquées comme lues (simulation)");
                                setIsViewingAlerts(false);
                            }}>
                                Marquer toutes comme lues
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        // MODAL POUR VOIR TOUS LES ÉVÉNEMENTS D'UN JOUR
        if (isViewingDayEvents && dayEventsDetail) {
            return (
                <div className="modal-overlay">
                    <div className="modal-content large">
                        <div className="modal-header">
                            <h2>📅 Événements du {dayEventsDetail.date_formatted}</h2>
                            <button className="close-modal" onClick={() => setIsViewingDayEvents(false)}>×</button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="day-events-summary">
                                <div className="day-stat">
                                    <span className="stat-value">{dayEventsDetail.total_events}</span>
                                    <span className="stat-label">Événements au total</span>
                                </div>
                                {dayEventsDetail.day_info?.is_today && (
                                    <div className="day-today-badge">Aujourd'hui</div>
                                )}
                                {dayEventsDetail.day_info?.is_weekend && (
                                    <div className="day-weekend-badge">Week-end</div>
                                )}
                            </div>
                            
                            <div className="day-events-list">
                                {dayEventsDetail.events && dayEventsDetail.events.length > 0 ? (
                                    dayEventsDetail.events.map(event => (
                                        <div key={event.id} className="day-event-item">
                                            <div className="event-icon-time">
                                                <div className="event-icon">
                                                    {event.type_icon}
                                                </div>
                                                <div className="event-time">
                                                    <strong>{event.start_time} - {event.end_time}</strong>
                                                </div>
                                            </div>
                                            <div className="event-details">
                                                <h3>{event.title}</h3>
                                                <p className="event-type">
                                                    Type: {event.event_type === 'meeting' ? 'Réunion' : 
                                                           event.event_type === 'exam' ? 'Examen' : 
                                                           event.event_type === 'lab' ? 'Laboratoire' : 
                                                           event.event_type === 'conference' ? 'Conférence' : 
                                                           event.event_type === 'deadline' ? 'Échéance' : 'Autre'}
                                                </p>
                                                {event.location && (
                                                    <p className="event-location">
                                                        📍 {event.location}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="event-actions">
                                                <button 
                                                    className="btn-edit"
                                                    onClick={() => handleEditEvent(event.id)}
                                                >
                                                    ✏️ Modifier
                                                </button>
                                                <button 
                                                    className="btn-delete"
                                                    onClick={() => handleDeleteEvent(event.id)}
                                                >
                                                    🗑️ Supprimer
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-events">
                                        <p>Aucun événement prévu pour ce jour.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        <div className="modal-footer">
                            <button className="btn-cancel" onClick={() => setIsViewingDayEvents(false)}>
                                Fermer
                            </button>
                            <button className="btn-primary" onClick={() => {
                                setIsViewingDayEvents(false);
                                setIsAddingEvent(true);
                            }}>
                                ➕ Ajouter un événement
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        // SINON, AFFICHER LE DASHBOARD ADMIN NORMAL
        return (
            <div className="admin-container">
                {/* Modal d'édition du profil */}
                {isEditingProfile && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>✏️ Modifier le Profil</h2>
                                <button className="close-modal" onClick={handleCancelEdit}>×</button>
                            </div>
                            
                            <div className="modal-body">
                                <div className="profile-form">
                                    <div className="form-group">
                                        <label htmlFor="edit-name">Nom complet</label>
                                        <input
                                            type="text"
                                            id="edit-name"
                                            name="name"
                                            value={editProfileData.name}
                                            onChange={handleProfileChange}
                                            placeholder="Votre nom complet"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-email">Email</label>
                                        <input
                                            type="email"
                                            id="edit-email"
                                            name="email"
                                            value={editProfileData.email}
                                            onChange={handleProfileChange}
                                            placeholder="votre@email.com"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-phone">Téléphone</label>
                                        <input
                                            type="tel"
                                            id="edit-phone"
                                            name="phone"
                                            value={editProfileData.phone}
                                            onChange={handleProfileChange}
                                            placeholder="+33 1 23 45 67 89"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-department">Département</label>
                                        <input
                                            type="text"
                                            id="edit-department"
                                            name="department"
                                            value={editProfileData.department}
                                            onChange={handleProfileChange}
                                            placeholder="IT & Systèmes"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-role">Rôle</label>
                                        <select
                                            id="edit-role"
                                            name="role"
                                            value={editProfileData.role}
                                            onChange={handleProfileChange}
                                        >
                                            <option value="Super Administrateur">Super Administrateur</option>
                                            <option value="Administrateur Système">Administrateur Système</option>
                                            <option value="Gestionnaire IT">Gestionnaire IT</option>
                                            <option value="Support Technique">Support Technique</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="modal-footer">
                                <button className="btn-cancel" onClick={handleCancelEdit}>
                                    Annuler
                                </button>
                                <button className="btn-save" onClick={handleSaveProfile}>
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Modal pour ajouter un événement */}
                {isAddingEvent && (
                    <div className="modal-overlay">
                        <div className="modal-content event-modal">
                            <div className="modal-header">
                                <h2>➕ Ajouter un nouvel événement</h2>
                                <button className="close-modal" onClick={handleCloseAddEvent}>×</button>
                            </div>
                            
                            <form onSubmit={handleAddEventSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="event-title">Titre de l'événement *</label>
                                        <input
                                            type="text"
                                            id="event-title"
                                            name="title"
                                            value={newEvent.title}
                                            onChange={handleNewEventChange}
                                            placeholder="Ex: Réunion départementale"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="event-date">Date *</label>
                                        <input
                                            type="date"
                                            id="event-date"
                                            name="event_date"
                                            value={newEvent.event_date}
                                            onChange={handleNewEventChange}
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="start-time">Heure de début</label>
                                        <input
                                            type="time"
                                            id="start-time"
                                            name="start_time"
                                            value={newEvent.start_time}
                                            onChange={handleNewEventChange}
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="end-time">Heure de fin</label>
                                        <input
                                            type="time"
                                            id="end-time"
                                            name="end_time"
                                            value={newEvent.end_time}
                                            onChange={handleNewEventChange}
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="event-type">Type d'événement</label>
                                        <select
                                            id="event-type"
                                            name="event_type"
                                            value={newEvent.event_type}
                                            onChange={handleNewEventChange}
                                        >
                                            <option value="meeting">Réunion</option>
                                            <option value="exam">Examen</option>
                                            <option value="lab">TP/Laboratoire</option>
                                            <option value="conference">Conférence</option>
                                            <option value="deadline">Échéance</option>
                                            <option value="other">Autre</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="event-location">Lieu (optionnel)</label>
                                        <input
                                            type="text"
                                            id="event-location"
                                            name="location"
                                            value={newEvent.location}
                                            onChange={handleNewEventChange}
                                            placeholder="Ex: Salle A101"
                                        />
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={handleCloseAddEvent}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Ajouter l'événement
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour modifier un événement */}
                {isEditingEvent && (
                    <div className="modal-overlay">
                        <div className="modal-content event-modal">
                            <div className="modal-header">
                                <h2>✏️ Modifier l'événement</h2>
                                <button className="close-modal" onClick={() => {
                                    setIsEditingEvent(false);
                                    setEditingEventId(null);
                                    setEditingEventData({});
                                }}>×</button>
                            </div>
                            
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveEventEdit();
                            }}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="edit-event-title">Titre de l'événement *</label>
                                        <input
                                            type="text"
                                            id="edit-event-title"
                                            value={editingEventData.title}
                                            onChange={(e) => setEditingEventData({...editingEventData, title: e.target.value})}
                                            placeholder="Ex: Réunion départementale"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-event-date">Date *</label>
                                        <input
                                            type="date"
                                            id="edit-event-date"
                                            value={editingEventData.event_date}
                                            onChange={(e) => setEditingEventData({...editingEventData, event_date: e.target.value})}
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-start-time">Heure de début</label>
                                        <input
                                            type="time"
                                            id="edit-start-time"
                                            value={editingEventData.start_time}
                                            onChange={(e) => setEditingEventData({...editingEventData, start_time: e.target.value})}
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-end-time">Heure de fin</label>
                                        <input
                                            type="time"
                                            id="edit-end-time"
                                            value={editingEventData.end_time}
                                            onChange={(e) => setEditingEventData({...editingEventData, end_time: e.target.value})}
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-event-type">Type d'événement</label>
                                        <select
                                            id="edit-event-type"
                                            value={editingEventData.event_type}
                                            onChange={(e) => setEditingEventData({...editingEventData, event_type: e.target.value})}
                                        >
                                            <option value="meeting">Réunion</option>
                                            <option value="exam">Examen</option>
                                            <option value="lab">TP/Laboratoire</option>
                                            <option value="conference">Conférence</option>
                                            <option value="deadline">Échéance</option>
                                            <option value="other">Autre</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-event-location">Lieu (optionnel)</label>
                                        <input
                                            type="text"
                                            id="edit-event-location"
                                            value={editingEventData.location}
                                            onChange={(e) => setEditingEventData({...editingEventData, location: e.target.value})}
                                            placeholder="Ex: Salle A101"
                                        />
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={() => {
                                        setIsEditingEvent(false);
                                        setEditingEventId(null);
                                        setEditingEventData({});
                                    }}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Enregistrer les modifications
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour ajouter un rapport */}
                {isAddingReport && (
                    <div className="modal-overlay">
                        <div className="modal-content report-modal">
                            <div className="modal-header">
                                <h2>📊 Créer un nouveau rapport</h2>
                                <button className="close-modal" onClick={handleCloseAddReport}>×</button>
                            </div>
                            
                            <form onSubmit={handleAddReportSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="report-title">Titre du rapport *</label>
                                        <input
                                            type="text"
                                            id="report-title"
                                            name="title"
                                            value={newReport.title}
                                            onChange={handleNewReportChange}
                                            placeholder="Ex: Rapport de performance Mars 2024"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="report-type">Type de rapport</label>
                                        <select
                                            id="report-type"
                                            name="report_type"
                                            value={newReport.report_type}
                                            onChange={handleNewReportChange}
                                        >
                                            <option value="performance">Performance</option>
                                            <option value="usage">Utilisation</option>
                                            <option value="security">Sécurité</option>
                                            <option value="academic">Académique</option>
                                            <option value="financial">Financier</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="report-description">Description</label>
                                        <textarea
                                            id="report-description"
                                            name="description"
                                            value={newReport.description}
                                            onChange={handleNewReportChange}
                                            placeholder="Description détaillée du rapport..."
                                            rows="4"
                                        />
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={handleCloseAddReport}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Créer le rapport
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour modifier un rapport */}
                {isEditingReport && (
                    <div className="modal-overlay">
                        <div className="modal-content report-modal">
                            <div className="modal-header">
                                <h2>✏️ Modifier le rapport</h2>
                                <button className="close-modal" onClick={() => {
                                    setIsEditingReport(false);
                                    setEditingReportId(null);
                                    setEditingReportData({});
                                }}>×</button>
                            </div>
                            
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveReportEdit();
                            }}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="edit-report-title">Titre du rapport *</label>
                                        <input
                                            type="text"
                                            id="edit-report-title"
                                            value={editingReportData.title}
                                            onChange={(e) => setEditingReportData({...editingReportData, title: e.target.value})}
                                            placeholder="Ex: Rapport de performance Mars 2024"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-report-type">Type de rapport</label>
                                        <select
                                            id="edit-report-type"
                                            value={editingReportData.report_type}
                                            onChange={(e) => setEditingReportData({...editingReportData, report_type: e.target.value})}
                                        >
                                            <option value="performance">Performance</option>
                                            <option value="usage">Utilisation</option>
                                            <option value="security">Sécurité</option>
                                            <option value="academic">Académique</option>
                                            <option value="financial">Financier</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-report-description">Description</label>
                                        <textarea
                                            id="edit-report-description"
                                            value={editingReportData.description}
                                            onChange={(e) => setEditingReportData({...editingReportData, description: e.target.value})}
                                            placeholder="Description détaillée du rapport..."
                                            rows="4"
                                        />
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={() => {
                                        setIsEditingReport(false);
                                        setEditingReportId(null);
                                        setEditingReportData({});
                                    }}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Enregistrer les modifications
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour ajouter un utilisateur */}
                {isAddingUser && (
                    <div className="modal-overlay">
                        <div className="modal-content user-modal">
                            <div className="modal-header">
                                <h2>👤 Ajouter un nouvel utilisateur</h2>
                                <button className="close-modal" onClick={handleCloseAddUser}>×</button>
                            </div>
                            
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                alert("Utilisateur ajouté (mode simulation) !");
                                setIsAddingUser(false);
                            }}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="user-username">Nom d'utilisateur *</label>
                                        <input
                                            type="text"
                                            id="user-username"
                                            name="username"
                                            value={newUser.username}
                                            onChange={handleNewUserChange}
                                            placeholder="Ex: jean.dupont"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-email">Email *</label>
                                        <input
                                            type="email"
                                            id="user-email"
                                            name="email"
                                            value={newUser.email}
                                            onChange={handleNewUserChange}
                                            placeholder="exemple@email.com"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-password">Mot de passe *</label>
                                        <input
                                            type="password"
                                            id="user-password"
                                            name="password"
                                            value={newUser.password}
                                            onChange={handleNewUserChange}
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-first-name">Prénom</label>
                                        <input
                                            type="text"
                                            id="user-first-name"
                                            name="first_name"
                                            value={newUser.first_name}
                                            onChange={handleNewUserChange}
                                            placeholder="Jean"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-last-name">Nom</label>
                                        <input
                                            type="text"
                                            id="user-last-name"
                                            name="last_name"
                                            value={newUser.last_name}
                                            onChange={handleNewUserChange}
                                            placeholder="Dupont"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-role">Rôle</label>
                                        <select
                                            id="user-role"
                                            name="role"
                                            value={newUser.role}
                                            onChange={handleNewUserChange}
                                        >
                                            <option value="super_admin">Super Administrateur</option>
                                            <option value="system_admin">Administrateur Système</option>
                                            <option value="it_manager">Gestionnaire IT</option>
                                            <option value="tech_support">Support Technique</option>
                                            <option value="teacher">Enseignant</option>
                                            <option value="student">Étudiant</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="user-department">Département</label>
                                        <input
                                            type="text"
                                            id="user-department"
                                            name="department"
                                            value={newUser.department}
                                            onChange={handleNewUserChange}
                                            placeholder="IT & Systèmes"
                                        />
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={handleCloseAddUser}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Créer l'utilisateur
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour ajouter une tâche */}
                {isAddingTask && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>➕ Ajouter une nouvelle tâche</h2>
                                <button className="close-modal" onClick={() => setIsAddingTask(false)}>×</button>
                            </div>
                            
                            <form onSubmit={handleAddTaskSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="task-title">Titre de la tâche *</label>
                                        <input
                                            type="text"
                                            id="task-title"
                                            value={newTask.title}
                                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                                            placeholder="Ex: Vérifier les sauvegardes"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="task-description">Description</label>
                                        <textarea
                                            id="task-description"
                                            value={newTask.description}
                                            onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                                            placeholder="Description détaillée de la tâche..."
                                            rows="3"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="task-type">Type de tâche</label>
                                        <select
                                            id="task-type"
                                            value={newTask.type}
                                            onChange={(e) => setNewTask({...newTask, type: e.target.value})}
                                        >
                                            <option value="general">Générale</option>
                                            <option value="maintenance">Maintenance</option>
                                            <option value="security">Sécurité</option>
                                            <option value="reporting">Reporting</option>
                                            <option value="user_management">Gestion utilisateurs</option>
                                        </select>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="task-priority">Priorité</label>
                                        <select
                                            id="task-priority"
                                            value={newTask.priority}
                                            onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                                        >
                                            <option value="low">Basse</option>
                                            <option value="medium">Moyenne</option>
                                            <option value="high">Haute</option>
                                            <option value="urgent">Urgente</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={() => setIsAddingTask(false)}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Ajouter la tâche
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* Modal pour modifier une tâche */}
                {isEditingTask && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>✏️ Modifier la tâche</h2>
                                <button className="close-modal" onClick={() => {
                                    setIsEditingTask(false);
                                    setEditingTaskId(null);
                                    setEditingTaskData({});
                                }}>×</button>
                            </div>
                            
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveTaskEdit();
                            }}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label htmlFor="edit-task-title">Titre de la tâche *</label>
                                        <input
                                            type="text"
                                            id="edit-task-title"
                                            value={editingTaskData.title}
                                            onChange={(e) => setEditingTaskData({...editingTaskData, title: e.target.value})}
                                            placeholder="Ex: Vérifier les sauvegardes"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-task-description">Description</label>
                                        <textarea
                                            id="edit-task-description"
                                            value={editingTaskData.description}
                                            onChange={(e) => setEditingTaskData({...editingTaskData, description: e.target.value})}
                                            placeholder="Description détaillée de la tâche..."
                                            rows="3"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label htmlFor="edit-task-priority">Priorité</label>
                                        <select
                                            id="edit-task-priority"
                                            value={editingTaskData.priority}
                                            onChange={(e) => setEditingTaskData({...editingTaskData, priority: e.target.value})}
                                        >
                                            <option value="low">Basse</option>
                                            <option value="medium">Moyenne</option>
                                            <option value="high">Haute</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={() => {
                                        setIsEditingTask(false);
                                        setEditingTaskId(null);
                                        setEditingTaskData({});
                                    }}>
                                        Annuler
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Enregistrer les modifications
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                <div className="admin-header">
                    <h1>Panel Administrateur • Anywhere App</h1>
                    <div>
                        <div className="connection-status">
                            <span className="status-dot online"></span>
                            <span>Connecté à Render.com</span>
                        </div>
                        {loading && <span className="loading-spinner">Chargement...</span>}
                        <button 
                            className="logout-btn"
                            onClick={handleLogout}
                            disabled={loading}
                        >
                            {loading ? 'Déconnexion...' : 'Déconnexion'}
                        </button>
                    </div>
                </div>
                
                {/* Navigation des onglets */}
                <div className="admin-card">
                    <div className="tabs-navigation">
                        {['dashboard', 'students', 'courses', 'chatbot', 'calendar', 'reports', 'settings'].map(tab => (
                            <button
                                key={tab}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                                disabled={loading}
                            >
                                {tab === 'dashboard' && '📊 Tableau de bord'}
                                {tab === 'students' && '👨‍🎓 Étudiants'}
                                {tab === 'courses' && '📚 Cours'}
                                {tab === 'chatbot' && '🤖 Chatbot'}
                                {tab === 'calendar' && '📅 Calendrier'}
                                {tab === 'reports' && '📈 Rapports'}
                                {tab === 'settings' && '⚙️ Paramètres'}
                            </button>
                        ))}
                    </div>

                    {/* Contenu des onglets */}
                    {activeTab === 'dashboard' && (
                        <div className="admin-dashboard-content">
                            {/* En-tête du tableau de bord */}
                            <div className="dashboard-header">
                                <div className="header-content">
                                    <h1>Tableau de Bord Administratif</h1>
                                    <p>Vue d'ensemble des performances et activités du système</p>
                                </div>
                                <div className="header-actions">
                                    <button 
                                        className="header-btn primary"
                                        onClick={() => {
                                            loadAllData();
                                            loadSystemMetricsData();
                                            loadRealtimeMetricsData();
                                        }}
                                    >
                                        🔄 Actualiser
                                    </button>
                                    <button 
                                        className="header-btn secondary"
                                        onClick={handleInitializeData}
                                    >
                                        ⚙️ Initialiser les données
                                    </button>
                                    <button 
                                        className="header-btn success"
                                        onClick={() => setIsAddingTask(true)}
                                    >
                                        ➕ Nouvelle tâche
                                    </button>
                                </div>
                            </div>

                            {/* Cartes de statistiques */}
                            <div className="stats-grid">
                                <div className="stat-card primary">
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            👥
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{dashboardStats?.users || 4}</h3>
                                        <p>Utilisateurs totaux</p>
                                        <div className={`stat-trend ${(dashboardStats?.user_percentage || 12) > 0 ? 'positive' : 'negative'}`}>
                                            <span>{(dashboardStats?.user_percentage || 12) > 0 ? '↑' : '↓'} {Math.abs(dashboardStats?.user_percentage || 12)}%</span>
                                            <small>vs mois dernier</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="stat-card success">
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            🎓
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{dashboardStats?.students || 3}</h3>
                                        <p>Étudiants inscrits</p>
                                        <div className={`stat-trend ${(dashboardStats?.student_percentage || 8) > 0 ? 'positive' : 'negative'}`}>
                                            <span>{(dashboardStats?.student_percentage || 8) > 0 ? '↑' : '↓'} {Math.abs(dashboardStats?.student_percentage || 8)}%</span>
                                            <small>vs mois dernier</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="stat-card warning">
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            📚
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{dashboardStats?.events || calendarEvents.length}</h3>
                                        <p>Événements</p>
                                        <div className={`stat-trend ${(dashboardStats?.event_percentage || 0) > 0 ? 'positive' : (dashboardStats?.event_percentage || 0) < 0 ? 'negative' : 'neutral'}`}>
                                            <span>{(dashboardStats?.event_percentage || 0) > 0 ? '↑' : (dashboardStats?.event_percentage || 0) < 0 ? '↓' : '→'} {Math.abs(dashboardStats?.event_percentage || 0)}%</span>
                                            <small>vs mois dernier</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="stat-card info">
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            📈
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{dashboardStats?.activities || userActivities.length}</h3>
                                        <p>Activités journalières</p>
                                        <div className={`stat-trend ${(dashboardStats?.activity_percentage || 5) > 0 ? 'positive' : 'negative'}`}>
                                            <span>{(dashboardStats?.activity_percentage || 5) > 0 ? '↑' : '↓'} {Math.abs(dashboardStats?.activity_percentage || 5)}%</span>
                                            <small>vs mois dernier</small>
                                        </div>
                                    </div>
                                </div>

                                {/* Carte pour les alertes */}
                                <div className="stat-card alert" onClick={handleViewAllAlerts} style={{ cursor: 'pointer' }}>
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            🚨
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{allAlerts.length}</h3>
                                        <p>Alertes système</p>
                                        <div className="stat-trend">
                                            <span>{allAlerts.filter(a => !a.read).length} non lues</span>
                                            <small>Cliquez pour voir toutes</small>
                                        </div>
                                    </div>
                                </div>

                                {/* Carte pour les tâches */}
                                <div className="stat-card task">
                                    <div className="stat-icon">
                                        <div className="icon-wrapper">
                                            📋
                                        </div>
                                    </div>
                                    <div className="stat-content">
                                        <h3>{dashboardTasks.length}</h3>
                                        <p>Tâches en cours</p>
                                        <div className="stat-trend">
                                            <span>{dashboardTasks.filter(t => t.priority === 'high').length} prioritaires</span>
                                            <small>Gérer ci-dessous</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section des tâches du dashboard */}
                            <div className="dashboard-section">
                                <div className="section-header">
                                    <h2>📋 Tâches en Cours</h2>
                                    <button className="btn-add" onClick={() => setIsAddingTask(true)}>
                                        ➕ Ajouter une tâche
                                    </button>
                                </div>
                                
                                <div className="tasks-grid">
                                    {dashboardTasks.length > 0 ? (
                                        dashboardTasks.map(task => (
                                            <div key={task.id} className="task-card" style={{ borderLeft: `4px solid ${getPriorityColor(task.priority)}` }}>
                                                <div className="task-header">
                                                    <h3>{task.title}</h3>
                                                    <div className="task-priority" style={{ color: getPriorityColor(task.priority) }}>
                                                        {getPriorityIcon(task.priority)} {task.priority_text}
                                                    </div>
                                                </div>
                                                <div className="task-body">
                                                    <p className="task-description">{task.description}</p>
                                                    <div className="task-meta">
                                                        <span className="task-date">Créé le: {task.created_at}</span>
                                                        <span className="task-author">Par: {task.created_by}</span>
                                                    </div>
                                                </div>
                                                <div className="task-actions">
                                                    <button 
                                                        className="btn-edit"
                                                        onClick={() => handleEditTask(task.id)}
                                                    >
                                                        ✏️ Modifier
                                                    </button>
                                                    <button 
                                                        className="btn-delete"
                                                        onClick={() => handleDeleteTask(task.id)}
                                                    >
                                                        🗑️ Supprimer
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="no-tasks">
                                            <p>Aucune tâche en cours. Ajoutez-en une !</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Grille principale */}
                            <div className="dashboard-grid">
                                {/* Vue d'ensemble des performances */}
                                <div className="dashboard-card large">
                                    <div className="card-header">
                                        <h2>📊 Vue d'ensemble des performances</h2>
                                        <div className="card-actions">
                                            <button 
                                                className="refresh-btn"
                                                onClick={() => {
                                                    loadDashboardData();
                                                    loadUserActivities();
                                                }}
                                            >
                                                🔄 Actualiser
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="chart-container">
                                        <div className="chart-placeholder">
                                            <div className="chart-visual">
                                                <div className="chart-bars">
                                                    {[65, 80, 45, 90, 70, 85, 60].map((height, index) => (
                                                        <div 
                                                            key={index}
                                                            className="chart-bar"
                                                            style={{ 
                                                                height: `${height}%`,
                                                                background: height > 80 ? '#e74c3c' : height > 65 ? '#f39c12' : '#3498db'
                                                            }}
                                                        ></div>
                                                    ))}
                                                </div>
                                                <div className="chart-labels">
                                                    <span>Lun</span>
                                                    <span>Mar</span>
                                                    <span>Mer</span>
                                                    <span>Jeu</span>
                                                    <span>Ven</span>
                                                    <span>Sam</span>
                                                    <span>Dim</span>
                                                </div>
                                            </div>
                                            <div className="chart-legend">
                                                <div className="legend-item">
                                                    <div className="legend-color" style={{background: '#3498db'}}></div>
                                                    <span>Normal</span>
                                                </div>
                                                <div className="legend-item">
                                                    <div className="legend-color" style={{background: '#f39c12'}}></div>
                                                    <span>Modéré</span>
                                                </div>
                                                <div className="legend-item">
                                                    <div className="legend-color" style={{background: '#e74c3c'}}></div>
                                                    <span>Élevé</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Activité récente */}
                                <div className="dashboard-card">
                                    <div className="card-header">
                                        <h2>🔄 Activité Récente</h2>
                                        <button className="view-all-btn" onClick={() => setActiveTab('settings')}>
                                            Voir tout
                                        </button>
                                    </div>
                                    <div className="activity-list">
                                        {recentActivities.map(activity => (
                                            <div key={activity.id} className="activity-item">
                                                <div className={`activity-icon ${activity.type}`}>
                                                    {activity.type === 'login' && '🔐'}
                                                    {activity.type === 'update' && '✏️'}
                                                    {activity.type === 'create' && '➕'}
                                                    {activity.type === 'view' && '👁️'}
                                                </div>
                                                <div className="activity-content">
                                                    <div className="activity-header">
                                                        <h4>{activity.user}</h4>
                                                        <span className="activity-time">{activity.time}</span>
                                                    </div>
                                                    <p className="activity-description">{activity.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Métriques rapides */}
                                <div className="dashboard-card">
                                    <div className="card-header">
                                        <h2>⚡ Métriques Rapides</h2>
                                    </div>
                                    <div className="metrics-grid">
                                        <div className="metric-item">
                                            <div className="metric-value">{calendarEvents.length}</div>
                                            <div className="metric-label">Événements</div>
                                        </div>
                                        <div className="metric-item">
                                            <div className="metric-value">{systemReports.length}</div>
                                            <div className="metric-label">Rapports</div>
                                        </div>
                                        <div className="metric-item">
                                            <div className="metric-value">{notifications.length}</div>
                                            <div className="metric-label">Notifications</div>
                                        </div>
                                        <div className="metric-item">
                                            <div className="metric-value">{uploadedFiles.length}</div>
                                            <div className="metric-label">Fichiers</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Alertes système */}
                                <div className="dashboard-card">
                                    <div className="card-header">
                                        <h2>🚨 Alertes Système</h2>
                                        <span className="alert-count">{allAlerts.filter(n => !n.read).length}</span>
                                    </div>
                                    <div className="alerts-list">
                                        {allAlerts.slice(0, 3).map(alert => (
                                            <div 
                                                key={alert.id} 
                                                className={`alert-item ${alert.read ? 'info' : 'warning'}`}
                                            >
                                                <div className="alert-icon">{alert.icon}</div>
                                                <div className="alert-content">
                                                    <h4>{alert.title}</h4>
                                                    <p>{alert.message}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="card-footer">
                                        <button className="view-all-alerts" onClick={handleViewAllAlerts}>
                                            Voir toutes les alertes ({allAlerts.length})
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION DES MÉTRIQUES SYSTÈME */}
                            <div className="maintenance-full-section">
                                <div className="maintenance-full-header">
                                    <h2>⚙️ Métriques Système en Temps Réel</h2>
                                    <div className="refresh-controls-full">
                                        <div className="refresh-status">
                                            <label className="switch">
                                                <input 
                                                    type="checkbox" 
                                                    checked={isAutoRefresh}
                                                    onChange={(e) => setIsAutoRefresh(e.target.checked)}
                                                />
                                                <span className="slider"></span>
                                            </label>
                                            <span className="refresh-label">
                                                Auto-rafraîchissement {isAutoRefresh ? 'ON' : 'OFF'}
                                            </span>
                                        </div>
                                        <div className="refresh-buttons">
                                            <button 
                                                className="refresh-now-btn"
                                                onClick={() => {
                                                    loadSystemMetricsData();
                                                    loadRealtimeMetricsData();
                                                }}
                                            >
                                                🔄 Rafraîchir maintenant
                                            </button>
                                            <select 
                                                className="interval-select"
                                                value={refreshInterval}
                                                onChange={(e) => setRefreshInterval(parseInt(e.target.value))}
                                            >
                                                <option value={2000}>2 secondes</option>
                                                <option value={5000}>5 secondes</option>
                                                <option value={10000}>10 secondes</option>
                                                <option value={30000}>30 secondes</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Grille de métriques */}
                                <div className="metrics-grid-full">
                                    {/* Carte CPU */}
                                    <div className="metric-card-full cpu">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">💻</div>
                                                <div className="metric-name">CPU</div>
                                            </div>
                                            {(realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 80 && (
                                                <div className="critical-indicator"></div>
                                            )}
                                        </div>
                                        <div className="metric-value-large">
                                            {realtimeMetrics?.metrics?.cpu?.percent?.toFixed(1) || systemMetrics?.current?.cpu || 0}%
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0}%`,
                                                    backgroundColor: (realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 80 ? '#e74c3c' : 
                                                                   (realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 60 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className={`metric-status ${
                                                (realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 80 ? 'status-critical' :
                                                (realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 60 ? 'status-warning' : 'status-optimal'
                                            }`}>
                                                {(realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 80 ? 'Critique' :
                                                 (realtimeMetrics?.metrics?.cpu?.percent || systemMetrics?.current?.cpu || 0) > 60 ? 'Élevée' : 'Optimale'}
                                            </span>
                                            <span className="metric-trend">
                                                <span className="trend-up">↑</span> 2%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Mémoire */}
                                    <div className="metric-card-full memory">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">🧠</div>
                                                <div className="metric-name">Mémoire</div>
                                            </div>
                                            {(realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 85 && (
                                                <div className="critical-indicator"></div>
                                            )}
                                        </div>
                                        <div className="metric-value-large">
                                            {realtimeMetrics?.metrics?.memory?.percent?.toFixed(1) || systemMetrics?.current?.memory || 0}%
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0}%`,
                                                    backgroundColor: (realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 85 ? '#e74c3c' : 
                                                                   (realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 70 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className={`metric-status ${
                                                (realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 85 ? 'status-critical' :
                                                (realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 70 ? 'status-warning' : 'status-optimal'
                                            }`}>
                                                {(realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 85 ? 'Critique' :
                                                 (realtimeMetrics?.metrics?.memory?.percent || systemMetrics?.current?.memory || 0) > 70 ? 'Élevée' : 'Optimale'}
                                            </span>
                                            <span className="metric-trend">
                                                <span className="trend-up">↑</span> 5%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Disque */}
                                    <div className="metric-card-full disk">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">💾</div>
                                                <div className="metric-name">Disque</div>
                                            </div>
                                            {(realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 90 && (
                                                <div className="critical-indicator"></div>
                                            )}
                                        </div>
                                        <div className="metric-value-large">
                                            {realtimeMetrics?.metrics?.disk?.percent?.toFixed(1) || systemMetrics?.current?.disk || 0}%
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0}%`,
                                                    backgroundColor: (realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 90 ? '#e74c3c' : 
                                                                   (realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 75 ? '#f39c12' : '#9b59b6'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className={`metric-status ${
                                                (realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 90 ? 'status-critical' :
                                                (realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 75 ? 'status-warning' : 'status-optimal'
                                            }`}>
                                                {(realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 90 ? 'Critique' :
                                                 (realtimeMetrics?.metrics?.disk?.percent || systemMetrics?.current?.disk || 0) > 75 ? 'Élevée' : 'Optimale'}
                                            </span>
                                            <span className="metric-trend">
                                                <span className="trend-stable">→</span> 0%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Réseau */}
                                    <div className="metric-card-full network">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">🌐</div>
                                                <div className="metric-name">Réseau</div>
                                            </div>
                                        </div>
                                        <div className="metric-value-large">
                                            {systemMetrics?.current?.network_usage || 24} MB/s
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${Math.min((systemMetrics?.current?.network_usage || 24) / 2, 100)}%`,
                                                    backgroundColor: (systemMetrics?.current?.network_usage || 24) > 100 ? '#e74c3c' : 
                                                                   (systemMetrics?.current?.network_usage || 24) > 50 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className="metric-status status-optimal">Normal</span>
                                            <span className="metric-trend">
                                                <span className="trend-down">↓</span> 8%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte API */}
                                    <div className="metric-card-full api">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">🔌</div>
                                                <div className="metric-name">API</div>
                                            </div>
                                        </div>
                                        <div className="metric-value-large">
                                            {systemMetrics?.current?.api_requests || 124}
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${Math.min((systemMetrics?.current?.api_requests || 124) / 3, 100)}%`,
                                                    backgroundColor: (systemMetrics?.current?.api_requests || 124) > 200 ? '#e74c3c' : 
                                                                   (systemMetrics?.current?.api_requests || 124) > 100 ? '#f39c12' : '#3498db'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className="metric-status status-optimal">Actif</span>
                                            <span className="metric-trend">
                                                <span className="trend-up">↑</span> 12%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Cache */}
                                    <div className="metric-card-full cache">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">⚡</div>
                                                <div className="metric-name">Cache</div>
                                            </div>
                                        </div>
                                        <div className="metric-value-large">
                                            {systemMetrics?.current?.cache_hits || 92}%
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${systemMetrics?.current?.cache_hits || 92}%`,
                                                    backgroundColor: (systemMetrics?.current?.cache_hits || 92) < 70 ? '#e74c3c' : 
                                                                   (systemMetrics?.current?.cache_hits || 92) < 85 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className="metric-status status-optimal">Efficace</span>
                                            <span className="metric-trend">
                                                <span className="trend-up">↑</span> 3%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Uptime */}
                                    <div className="metric-card-full uptime">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">⏱️</div>
                                                <div className="metric-name">Uptime</div>
                                            </div>
                                        </div>
                                        <div className="metric-value-large">
                                            {systemMetrics?.current?.uptime || 99.8}%
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${systemMetrics?.current?.uptime || 99.8}%`,
                                                    backgroundColor: (systemMetrics?.current?.uptime || 99.8) < 95 ? '#e74c3c' : 
                                                                   (systemMetrics?.current?.uptime || 99.8) < 99 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className="metric-status status-optimal">Excellent</span>
                                            <span className="metric-trend">
                                                <span className="trend-stable">→</span> 0%
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Carte Temps de réponse */}
                                    <div className="metric-card-full response">
                                        <div className="metric-header">
                                            <div className="metric-title">
                                                <div className="metric-icon">🚀</div>
                                                <div className="metric-name">Tps réponse</div>
                                            </div>
                                        </div>
                                        <div className="metric-value-large">
                                            {systemMetrics?.current?.response_time || 45}ms
                                        </div>
                                        <div className="metric-progress">
                                            <div 
                                                className="progress-fill"
                                                style={{ 
                                                    width: `${Math.min((systemMetrics?.current?.response_time || 45) / 3, 100)}%`,
                                                    backgroundColor: (systemMetrics?.current?.response_time || 45) > 200 ? '#e74c3c' : 
                                                                   (systemMetrics?.current?.response_time || 45) > 150 ? '#f39c12' : '#2ecc71'
                                                }}
                                            ></div>
                                        </div>
                                        <div className="metric-footer">
                                            <span className="metric-status status-optimal">Rapide</span>
                                            <span className="metric-trend">
                                                <span className="trend-down">↓</span> 15ms
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Section historique */}
                                <div className="historical-section">
                                    <div className="historical-header">
                                        <h3>📊 Historique des 7 derniers jours</h3>
                                        <button className="refresh-now-btn" onClick={() => loadSystemMetricsData()}>
                                            🔄 Actualiser
                                        </button>
                                    </div>
                                    
                                    <div className="historical-chart-full">
                                        {systemMetrics?.historical && systemMetrics.historical.dates ? (
                                            <>
                                                <div className="chart-bars-combined-full">
                                                    {systemMetrics.historical.dates.map((date, index) => (
                                                        <div key={date} className="chart-bar-group-full">
                                                            <div className="chart-bar-stack-full">
                                                                <div 
                                                                    className="chart-bar-cpu-full"
                                                                    style={{ 
                                                                        height: `${(systemMetrics.historical.cpu_usage?.[index] || 0) * 0.8}%`,
                                                                        backgroundColor: (systemMetrics.historical.cpu_usage?.[index] || 0) > 80 ? 'rgba(231, 76, 60, 0.7)' : 
                                                                                       (systemMetrics.historical.cpu_usage?.[index] || 0) > 60 ? 'rgba(243, 156, 18, 0.7)' : 'rgba(52, 152, 219, 0.7)'
                                                                    }}
                                                                    title={`CPU: ${systemMetrics.historical.cpu_usage?.[index] || 0}%`}
                                                                ></div>
                                                                <div 
                                                                    className="chart-bar-memory-full"
                                                                    style={{ 
                                                                        height: `${(systemMetrics.historical.memory_usage?.[index] || 0) * 0.8}%`,
                                                                        backgroundColor: (systemMetrics.historical.memory_usage?.[index] || 0) > 85 ? 'rgba(231, 76, 60, 0.7)' : 
                                                                                       (systemMetrics.historical.memory_usage?.[index] || 0) > 70 ? 'rgba(243, 156, 18, 0.7)' : 'rgba(46, 204, 113, 0.7)'
                                                                    }}
                                                                    title={`Mémoire: ${systemMetrics.historical.memory_usage?.[index] || 0}%`}
                                                                ></div>
                                                                <div 
                                                                    className="chart-bar-disk-full"
                                                                    style={{ 
                                                                        height: `${(systemMetrics.historical.disk_usage?.[index] || 0) * 0.8}%`,
                                                                        backgroundColor: (systemMetrics.historical.disk_usage?.[index] || 0) > 90 ? 'rgba(231, 76, 60, 0.7)' : 
                                                                                       (systemMetrics.historical.disk_usage?.[index] || 0) > 75 ? 'rgba(243, 156, 18, 0.7)' : 'rgba(155, 89, 182, 0.7)'
                                                                    }}
                                                                    title={`Disque: ${systemMetrics.historical.disk_usage?.[index] || 0}%`}
                                                                ></div>
                                                            </div>
                                                            <div className="chart-label-full">{date.split('-')[2]}/{date.split('-')[1]}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                                
                                                <div className="chart-legend-full">
                                                    <div className="legend-item-full">
                                                        <div className="legend-color-full cpu"></div>
                                                        <span>CPU</span>
                                                    </div>
                                                    <div className="legend-item-full">
                                                        <div className="legend-color-full memory"></div>
                                                        <span>Mémoire</span>
                                                    </div>
                                                    <div className="legend-item-full">
                                                        <div className="legend-color-full disk"></div>
                                                        <span>Disque</span>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="loading-metrics-full">
                                                <p>Chargement des données historiques...</p>
                                                <div className="loading-spinner-full"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Informations système détaillées */}
                                <div className="system-info-full">
                                    <div className="system-stats">
                                        <h3>📈 Statistiques Système</h3>
                                        <div className="stats-grid">
                                            <div className="stat-item-detail">
                                                <div className="stat-label-detail">
                                                    <span>🔌</span> Connexions actives
                                                </div>
                                                <div className="stat-value-detail">{systemMetrics?.current?.active_connections || 42}</div>
                                            </div>
                                            <div className="stat-item-detail">
                                                <div className="stat-label-detail">
                                                    <span>📊</span> Requêtes API/heure
                                                </div>
                                                <div className="stat-value-detail">{systemMetrics?.current?.api_requests || 124}</div>
                                            </div>
                                            <div className="stat-item-detail">
                                                <div className="stat-label-detail">
                                                    <span>🗃️</span> Requêtes DB
                                                </div>
                                                <div className="stat-value-detail">{systemMetrics?.current?.database_queries || 856}</div>
                                            </div>
                                            <div className="stat-item-detail">
                                                <div className="stat-label-detail">
                                                    <span>👤</span> Utilisateurs actifs
                                                </div>
                                                <div className="stat-value-detail">{systemMetrics?.current?.active_users || 8}</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="system-actions-full">
                                        <h3>⚡ Actions Système</h3>
                                        <div className="action-buttons-full">
                                            <button 
                                                className="action-btn-full"
                                                onClick={() => performSystemAction('clear_cache')}
                                            >
                                                <div className="action-icon">🧹</div>
                                                <div>
                                                    <strong>Nettoyer le cache</strong>
                                                    <small>Libère la mémoire cache</small>
                                                </div>
                                            </button>
                                            <button 
                                                className="action-btn-full success"
                                                onClick={() => performSystemAction('optimize_database')}
                                            >
                                                <div className="action-icon">🗃️</div>
                                                <div>
                                                    <strong>Optimiser la base</strong>
                                                    <small>Améliore les performances</small>
                                                </div>
                                            </button>
                                            <button 
                                                className="action-btn-full"
                                                onClick={() => performSystemAction('restart_service', { service_name: 'API' })}
                                            >
                                                <div className="action-icon">🔄</div>
                                                <div>
                                                    <strong>Redémarrer API</strong>
                                                    <small>Rafraîchit le service</small>
                                                </div>
                                            </button>
                                            <button 
                                                className="action-btn-full danger"
                                                onClick={() => {
                                                    if (window.confirm('Êtes-vous sûr de vouloir redémarrer le système ?')) {
                                                        performSystemAction('restart_system');
                                                    }
                                                }}
                                            >
                                                <div className="action-icon">⚠️</div>
                                                <div>
                                                    <strong>Redémarrer système</strong>
                                                    <small>Action critique</small>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Footer de maintenance */}
                                <div className="maintenance-footer">
                                    <div className="last-updated-full">
                                        <strong>Dernière mise à jour:</strong> {systemMetrics?.last_updated || new Date().toLocaleTimeString('fr-FR')}
                                    </div>
                                    <div className="auto-refresh-status">
                                        <span className={isAutoRefresh ? 'on' : 'off'}>
                                            {isAutoRefresh ? '🔄 Auto-rafraîchissement actif' : '⏸️ Auto-rafraîchissement inactif'}
                                        </span>
                                    </div>
                                    <div className={`system-health ${
                                        systemMetrics?.current?.status === 'critical' ? 'health-critical' :
                                        systemMetrics?.current?.status === 'warning' ? 'health-warning' : 'health-optimal'
                                    }`}>
                                        <span>📊</span>
                                        <span>Santé système: {
                                            systemMetrics?.current?.status === 'critical' ? 'Critique' :
                                            systemMetrics?.current?.status === 'warning' ? 'Avertissement' : 'Optimale'
                                        }</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'students' && (
                        <div className="admin-card">
                            <div className="section-header">
                                <h2>Gestion des Étudiants</h2>
                                <button className="add-btn" onClick={() => alert("Fonctionnalité à implémenter")}>
                                    + Ajouter un étudiant
                                </button>
                            </div>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Classe</th>
                                        <th>Date d'inscription</th>
                                        <th>Statut</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {studentsData.map(student => (
                                        <tr key={student.id}>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>
                                            <td>{student.class}</td>
                                            <td>{student.enrollmentDate}</td>
                                            <td>
                                                <span className={student.status === 'active' ? 'status-active' : 'status-inactive'}>
                                                    {student.status === 'active' ? 'Actif' : 'Inactif'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons-small">
                                                    <button className="edit-btn" onClick={() => alert(`Modifier ${student.name}`)}>
                                                        Modifier
                                                    </button>
                                                    <button className="delete-btn" onClick={() => {
                                                        if (window.confirm(`Supprimer ${student.name} ?`)) {
                                                            alert(`${student.name} supprimé (simulation)`);
                                                        }
                                                    }}>
                                                        Supprimer
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'courses' && (
                        <div className="admin-card">
                            <div className="section-header">
                                <h2>Gestion des Cours</h2>
                                <button className="add-btn" onClick={() => alert("Fonctionnalité à implémenter")}>
                                    + Créer un cours
                                </button>
                            </div>
                            <div className="courses-grid">
                                {coursesData.map(course => (
                                    <div key={course.id} className="course-card">
                                        <div className="course-header">
                                            <h3>{course.title}</h3>
                                            <span className={`course-status ${course.status}`}>
                                                {course.status === 'active' ? 'Actif' : 'Inactif'}
                                            </span>
                                        </div>
                                        <div className="course-info">
                                            <p><strong>Enseignant:</strong> {course.instructor}</p>
                                            <p><strong>Horaire:</strong> {course.schedule}</p>
                                            <p><strong>Étudiants:</strong> {course.students}/{course.capacity}</p>
                                        </div>
                                        <div className="course-progress">
                                            <div className="progress-bar">
                                                <div 
                                                    className="progress-fill" 
                                                    style={{ width: `${(course.students / course.capacity) * 100}%` }}
                                                ></div>
                                            </div>
                                            <span>{Math.round((course.students / course.capacity) * 100)}%</span>
                                        </div>
                                        <div className="course-actions">
                                            <button className="action-btn-small edit" onClick={() => alert(`Modifier ${course.title}`)}>
                                                Modifier
                                            </button>
                                            <button className="action-btn-small view" onClick={() => alert(`Détails de ${course.title}`)}>
                                                Voir détails
                                            </button>
                                            <button className="action-btn-small delete" onClick={() => {
                                                if (window.confirm(`Supprimer ${course.title} ?`)) {
                                                    alert(`${course.title} supprimé (simulation)`);
                                                }
                                            }}>
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'chatbot' && (
                        <div className="admin-card">
                            <div className="section-header">
                                <h2>Assistant Virtuel Chatbot</h2>
                                <p className="chatbot-description">
                                    Interface de gestion et de configuration de l'assistant virtuel pour répondre aux questions des étudiants.
                                </p>
                            </div>
                            <div className="chatbot-interface">
                                <ChatbotApp 
                                    onBackToDashboard={handleBackToDashboard}
                                    onLogout={handleLogout}
                                />
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'calendar' && (
                        <div className="calendar-container">
                            <div className="calendar-header">
                                <div className="calendar-header__main">
                                    <h1>Calendrier Académique</h1>
                                    <p>Gestion des événements et échéances de l'institution</p>
                                </div>
                                <div className="calendar-header__actions">
                                    <button 
                                        className="calendar-action-btn primary"
                                        onClick={handleOpenAddEvent}
                                    >
                                        <span className="btn-icon">➕</span>
                                        Nouvel événement
                                    </button>
                                    <button 
                                        className="calendar-action-btn secondary"
                                        onClick={() => window.location.reload()}
                                    >
                                        <span className="btn-icon">🔄</span>
                                        Actualiser
                                    </button>
                                </div>
                            </div>

                            {/* Statistiques rapides */}
                            <div className="calendar-stats">
                                <div className="stat-item">
                                    <div className="stat-value">{calendarEvents.length}</div>
                                    <div className="stat-label">Événements totaux</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-value">
                                        {calendarEvents.filter(e => e.event_type === 'exam').length}
                                    </div>
                                    <div className="stat-label">Examens</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-value">
                                        {calendarEvents.filter(e => e.event_type === 'meeting').length}
                                    </div>
                                    <div className="stat-label">Réunions</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-value">
                                        {calendarEvents.filter(e => new Date(e.event_date) > new Date()).length}
                                    </div>
                                    <div className="stat-label">À venir</div>
                                </div>
                            </div>

                            {/* Contrôles du calendrier */}
                            <div className="calendar-controls-panel">
                                <div className="date-navigation">
                                    <button 
                                        className="nav-btn"
                                        onClick={() => navigateMonth(-1)}
                                    >
                                        <span className="nav-icon">‹</span>
                                        Mois précédent
                                    </button>
                                    
                                    <div className="current-period">
                                        <h2 className="current-month">
                                            {selectedDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                                        </h2>
                                    </div>
                                    
                                    <button 
                                        className="nav-btn"
                                        onClick={() => navigateMonth(1)}
                                    >
                                        Mois suivant
                                        <span className="nav-icon">›</span>
                                    </button>
                                </div>

                                <div className="quick-actions">
                                    <button 
                                        className="quick-action-btn"
                                        onClick={() => setSelectedDate(new Date())}
                                    >
                                        Aujourd'hui
                                    </button>
                                </div>
                            </div>

                            {/* Grille du calendrier */}
                            <div className="calendar-wrapper">
                                <div className="calendar-grid">
                                    {/* En-têtes des jours */}
                                    <div className="calendar-weekdays">
                                        {['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map(day => (
                                            <div key={day} className="weekday-header">
                                                <span className="weekday-name">{day}</span>
                                                <span className="weekday-short">{day.substring(0, 3)}</span>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {/* Jours du mois */}
                                    <div className="calendar-days-grid">
                                        {Array.from({ length: getFirstDayOfMonth(selectedDate) }, (_, i) => (
                                            <div key={`empty-${i}`} className="calendar-day empty">
                                                <div className="day-content">
                                                    <span className="day-number muted"></span>
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {Array.from({ length: getDaysInMonth(selectedDate) }, (_, i) => {
                                            const day = i + 1;
                                            const currentDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
                                            const isToday = currentDate.toDateString() === new Date().toDateString();
                                            const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
                                            const dayEvents = getEventsForDay(day);
                                            
                                            return (
                                                <div 
                                                    key={day} 
                                                    className={`calendar-day ${isToday ? 'today' : ''} ${isWeekend ? 'weekend' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}
                                                    onClick={() => handleViewDayEvents(day)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="day-content">
                                                        <div className="day-header">
                                                            <span className={`day-number ${isToday ? 'today-badge' : ''}`}>
                                                                {day}
                                                            </span>
                                                            {isToday && <span className="today-label">Aujourd'hui</span>}
                                                        </div>
                                                        
                                                        <div className="day-events">
                                                            {dayEvents.slice(0, 2).map(event => (
                                                                <div 
                                                                    key={event.id} 
                                                                    className={`calendar-event event-${event.event_type}`}
                                                                    title={`${event.title} - ${event.start_time}-${event.end_time}`}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                >
                                                                    <div className="event-indicator"></div>
                                                                    <div className="event-content">
                                                                        <div className="event-icon">
                                                                            {getEventTypeIcon(event.event_type)}
                                                                        </div>
                                                                        <div className="event-details">
                                                                            <span className="event-title">{event.title}</span>
                                                                            <span className="event-time">{event.start_time}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            
                                                            {dayEvents.length > 2 && (
                                                                <div className="more-events-indicator" onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleViewDayEvents(day);
                                                                }}>
                                                                    +{dayEvents.length - 2} événement(s)
                                                                </div>
                                                            )}
                                                        </div>
                                                        
                                                        {dayEvents.length > 0 && (
                                                            <div className="day-actions">
                                                                <button 
                                                                    className="btn-view-day"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleViewDayEvents(day);
                                                                    }}
                                                                >
                                                                    Voir tous ({dayEvents.length})
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Actions rapides */}
                            <div className="calendar-actions">
                                <button 
                                    className="action-btn"
                                    onClick={handleExportCalendar}
                                >
                                    <span className="action-icon">📥</span>
                                    Exporter le calendrier
                                </button>
                                <button 
                                    className="action-btn"
                                    onClick={handleOpenAddEvent}
                                >
                                    <span className="action-icon">➕</span>
                                    Ajouter un événement
                                </button>
                                <button 
                                    className="action-btn"
                                    onClick={() => {
                                        const today = new Date();
                                        handleViewDayEvents(today.getDate());
                                    }}
                                >
                                    <span className="action-icon">📅</span>
                                    Voir événements d'aujourd'hui
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'reports' && (
                        <div className="admin-card">
                            <div className="card-header">
                                <h2>📈 Rapports Système</h2>
                                <div className="header-actions">
                                    <button 
                                        className="btn-primary"
                                        onClick={handleOpenAddReport}
                                    >
                                        <span className="icon">➕</span>
                                        Nouveau rapport
                                    </button>
                                    <button 
                                        className="btn-secondary"
                                        onClick={() => window.location.reload()}
                                    >
                                        <span className="icon">🔄</span>
                                        Actualiser
                                    </button>
                                </div>
                            </div>

                            {/* Liste des rapports AVEC BOUTONS MODIFIER/SUPPRIMER */}
                            <div className="reports-list">
                                {systemReports.length > 0 ? (
                                    systemReports.map(report => (
                                        <div key={report.id} className="report-card">
                                            <div className="report-header">
                                                <h3>{report.title}</h3>
                                                <span className={`report-type ${report.report_type}`}>
                                                    {report.report_type === 'performance' && '📊 Performance'}
                                                    {report.report_type === 'usage' && '👥 Utilisation'}
                                                    {report.report_type === 'security' && '🔐 Sécurité'}
                                                    {report.report_type === 'academic' && '🎓 Académique'}
                                                    {report.report_type === 'financial' && '💰 Financier'}
                                                </span>
                                            </div>
                                            <div className="report-content">
                                                <p>{report.description || "Pas de description disponible"}</p>
                                                <div className="report-meta">
                                                    <span className="report-date">
                                                        Généré le: {report.generated_at || "Non spécifié"}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="report-actions">
                                                <button className="btn-view" onClick={() => handleViewReport(report.id)}>
                                                    Voir détails
                                                </button>
                                                <button className="btn-download" onClick={() => handleDownloadReport(report.id)}>
                                                    Télécharger
                                                </button>
                                                <button className="btn-edit" onClick={() => handleEditReport(report.id)}>
                                                    ✏️ Modifier
                                                </button>
                                                <button className="btn-delete" onClick={() => handleDeleteReport(report.id)}>
                                                    🗑️ Supprimer
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-data">
                                        <p>Aucun rapport disponible. Créez-en un nouveau !</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'settings' && (
                        <div className="admin-dashboard">
                            {/* Profil Administrateur */}
                            <div className="admin-profile-card">
                                <div className="profile-header">
                                    <div className="profile-avatar">
                                        <div className="avatar-placeholder">
                                            <span>{adminProfile.avatar}</span>
                                        </div>
                                        <div className="status-indicator online"></div>
                                    </div>
                                    <div className="profile-info">
                                        <h3>{adminProfile.name}</h3>
                                        <p className="profile-role">{adminProfile.role}</p>
                                        <p className="profile-email">{adminProfile.email}</p>
                                        <div className="profile-stats">
                                            <span>📅 Dernière connexion: {adminProfile.lastLogin}</span>
                                            <span>🔐 Niveau d'accès: Maximum</span>
                                        </div>
                                    </div>
                                    <button className="edit-profile-btn" onClick={handleEditProfile}>
                                        ✏️ Modifier le profil
                                    </button>
                                </div>
                                
                                {/* Informations supplémentaires du profil */}
                                <div className="profile-details">
                                    <div className="detail-item">
                                        <strong>📞 Téléphone:</strong>
                                        <span>{adminProfile.phone}</span>
                                    </div>
                                    <div className="detail-item">
                                        <strong>🏢 Département:</strong>
                                        <span>{adminProfile.department}</span>
                                    </div>
                                    <div className="detail-item">
                                        <strong>🔑 Permissions:</strong>
                                        <span>Full Access</span>
                                    </div>
                                </div>
                            </div>

                            <div className="admin-grid">
                                {/* Carte des Paramètres Système */}
                                <div className="admin-card system-settings">
                                    <h2>⚙️ Paramètres Système</h2>
                                    <div className="settings-form">
                                        {Object.keys(systemSettings).length > 0 ? (
                                            Object.keys(systemSettings).map(key => (
                                                <div key={key} className="setting-item">
                                                    <label htmlFor={`setting-${key}`}>{key.replace(/_/g, ' ')}</label>
                                                    <input
                                                        type="text"
                                                        id={`setting-${key}`}
                                                        value={editSettings[key] || ''}
                                                        onChange={(e) => handleSettingsChange(key, e.target.value)}
                                                        placeholder={`Valeur pour ${key}`}
                                                    />
                                                </div>
                                            ))
                                        ) : (
                                            <div className="no-settings">
                                                <p>Aucun paramètre chargé. Cliquez sur "Initialiser les données" dans le dashboard.</p>
                                            </div>
                                        )}
                                        <button className="btn-save" onClick={handleSaveSettings}>
                                            💾 Sauvegarder les paramètres
                                        </button>
                                    </div>
                                </div>

                                {/* Carte des Fichiers */}
                                <div className="admin-card file-management">
                                    <h2>📁 Gestion des Fichiers</h2>
                                    
                                    <div className="file-upload-section">
                                        <h4>Télécharger un fichier</h4>
                                        <form onSubmit={handleFileUpload}>
                                            <input
                                                type="file"
                                                onChange={handleFileSelect}
                                                className="file-input"
                                                disabled={isUploadingFile}
                                            />
                                            <button 
                                                type="submit" 
                                                className="btn-upload"
                                                disabled={isUploadingFile || !uploadFile}
                                            >
                                                {isUploadingFile ? '📤 Téléchargement...' : '📤 Télécharger'}
                                            </button>
                                        </form>
                                    </div>
                                    
                                    <div className="files-list">
                                        <h4>Fichiers téléchargés</h4>
                                        {uploadedFiles.length > 0 ? (
                                            uploadedFiles.map(file => (
                                                <div key={file.id} className="file-item">
                                                    <span className="file-name">{file.name}</span>
                                                    <span className="file-size">{file.size}</span>
                                                    <span className="file-date">{file.uploadDate}</span>
                                                    <button 
                                                        className="btn-download" 
                                                        onClick={() => handleDownloadFile(file.name)}
                                                        title="Télécharger"
                                                    >
                                                        📥
                                                    </button>
                                                    <button 
                                                        className="btn-delete" 
                                                        onClick={() => {
                                                            if (window.confirm(`Supprimer ${file.name} ?`)) {
                                                                setUploadedFiles(uploadedFiles.filter(f => f.id !== file.id));
                                                                alert(`${file.name} supprimé`);
                                                            }
                                                        }}
                                                        title="Supprimer"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="no-files">Aucun fichier téléchargé</p>
                                        )}
                                    </div>
                                </div>

                                
                                {/* Carte Statut Système */}
                                <div className="admin-card system-status">
                                    <h2>📈 Statut du Système</h2>
                                    <div className="status-grid">
                                        <div className="status-item">
                                            <div className="status-indicator good"></div>
                                            <span>API Backend</span>
                                            <small>Connecté</small>
                                        </div>
                                        <div className="status-item">
                                            <div className="status-indicator good"></div>
                                            <span>Base de données</span>
                                            <small>Optimale</small>
                                        </div>
                                        <div className="status-item">
                                            <div className="status-indicator good"></div>
                                            <span>Session</span>
                                            <small>Active</small>
                                        </div>
                                        <div className="status-item">
                                            <div className="status-indicator good"></div>
                                            <span>Sécurité</span>
                                            <small>Protégé</small>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions Rapides */}
                                <div className="admin-card quick-actions">
                                    <h2>⚡ Actions Rapides</h2>
                                    <div className="quick-actions-grid">
                                        <button 
                                            className="quick-btn primary"
                                            onClick={handleInitializeData}
                                        >
                                            <span>🔄</span>
                                            Initialiser données
                                        </button>
                                        <button 
                                            className="quick-btn secondary"
                                            onClick={() => window.location.reload()}
                                        >
                                            <span>🔃</span>
                                            Redémarrer app
                                        </button>
                                        <button 
                                            className="quick-btn warning"
                                            onClick={handleSaveSettings}
                                        >
                                            <span>💾</span>
                                            Sauvegarder
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Page de login normale OU page d'inscription
    return (
        <div className="container">
            <div className="left-section">
                <h3 className="logo">• Anywhere app.</h3>

                {showSignUp ? (
                    // Afficher le formulaire d'inscription
                    <SignUpForm 
                        onSwitchToLogin={handleSwitchToLogin}
                        onSignUpSuccess={handleSignUpSuccess}
                    />
                ) : (
                    // Afficher le formulaire de login
                    <div className="form-box">
                        <p className="subtitle">ADMIN LOGIN</p>
                        <h1>
                            Connectez-vous à votre <br /> compte admin<span className="dot">.</span>
                        </h1>
                        
                        {error && <div className="error-message">{error}</div>}
                        
                        <form onSubmit={handleLogin}>
                            <input 
                                type="email" 
                                name="email"
                                placeholder="Email" 
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <input 
                                type="password" 
                                name="password"
                                placeholder="Password" 
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <div className="btn-group">
                                <button 
                                    type="submit" 
                                    className="btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? 'Connexion en cours...' : 'Login'}
                                </button>
                                {/* AJOUT: Bouton pour créer un compte utilisateur */}
                                <button 
                                    type="button" 
                                    className="btn-primary"
                                    onClick={() => {
                                        // Créer des données utilisateur simulées
                                        const mockUserData = {
                                            id: Date.now(),
                                            name: "Utilisateur Test",
                                            email: "test@email.com",
                                            role: "student",
                                            joinDate: new Date().toISOString().split('T')[0],
                                            isAdmin: false
                                        };
                                        setUserData(mockUserData);
                                        setIsUser(true);
                                    }}
                                >
                                    Créer un compte utilisateur
                                </button>
                            </div>
                        </form>
                        
                        <div className="signup-option">
                            <p>Pas encore de compte ?</p>
                            <button 
                                type="button" 
                                className="btn-signup"
                                onClick={handleSwitchToSignUp}
                            >
                                S'inscrire comme utilisateur
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="right-section"></div>
        </div>
    );
}

export default App;