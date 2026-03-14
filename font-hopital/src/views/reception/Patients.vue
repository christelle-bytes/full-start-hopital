<script setup>
import Swal from 'sweetalert2'
import { ref, onMounted, computed } from "vue";
import { getPatients, addPatient, modified, deletePatient } from "@/services/PatientServices";

// --- ÉTAT (STATE) ---
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
const patients = ref([]);
const doctors = ref([]);
const rooms = ref([]);
const allRoomsForDisplay = ref([]);
const showForm = ref(false);
const isEdit = ref(false);
const searchQuery = ref("");
const oldRoomId = ref(null);

const patient = ref({
  id: null,
  firstName: "",
  lastName: "",
  age: "",
  gender: "",
  phone: "",
  bloodGroup: "",
  status: "Consultation",
  doctorId: "",
  roomId: "",
  createdAt: "",
});

// --- FONCTION DE LOGGING UNIFIÉE ---
// Cette fonction garantit que l'adminName et le role sont TOUJOURS présents pour la vue Logs
function addLog(action, details) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentUser.name || currentUser.username || "Personnel",
    role: currentUser.role || "user",
    action: action,
    details: details,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog); 
  localStorage.setItem("logs", JSON.stringify(logs));
}

// --- LOGIQUE DE RECHERCHE ---
const filteredPatients = computed(() => {
  const query = searchQuery.value.toLowerCase().trim();
  if (!query) return patients.value;

  return patients.value.filter((p) => {
    const room = allRoomsForDisplay.value.find(r => String(r.id) === String(p.roomId));
    const roomName = room ? room.number.toLowerCase() : "";
    const doctor = doctors.value.find(d => String(d.id) === String(p.doctorId));
    const doctorName = doctor ? doctor.name.toLowerCase() : "";

    return (
      p.firstName.toLowerCase().includes(query) ||
      p.lastName.toLowerCase().includes(query) ||
      p.phone.includes(query) ||
      p.bloodGroup.toLowerCase().includes(query) ||
      roomName.includes(query) ||
      doctorName.includes(query)
    );
  });
});

// --- CHARGEMENT DES DONNÉES ---
onMounted(() => {
  loadPatients();
  loadDoctors();
  loadRooms();
});

function loadPatients() {
  patients.value = getPatients();
}

function loadDoctors() {
  const storedDoctors = localStorage.getItem("doctor");
  const allDoctors = storedDoctors ? JSON.parse(storedDoctors) : [];
  doctors.value = allDoctors.filter((doc) => doc.status === "dispo");
}

function loadRooms() {
  const storedRooms = localStorage.getItem("chambres");
  const all = storedRooms ? JSON.parse(storedRooms) : [];
  allRoomsForDisplay.value = all;
  rooms.value = all.filter(
    (room) => room.status === "Disponible" && Number(room.disponible) > 0
  );
}

// --- GESTION CAPACITÉ CHAMBRES ---
function updateRoomCapacity(roomId) {
  const storedRooms = JSON.parse(localStorage.getItem("chambres") || "[]");
  const updatedRooms = storedRooms.map((room) => {
    if (Number(room.id) === Number(roomId)) {
      const newDispo = Number(room.disponible) - 1;
      return {
        ...room,
        disponible: newDispo,
        status: newDispo === 0 ? "Complet" : "Disponible",
      };
    }
    return room;
  });
  localStorage.setItem("chambres", JSON.stringify(updatedRooms));
  loadRooms();
}

function releaseRoomCapacity(roomId) {
  const storedRooms = JSON.parse(localStorage.getItem("chambres") || "[]");
  const updatedRooms = storedRooms.map((room) => {
    if (Number(room.id) === Number(roomId)) {
      const newDispo = Number(room.disponible) + 1;
      return {
        ...room,
        disponible: newDispo > room.capacity ? room.capacity : newDispo,
        status: "Disponible",
      };
    }
    return room;
  });
  localStorage.setItem("chambres", JSON.stringify(updatedRooms));
  loadRooms();
}

