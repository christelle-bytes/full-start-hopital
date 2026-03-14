<script setup>
import { ref, onMounted, computed } from "vue";
import { getPatients } from "@/services/PatientServices";
import { userService } from "@/services/userServices";
import Swal from "sweetalert2";

// --- ÉTAT RÉACTIF ---
const patients = ref([]);
const doctors = ref([]);
const allRDVs = ref([]);
const searchQuery = ref("");
const isEdit = ref(false);
const currentUser = ref({ name: "Utilisateur", role: "receptionist" });

const rdvForm = ref({
  id: null,
  patientId: "",
  doctorId: "",
  date: "",
  status: "En attente",
});

const DUREE_CONSULTATION = 20;

// --- INITIALISATION ---
onMounted(() => {
  refreshData();
  const storedUser = localStorage.getItem("currentUser");
  if (storedUser) {
    currentUser.value = JSON.parse(storedUser);
  }
});
const minDateTime = computed(() => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
});
async function refreshData() {
    patients.value = getPatients();
    try {
        const allUsers = await userService.getAllUsers() || [];
        
        // Filtrage des médecins disponibles (Unicité par ID)
        const rawDoctors = allUsers.filter(u => u.role === 'doctor' && u.status === 'dispo');
        const uniqueDoctorsMap = new Map();
        rawDoctors.forEach(doc => {
            if (!uniqueDoctorsMap.has(doc.id)) {
                uniqueDoctorsMap.set(doc.id, doc);
            }
        });
        doctors.value = Array.from(uniqueDoctorsMap.values());
        
        const stored = localStorage.getItem("rendez_vous");
        allRDVs.value = stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Erreur chargement données:', error);
        doctors.value = [];
        allRDVs.value = [];
    }
}

// --- SYSTÈME DE LOGS UNIFIÉ ---
function addLog(action, details) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentUser.value?.name || "Personnel",
    role: currentUser.value?.role || "receptionist",
    action: action,
    details: details,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));
}

