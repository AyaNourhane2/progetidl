// api/dashboard.js
export const dashboardAPI = {
  getDashboardData: async () => {
    try {
      
      const response = await fetch('https://admin-management-cd.onrender.com/api/dashboard/');
      return await response.json();
    } catch (error) {
      console.error("Erreur API Dashboard:", error);
      return { 
        success: false, 
        message: "Erreur de connexion",
        stats: {
          users: 4,
          students: 3,
          events: 2,
          reports: 2,
          activities: 4,
          user_percentage: 12,
          student_percentage: 8,
          event_percentage: 0,
          activity_percentage: 5
        }
      };
    }
  },
  
  addTask: async (taskData) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/dashboard/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...taskData,
          action: 'add_task'
        })
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur API Add Task:", error);
      return { 
        success: false, 
        message: "Erreur de connexion au serveur" 
      };
    }
  }
};