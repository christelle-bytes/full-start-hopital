<script setup>
import { ref, onMounted, computed } from 'vue';
import Swal from 'sweetalert2';

const allLogs = ref([]);
const searchQuery = ref("");
const roleFilter = ref("all");

// --- CHARGEMENT DES DONNÉES ---
const loadLogs = () => {
    // Utilisation de la clé unique "logs" synchronisée avec tous les modules
    const stored = localStorage.getItem("logs"); 
    if (stored) {
        // Pas de .reverse() car on utilise .unshift() lors de l'ajout (addLog)
        allLogs.value = JSON.parse(stored);
    }
};

onMounted(() => {
    loadLogs();
});

// --- FILTRAGE DYNAMIQUE ---
const filteredLogs = computed(() => {
    let result = allLogs.value;

    // Filtre par rôle
    if (roleFilter.value !== 'all') {
        result = result.filter(log => log.role === roleFilter.value);
    }

    // Filtre par recherche (Nom de l'auteur ou Détails de l'action)
    if (searchQuery.value.trim() !== '') {
        const q = searchQuery.value.toLowerCase();
        result = result.filter(log => 
            log.adminName.toLowerCase().includes(q) || 
            log.details.toLowerCase().includes(q) ||
            log.action.toLowerCase().includes(q)
        );
    }

    return result;
});

// --- ACTIONS ---
const clearLogs = async () => {
    const result = await Swal.fire({
        title: 'Effacer l\'historique ?',
        text: "Cette action supprimera définitivement tous les logs d'audit.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        confirmButtonText: 'Oui, tout effacer',
        cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
        localStorage.removeItem("logs");
        allLogs.value = [];
        Swal.fire('Nettoyé', 'Le journal d\'audit est vide.', 'success');
    }
};

// Fonction pour obtenir la couleur du badge selon l'action
const getActionColor = (action) => {
    if (action === 'SUPPRESSION') return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    if (action === 'CRÉATION') return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    if (action === 'MODIFICATION') return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    return 'bg-slate-700 text-slate-300 border-slate-600';
};
</script>

<template>
  <div class="p-8 bg-slate-50 min-h-screen text-slate-800">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-end mb-10">
        <div>
          <h1 class="text-4xl font-bold text-slate-900 tracking-tight" style="font-family: 'Playfair Display', serif;">
            Journal d'Audit
          </h1>
          <div class="h-1.5 w-16 bg-rose-500 mt-3 rounded-full"></div>
          <p class="text-slate-400 text-sm mt-4 font-medium italic">Traçabilité complète des actions administrateur</p>
        </div>
        <button @click="clearLogs" class="group flex items-center gap-2 px-4 py-2 text-[10px] font-black text-rose-500 hover:bg-rose-50 rounded-xl transition-all border border-rose-100 uppercase tracking-[0.2em]">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          Effacer l'historique
        </button>
      </div>

      <!-- Table Container -->
      <div class="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)]">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/50 border-b border-slate-100">
              <th class="p-6 text-[10px] uppercase font-black text-slate-400 tracking-[0.15em]">Date & Heure</th>
              <th class="p-6 text-[10px] uppercase font-black text-slate-400 tracking-[0.15em]">Administrateur</th>
              <th class="p-6 text-[10px] uppercase font-black text-slate-400 tracking-[0.15em]">Action</th>
              <th class="p-6 text-[10px] uppercase font-black text-slate-400 tracking-[0.15em]">Détails de l'événement</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="log in allLogs" :key="log.id" class="hover:bg-blue-50/30 transition-colors group">
              <!-- Horodatage -->
              <td class="p-6">
                <div class="flex flex-col">
                  <span class="text-sm font-bold text-slate-700">{{ log.date.split(' ')[0] }}</span>
                  <span class="text-[11px] text-slate-400 font-medium">{{ log.date.split(' ')[1] }}</span>
                </div>
              </td>

              <!-- Utilisateur -->
              <td class="p-6">
                <div class="flex items-center gap-3">
                  <div class="h-8 w-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-black group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {{ log.adminName.charAt(0) }}
                  </div>
                  <div>
                    <p class="text-sm font-bold text-slate-800">{{ log.adminName || 'Inconnu' }}</p>
                    <p class="text-[9px] text-blue-500 font-black uppercase tracking-widest">{{ log.role }}</p>
                  </div>
                </div>
              </td>

              <!-- Badge Action -->
              <td class="p-6">
                <span :class="{
                    'bg-rose-50 text-rose-600 border-rose-100': log.action === 'SUPPRESSION',
                    'bg-blue-50 text-blue-600 border-blue-100': log.action === 'MODIFICATION',
                    'bg-emerald-50 text-emerald-600 border-emerald-100': log.action === 'CRÉATION'
                }" class="px-3 py-1.5 rounded-lg text-[9px] font-black border uppercase tracking-widest inline-block">
                    {{ log.action }}
                </span>
              </td>

              <!-- Détails -->
              <td class="p-6">
                <p class="text-sm text-slate-500 font-medium leading-relaxed group-hover:text-slate-900 transition-colors">
                  {{ log.details }}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
        
        <!-- Empty State -->
        <div v-if="allLogs.length === 0" class="p-32 text-center">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-full mb-6 text-slate-200">
             <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
          </div>
          <p class="text-slate-400 font-bold tracking-tight text-lg">Aucun log enregistré</p>
          <p class="text-slate-300 text-sm italic">Les activités de gestion apparaîtront ici.</p>
        </div>
      </div>
    </div>
  </div>
</template>




