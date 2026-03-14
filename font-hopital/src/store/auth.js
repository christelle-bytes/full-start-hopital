import { reactive, computed } from 'vue'
import { API_BASE_URL } from '@/config/api'

const AUTH_KEY = 'hospital_user'

const state = reactive({
  user: JSON.parse(localStorage.getItem(AUTH_KEY)) || null
})

export const useAuth = () => {
  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Identifiants incorrects');
      }

      state.user = data.user;
      localStorage.setItem(AUTH_KEY, JSON.stringify(data.user));
      
      return { success: true, user: data.user };
    } catch (error) {
      console.error('Erreur login:', error);
      throw error;
    }
  }

  const logout = () => {
    state.user = null;
    localStorage.removeItem(AUTH_KEY);
  }

  return {
    user: computed(() => state.user),
    isLoggedIn: computed(() => !!state.user),
    role: computed(() => state.user?.role), 
    login,
    logout
  }
}