// UserDashboard-TEST.jsx
import React, { useState } from 'react';

const UserDashboard = ({ userData, onLogout }) => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profile] = useState({
        name: "Étudiant Master 1",
        avatar: "👨‍🎓",
        program: "Master 1 SDSI",
        year: "1ère année",
        gpa: 14.5,
        creditsCompleted: 30
    });

    // Données des cours
    const coursesData = [
        {
            id: 1,
            title: "Systèmes Distribués",
            code: "SDSI-501",
            professor: "Dr. Martin",
            schedule: "Lundi 09:00-12:00",
            room: "A203",
            progress: 75,
            nextSession: "Demain 09:00",
            assignments: 2,
            color: "#3498db"
        },
        {
            id: 2,
            title: "Big Data Analytics",
            code: "SDSI-502",
            professor: "Prof. Dubois",
            schedule: "Mardi 14:00-17:00",
            room: "B105",
            progress: 45,
            nextSession: "Mardi prochain",
            assignments: 3,
            color: "#2ecc71"
        },
        {
            id: 3,
            title: "Cloud Computing",
            code: "SDSI-503",
            professor: "Dr. Sanchez",
            schedule: "Jeudi 10:00-13:00",
            room: "C301",
            progress: 30,
            nextSession: "Jeudi 10:00",
            assignments: 1,
            color: "#9b59b6"
        }
    ];

    // Données de l'emploi du temps
    const scheduleData = [
        {
            day: "Lundi",
            date: "25 Mars",
            events: [
                { time: "09:00-12:00", course: "Systèmes Distribués", room: "A203", type: "cours" },
                { time: "14:00-16:00", course: "TP Réseaux", room: "Lab 3", type: "tp" }
            ]
        },
        {
            day: "Mardi",
            date: "26 Mars",
            events: [
                { time: "14:00-17:00", course: "Big Data Analytics", room: "B105", type: "cours" }
            ]
        },
        {
            day: "Mercredi",
            date: "27 Mars",
            events: [
                { time: "10:00-12:00", course: "Révision", room: "Bibliothèque", type: "étude" },
                { time: "14:00-16:00", course: "Projet SDSI", room: "Salle Projet", type: "projet" }
            ]
        },
        {
            day: "Jeudi",
            date: "28 Mars",
            events: [
                { time: "10:00-13:00", course: "Cloud Computing", room: "C301", type: "cours" },
                { time: "15:00-17:00", course: "Séminaire IA", room: "Amphi A", type: "séminaire" }
            ]
        },
        {
            day: "Vendredi",
            date: "29 Mars",
            events: [
                { time: "09:00-11:00", course: "Examen SQL", room: "Salle Exam", type: "examen" }
            ]
        }
    ];

    // Données des notes
    const gradesData = [
        {
            id: 1,
            course: "Systèmes Distribués",
            code: "SDSI-501",
            average: 15.5,
            evaluations: [
                { name: "Contrôle Continu 1", date: "15/02/2024", grade: 16, coefficient: 0.3 },
                { name: "Projet Groupe", date: "10/03/2024", grade: 14, coefficient: 0.4 },
                { name: "Examen Final", date: "25/03/2024", grade: 17, coefficient: 0.3 }
            ],
            status: "validé",
            color: "#3498db"
        },
        {
            id: 2,
            course: "Big Data Analytics",
            code: "SDSI-502",
            average: 13.0,
            evaluations: [
                { name: "TP 1", date: "20/02/2024", grade: 12, coefficient: 0.2 },
                { name: "TP 2", date: "05/03/2024", grade: 14, coefficient: 0.3 },
                { name: "Examen Partiel", date: "20/03/2024", grade: 13, coefficient: 0.5 }
            ],
            status: "en cours",
            color: "#2ecc71"
        },
        {
            id: 3,
            course: "Cloud Computing",
            code: "SDSI-503",
            average: null,
            evaluations: [
                { name: "Devoir Maison", date: "01/03/2024", grade: 15, coefficient: 0.2 }
            ],
            status: "en cours",
            color: "#9b59b6"
        }
    ];

    // Données des ressources
    const resourcesData = [
        {
            id: 1,
            title: "Syllabus SDSI-501",
            course: "Systèmes Distribués",
            type: "pdf",
            size: "2.4 MB",
            uploadDate: "15/01/2024",
            downloads: 45
        },
        {
            id: 2,
            title: "TP Réseaux - Énoncé",
            course: "Systèmes Distribués",
            type: "doc",
            size: "1.2 MB",
            uploadDate: "20/02/2024",
            downloads: 32
        },
        {
            id: 3,
            title: "Slides Big Data - Partie 1",
            course: "Big Data Analytics",
            type: "ppt",
            size: "3.8 MB",
            uploadDate: "10/02/2024",
            downloads: 28
        },
        {
            id: 4,
            title: "Correction TP Cloud",
            course: "Cloud Computing",
            type: "pdf",
            size: "1.8 MB",
            uploadDate: "05/03/2024",
            downloads: 21
        },
        {
            id: 5,
            title: "Vidéos Cours Cloud",
            course: "Cloud Computing",
            type: "video",
            size: "125 MB",
            uploadDate: "12/03/2024",
            downloads: 18
        }
    ];

    // Données des messages
    const messagesData = [
        {
            id: 1,
            from: "Dr. Martin",
            subject: "Correction examen SD",
            preview: "Les copies de l'examen de Systèmes Distribués sont disponibles sur la plateforme...",
            date: "Hier 15:30",
            read: false,
            course: "SDSI-501"
        },
        {
            id: 2,
            from: "Prof. Dubois",
            subject: "Report TP Big Data",
            preview: "Le TP prévu mardi prochain est reporté au jeudi 28 mars en raison de...",
            date: "24/03 09:15",
            read: true,
            course: "SDSI-502"
        },
        {
            id: 3,
            from: "Administration",
            subject: "Congés de printemps",
            preview: "Rappel : les congés de printemps auront lieu du 8 au 22 avril 2024...",
            date: "20/03 14:20",
            read: true,
            course: "Général"
        },
        {
            id: 4,
            from: "Dr. Sanchez",
            subject: "Projet Cloud - Échéances",
            preview: "Rappel concernant les échéances du projet Cloud Computing : le rapport...",
            date: "18/03 11:45",
            read: false,
            course: "SDSI-503"
        }
    ];

    // Style inline
    const inlineStyles = {
        dashboard: {
            background: 'linear-gradient(135deg, #f6f9fc 0%, #eef2f7 100%)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            transition: 'padding-right 0.3s ease'
        },
        header: {
            background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
            color: 'white',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        main: {
            flex: 1,
            padding: '20px',
            background: '#f6f9fc',
            marginRight: sidebarOpen ? '300px' : '0',
            transition: 'margin-right 0.3s ease'
        }
    };

    // Styles pour la sidebar
    const sidebarStyles = {
        position: 'fixed',
        right: '0',
        top: '0',
        height: '100vh',
        width: sidebarOpen ? '300px' : '80px',
        background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
        padding: '20px',
        color: 'white',
        boxShadow: '-4px 0 30px rgba(0,0,0,0.2)',
        transition: 'width 0.3s ease, padding 0.3s ease',
        zIndex: 1000,
        overflow: 'hidden'
    };

    return (
        <div style={inlineStyles.dashboard} className="user-dashboard">
            {/* Header */}
            <header style={inlineStyles.header} className="user-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button 
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            border: 'none',
                            color: 'white',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            fontSize: '1.2rem'
                        }}
                        title={sidebarOpen ? "Fermer la sidebar" : "Ouvrir la sidebar"}
                    >
                        {sidebarOpen ? '◀' : '▶'}
                    </button>
                    <div>
                        <h1 style={{ color: 'white', margin: 0 }}>🎓 Anywhere University</h1>
                        <p style={{ color: '#bdc3c7', marginTop: '5px' }}>
                            Étudiant Master 1 - 1ère année SDSI
                        </p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button 
                        onClick={onLogout}
                        style={{
                            background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'scale(1.05)';
                            e.target.style.boxShadow = '0 6px 20px rgba(231, 76, 60, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        Déconnexion
                    </button>
                </div>
            </header>

            {/* Navigation avec les 6 onglets */}
            <nav style={{
                background: 'white',
                padding: '10px 20px',
                borderBottom: '1px solid #eaeaea',
                display: 'flex',
                gap: '10px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
                {[
                    { id: 'dashboard', icon: '📊', label: 'Tableau de bord' },
                    { id: 'courses', icon: '📚', label: 'Mes cours' },
                    { id: 'schedule', icon: '📅', label: 'Emploi du temps' },
                    { id: 'grades', icon: '📈', label: 'Notes' },
                    { id: 'resources', icon: '📁', label: 'Ressources' },
                    { id: 'messages', icon: '💬', label: 'Messages' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '12px 24px',
                            background: activeTab === tab.id ? '#3498db' : 'transparent',
                            color: activeTab === tab.id ? 'white' : '#5d6d7e',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.95rem',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                        onMouseEnter={(e) => {
                            if (activeTab !== tab.id) {
                                e.target.style.background = 'rgba(52, 152, 219, 0.1)';
                                e.target.style.color = '#3498db';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== tab.id) {
                                e.target.style.background = 'transparent';
                                e.target.style.color = '#5d6d7e';
                            }
                        }}
                    >
                        <span>{tab.icon}</span>
                        <span>{tab.label}</span>
                    </button>
                ))}
            </nav>

            {/* Contenu principal */}
            <main style={inlineStyles.main}>
                {activeTab === 'dashboard' ? (
                    <div>
                        <h2 style={{ color: '#2c3e50', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            📊 Tableau de bord
                            <span style={{ fontSize: '0.9rem', color: '#7f8c8d', fontWeight: 'normal' }}>
                                - Vue d'ensemble de votre parcours SDSI
                            </span>
                        </h2>
                        
                        {/* Cartes de statistiques */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                            gap: '20px',
                            marginBottom: '30px'
                        }}>
                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#3498db'
                                }}>📚</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>3</h3>
                                <p style={{ color: '#7f8c8d' }}>Cours Master SDSI</p>
                            </div>
                            
                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#2ecc71'
                                }}>🎯</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>{profile.gpa}/20</h3>
                                <p style={{ color: '#7f8c8d' }}>Moyenne générale</p>
                            </div>

                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#e74c3c'
                                }}>⏰</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>6</h3>
                                <p style={{ color: '#7f8c8d' }}>Devoirs en cours</p>
                            </div>

                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#f39c12'
                                }}>📅</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>2</h3>
                                <p style={{ color: '#7f8c8d' }}>Exams cette semaine</p>
                            </div>
                        </div>
                        
                        {/* Prochain cours */}
                        <div style={{
                            background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            color: 'white',
                            marginBottom: '30px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}>
                            <div>
                                <h3 style={{ color: 'white', marginBottom: '10px', fontSize: '1.5rem' }}>
                                    Prochain cours : Systèmes Distribués
                                </h3>
                                <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '5px' }}>
                                    📍 Salle A203 • ⏰ Demain 09:00-12:00
                                </p>
                                <p style={{ fontSize: '1rem', opacity: 0.8 }}>
                                    Avec le Dr. Martin • Préparer le chapitre 4
                                </p>
                            </div>
                            <button style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                color: 'white',
                                padding: '12px 25px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                                e.target.style.transform = 'translateY(0)';
                            }}>
                                📚 Voir les ressources
                            </button>
                        </div>

                        {/* Cours en résumé */}
                        <div style={{
                            background: 'white',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            marginBottom: '30px'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                📚 Mes cours SDSI
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                                {coursesData.slice(0, 2).map(course => (
                                    <div key={course.id} style={{
                                        background: '#f8f9fa',
                                        padding: '20px',
                                        borderRadius: '10px',
                                        borderLeft: `4px solid ${course.color}`,
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                            <div>
                                                <h4 style={{ color: '#2c3e50', margin: '0 0 5px 0' }}>{course.title}</h4>
                                                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0' }}>{course.code} • {course.professor}</p>
                                            </div>
                                            <span style={{
                                                background: course.color,
                                                color: 'white',
                                                padding: '4px 10px',
                                                borderRadius: '12px',
                                                fontSize: '0.8rem',
                                                fontWeight: '600'
                                            }}>
                                                {course.progress}%
                                            </span>
                                        </div>
                                        <div style={{ marginBottom: '15px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                                <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>📅 {course.schedule}</span>
                                                <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>📍 {course.room}</span>
                                            </div>
                                            <div style={{ background: '#e0e0e0', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                                                <div style={{ 
                                                    width: `${course.progress}%`, 
                                                    height: '100%', 
                                                    background: course.color,
                                                    borderRadius: '10px'
                                                }}></div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#7f8c8d' }}>
                                            <span>📝 {course.assignments} devoirs</span>
                                            <span>⏰ Prochain: {course.nextSession}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'courses' ? (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <div>
                                <h2 style={{ color: '#2c3e50', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    📚 Mes cours SDSI
                                </h2>
                                <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                                    3 cours inscrits • Master 1 Systèmes Distribués et Intelligence des Données
                                </p>
                            </div>
                            <button style={{
                                background: '#3498db',
                                color: 'white',
                                border: 'none',
                                padding: '12px 25px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#2980b9';
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 4px 15px rgba(52, 152, 219, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = '#3498db';
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                            }}>
                                📥 Télécharger planning
                            </button>
                        </div>
                        
                        {/* Liste détaillée des cours */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
                            {coursesData.map(course => (
                                <div key={course.id} style={{
                                    background: 'white',
                                    borderRadius: '15px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid #eaeaea'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                                }}>
                                    {/* En-tête du cours avec couleur */}
                                    <div style={{
                                        background: `linear-gradient(135deg, ${course.color} 0%, ${course.color}80 100%)`,
                                        padding: '25px',
                                        color: 'white'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.4rem' }}>{course.title}</h3>
                                                <p style={{ margin: '0', opacity: 0.9 }}>{course.code} • Enseignant: {course.professor}</p>
                                            </div>
                                            <div style={{
                                                background: 'rgba(255, 255, 255, 0.2)',
                                                padding: '8px 16px',
                                                borderRadius: '20px',
                                                fontSize: '0.9rem',
                                                fontWeight: '600'
                                            }}>
                                                {course.progress}% complété
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Contenu du cours */}
                                    <div style={{ padding: '25px' }}>
                                        {/* Informations horaires */}
                                        <div style={{ 
                                            display: 'grid', 
                                            gridTemplateColumns: 'repeat(2, 1fr)', 
                                            gap: '15px',
                                            marginBottom: '25px'
                                        }}>
                                            <div style={{ textAlign: 'center' }}>
                                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📅</div>
                                                <div>
                                                    <div style={{ fontWeight: '600', color: '#2c3e50' }}>Horaire</div>
                                                    <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>{course.schedule}</div>
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'center' }}>
                                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📍</div>
                                                <div>
                                                    <div style={{ fontWeight: '600', color: '#2c3e50' }}>Salle</div>
                                                    <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>{course.room}</div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Barre de progression */}
                                        <div style={{ marginBottom: '20px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                <span style={{ color: '#2c3e50', fontWeight: '600' }}>Progression du cours</span>
                                                <span style={{ color: course.color, fontWeight: '600' }}>{course.progress}%</span>
                                            </div>
                                            <div style={{ 
                                                background: '#e0e0e0', 
                                                borderRadius: '10px', 
                                                height: '10px', 
                                                overflow: 'hidden'
                                            }}>
                                                <div style={{ 
                                                    width: `${course.progress}%`, 
                                                    height: '100%', 
                                                    background: `linear-gradient(90deg, ${course.color}, ${course.color}80)`,
                                                    borderRadius: '10px'
                                                }}></div>
                                            </div>
                                        </div>
                                        
                                        {/* Informations supplémentaires */}
                                        <div style={{ 
                                            background: '#f8f9fa', 
                                            padding: '15px', 
                                            borderRadius: '10px',
                                            marginBottom: '20px'
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#7f8c8d', marginBottom: '3px' }}>Prochaine session</div>
                                                    <div style={{ fontWeight: '600', color: '#2c3e50' }}>{course.nextSession}</div>
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#7f8c8d', marginBottom: '3px' }}>Devoirs en cours</div>
                                                    <div style={{ fontWeight: '600', color: '#2c3e50' }}>{course.assignments}</div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Actions */}
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button style={{
                                                flex: 1,
                                                background: '#f8f9fa',
                                                border: '1px solid #eaeaea',
                                                color: '#2c3e50',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = '#eef2f7';
                                                e.target.style.borderColor = '#d0d7e0';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = '#f8f9fa';
                                                e.target.style.borderColor = '#eaeaea';
                                            }}>
                                                📚 Ressources
                                            </button>
                                            <button style={{
                                                flex: 1,
                                                background: course.color,
                                                border: 'none',
                                                color: 'white',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = `${course.color}dd`;
                                                e.target.style.transform = 'translateY(-2px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = course.color;
                                                e.target.style.transform = 'translateY(0)';
                                            }}>
                                                📝 Accéder au cours
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : activeTab === 'schedule' ? (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <div>
                                <h2 style={{ color: '#2c3e50', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    📅 Emploi du temps SDSI
                                </h2>
                                <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                                    Semaine du 25 au 29 Mars 2024 • Master 1 SDSI
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button style={{
                                    background: '#f8f9fa',
                                    border: '1px solid #eaeaea',
                                    color: '#2c3e50',
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#eef2f7';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f8f9fa';
                                }}>
                                    ⬅ Semaine précédente
                                </button>
                                <button style={{
                                    background: '#3498db',
                                    border: 'none',
                                    color: 'white',
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#2980b9';
                                    e.target.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#3498db';
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    Semaine suivante ➡
                                </button>
                            </div>
                        </div>
                        
                        {/* Emploi du temps hebdomadaire */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(5, 1fr)', 
                            gap: '15px',
                            marginBottom: '30px'
                        }}>
                            {scheduleData.map(day => (
                                <div key={day.day} style={{
                                    background: 'white',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 3px 15px rgba(0,0,0,0.05)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 3px 15px rgba(0,0,0,0.05)';
                                }}>
                                    {/* En-tête du jour */}
                                    <div style={{
                                        background: day.day === 'Lundi' ? '#3498db' : 
                                                   day.day === 'Mardi' ? '#2ecc71' : 
                                                   day.day === 'Mercredi' ? '#9b59b6' : 
                                                   day.day === 'Jeudi' ? '#f39c12' : '#e74c3c',
                                        padding: '20px',
                                        color: 'white',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '5px' }}>{day.day}</div>
                                        <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>{day.date}</div>
                                    </div>
                                    
                                    {/* Événements du jour */}
                                    <div style={{ padding: '20px' }}>
                                        {day.events.length > 0 ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                                {day.events.map((event, index) => (
                                                    <div key={index} style={{
                                                        background: '#f8f9fa',
                                                        padding: '15px',
                                                        borderRadius: '8px',
                                                        borderLeft: `3px solid ${
                                                            event.type === 'cours' ? '#3498db' : 
                                                            event.type === 'tp' ? '#2ecc71' : 
                                                            event.type === 'examen' ? '#e74c3c' : 
                                                            event.type === 'projet' ? '#9b59b6' : '#f39c12'
                                                        }`
                                                    }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                                            <div>
                                                                <div style={{ 
                                                                    fontWeight: '600', 
                                                                    color: '#2c3e50',
                                                                    marginBottom: '3px'
                                                                }}>
                                                                    {event.course}
                                                                </div>
                                                                <div style={{ 
                                                                    fontSize: '0.85rem', 
                                                                    color: '#7f8c8d',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: '5px'
                                                                }}>
                                                                    <span>⏰ {event.time}</span>
                                                                    <span>•</span>
                                                                    <span>📍 {event.room}</span>
                                                                </div>
                                                            </div>
                                                            <span style={{
                                                                background: event.type === 'cours' ? '#3498db20' : 
                                                                           event.type === 'tp' ? '#2ecc7120' : 
                                                                           event.type === 'examen' ? '#e74c3c20' : 
                                                                           event.type === 'projet' ? '#9b59b620' : '#f39c1220',
                                                                color: event.type === 'cours' ? '#3498db' : 
                                                                       event.type === 'tp' ? '#2ecc71' : 
                                                                       event.type === 'examen' ? '#e74c3c' : 
                                                                       event.type === 'projet' ? '#9b59b6' : '#f39c12',
                                                                padding: '4px 10px',
                                                                borderRadius: '12px',
                                                                fontSize: '0.75rem',
                                                                fontWeight: '600',
                                                                textTransform: 'uppercase'
                                                            }}>
                                                                {event.type}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ 
                                                textAlign: 'center', 
                                                padding: '30px 20px',
                                                color: '#bdc3c7'
                                            }}>
                                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎉</div>
                                                <div style={{ fontSize: '0.9rem' }}>Aucun cours programmé</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Légende */}
                        <div style={{
                            background: 'white',
                            padding: '20px',
                            borderRadius: '12px',
                            boxShadow: '0 3px 15px rgba(0,0,0,0.05)'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '15px', fontSize: '1.1rem' }}>Légende des activités</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                                {[
                                    { color: '#3498db', label: 'Cours magistral' },
                                    { color: '#2ecc71', label: 'Travaux pratiques' },
                                    { color: '#e74c3c', label: 'Examen' },
                                    { color: '#9b59b6', label: 'Projet' },
                                    { color: '#f39c12', label: 'Séminaire/Réunion' }
                                ].map((item, index) => (
                                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            background: item.color
                                        }}></div>
                                        <span style={{ color: '#5d6d7e', fontSize: '0.9rem' }}>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'grades' ? (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <div>
                                <h2 style={{ color: '#2c3e50', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    📈 Mes notes SDSI
                                </h2>
                                <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                                    Moyenne générale: <strong style={{ color: '#2c3e50' }}>{profile.gpa}/20</strong> • 30 crédits validés
                                </p>
                            </div>
                            <button style={{
                                background: '#f8f9fa',
                                border: '1px solid #eaeaea',
                                color: '#2c3e50',
                                padding: '10px 20px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#eef2f7';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = '#f8f9fa';
                            }}>
                                📥 Exporter bulletin
                            </button>
                        </div>
                        
                        {/* Statistiques des notes */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                            gap: '20px',
                            marginBottom: '30px'
                        }}>
                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#2ecc71'
                                }}>🏆</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>{profile.gpa}/20</h3>
                                <p style={{ color: '#7f8c8d' }}>Moyenne générale</p>
                            </div>
                            
                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#3498db'
                                }}>📊</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>1/3</h3>
                                <p style={{ color: '#7f8c8d' }}>Cours validés</p>
                            </div>

                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#9b59b6'
                                }}>📈</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>6</h3>
                                <p style={{ color: '#7f8c8d' }}>Évaluations</p>
                            </div>

                            <div style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{
                                    fontSize: '2.5em',
                                    marginBottom: '10px',
                                    color: '#f39c12'
                                }}>🎯</div>
                                <h3 style={{ fontSize: '2em', color: '#2c3e50', margin: '10px 0' }}>15.5</h3>
                                <p style={{ color: '#7f8c8d' }}>Meilleure moyenne</p>
                            </div>
                        </div>

                        {/* Détail des notes par cours */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
                            gap: '25px',
                            marginBottom: '30px'
                        }}>
                            {gradesData.map(course => (
                                <div key={course.id} style={{
                                    background: 'white',
                                    borderRadius: '15px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid #eaeaea'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                                }}>
                                    {/* En-tête du cours */}
                                    <div style={{
                                        background: `linear-gradient(135deg, ${course.color} 0%, ${course.color}80 100%)`,
                                        padding: '25px',
                                        color: 'white'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.3rem' }}>{course.course}</h3>
                                                <p style={{ margin: '0', opacity: 0.9 }}>{course.code}</p>
                                            </div>
                                            <div style={{
                                                background: 'rgba(255, 255, 255, 0.2)',
                                                padding: '8px 16px',
                                                borderRadius: '20px',
                                                fontSize: '0.9rem',
                                                fontWeight: '600',
                                                textTransform: 'uppercase'
                                            }}>
                                                {course.status}
                                            </div>
                                        </div>
                                        {course.average && (
                                            <div style={{
                                                marginTop: '15px',
                                                fontSize: '2.5rem',
                                                fontWeight: '700',
                                                textAlign: 'center'
                                            }}>
                                                {course.average}/20
                                                <div style={{ fontSize: '0.9rem', opacity: 0.9, marginTop: '5px' }}>
                                                    Moyenne du cours
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    
                                    {/* Détail des évaluations */}
                                    <div style={{ padding: '25px' }}>
                                        <h4 style={{ color: '#2c3e50', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            📝 Évaluations
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                            {course.evaluations.map((evalItem, index) => (
                                                <div key={index} style={{
                                                    background: '#f8f9fa',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    borderLeft: `3px solid ${course.color}`
                                                }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                                        <div>
                                                            <div style={{ fontWeight: '600', color: '#2c3e50' }}>
                                                                {evalItem.name}
                                                            </div>
                                                            <div style={{ fontSize: '0.85rem', color: '#7f8c8d', marginTop: '3px' }}>
                                                                📅 {evalItem.date} • Coef. {evalItem.coefficient}
                                                            </div>
                                                        </div>
                                                        <div style={{
                                                            background: evalItem.grade >= 10 ? '#d5f4e6' : '#fadbd8',
                                                            color: evalItem.grade >= 10 ? '#27ae60' : '#e74c3c',
                                                            padding: '6px 12px',
                                                            borderRadius: '12px',
                                                            fontWeight: '700',
                                                            fontSize: '1.1rem',
                                                            minWidth: '60px',
                                                            textAlign: 'center'
                                                        }}>
                                                            {evalItem.grade}/20
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        {!course.average && (
                                            <div style={{
                                                background: '#fff3cd',
                                                color: '#856404',
                                                padding: '15px',
                                                borderRadius: '8px',
                                                marginTop: '20px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                fontSize: '0.9rem'
                                            }}>
                                                ⏳ Moyenne en cours de calcul
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Commentaire sur les notes */}
                        <div style={{
                            background: 'white',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            marginBottom: '30px'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                💡 Observations
                            </h3>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                                gap: '20px'
                            }}>
                                <div style={{
                                    background: '#f8f9fa',
                                    padding: '20px',
                                    borderRadius: '10px',
                                    borderLeft: '4px solid #2ecc71'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '1.5rem' }}>📈</span>
                                        <div>
                                            <div style={{ fontWeight: '600', color: '#2c3e50' }}>Progression positive</div>
                                            <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Votre moyenne générale est en hausse</div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{
                                    background: '#f8f9fa',
                                    padding: '20px',
                                    borderRadius: '10px',
                                    borderLeft: '4px solid #3498db'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '1.5rem' }}>🎯</span>
                                        <div>
                                            <div style={{ fontWeight: '600', color: '#2c3e50' }}>Objectif atteignable</div>
                                            <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>La mention "Assez Bien" est à portée</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'resources' ? (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <div>
                                <h2 style={{ color: '#2c3e50', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    📁 Ressources SDSI
                                </h2>
                                <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                                    {resourcesData.length} documents disponibles • Supports de cours et exercices
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button style={{
                                    background: '#f8f9fa',
                                    border: '1px solid #eaeaea',
                                    color: '#2c3e50',
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#eef2f7';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f8f9fa';
                                }}>
                                    🔍 Rechercher
                                </button>
                                <button style={{
                                    background: '#3498db',
                                    border: 'none',
                                    color: 'white',
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#2980b9';
                                    e.target.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#3498db';
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    📤 Télécharger tout
                                </button>
                            </div>
                        </div>

                        {/* Filtres par cours */}
                        <div style={{
                            background: 'white',
                            padding: '20px',
                            borderRadius: '12px',
                            boxShadow: '0 3px 15px rgba(0,0,0,0.05)',
                            marginBottom: '25px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                                <span style={{ color: '#2c3e50', fontWeight: '600' }}>Filtrer par cours:</span>
                                {['Tous', 'SDSI-501', 'SDSI-502', 'SDSI-503'].map((filter, index) => (
                                    <button key={index} style={{
                                        background: index === 0 ? '#3498db' : '#f8f9fa',
                                        color: index === 0 ? 'white' : '#2c3e50',
                                        border: index === 0 ? 'none' : '1px solid #eaeaea',
                                        padding: '8px 16px',
                                        borderRadius: '20px',
                                        cursor: 'pointer',
                                        fontWeight: '600',
                                        fontSize: '0.85rem',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (index !== 0) {
                                            e.target.style.background = '#eef2f7';
                                            e.target.style.borderColor = '#d0d7e0';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (index !== 0) {
                                            e.target.style.background = '#f8f9fa';
                                            e.target.style.borderColor = '#eaeaea';
                                        }
                                    }}>
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Liste des ressources */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                            gap: '20px',
                            marginBottom: '30px'
                        }}>
                            {resourcesData.map(resource => (
                                <div key={resource.id} style={{
                                    background: 'white',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid #eaeaea'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                                }}>
                                    {/* En-tête de la ressource */}
                                    <div style={{
                                        background: resource.type === 'pdf' ? '#e74c3c20' : 
                                                  resource.type === 'doc' ? '#3498db20' : 
                                                  resource.type === 'ppt' ? '#f39c1220' : '#2ecc7120',
                                        padding: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '15px'
                                    }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '10px',
                                            background: resource.type === 'pdf' ? '#e74c3c' : 
                                                      resource.type === 'doc' ? '#3498db' : 
                                                      resource.type === 'ppt' ? '#f39c12' : '#2ecc71',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.5rem',
                                            color: 'white'
                                        }}>
                                            {resource.type === 'pdf' ? '📕' : 
                                             resource.type === 'doc' ? '📄' : 
                                             resource.type === 'ppt' ? '📊' : '🎥'}
                                        </div>
                                        <div>
                                            <h4 style={{ color: '#2c3e50', margin: '0 0 5px 0' }}>{resource.title}</h4>
                                            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0' }}>
                                                {resource.course} • {resource.size}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    {/* Détails de la ressource */}
                                    <div style={{ padding: '20px' }}>
                                        <div style={{ 
                                            display: 'flex', 
                                            justifyContent: 'space-between', 
                                            alignItems: 'center',
                                            marginBottom: '15px'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', color: '#7f8c8d', marginBottom: '3px' }}>Ajouté le</div>
                                                <div style={{ fontWeight: '600', color: '#2c3e50' }}>{resource.uploadDate}</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '0.85rem', color: '#7f8c8d', marginBottom: '3px' }}>Téléchargements</div>
                                                <div style={{ fontWeight: '600', color: '#2c3e50' }}>{resource.downloads}</div>
                                            </div>
                                        </div>
                                        
                                        {/* Actions */}
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button style={{
                                                flex: 1,
                                                background: '#f8f9fa',
                                                border: '1px solid #eaeaea',
                                                color: '#2c3e50',
                                                padding: '10px',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = '#eef2f7';
                                                e.target.style.borderColor = '#d0d7e0';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = '#f8f9fa';
                                                e.target.style.borderColor = '#eaeaea';
                                            }}>
                                                👁️ Aperçu
                                            </button>
                                            <button style={{
                                                flex: 1,
                                                background: '#3498db',
                                                border: 'none',
                                                color: 'white',
                                                padding: '10px',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = '#2980b9';
                                                e.target.style.transform = 'translateY(-2px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = '#3498db';
                                                e.target.style.transform = 'translateY(0)';
                                            }}>
                                                📥 Télécharger
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Statistiques des ressources */}
                        <div style={{
                            background: 'white',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                📊 Utilisation des ressources
                            </h3>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                                gap: '20px'
                            }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px', color: '#3498db' }}>📕</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2c3e50', marginBottom: '5px' }}>3</div>
                                    <div style={{ color: '#7f8c8d' }}>Documents PDF</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px', color: '#2ecc71' }}>📥</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2c3e50', marginBottom: '5px' }}>144</div>
                                    <div style={{ color: '#7f8c8d' }}>Téléchargements</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px', color: '#f39c12' }}>💾</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2c3e50', marginBottom: '5px' }}>134 MB</div>
                                    <div style={{ color: '#7f8c8d' }}>Stockage utilisé</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px', color: '#9b59b6' }}>📅</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2c3e50', marginBottom: '5px' }}>7</div>
                                    <div style={{ color: '#7f8c8d' }}>Jours d'activité</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <div>
                                <h2 style={{ color: '#2c3e50', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    💬 Messages SDSI
                                </h2>
                                <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                                    {messagesData.filter(m => !m.read).length} non-lus • Communiquez avec vos professeurs
                                </p>
                            </div>
                            <button style={{
                                background: '#3498db',
                                border: 'none',
                                color: 'white',
                                padding: '10px 20px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#2980b9';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = '#3498db';
                                e.target.style.transform = 'translateY(0)';
                            }}>
                                ✉️ Nouveau message
                            </button>
                        </div>

                        {/* Liste des messages */}
                        <div style={{ 
                            background: 'white',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                            marginBottom: '30px'
                        }}>
                            {messagesData.map(message => (
                                <div key={message.id} style={{
                                    padding: '25px',
                                    borderBottom: '1px solid #eaeaea',
                                    background: message.read ? 'white' : '#f0f8ff',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = message.read ? '#f8f9fa' : '#e8f4fc';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = message.read ? 'white' : '#f0f8ff';
                                }}
                                onClick={() => {
                                    // Logique pour ouvrir le message
                                    console.log('Ouvrir message:', message.id);
                                }}>
                                    <div style={{ display: 'flex', gap: '20px' }}>
                                        {/* Avatar de l'expéditeur */}
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '50%',
                                            background: message.from === 'Dr. Martin' ? '#3498db' : 
                                                      message.from === 'Prof. Dubois' ? '#2ecc71' : 
                                                      message.from === 'Dr. Sanchez' ? '#9b59b6' : '#f39c12',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.2rem',
                                            color: 'white',
                                            flexShrink: 0
                                        }}>
                                            {message.from.charAt(0)}
                                        </div>
                                        
                                        {/* Contenu du message */}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                                <div>
                                                    <h4 style={{ 
                                                        color: '#2c3e50', 
                                                        margin: '0 0 5px 0',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '10px'
                                                    }}>
                                                        {message.subject}
                                                        {!message.read && (
                                                            <span style={{
                                                                background: '#e74c3c',
                                                                color: 'white',
                                                                padding: '2px 8px',
                                                                borderRadius: '10px',
                                                                fontSize: '0.7rem',
                                                                fontWeight: '600'
                                                            }}>
                                                                Nouveau
                                                            </span>
                                                        )}
                                                    </h4>
                                                    <div style={{ 
                                                        display: 'flex', 
                                                        alignItems: 'center', 
                                                        gap: '10px',
                                                        fontSize: '0.9rem'
                                                    }}>
                                                        <span style={{ color: '#7f8c8d', fontWeight: '600' }}>{message.from}</span>
                                                        <span style={{ 
                                                            background: message.course === 'SDSI-501' ? '#3498db20' : 
                                                                      message.course === 'SDSI-502' ? '#2ecc7120' : 
                                                                      message.course === 'SDSI-503' ? '#9b59b620' : '#f39c1220',
                                                            color: message.course === 'SDSI-501' ? '#3498db' : 
                                                                   message.course === 'SDSI-502' ? '#2ecc71' : 
                                                                   message.course === 'SDSI-503' ? '#9b59b6' : '#f39c12',
                                                            padding: '2px 8px',
                                                            borderRadius: '10px',
                                                            fontSize: '0.75rem',
                                                            fontWeight: '600'
                                                        }}>
                                                            {message.course}
                                                        </span>
                                                    </div>
                                                </div>
                                                <span style={{ 
                                                    color: '#7f8c8d', 
                                                    fontSize: '0.85rem',
                                                    flexShrink: 0
                                                }}>
                                                    {message.date}
                                                </span>
                                            </div>
                                            <p style={{ 
                                                color: '#5d6d7e', 
                                                margin: '0',
                                                lineHeight: '1.5',
                                                fontSize: '0.95rem'
                                            }}>
                                                {message.preview}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Actions rapides */}
                        <div style={{
                            background: 'white',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🚀 Actions rapides
                            </h3>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                                gap: '20px'
                            }}>
                                <button style={{
                                    background: '#f8f9fa',
                                    border: '1px solid #eaeaea',
                                    color: '#2c3e50',
                                    padding: '20px',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.95rem',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#eef2f7';
                                    e.target.style.borderColor = '#d0d7e0';
                                    e.target.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f8f9fa';
                                    e.target.style.borderColor = '#eaeaea';
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    <span style={{ fontSize: '2rem' }}>✉️</span>
                                    <span>Contacter Dr. Martin</span>
                                </button>
                                <button style={{
                                    background: '#f8f9fa',
                                    border: '1px solid #eaeaea',
                                    color: '#2c3e50',
                                    padding: '20px',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.95rem',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#eef2f7';
                                    e.target.style.borderColor = '#d0d7e0';
                                    e.target.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f8f9fa';
                                    e.target.style.borderColor = '#eaeaea';
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    <span style={{ fontSize: '2rem' }}>📋</span>
                                    <span>Question projet SDSI</span>
                                </button>
                                <button style={{
                                    background: '#f8f9fa',
                                    border: '1px solid #eaeaea',
                                    color: '#2c3e50',
                                    padding: '20px',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.95rem',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#eef2f7';
                                    e.target.style.borderColor = '#d0d7e0';
                                    e.target.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f8f9fa';
                                    e.target.style.borderColor = '#eaeaea';
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    <span style={{ fontSize: '2rem' }}>❓</span>
                                    <span>Support technique</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Sidebar */}
            <aside style={sidebarStyles}>
                <button 
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    style={{
                        position: 'absolute',
                        left: '10px',
                        top: '20px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        transition: 'all 0.3s ease'
                    }}
                    title={sidebarOpen ? "Fermer la sidebar" : "Ouvrir la sidebar"}
                >
                    {sidebarOpen ? '◀' : '▶'}
                </button>

                <h3 style={{ 
                    marginBottom: '20px', 
                    fontSize: sidebarOpen ? '1.5rem' : '0',
                    opacity: sidebarOpen ? 1 : 0,
                    transition: 'font-size 0.3s ease, opacity 0.3s ease',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden'
                }}>
                    👤 Mon profil SDSI
                </h3>
                
                <div style={{ 
                    textAlign: 'center', 
                    marginBottom: '30px',
                    opacity: sidebarOpen ? 1 : 0,
                    transition: 'opacity 0.3s ease'
                }}>
                    <div style={{
                        width: sidebarOpen ? '80px' : '50px',
                        height: sidebarOpen ? '80px' : '50px',
                        borderRadius: '50%',
                        background: '#3498db',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: sidebarOpen ? '2.5em' : '1.8em',
                        margin: '0 auto 15px',
                        transition: 'all 0.3s ease'
                    }}>
                        {profile.avatar}
                    </div>
                    <h4 style={{ 
                        margin: '10px 0', 
                        fontSize: sidebarOpen ? '1.2rem' : '0',
                        opacity: sidebarOpen ? 1 : 0,
                        transition: 'all 0.3s ease'
                    }}>
                        {profile.name}
                    </h4>
                    <p style={{ 
                        margin: '5px 0', 
                        fontSize: sidebarOpen ? '0.9rem' : '0',
                        opacity: sidebarOpen ? 0.9 : 0,
                        transition: 'all 0.3s ease'
                    }}>
                        {profile.program}
                    </p>
                    <p style={{ 
                        margin: '5px 0', 
                        fontSize: sidebarOpen ? '0.9rem' : '0',
                        opacity: sidebarOpen ? 0.9 : 0,
                        transition: 'all 0.3s ease'
                    }}>
                        {profile.year}
                    </p>
                    <div style={{ 
                        marginTop: '15px',
                        padding: '10px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        opacity: sidebarOpen ? 1 : 0,
                        transition: 'opacity 0.3s ease'
                    }}>
                        <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>Moyenne: <strong>{profile.gpa}/20</strong></p>
                        <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>Crédits: <strong>{profile.creditsCompleted}/60</strong></p>
                    </div>
                </div>

                {/* Menu latéral */}
                <div style={{ 
                    opacity: sidebarOpen ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    marginTop: '30px'
                }}>
                    <h4 style={{ 
                        color: 'rgba(255, 255, 255, 0.8)', 
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '15px'
                    }}>
                        Menu rapide
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { icon: '📋', label: 'Feuille d\'émargement', color: '#3498db' },
                            { icon: '📊', label: 'Statistiques', color: '#2ecc71' },
                            { icon: '🎓', label: 'Certifications', color: '#9b59b6' },
                            { icon: '⚙️', label: 'Paramètres', color: '#f39c12' }
                        ].map((item, index) => (
                            <button key={index} style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: 'none',
                                color: 'white',
                                padding: '12px 15px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                textAlign: 'left',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                                e.target.style.transform = 'translateX(5px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.target.style.transform = 'translateX(0)';
                            }}>
                                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default UserDashboard;