// --- ACTIONS CRUD ---
async function submitForm() {
  const actionText = isEdit.value ? "modifier" : "ajouter";
  const result = await Swal.fire({
    title: 'Confirmation',
    text: `Voulez-vous ${actionText} ce patient ?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#059669',
    confirmButtonText: 'Confirmer'
  });

  if (!result.isConfirmed) return;

  // Gestion rigoureuse des mouvements de chambre
  if (patient.value.status === 'Hospitalisation' && patient.value.roomId) {
    if (isEdit.value && String(oldRoomId.value) !== String(patient.value.roomId)) {
      if (oldRoomId.value) releaseRoomCapacity(oldRoomId.value);
      updateRoomCapacity(patient.value.roomId);
    } else if (!isEdit.value) {
      updateRoomCapacity(patient.value.roomId);
    }
  } else if (isEdit.value && oldRoomId.value && patient.value.status !== 'Hospitalisation') {
    releaseRoomCapacity(oldRoomId.value);
    patient.value.roomId = "";
  }

  const pName = `${patient.value.firstName} ${patient.value.lastName}`;

  if (isEdit.value) {
    modified(patient.value);
    addLog("MODIFICATION", `Le dossier du patient ${pName} a été mis à jour.`);
  } else {
    patient.value.createdAt = new Date().toLocaleDateString();
    addPatient(patient.value);
    addLog("CRÉATION", `Nouveau patient admis : ${pName}.`);
  }

  loadPatients();
  cancel();
  Swal.fire({ icon: 'success', title: 'Succès', timer: 1500, showConfirmButton: false });
}

function editPatient(p) {
  patient.value = { ...p };
  oldRoomId.value = p.roomId;
  isEdit.value = true;
  showForm.value = true;
}

async function deletePatientById(id) {
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: "Cette action est irréversible et sera enregistrée dans les logs.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    confirmButtonText: 'Oui, supprimer'
  });

  if (result.isConfirmed) {
    const p = patients.value.find(pat => String(pat.id) === String(id));
    const patientName = p ? `${p.firstName} ${p.lastName}` : "Inconnu";

    if (p && p.roomId) releaseRoomCapacity(p.roomId);
    
    deletePatient(id);
    
    // LOG SUPPRESSION (Utilisation de addLog pour la cohérence)
    addLog("SUPPRESSION", `Le patient ${patientName} a été supprimé définitivement par ${currentUser.role}.`);

    loadPatients();
    Swal.fire({ title: 'Supprimé !', icon: 'success', timer: 1500, showConfirmButton: false });
  }
}

function cancel() {
  resetForm();
  showForm.value = false;
  isEdit.value = false;
}

function resetForm() {
  patient.value = {
    id: null, firstName: "", lastName: "", age: "", gender: "",
    phone: "", bloodGroup: "", status: "Consultation",
    roomId: "", doctorId: "", createdAt: "",
  };
  oldRoomId.value = null;
}

const statusBadge = (status) => {
  if (status === 'Consultation') return 'bg-amber-50 text-amber-600 border border-amber-100';
  if (status === 'Hospitalisation') return 'bg-rose-50 text-rose-600 border border-rose-100';
  return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
}
</script>


<template>
  <div class="p-6 lg:p-10 bg-slate-50 min-h-screen font-sans text-slate-700">
    <div class="max-w-7xl mx-auto">
      
      <!-- HEADER -->
      <div class="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-8 rounded-2xl shadow-sm border border-slate-200 gap-6">
        <div>
          <h1 class="text-3xl font-bold text-slate-900">Gestion des Patients</h1>
          <p class="text-slate-500 text-sm">Répertoire central des dossiers médicaux.</p>
        </div>

        <div class="relative w-full max-w-md">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Rechercher patient, chambre, médecin..."
            class="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span class="absolute left-3 top-3.5">🔍</span>
        </div>

        <button 
          v-if="!showForm"
          @click="showForm = true"
          class="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase shadow-lg transition-transform active:scale-95"
        >
          Nouveau Patient
        </button>
      </div>

      <!-- FORMULAIRE -->
      <div v-if="showForm" class="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 mb-10">
        <h2 class="text-2xl font-bold text-slate-800 mb-8 border-b pb-4">
            {{ isEdit ? "Modification Dossier" : "Nouvelle Admission" }}
        </h2>

        <form @submit.prevent="submitForm" class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Prénom</label>
            <input v-model="patient.firstName" type="text" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:border-blue-500" required />
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Nom</label>
            <input v-model="patient.lastName" type="text" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:border-blue-500" required />
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Âge</label>
            <input v-model="patient.age" type="number" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:border-blue-500" required />
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Genre</label>
            <select v-model="patient.gender" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required>
              <option value="Male">Homme</option>
              <option value="Female">Femme</option>
            </select>
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Téléphone</label>
            <input v-model="patient.phone" type="text" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required />
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Groupe Sanguin</label>
            <select v-model="patient.bloodGroup" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required>
              <option v-for="bg in ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']" :key="bg" :value="bg">{{ bg }}</option>
            </select>
          </div>

          <!-- AFFECTATIONS -->
          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Type de séjour</label>
            <select v-model="patient.status" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required>
                <option value="Consultation">Consultation</option>
                <option value="Hospitalisation">Hospitalisation</option>
            </select>
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-black text-slate-400 uppercase">Médecin Responsable</label>
            <select v-model="patient.doctorId" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required>
              <option value="" disabled>Choisir un médecin</option>
              <option v-for="doc in doctors" :key="doc.id" :value="doc.id">Dr. {{ doc.name }}</option>
            </select>
          </div>

          <div class="space-y-1" v-if="patient.status === 'Hospitalisation'">
            <label class="text-[10px] font-black text-slate-400 uppercase">Affecter Chambre</label>
            <select v-model="patient.roomId" class="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" required>
              <option value="" disabled>Choisir une chambre</option>
              <option v-for="room in rooms" :key="room.id" :value="room.id">Chambre {{ room.number }} (Dispo: {{ room.disponible }})</option>
            </select>
          </div>

          <div class="md:col-span-3 flex gap-4 mt-6">
            <button type="submit" class="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Enregistrer</button>
            <button type="button" @click="cancel" class="bg-slate-100 text-slate-600 px-8 py-3 rounded-xl font-bold">Annuler</button>
          </div>
        </form>
      </div>

      <!-- TABLEAU -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="p-5 text-xs font-bold text-slate-400 uppercase">Patient</th>
              <th class="p-5 text-xs font-bold text-slate-400 uppercase">Groupe</th>
              <th class="p-5 text-xs font-bold text-slate-400 uppercase">Statut</th>
              <th class="p-5 text-xs font-bold text-slate-400 uppercase">Médecin / Chambre</th>
              <th class="p-5 text-center text-xs font-bold text-slate-400 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="p in filteredPatients" :key="p.id" class="hover:bg-slate-50 transition">
              <td class="p-5">
                <p class="font-bold text-slate-800">{{ p.firstName }} {{ p.lastName }}</p>
                <p class="text-xs text-slate-400">{{ p.phone }}</p>
              </td>
              <td class="p-5">
                <span class="px-2 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded-lg">{{ p.bloodGroup }}</span>
              </td>
              <td class="p-5">
                <span :class="['px-3 py-1 rounded-full text-[10px] font-bold uppercase', statusBadge(p.status)]">
                    {{ p.status }}
                </span>
              </td>
              <td class="p-5">
                <p class="text-sm font-medium text-slate-700">Dr. {{ doctors.find(d => d.id === p.doctorId)?.name || '—' }}</p>
                <p class="text-xs text-slate-400">Chambre: {{ allRoomsForDisplay.find(r => String(r.id) === String(p.roomId))?.number || 'Aucune' }}</p>
              </td>
              <td class="p-5 text-center flex justify-center gap-2">
                <button @click="editPatient(p)" class="p-2 hover:bg-blue-50 text-blue-600 rounded-lg">✏️</button>
                <button @click="deletePatientById(p.id)" class="p-2 hover:bg-red-50 text-red-600 rounded-lg">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="filteredPatients.length === 0" class="p-20 text-center text-slate-400 italic">
            Aucun résultat trouvé.
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped></style>
