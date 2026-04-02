// src/services/authService.js
export const authService = {
  // Vérifier si l'utilisateur est connecté
  isAuthenticated: () => {
    const token = localStorage.getItem('auth_token');
    const expiresAt = localStorage.getItem('expires_at');
    
    if (!token || !expiresAt) {
      return false;
    }
    
    return new Date().getTime() < parseInt(expiresAt);
  },

  // Se connecter
  login: async (username, password) => {
    // En production, remplacer par un appel API réel
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'admin' && password === 'solar2024') {
          const token = 'fake-jwt-token-' + Math.random().toString(36).substr(2);
          const expiresAt = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 heures
          
          localStorage.setItem('auth_token', token);
          localStorage.setItem('expires_at', expiresAt.toString());
          localStorage.setItem('user', username);
          
          resolve({ success: true, token });
        } else {
          reject(new Error('Identifiants incorrects'));
        }
      }, 1000);
    });
  },

  // Se déconnecter
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('expires_at');
    localStorage.removeItem('user');
  },

  // Récupérer l'utilisateur courant
  getCurrentUser: () => {
    return localStorage.getItem('user');
  }
};