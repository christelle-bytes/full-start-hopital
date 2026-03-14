<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/store/auth'

const { login } = useAuth()
const router = useRouter()

const username = ref('')
const password = ref('')
const errorMsg = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  errorMsg.value = ""
  isLoading.value = true
  
  try {
    const result = await login(username.value, password.value)
    
    if (result.success) {
      const role = result.user.role
      
      const roleRoutes = {
        admin: 'AdminDashboard',
        doctor: 'DoctorDashboard',
        receptionist: 'ReceptionDashboard'
      }

      router.push({ name: roleRoutes[role] })
    }
  } catch (error) {
    errorMsg.value = error.message || 'Identifiants incorrects'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-10">
      <div class="text-center mb-10">
        <div class="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span class="text-white text-3xl">🏥</span>
        </div>
        <h1 class="text-3xl font-extrabold text-slate-800">Portail Médical</h1>
        <p class="text-slate-500 mt-2">Accédez à votre espace professionnel</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div v-if="errorMsg" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center border border-red-100">
          {{ errorMsg }}
        </div>

        <div>
          <label class="block text-sm font-bold text-slate-700 mb-2">Identifiant</label>
          <input 
            v-model="username"
            type="text" 
            class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
            placeholder="Nom d'utilisateur"
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-slate-700 mb-2">Mot de passe</label>
          <input 
            v-model="password"
            type="password" 
            class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
            placeholder="••••••••"
          />
        </div>

        <button 
          type="submit" 
          :disabled="isLoading"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-blue-200 shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isLoading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>

      <p class="text-center text-xs text-slate-400 mt-8 italic">
        Contactez l'administrateur si vous avez perdu vos accès.
      </p>
    </div>
  </div>
</template>
