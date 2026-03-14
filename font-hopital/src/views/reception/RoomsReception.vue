<script setup>
import { ref, onMounted, computed } from 'vue';
import { getPatients, modified } from "@/services/PatientServices";
import Swal from 'sweetalert2';

// --- ÉTAT ---
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
const patients = ref([]);
const rooms = ref([]);
const showModal = ref(false);
const selectedPatient = ref(null);
const selectedRoomId = ref("");

onMounted(() => {
    refreshData();
});

function refreshData() {
    patients.value = getPatients();
    const stored = localStorage.getItem("chambres");
    rooms.value = stored ? JSON.parse(stored) : [];
}

// --- FONCTION DE LOGGING UNIFIÉE ---
function addLog(typeAction, description) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentUser.name || currentUser.username || "Personnel",
    role: currentUser.role || "receptionist",
    action: typeAction,
    details: description,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));
}

// --- LOGIQUE CALCULÉE ---
const patientsEnAttente = computed(() => {
    return patients.value.filter(p => 
        (p.status === "Hospitalisation") && (!p.roomId || p.roomId === "")
    );
});

const availableRooms = computed(() => {
    return rooms.value.filter(r => Number(r.disponible) > 0);
});

// --- ACTIONS ---
function ouvrirAssignation(p) {
    selectedPatient.value = { ...p };
    selectedRoomId.value = ""; 
    showModal.value = true;
}

async function confirmerAssignation() {
    if (!selectedRoomId.value) {
        Swal.fire('Erreur', 'Veuillez sélectionner une chambre', 'error');
        return;
    }

    // 1. Mise à jour du patient
    const patientMisAJour = { 
        ...selectedPatient.value, 
        roomId: Number(selectedRoomId.value) 
    };
    modified(patientMisAJour);

    // 2. Mise à jour de la capacité et du statut de la chambre
    const latestRooms = JSON.parse(localStorage.getItem("chambres")) || [];
    let roomNumber = "";
    
    const updatedRooms = latestRooms.map(room => {
        if (Number(room.id) === Number(selectedRoomId.value)) {
            roomNumber = room.number;
            const newDispo = Number(room.disponible) - 1;
            return { 
                ...room, 
                disponible: newDispo,
                // Si 0 lit, le statut devient "Complet" (plus parlant que Indisponible)
                status: newDispo === 0 ? "Complet" : "Disponible"
            };
        }
        return room;
    });

    localStorage.setItem("chambres", JSON.stringify(updatedRooms));

    // 3. ENREGISTREMENT DU LOG
    const patientName = `${selectedPatient.value.firstName} ${selectedPatient.value.lastName}`;
    addLog("LIT", `Le patient ${patientName} a été affecté à la Chambre ${roomNumber} par ${currentUser.role}.`);

    // 4. UI Feedback
    showModal.value = false;
    refreshData(); 
    
    Swal.fire({
        icon: 'success',
        title: 'Lit assigné !',
        text: `Le patient est en chambre ${roomNumber}`,
        timer: 1800,
        showConfirmButton: false
    });
}

const getUsagePercentage = (dispo, capacity) => {
    const used = Number(capacity) - Number(dispo);
    return (used / Number(capacity)) * 100;
};
</script>