// --- LOGIQUE DE DISPONIBILITÉ ---
function trouverProchainCreneauLibre(docId, dateBase) {
  let dateTest = new Date(dateBase);
  let trouve = false;
  while (!trouve) {
    dateTest.setMinutes(dateTest.getMinutes() + DUREE_CONSULTATION);
    const isoString = new Date(dateTest.getTime() - dateTest.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
    if (estDocteurDisponible(docId, isoString)) return isoString;
  }
}

function estDocteurDisponible(docId, dateChoisie, currentRdvId = null) {
  const debutNouveau = new Date(dateChoisie).getTime();
  const finNouveau = debutNouveau + DUREE_CONSULTATION * 60000;

  const conflit = allRDVs.value.find((rdv) => {
    if (String(rdv.doctorId) !== String(docId)) return false;
    if (currentRdvId && String(rdv.id) === String(currentRdvId)) return false;

    const debutExistant = new Date(rdv.date).getTime();
    const finExistant = debutExistant + DUREE_CONSULTATION * 60000;
    return debutNouveau < finExistant && debutExistant < finNouveau;
  });
  return !conflit;
}

// --- ACTIONS PRINCIPALES ---
async function soumettreFormulaire() {
  
  const { patientId, doctorId, date } = rdvForm.value;
  if (!patientId || !doctorId || !date) {
    return Swal.fire("Champs incomplets", "Veuillez remplir toutes les informations", "warning");
  }
const now = new Date().getTime();
  const selectedDate = new Date(date).getTime();

  if (selectedDate < now) {
    return Swal.fire(
      "Date invalide",
      "Impossible de prendre un rendez-vous dans le passé.",
      "error"
    );
  }
  if (!estDocteurDisponible(doctorId, date, rdvForm.value.id)) {
    const suggestion = trouverProchainCreneauLibre(doctorId, date);
    const heureSuggest = new Date(suggestion).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const result = await Swal.fire({
      title: "Médecin occupé",
      html: `Ce créneau est pris.<br>Voulez-vous décaler à <b>${heureSuggest}</b> ?`,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Oui, accepter",
    });

    if (result.isConfirmed) {
      rdvForm.value.date = suggestion;
    }
    return;
  }

  const patientName = getPatientName(patientId);

  if (isEdit.value) {
    allRDVs.value = allRDVs.value.map((r) =>
      String(r.id) === String(rdvForm.value.id) ? { ...rdvForm.value } : r
    );
    addLog("MODIFICATION", `RDV modifié pour le patient ${patientName}.`);
  } else {
    const nouveauRDV = { ...rdvForm.value, id: Date.now(), status: "En attente" };
    allRDVs.value = [...allRDVs.value, nouveauRDV];
    addLog("CRÉATION", `Nouveau RDV programmé pour ${patientName}.`);
  }

  saveAndRefresh();
  cancel();
  Swal.fire({ title: "Succès", icon: "success", timer: 1500, showConfirmButton: false });
}

async function saveAndRefresh() {
  localStorage.setItem("rendez_vous", JSON.stringify(allRDVs.value));
  await refreshData();
}

function supprimerRDV(id) {
  const rdvToDelete = allRDVs.value.find((r) => String(r.id) === String(id));
  if (!rdvToDelete) return;

  const nomPatient = getPatientName(rdvToDelete.patientId);

  Swal.fire({
    title: "Annuler le RDV ?",
    text: `Voulez-vous supprimer le rendez-vous de ${nomPatient} ?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    confirmButtonText: "Oui, supprimer",
  }).then((r) => {
    if (r.isConfirmed) {
      // LOG UNIFIÉ (Clé "logs")
      addLog("SUPPRESSION", `RDV de ${nomPatient} du ${new Date(rdvToDelete.date).toLocaleString()} annulé.`);

      allRDVs.value = allRDVs.value.filter((rdv) => String(rdv.id) !== String(id));
      saveAndRefresh();
      Swal.fire("Supprimé", "Le rendez-vous a été retiré.", "success");
    }
  });
}

// --- FILTRAGE ---
const filteredRDVs = computed(() => {
  const q = searchQuery.value.toLowerCase().trim();
  return allRDVs.value
    .filter(
      (r) =>
        getPatientName(r.patientId).toLowerCase().includes(q) ||
        getDocName(r.doctorId).toLowerCase().includes(q)
    )
    .sort((a, b) => new Date(a.date) - new Date(b.date));
});

const getPatientName = (id) => {
  const p = patients.value.find((p) => String(p.id) === String(id));
  return p ? `${p.firstName} ${p.lastName}` : "Inconnu";
};

const getDocName = (id) => {
  const d = doctors.value.find((d) => String(d.id) === String(id));
  return d ? `Dr. ${d.name}` : "Inconnu";
};

function preparerModification(rdv) {
  rdvForm.value = { ...rdv };
  isEdit.value = true;
}

function cancel() {
  rdvForm.value = { id: null, patientId: "", doctorId: "", date: "", status: "En attente" };
  isEdit.value = false;
}

const getStatusStyle = (s) => {
    if (s === 'Confirmé') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (s === 'Transféré') return 'bg-blue-100 text-blue-700 border-blue-200';
    return 'bg-amber-100 text-amber-700 border-amber-200';
}
</script>


<template>
  <div class="p-6 bg-slate-50 min-h-screen font-sans">
    <div class="max-w-7xl mx-auto">
      <!-- HEADER -->
      <header
        class="mb-10 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <h1 class="text-3xl font-black text-slate-800">
          Gestion des Rendez-vous
        </h1>
        <div class="relative w-full md:w-80">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher un RDV..."
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border-none ring-1 ring-slate-200 shadow-sm outline-none"
          />
          <span class="absolute left-3 top-3">🔍</span>
        </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- FORMULAIRE (Réception) -->
        <div class="lg:col-span-4">
          <div
            class="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 sticky top-6"
          >
            <h2
              class="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"
            >
              <span class="p-2 bg-blue-100 text-blue-600 rounded-lg text-lg">{{
                isEdit ? "✏️" : "➕"
              }}</span>
              {{ isEdit ? "Modifier le RDV" : "Planifier un RDV" }}
            </h2>

            <div class="space-y-4">
              <div>
                <label
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1"
                  >Patient</label
                >
                <select
                  v-model="rdvForm.patientId"
                  class="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option v-for="p in patients" :key="p.id" :value="p.id">
                    {{ p.firstName }} {{ p.lastName }}
                  </option>
                </select>
              </div>

              <div>
                <label
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1"
                  >Docteur Disponible</label
                >
                <select
                  v-model="rdvForm.doctorId"
                  class="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option v-for="d in doctors" :key="d.id" :value="d.id">
                    Dr. {{ d.name }} ({{ d.speciality }})
                  </option>
                </select>
              </div>

              <div>
                <label
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1"
                  >Date & Heure</label
                >
                <input
                  type="datetime-local"
                  v-model="rdvForm.date"
                  :min="minDateTime"
                  class="w-full p-3 bg-slate-50 border rounded-xl outline-none"
                />
              </div>

              <div class="pt-4 flex flex-col gap-2">
                <button
                  @click="soumettreFormulaire"
                  class="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition"
                >
                  {{
                    isEdit
                      ? "Appliquer les changements"
                      : "Confirmer le rendez-vous"
                  }}
                </button>
                <button
                  v-if="isEdit"
                  @click="cancel"
                  class="w-full py-2 text-slate-400 font-bold hover:text-slate-600"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- LISTE (Médecin + Réception) -->
        <div class="lg:col-span-8">
          <div
            class="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div class="divide-y divide-slate-100">
              <div
                v-for="rdv in filteredRDVs"
                :key="rdv.id"
                class="p-5 flex flex-col md:flex-row md:items-center justify-between hover:bg-slate-50 transition gap-4"
              >
                <div class="flex items-center gap-6">
                  <!-- Bloc Date -->
                  <div
                    class="flex flex-col items-center justify-center min-w-[70px] h-[70px] bg-slate-900 text-white rounded-2xl"
                  >
                    <span class="text-[10px] font-bold uppercase opacity-70">{{
                      new Date(rdv.date).toLocaleDateString([], {
                        month: "short",
                      })
                    }}</span>
                    <span class="text-xl font-black">
                      {{ rdv.date ? new Date(rdv.date).getDate() : "??" }}
                    </span>
                    <span class="text-[10px] font-bold text-blue-400">{{
                      new Date(rdv.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    }}</span>
                  </div>

                  <div>
                    <h3 class="font-bold text-slate-800 text-lg">
                      {{ getPatientName(rdv.patientId) }}
                    </h3>
                    <p class="text-sm font-semibold text-slate-500">
                      👨‍⚕️ {{ getDocName(rdv.doctorId) }}
                    </p>
                    <span
                      :class="[
                        'mt-2 inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase border',
                        getStatusStyle(rdv.status),
                      ]"
                    >
                      {{ rdv.status }}
                    </span>
                  </div>
                </div>

                <!-- ACTIONS MÉDECIN -->
                <div class="flex items-center gap-2">
                  <!-- ACTIONS RÉCEPTION -->
                  <div class="flex gap-1 ml-2 border-l pl-3 border-slate-200">
                    <button
                      @click="preparerModification(rdv)"
                      class="p-2 text-slate-400 hover:text-blue-500 transition"
                    >
                      ✏️
                    </button>
                    <button
                      @click="supprimerRDV(rdv.id)"
                      class="p-2 text-slate-400 hover:text-rose-500 transition"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
              <div
                v-if="filteredRDVs.length === 0"
                class="p-20 text-center text-slate-300 italic"
              >
                Aucun rendez-vous planifié.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
