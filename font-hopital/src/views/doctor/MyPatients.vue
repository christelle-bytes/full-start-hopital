<script setup>
import { ref, computed, onMounted } from "vue";
import Swal from 'sweetalert2';

// --- ÉTAT DES DONNÉES ---
const allPatients = ref([]);
const searchQuery = ref(""); 
const currentDoctor = JSON.parse(localStorage.getItem("currentUser") || "{}");
const editingId = ref(null);

// --- SYSTÈME DE LOGS UNIFIÉ ---
function addLog(action, details) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentDoctor.name || "Médecin",
    role: currentDoctor.role || "doctor",
    action: action,
    details: details,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));
}

// --- FILTRAGE : Patients du docteur + Recherche ---
const myPatients = computed(() => {
  const query = searchQuery.value.toLowerCase().trim();
  return allPatients.value.filter((p) => {
    const isMyPatient = String(p.doctorId) === String(currentDoctor.id);
    const matchesSearch = 
      p.firstName.toLowerCase().includes(query) ||
      p.lastName.toLowerCase().includes(query) ||
      (p.bloodGroup && p.bloodGroup.toLowerCase().includes(query));
    
    return isMyPatient && matchesSearch;
  });
});

// --- CHARGEMENT & SAUVEGARDE ---
const loadPatients = () => {
  const data = localStorage.getItem("patients");
  allPatients.value = data ? JSON.parse(data) : [];
};

const savePatients = () => {
  localStorage.setItem("patients", JSON.stringify(allPatients.value));
};

// --- FORMULAIRE (REFS) ---
const PatientName = ref('');
const PatientSurname = ref('');
const PatientAge = ref('');
const PatientGroup = ref('');
const PatientDate = ref('');
const PatientAreas = ref('');
const PatientNote = ref('');
const PatientMaladie = ref(''); 
const PatientSex = ref('');
const selectedNote = ref(null);
// --- ACTIONS MÉDECIN ---

const startEdit = (patient) => {
  editingId.value = patient.id;
  PatientName.value = patient.firstName;
  PatientSurname.value = patient.lastName;
  PatientAge.value = patient.age;
  PatientSex.value = patient.gender;
  PatientGroup.value = patient.bloodGroup;
  PatientAreas.value = patient.status;
  PatientNote.value = patient.doctorNote || '';
  PatientMaladie.value = patient.maladie || ''; 
  PatientDate.value = patient.createdAt || new Date().toISOString();
};
const isFormvalid = computed(() => {
  return PatientMaladie.value.trim() !== "" && PatientAreas.value.trim() !== "";
});
async function submitForm() {
  if (!editingId.value) return;

  const index = allPatients.value.findIndex(p => String(p.id) === String(editingId.value));
  
  if (index !== -1) {
    // Mise à jour de l'objet patient
    allPatients.value[index] = {
      ...allPatients.value[index],
      status: PatientAreas.value,
      doctorNote: PatientNote.value,
      maladie: PatientMaladie.value,
      updatedAt: new Date().toISOString()
    };
    
    savePatients();
    
    // LOG UNIFIÉ (Correction Clé & Propriétés)
    addLog("MODIFICATION", `Mise à jour médicale pour ${PatientName.value} ${PatientSurname.value}. Diagnostic : ${PatientMaladie.value || 'Non spécifié'}`);

    await Swal.fire({ 
      icon: 'success', 
      title: 'Dossier mis à jour', 
      showConfirmButton: false, 
      timer: 1500 
    });
    
    resetForm();
    loadPatients(); // Rafraîchir la liste
  }
}

function resetForm() {
  editingId.value = null;
  PatientName.value = '';
  PatientSurname.value = '';
  PatientNote.value = '';
  PatientMaladie.value = '';
  PatientAreas.value = '';
}

onMounted(() => { loadPatients(); });
</script>