<template>
<div class="p-8 bg-slate-50 min-h-screen font-sans">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <!-- COLONNE GAUCHE : LISTE DES PATIENTS À ASSIGNER -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-fit">
            <div class="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span class="p-2 bg-blue-100 text-blue-600 rounded-lg text-sm">🚀</span>
                    Assignation des Lits
                </h2>
                <span class="bg-blue-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {{ patientsEnAttente.length }} en attente
                </span>
            </div>

            <div class="divide-y divide-slate-100 overflow-y-auto max-h-[600px]">
                <div v-for="p in patientsEnAttente" :key="p.id" class="p-5 flex justify-between items-center hover:bg-blue-50/30 transition group">
                    <div>
                        <p class="font-bold text-slate-700 text-lg group-hover:text-blue-700 transition-colors">{{ p.firstName }} {{ p.lastName }}</p>
                        <div class="flex gap-2 mt-1">
                            <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black uppercase bg-orange-100 text-orange-700 border border-orange-200">
                                {{ p.status }}
                            </span>
                            <span class="text-xs text-slate-400 font-medium">Tél: {{ p.phone }}</span>
                        </div>
                    </div>
                    <button @click="ouvrirAssignation(p)" class="group flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-all shadow-md active:scale-95">
                        Assigner
                        <span class="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>

                <!-- État vide -->
                <div v-if="patientsEnAttente.length === 0" class="p-20 text-center">
                    <div class="text-4xl mb-4 text-slate-200">✨</div>
                    <p class="text-slate-400 font-medium italic">Tous les patients hospitalisés ont un lit.</p>
                </div>
            </div>
        </div>

        <!-- COLONNE DROITE : ÉTAT DES CHAMBRES -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-fit">
            <div class="p-5 border-b border-slate-100 bg-slate-50/50">
                <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span class="p-2 bg-emerald-100 text-emerald-600 rounded-lg text-sm">🛏️</span>
                    État des Chambres
                </h2>
            </div>
            <div class="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div v-for="r in rooms" :key="r.id" 
                     :class="[Number(r.disponible) === 0 ? 'opacity-75 bg-slate-100' : 'bg-slate-50 border-slate-100']"
                     class="p-4 rounded-xl border transition-all duration-300 hover:shadow-md">
                    <div class="flex justify-between items-start mb-2">
                        <span class="font-black text-slate-700">Ch. {{ r.number }}</span>
                        <span :class="Number(r.disponible) > 0 ? 'text-emerald-600' : 'text-rose-500'" class="text-[10px] font-black uppercase tracking-tighter">
                            {{ Number(r.disponible) > 0 ? 'Libre' : 'Complet' }}
                        </span>
                    </div>
                    <p class="text-[10px] font-bold text-slate-400 mb-3 uppercase">{{ r.departement || 'Médecine Générale' }}</p>
                    
                    <!-- Barre de progression Dynamique -->
                    <div class="flex items-center gap-3">
                        <div class="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                            <div class="h-full transition-all duration-700 ease-out" 
                                 :class="Number(r.disponible) === 0 ? 'bg-rose-500' : 'bg-emerald-500'"
                                 :style="{ width: (100 - (Number(r.disponible) / Number(r.capacity) * 100)) + '%' }"></div>
                        </div>
                        <span class="text-xs font-black text-slate-600">{{ Number(r.capacity) - Number(r.disponible) }}/{{ r.capacity }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL D'ASSIGNATION -->
    <div v-if="showModal" class="fixed inset-0 z-50 backdrop-blur-sm bg-slate-900/40 flex items-center justify-center p-4 animate-in fade-in duration-300">
        <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 transform transition-all scale-100 animate-in zoom-in-95">
            <div class="text-center mb-6">
                <div class="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl shadow-inner">
                    🏨
                </div>
                <h3 class="text-2xl font-black text-slate-800 tracking-tight">Assigner un lit</h3>
                <p class="text-slate-500 text-sm mt-1 font-medium italic">Patient: {{ selectedPatient?.firstName }} {{ selectedPatient?.lastName }}</p>
            </div>
            
            <div class="space-y-1 mb-6">
                <label class="text-[10px] font-black text-slate-400 uppercase ml-1">Choisir une chambre disponible</label>
                <select v-model="selectedRoomId" class="w-full bg-slate-50 border-none ring-1 ring-slate-200 rounded-xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600 transition shadow-sm cursor-pointer">
                    <option value="" disabled>Sélectionner une chambre...</option>
                    <option v-for="r in availableRooms" :key="r.id" :value="r.id">
                        Chambre {{ r.number }} ({{ r.disponible }} lits libres)
                    </option>
                </select>
                <p v-if="availableRooms.length === 0" class="text-rose-500 text-[10px] font-bold mt-2">⚠️ Aucune chambre disponible !</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <button @click="confirmerAssignation" 
                        :disabled="!selectedRoomId"
                        class="bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50">
                    Confirmer
                </button>
                <button @click="showModal = false" class="bg-slate-100 text-slate-600 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition-all">
                    Annuler
                </button>
            </div>
        </div>
    </div>
</div>
</template>




<style scoped></style>
