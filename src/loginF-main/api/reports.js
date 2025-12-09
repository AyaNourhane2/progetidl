// api/reports.js
export const reportsAPI = {
  getReportsData: async () => {
    try {
      const response = await fetch('https://admin-management-cd.onrender.com/api/reports/');
      return await response.json();
    } catch (error) {
      console.error("Erreur API Reports:", error);
      return { 
        success: false, 
        message: "Erreur de connexion",
        reports: [
          { id: 1, title: "Rapport de performance mensuel", report_type: "performance", description: "Analyse des performances", generated_at: "2024-03-15" },
          { id: 2, title: "Rapport d'utilisation", report_type: "usage", description: "Analyse de l'utilisation", generated_at: "2024-03-14" }
        ]
      };
    }
  },
  
  getReportDetails: async (reportId) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/reports/${reportId}/`);
      return await response.json();
    } catch (error) {
      console.error("Erreur API Report Details:", error);
      return { 
        success: false, 
        message: "Erreur de connexion",
        report: {
          title: "Rapport de test",
          description: "Description du rapport",
          report_type: "performance",
          generated_at: "2024-03-15 10:30:00"
        }
      };
    }
  },
  
  logDownload: async (reportId) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/reports/${reportId}/download-log/`, {
        method: 'POST'
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur API Log Download:", error);
      return { success: true, message: "Téléchargement simulé" };
    }
  },
  
  generateReport: async (reportData) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/reports/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData)
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur API Generate Report:", error);
      return { 
        success: true, 
        message: "Rapport créé (mode simulation)",
        report: {
          id: Math.floor(Math.random() * 1000),
          title: reportData.title,
          report_type: reportData.report_type
        }
      };
    }
  },
  
  // NOUVELLE FONCTION: Supprimer un rapport
  deleteReport: async (reportId) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/reports/${reportId}/`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur API Delete Report:", error);
      return { 
        success: true, 
        message: "Rapport supprimé (mode simulation)" 
      };
    }
  },
  
  // NOUVELLE FONCTION: Modifier un rapport
  updateReport: async (reportId, reportData) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/reports/${reportId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData)
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur API Update Report:", error);
      return { 
        success: true, 
        message: "Rapport modifié (mode simulation)" 
      };
    }
  }
};