<template>
  <div class="p-6 lg:p-10 bg-slate-50 min-h-screen font-sans">
    <div class="max-w-7xl mx-auto">
      
      <!-- HEADER & RECHERCHE AVANCÉE -->
      <div class="flex flex-col md:flex-row justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-800 tracking-tight uppercase">🩺 Mes Patients</h1>
          <p class="text-slate-400 text-xs font-bold uppercase tracking-widest">Dr. {{ currentDoctor.name }}</p>
        </div>

        <div class="relative w-full md:w-96">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">🔍</span>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Rechercher par nom ou groupe sanguin..."
            class="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <!-- TABLEAU DES PATIENTS -->
      <div class="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-200 mb-10">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th class="p-4">Identité</th>
              <th class="p-4">Groupe</th>
              <th class="p-4">Maladie</th>
              <th class="p-4">Statut actuel</th>
              <th class="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="patient in myPatients" :key="patient.id" class="hover:bg-slate-50/50 transition">
              <td class="p-4">
                <p class="font-bold text-slate-800">{{ patient.firstName }} {{ patient.lastName }}</p>
                <p class="text-[10px] text-slate-400">{{ patient.age }} ans • {{ patient.gender }}</p>
              </td>
              <td class="p-4">
                <span class="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded-lg border border-rose-100">{{ patient.bloodGroup }}</span>
              </td>
              <td class="p-4">
                <p class="text-xs font-bold text-slate-600">{{ patient.maladie || 'En attente...' }}</p>
              </td>
              <td class="p-4">
                <select v-model="patient.status" @change="savePatients()" 
                  class="px-3 py-1 rounded-full text-[10px] font-black uppercase border cursor-pointer bg-white outline-none"
                  :class="patient.status === 'Discharged' ? 'text-emerald-600 border-emerald-200 bg-emerald-50' : 'text-blue-600 border-blue-200 bg-blue-50'">
                  <option value="Consultation">Consultation</option>
                  <option value="Hospitalisation">Hospitalisation</option>
                  <option value="Discharged">Sorti</option>
                </select>
              </td>
              <td class="p-4 text-center space-x-3">
                <button @click="selectedNote = patient.doctorNote" class="text-blue-600 font-bold hover:underline text-xs">VOIR NOTE</button>
                <button @click="startEdit(patient)" class="bg-blue-600 text-white px-3 py-1 rounded-lg font-bold text-[10px] uppercase hover:bg-blue-700 transition">📝 Éditer</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="myPatients.length === 0" class="p-10 text-center text-slate-400 italic">Aucun patient trouvé.</div>
      </div>

      <!-- FORMULAIRE DE MISE À JOUR MÉDICALE -->
      <div v-if="editingId" class="bg-white shadow-xl rounded-3xl p-8 border border-slate-200 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div class="flex justify-between items-center mb-8 border-b pb-4">
          <h2 class="text-xl font-black text-slate-800 tracking-tight uppercase italic">🩺 Dossier de {{ PatientName }} {{ PatientSurname }}</h2>
          <button @click="resetForm" class="text-slate-300 hover:text-rose-500 text-2xl">✕</button>
        </div>

        <form @submit.prevent="submitForm" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div class="md:col-span-2 space-y-1">
            <label class="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Maladie / Diagnostic</label>
            <input v-model="PatientMaladie" type="text" placeholder="Ex: Paludisme, Hypertension..." 
                   class="w-full p-4 bg-slate-50 border border-blue-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700" required />
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Statut Patient</label>
            <select v-model="PatientAreas" class="w-full p-4 bg-slate-50 border border-blue-100 rounded-xl outline-none font-bold text-slate-700">
              <option value="Consultation">Consultation</option>
              <option value="Hospitalisation">Hospitalisation</option>
              <option value="Discharged">Sortir</option>
            </select>
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Groupe Sanguin (Lecture seule)</label>
            <input :value="PatientGroup" disabled class="w-full p-4 bg-gray-100 border rounded-xl text-gray-400 font-bold" />
          </div>

          <div class="md:col-span-2 space-y-1">
            <label class="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Observations détaillées</label>
            <textarea v-model="PatientNote" rows="4" placeholder="Saisir les observations cliniques..." 
                      class="w-full p-4 bg-slate-50 border border-blue-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm leading-relaxed"></textarea>
          </div>

          <div class="md:col-span-2 flex gap-4 pt-4">
            <button type="submit" :disabled="!isFormvalid" class="flex-1 bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 disabled:bg-slate-200 transition shadow-lg shadow-blue-100">SAUVEGARDER LE DOSSIER</button>
            <button type="button" @click="resetForm" class="px-8 bg-slate-100 text-slate-600 font-bold py-4 rounded-2xl hover:bg-slate-200 transition">ANNULER</button>
          </div>
        </form>
      </div>

      <!-- MODALE POUR VOIR LA NOTE -->
      <div v-if="selectedNote" class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in duration-300">
          <div class="flex items-center gap-3 mb-6">
            <div class="p-2 bg-blue-100 text-blue-600 rounded-lg">📋</div>
            <h3 class="text-xs font-black text-slate-800 uppercase tracking-widest">Dernière observation</h3>
          </div>
          <p class="text-slate-600 bg-slate-50 p-6 rounded-2xl border border-slate-100 italic leading-relaxed mb-6">{{ selectedNote || 'Aucune note pour le moment.' }}</p>
          <button @click="selectedNote = null" class="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-black transition">FERMER</button>
        </div>
      </div>

    </div>
  </div>
</template>

 

<style scoped></style>
