<script setup>
import { ref, computed, onMounted } from "vue"
import { getPatients } from "@/services/PatientServices" // Utilisons tes services !
import { userService } from "@/services/userServices"

const patients = ref([])
const users = ref([])

onMounted(async () => {
    // On utilise les services pour être sûr d'avoir les bonnes clés localStorage
    patients.value = getPatients()
    try {
        users.value = await userService.getAllUsers()
    } catch (error) {
        console.error('Erreur chargement utilisateurs:', error)
        users.value = []
    }
})

// --- STATS PATIENTS ---
const totalPatients = computed(() => patients.value.length)

const consultationCount = computed(() =>
    patients.value.filter(p => p.status === "Consultation").length
)

const hospitalCount = computed(() =>
    patients.value.filter(p => p.status === "Hospitalisation").length
)

const dischargedCount = computed(() =>
    patients.value.filter(p => p.status === "Discharged").length
)

// --- STATS DOCTEURS (CORRIGÉ) ---
// On filtre d'abord par rôle 'doctor', puis par statut
const allDoctors = computed(() => users.value.filter(u => u.role === 'doctor'))

const availableDoctors = computed(() =>
    allDoctors.value.filter(d => d.status === "Dispo").length
)

const unavailableDoctors = computed(() =>
    allDoctors.value.filter(d => d.status === "Ndispo" || d.status === "Occupé").length
)

// --- LISTE RÉCENTE ---
const recentPatients = computed(() =>
    [...patients.value]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
)

// --- UI HELPERS ---
const statusBadge = (status) => {
  const base = "border px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider "
  if (status === 'Consultation') return base + "bg-amber-50 text-amber-600 border-amber-100"
  if (status === 'Hopitalisation') return base + "bg-rose-50 text-rose-600 border-rose-100"
  return base + "bg-emerald-50 text-emerald-600 border-emerald-100"
}
const getDoctorName = (id) => {
  const doc = users.value.find(u => u.id === id)
  return doc ? doc.name : 'En attente'
}
</script>


<template>
  <div class="p-6 lg:p-10 w-full max-w-7xl mx-auto space-y-10 bg-slate-50/50 min-h-screen">
    
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 tracking-tight">Tableau de Bord Réception</h1>
        <p class="text-slate-500 mt-1 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Bienvenue. Voici l'état actuel de l'établissement.
        </p>
      </div>
      
      <div class="flex items-center gap-3">
        <button class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Exporter
        </button>
        <button class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Admission Patient
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div class="flex justify-between items-start mb-4">
          <div class="p-3 bg-blue-50 rounded-lg text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
        <h3 class="text-slate-500 text-sm font-medium">Total Patients</h3>
        <p class="text-3xl font-bold text-slate-900 mt-1">{{ totalPatients }}</p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div class="p-3 bg-amber-50 rounded-lg text-amber-600 w-fit mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium">Consultations</h3>
        <p class="text-3xl font-bold text-slate-900 mt-1">{{ consultationCount }}</p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div class="p-3 bg-rose-50 rounded-lg text-rose-600 w-fit mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium">Hospitalisés</h3>
        <p class="text-3xl font-bold text-slate-900 mt-1">{{ hospitalCount }}</p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div class="p-3 bg-emerald-50 rounded-lg text-emerald-600 w-fit mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium">Sortis</h3>
        <p class="text-3xl font-bold text-slate-900 mt-1">{{ dischargedCount }}</p>
      </div>

    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-100">
            <h3 class="text-lg font-bold text-slate-800">Patients Récents</h3>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left">
                <thead class="bg-slate-50">
                    <tr>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Patient</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Statut</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Docteur</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    <tr v-for="p in recentPatients" :key="p.id" class="hover:bg-slate-50 transition-colors">
                        <td class="px-6 py-4 font-semibold text-slate-700">{{ p.firstName }} {{ p.lastName }}</td>
                        <td class="px-6 py-4">
                            <span :class="statusBadge(p.status)">{{ p.status }}</span>
                        </td>
                        <td class="px-6 py-4 text-slate-500 text-sm">{{ getDoctorName(p.doctorId) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  </div>
</template>



<style scoped></style>
