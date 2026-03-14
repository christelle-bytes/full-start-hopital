<script setup>
import { ref, computed, onMounted } from 'vue';

// 1. Récupération des données brutes
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
const allPatients = ref([]);

const loadPatients = () => {
  const data = localStorage.getItem("patients");
  if (data) {
    allPatients.value = JSON.parse(data);
  }
};

onMounted(() => {
  loadPatients();
});

// 2. Filtrage des patients assignés au médecin connecté
const myPatients = computed(() => {
  if (!currentUser.id) return [];
  return allPatients.value.filter(p => String(p.doctorId) === String(currentUser.id));
});

// 3. Calcul des statistiques dynamiques pour les cartes
const stats = computed(() => {
  return {
    totalRDV: myPatients.value.length,
    enAttente: myPatients.value.filter(p => p.status === 'En attente' || p.status === 'Consultation').length,
    termines: myPatients.value.filter(p => p.status === 'Arrivé' || p.status === 'Confirmé' || p.status === 'Discharged').length,
    urgents: myPatients.value.filter(p => p.status === 'Urgent' || p.status === 'Hospitalisation').length
  };
});

// 4. Trier le planning (par date de création ou date de rendez-vous)
const sortedPlanning = computed(() => {
  return [...myPatients.value].sort((a, b) => {
    // On trie par date de création (la plus récente en premier)
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
});

// 5. Déterminer le prochain patient (le premier de la liste triée)
const nextPatient = computed(() => {
  return sortedPlanning.value.length > 0 ? sortedPlanning.value[0] : null;
});

// Formatage d'heure simple pour la simulation
const formatTime = (dateStr) => {
  if(!dateStr) return "09:00";
  return new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
};
</script>

<template>
  <div class="md:p-10 w-full max-w-7xl mx-auto pt-6 space-y-8">
    
    <!-- HEADER DYNAMIQUE -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="md:text-4xl text-3xl font-bold tracking-tight text-slate-900 mb-2">
          Bonjour Dr. {{ currentUser?.name || currentUser?.username }}
        </h1>
        <p class="text-slate-500 font-medium">
          Voici le résumé de votre journée
        </p>
      </div>

      <div class="flex items-center gap-3">
        <button class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-200 hover:-translate-y-0.5 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Nouvelle consultation
        </button>
      </div>
    </div>

    <!-- CARTES DE STATS DYNAMIQUES -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium mb-1">Mes Patients</h3>
        <p class="text-3xl font-bold text-slate-900">{{ stats.totalRDV }}</p>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium mb-1">En attente</h3>
        <p class="text-3xl font-bold text-slate-900">{{ stats.enAttente }}</p>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium mb-1">Terminées</h3>
        <p class="text-3xl font-bold text-slate-900">{{ stats.termines }}</p>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div class="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 class="text-slate-500 text-sm font-medium mb-1">Urgences / Hosp.</h3>
        <p class="text-3xl font-bold text-rose-600">{{ stats.urgents }}</p>
      </div>
    </div>

    <!-- PLANNING ET PROCHAIN PATIENT -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- LISTE DES PATIENTS DU MÉDECIN -->
      <div class="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 class="text-lg font-bold text-slate-800 mb-6">Planning de mes consultations</h3>

        <div class="space-y-4">
          <div v-if="sortedPlanning.length === 0" class="text-center py-10 text-slate-400 italic">
            Aucun patient ne vous est assigné aujourd'hui.
          </div>
          
          <div v-for="patient in sortedPlanning" :key="patient.id"
            class="flex justify-between items-center p-4 rounded-xl bg-slate-50/50 border border-slate-100 hover:bg-slate-50 transition-colors"
          >
            <div>
              <p class="font-semibold text-slate-700">
                {{ formatTime(patient.createdAt) }} - {{ patient.firstName }} {{ patient.lastName }}
              </p>
              <div class="flex gap-2 items-center">
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-wide">{{ patient.status }}</p>
                <span class="text-[10px] bg-slate-200 px-1.5 rounded font-bold">{{ patient.bloodGroup }}</span>
              </div>
            </div>
            <button class="text-blue-600 text-sm font-bold hover:underline">
              Ouvrir dossier
            </button>
          </div>
        </div>
      </div>

      <!-- FOCUS SUR LE PROCHAIN PATIENT -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
        <h3 class="text-lg font-bold text-slate-800 mb-4">Prochain patient</h3>

        <div v-if="nextPatient" class="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 mb-4">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-md">
              Aujourd'hui
            </span>
          </div>
          <p class="text-xl font-bold text-slate-900">{{ nextPatient.firstName }} {{ nextPatient.lastName }}</p>
          <p class="text-sm text-slate-500 mt-1 italic">Âge : {{ nextPatient.age }} ans</p>
          
          <div v-if="nextPatient.bloodGroup" class="inline-flex items-center gap-1.5 mt-4 px-3 py-1 rounded-lg bg-rose-50 text-rose-600 text-xs font-black">
            <span class="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></span>
            GROUPE : {{ nextPatient.bloodGroup }}
          </div>
        </div>
        
        <div v-else class="text-center py-6 text-slate-400 italic text-sm">
          Aucun patient en attente.
        </div>

        <button :disabled="!nextPatient"
          class="mt-auto bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-all"
        >
          Démarrer consultation
        </button>
      </div>
    </div>

    <!-- RÉCAPITULATIF D'ACTIVITÉ -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-6 border-b border-slate-50">
        <h3 class="text-lg font-bold text-slate-800">Activité médicale récente</h3>
      </div>

      <div class="divide-y divide-slate-50">
        <div v-for="patient in sortedPlanning.slice(0, 3)" :key="'act-'+patient.id" class="p-5 flex justify-between items-center hover:bg-slate-50/50 transition-colors">
          <div class="flex items-center gap-4">
            <div :class="['w-2.5 h-2.5 rounded-full', patient.status === 'Urgent' ? 'bg-red-500' : 'bg-emerald-500']"></div>
            <div>
              <p class="font-bold text-slate-700">{{ patient.firstName }} {{ patient.lastName }}</p>
              <p class="text-xs text-slate-400">Type : <span class="text-slate-600 font-medium">{{ patient.status }}</span></p>
            </div>
          </div>
          <span class="text-[10px] font-black text-slate-300 uppercase tracking-widest">Enregistré</span>
        </div>
      </div>
    </div>
  </div>
</template>



<style scoped></style>
