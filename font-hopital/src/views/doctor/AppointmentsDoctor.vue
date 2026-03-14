<script setup>
import { ref, onMounted, computed } from "vue";
import { getPatients } from "@/services/PatientServices";
import Swal from 'sweetalert2';

// --- ÉTAT ---
const allRDVs = ref([]);
const patients = ref([]);
const currentUser = ref(null);
const searchQuery = ref("");

onMounted(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) currentUser.value = user;
    refreshData();
});

function refreshData() {
    patients.value = getPatients();
    const stored = localStorage.getItem("rendez_vous");
    allRDVs.value = stored ? JSON.parse(stored) : [];
}

// --- SYSTÈME DE LOGS UNIFIÉ (Correction Clé & Propriétés) ---
function addLog(typeAction, description) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentUser.value?.name || "Médecin", // Correspond au template Admin
    role: currentUser.value?.role || "doctor",
    action: typeAction,
    details: description,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));
}

// --- RECHERCHE & FILTRAGE ---
const mesConsultations = computed(() => {
    if (!currentUser.value) return [];
    const q = searchQuery.value.toLowerCase().trim();
    
    return allRDVs.value
        .filter(rdv => String(rdv.doctorId) === String(currentUser.value.id))
        .filter(rdv => getPatientName(rdv.patientId).toLowerCase().includes(q))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
});

// --- ACTIONS MÉDECIN ---

async function reporterRDV(rdv) {
    const patientName = getPatientName(rdv.patientId);
    const { value: newDate } = await Swal.fire({
        title: 'Reporter le rendez-vous',
        html: `<p class="text-sm mb-2 text-slate-500">Patient: ${patientName}</p>`,
        input: 'text',
        didOpen: () => {
            const input = Swal.getInput();
            input.type = 'datetime-local';
            input.value = rdv.date;
        },
        showCancelButton: true,
        confirmButtonText: 'Valider le report',
    });

    if (newDate) {
        allRDVs.value = allRDVs.value.map(r => 
            String(r.id) === String(rdv.id) ? { ...r, date: newDate, status: 'En attente' } : r
        );
        save();
        
        // LOG DU REPORT
        addLog("MODIFICATION", `Le Dr. ${currentUser.value.name} a reporté le RDV de ${patientName} au ${new Date(newDate).toLocaleString()}.`);
        
        Swal.fire('Mis à jour', 'Le rendez-vous a été déplacé.', 'success');
    }
}

function mettreAJourStatut(rdvId, nouveauStatut) {
    const rdvConcerne = allRDVs.value.find(r => String(r.id) === String(rdvId));
    if (!rdvConcerne) return;

    const nomPatient = getPatientName(rdvConcerne.patientId);

    if (nouveauStatut === 'Transféré') {
        // 1. Log pour l'admin (Utilise la nouvelle fonction addLog)
        addLog("SUPPRESSION", `Le Dr. ${currentUser.value.name} a transféré le patient ${nomPatient}. Le RDV a été supprimé de l'agenda.`);
        
        // 2. Supprimer le RDV (Le transfert libère l'agenda du médecin)
        allRDVs.value = allRDVs.value.filter(r => String(r.id) !== String(rdvId));
        
        Swal.fire({
            title: "Patient Transféré",
            text: "Le rendez-vous a été retiré de votre liste.",
            icon: "info",
            timer: 2000
        });
    } else {
        // Simple mise à jour (Confirmé/Arrivé)
        allRDVs.value = allRDVs.value.map(r => 
            String(r.id) === String(rdvId) ? { ...r, status: nouveauStatut } : r
        );
        addLog("MODIFICATION", `Le Dr. ${currentUser.value.name} a marqué le RDV de ${nomPatient} comme "${nouveauStatut}".`);
    }

    save();
}

function save() {
    localStorage.setItem("rendez_vous", JSON.stringify(allRDVs.value));
    refreshData();
}

const getPatientName = (id) => {
    const p = patients.value.find(p => String(p.id) === String(id));
    return p ? `${p.firstName} ${p.lastName}` : "Inconnu";
};
</script>



<template>
  <div class="p-6 bg-slate-50 min-h-screen font-sans">
    <div class="max-w-5xl mx-auto">
      
      <!-- HEADER AVEC BARRE DE RECHERCHE -->
      <header class="mb-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h1 class="text-2xl font-black text-slate-800 tracking-tight">🩺 Mon Agenda</h1>
          <p class="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Dr. {{ currentUser?.name }}</p>
        </div>

        <div class="relative w-full md:w-80">
          <span class="absolute left-3 top-3 text-slate-400">🔍</span>
          <input v-model="searchQuery" type="text" placeholder="Rechercher un patient..." 
                 class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none ring-1 ring-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition"/>
        </div>
      </header>

      <!-- LISTE DES CONSULTATIONS -->
      <div class="grid grid-cols-1 gap-4">
        <div v-for="rdv in mesConsultations" :key="rdv.id" 
             class="bg-white rounded-3xl p-5 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition shadow-sm">
          
          <div class="flex items-center gap-6 w-full">
            <!-- Horloge -->
            <div class="flex flex-col items-center justify-center min-w-[80px] h-[80px] bg-slate-900 text-white rounded-2xl shadow-lg">
              <span class="text-xl font-black">{{ new Date(rdv.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}</span>
              <span class="text-[10px] font-bold uppercase opacity-60">{{ new Date(rdv.date).toLocaleDateString([], {day:'2-digit', month:'short'}) }}</span>
            </div>

            <div>
              <h3 class="text-lg font-black text-slate-800">{{ getPatientName(rdv.patientId) }}</h3>
              <div class="flex items-center gap-2 mt-1">
                  <span :class="['px-2 py-0.5 rounded text-[10px] font-bold uppercase border', 
                    rdv.status === 'Confirmé' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100']">
                      {{ rdv.status }}
                  </span>
              </div>
            </div>
          </div>

          <!-- ACTIONS -->
          <div class="flex items-center gap-2 w-full md:w-auto">
            <button @click="mettreAJourStatut(rdv.id, 'Confirmé')"
                    :class="rdv.status === 'Confirmé' ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-slate-100 text-slate-400'"
                    class="flex-1 md:flex-none px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-transparent">
              Confirmer
            </button>

            <!-- BOUTON REPORTER -->
            <button @click="reporterRDV(rdv)"
                    class="flex-1 md:flex-none px-6 py-3 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all">
              Reporter
            </button>

            <button @click="mettreAJourStatut(rdv.id, 'Transféré')"
                    :class="rdv.status === 'Transféré' ? 'bg-blue-500 text-white shadow-blue-100' : 'bg-slate-100 text-slate-400'"
                    class="flex-1 md:flex-none px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-transparent">
              Transférer
            </button>
          </div>
        </div>

        <!-- Aucun RDV -->
        <div v-if="mesConsultations.length === 0" class="p-20 text-center text-slate-300 italic bg-white rounded-3xl border border-dashed border-slate-200">
           Pas de rendez-vous trouvé.
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped></style>