<script setup>
/************les imports************/
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

/************les constantes************/
const router = useRouter();


// On récupère l'admin connecté pour signer les logs
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {
  name: "Admin",
  role: "ADMIN",
};

const doctor = ref(JSON.parse(localStorage.getItem("doctor")) || []);
const receptionniste = ref(
  JSON.parse(localStorage.getItem("receptionniste")) || [],
);

// --- FONCTION DE LOG ---
const addLog = (action, details) => {
  const storedLogs = JSON.parse(localStorage.getItem("logs")) || [];
  const newEntry = {
    id: Date.now(),
    date: new Date().toLocaleString("fr-FR"),
    adminName: currentUser.name,
    role: currentUser.role,
    action: action,
    details: details,
  };
  storedLogs.unshift(newEntry);
  localStorage.setItem("logs", JSON.stringify(storedLogs));
};

const categoryFilter = ref("all");
const ageFilter = ref("all");
const search = ref("");
const personName = ref("");
const personRole = ref("doc");
const personSpecialite = ref("");
const personStatut = ref("dispo");
const personDepartement = ref("maternite");
const personAge = ref("");
const personPassword = ref("");
const personPhone = ref("");

//les membres du staff
const staff = computed(() => {
  let result = [...doctor.value, ...receptionniste.value];

  if (categoryFilter.value !== "all") {
    result = result.filter((p) => p.role === categoryFilter.value);
  }

  if (ageFilter.value !== "all") {
    if (ageFilter.value === "moins25") {
      result = result.filter((p) => p.age < 25);
    }
    if (ageFilter.value === "25_40") {
      result = result.filter((p) => p.age >= 25 && p.age <= 40);
    }
    if (ageFilter.value === "plus40") {
      result = result.filter((p) => p.age > 40);
    }
  }

  if (search.value) {
    result = result.filter((p) =>
      p.name.toLowerCase().includes(search.value.toLowerCase()),
    );
  }

  return result;
});

//constantes de modal d'ajout
const showModal = ref(false);
// constante de suppression Modal
const delectModal = ref(false);
const UserDelect = ref(null);
// constante de modification
const modifBtn = ref(false);
const personSelect = ref(null);

// --- CONSTANTES POUR LES DÉTAILS ---
const personDetailSelect = ref(null);
const renseignement = ref(false);

/************les functions************/

// Détails de la personne
function detailPers(personne) {
  personDetailSelect.value = personne;
  renseignement.value = true;
}

function closeDetail() {
  renseignement.value = false;
  personDetailSelect.value = null;
}

// function d'ajout
function addPerson() {
    resetForm(); // On vide les champs au cas où
    modifBtn.value = false; // On s'assure qu'on n'est pas en mode édition
    showModal.value = true; // ON OUVRE LA MODALE
}

function ConfirmAdd() {
  const roleLabel = personRole.value === "recep" ? "Réceptionniste" : "Médecin";

  if (personRole.value === "recep") {
    const user = {
      name: personName.value,
      role: personRole.value,
      age: personAge.value,
      password: personPassword.value,
      phone: personPhone.value,
      departement: personDepartement.value,
      id: Date.now(),
    };
    receptionniste.value.push(user);
    localStorage.setItem(
      "receptionniste",
      JSON.stringify(receptionniste.value),
    );
  }

  if (personRole.value === "doc") {
    const user = {
      name: personName.value,
      role: personRole.value,
      speciality: personSpecialite.value,
      status: personStatut.value,
      departement: personDepartement.value,
      age: personAge.value,
      password: personPassword.value,
      phone: personPhone.value,
      id: Date.now(),
    };
    doctor.value.push(user);
    localStorage.setItem("doctor", JSON.stringify(doctor.value));
  }

  addLog(
    "CRÉATION",
    `A ajouté ${personName.value} (${roleLabel}) au personnel.`,
  );
  showModal.value = false;
  resetForm();
  showModal.value = false;
}

function closeAddModal() {
  showModal.value = false;
}

// suppression
function confirmDelect() {
  if (!UserDelect.value) return;

  const deletedName = UserDelect.value.name;
  const deletedRole =
    UserDelect.value.role === "doc" ? "Médecin" : "Réceptionniste";

  if (UserDelect.value.role === "doc") {
    doctor.value = doctor.value.filter((doc) => doc.id !== UserDelect.value.id);
    localStorage.setItem("doctor", JSON.stringify(doctor.value));
  }
  if (UserDelect.value.role === "recep") {
    receptionniste.value = receptionniste.value.filter(
      (r) => r.id !== UserDelect.value.id,
    );
    localStorage.setItem(
      "receptionniste",
      JSON.stringify(receptionniste.value),
    );
  }

  addLog(
    "SUPPRESSION",
    `A supprimé ${deletedName} (${deletedRole}) de la base de données.`,
  );

  delectModal.value = false;
  UserDelect.value = null;
}

function removePerson(person) {
  delectModal.value = true;
  UserDelect.value = person;
}

function closeDelModal() {
  delectModal.value = false;
}

// modification
function editPerson(params) {
  modifBtn.value = true;
  personSelect.value = params;

  personName.value = params.name;
  personRole.value = params.role;
  personAge.value = params.age;
  personPassword.value = params.password;
  personPhone.value = params.phone;
  personDepartement.value = params.departement;

  if (params.role === "doc") {
    personStatut.value = params.status;
    personSpecialite.value = params.speciality;
  }
}

function validModif() {
  if (!personSelect.value) return;

  if (personSelect.value.role === "doc") {
    const updatedUser = {
      name: personName.value,
      role: "doc",
      speciality: personSpecialite.value,
      password: personPassword.value,
      status: personStatut.value,
      phone: personPhone.value,
      departement: personDepartement.value,
      age: personAge.value,
      id: personSelect.value.id,
    };
    const index = doctor.value.findIndex((p) => p.id === personSelect.value.id);
    if (index !== -1) {
      doctor.value[index] = updatedUser;
      localStorage.setItem("doctor", JSON.stringify(doctor.value));
    }
  }

  if (personSelect.value.role === "recep") {
    const updatedUser = {
      name: personName.value,
      role: "recep",
      age: personAge.value,
      password: personPassword.value,
      phone: personPhone.value,
      departement: personDepartement.value,
      id: personSelect.value.id,
    };
    const index = receptionniste.value.findIndex(
      (p) => p.id === personSelect.value.id,
    );
    if (index !== -1) {
      receptionniste.value[index] = updatedUser;
      localStorage.setItem(
        "receptionniste",
        JSON.stringify(receptionniste.value),
      );
    }
  }

  addLog("MODIFICATION", `A modifié les informations de ${personName.value}.`);

  resetForm();
  modifBtn.value = false;
}

// Utilitaire de reset
function resetForm() {
  personSelect.value = null;
  personName.value = "";
  personSpecialite.value = "";
  personStatut.value = "";
  personDepartement.value = "";
  personAge.value = "";
  personPassword.value = "";
  personPhone.value = "";
}
</script>

<template>
  <div class="bg-slate-50 min-h-screen py-10 px-6 font-sans text-slate-700">
    <div
      class="max-w-7xl mx-auto mb-10 flex justify-between items-center bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
    >
      <div>
        <h1
          class="text-3xl font-bold text-slate-900 tracking-tight"
          style="font-family:'Playfair Display', serif"
        >
          Gestion du Personnel Hospitalier
        </h1>
        <p class="text-slate-500 text-sm font-medium mt-1">
          Consultation et gestion du personnel médical
        </p>
      </div>
      <div class="hidden md:block">
        <span
          class="bg-blue-50 text-blue-700 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-blue-100"
        >
          Registre Général
        </span>
      </div>
    </div>

    <div
      class="max-w-7xl mx-auto bg-white shadow-sm rounded-2xl p-6 mb-10 border border-slate-200"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="flex flex-col gap-1.5">
          <label
            class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider"
            >Recherche</label
          >
          <input
            v-model="search"
            type="text"
            placeholder="Nom du collaborateur"
            class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-semibold"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label
            class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider"
            >Catégorie</label
          >
          <select
            v-model="categoryFilter"
            class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold"
          >
            <option value="all">Toutes catégories</option>
            <option value="doc">Docteurs</option>
            <option value="recep">Réceptionnistes</option>
          </select>
        </div>

        <div class="flex flex-col gap-1.5">
          <label
            class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider"
            >Âge</label
          >
          <select
            v-model="ageFilter"
            class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold"
          >
            <option value="all">Tous les profils</option>
            <option value="moins25">Moins de 25 ans</option>
            <option value="25_40">25 - 40 ans</option>
            <option value="plus40">Plus de 40 ans</option>
          </select>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">
      <div class="lg:col-span-8 space-y-4">
        <div v-for="person in staff" :key="person.id" class="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 transition-all p-6 flex items-center justify-between group">
          <div class="flex items-center gap-6">
            <div class="h-16 w-16 rounded-2xl bg-slate-50 text-slate-400 flex flex-col items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
            >
              <span class="text-[10px] uppercase font-black">{{
                person.role === "doc" ? "Doc" : "Staff"
              }}</span>
              <span
                class="text-lg font-extrabold leading-none text-slate-600 group-hover:text-white"
                >{{ person.name.charAt(0) }}</span
              >
            </div>

            <div>
              <h2 class="text-xl font-bold text-slate-900 leading-tight">
                {{ person.role === "doc" ? "Dr." : "" }} {{ person.name }}
              </h2>
              <div class="flex items-center gap-4 mt-1 text-sm font-bold">
                <span class="text-blue-600 flex items-center gap-1">
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16"
                    ></path>
                  </svg>
                  {{ person.departement }}
                </span>
                <span class="text-slate-300">|</span>
                <span class="text-slate-400 font-medium italic"
                  >{{ person.age }} ans</span
                >
                <!-- Remplacement du span status -->
                <span
                  v-if="person.role === 'doc'"
                  :class="
                    person.status === 'dispo'
                      ? 'bg-green-50 text-green-600 border-green-100'
                      : 'bg-amber-50 text-amber-600 border-amber-100'
                  "
                  class="px-2 py-0.5 rounded text-[10px] uppercase font-black border"
                >
                  {{ person.status }}
                </span>
                <span
                  v-else
                  class="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] uppercase font-black border border-slate-200"
                >
                  RÉCEPTION
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button
              @click="detailPers(person)"
              class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-slate-100"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </button>
            <button
              @click="editPerson(person)"
              class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all border border-slate-100"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              @click="removePerson(person)"
              class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all border border-slate-100"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4">
        <div
          class="bg-white rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 sticky top-8 overflow-hidden"
        >
          <div class="pt-8 pb-4 px-8">
            <h2 class="text-2xl font-bold text-slate-800 tracking-tight"  style="font-family: 'Playfair Display', serif;"
            >
              {{ modifBtn ? "Éditer Staff" : "Nouveau Profil" }}
            </h2>
            <div class="h-1 w-12 bg-blue-500 mt-2 rounded-full"></div>
          </div>

          <form
            @submit.prevent="modifBtn ? validModif() : ConfirmAdd()" 
            class="p-8 pt-4 space-y-5"
          >
            <div class="relative group">
              <input
                v-model="personName"
                type="text"
                id="p-name"
                placeholder=" "
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all"
                required
              />
              <label
                for="p-name"
                class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                >Nom Complet</label
              >
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="relative">
                <select
                  v-model="personRole"
                  id="p-role"
                  class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all cursor-pointer"
                  required
                >
                  <option value="doc">Docteur</option>
                  <option value="recep">Réceptionniste</option>
                </select>
                <label
                  for="p-role"
                  class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75"
                  >Rôle</label
                >
              </div>
              <div class="relative">
                <input
                  v-model.number="personAge"
                  type="number"
                  id="p-age"
                  placeholder=" "
                  class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all"
                  required
                />
                <label
                  for="p-age"
                  class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                  >Âge</label
                >
              </div>
            </div>

            <div v-if="personRole === 'doc'" class="relative group">
              <input
                v-model="personSpecialite"
                type="text"
                id="p-spec"
                placeholder=" "
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all"
                required
              />
              <label
                for="p-spec"
                class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                >Spécialité</label
              >
            </div>

            <div class="relative group">
              <input
                v-model="personPhone"
                type="tel"
                id="p-tel"
                placeholder=" "
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all"
                required
              />
              <label
                for="p-tel"
                class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                >Téléphone</label
              >
            </div>

            <div class="relative group">
              <input
                v-model="personPassword"
                type="password"
                id="p-pass"
                placeholder=" "
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all"
                required
              />
              <label
                for="p-pass"
                class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                >Mot de passe</label
              >
            </div>

            <div v-if="personRole === 'doc'" class="relative">
              <select
                v-model="personStatut"
                id="p-statut"
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all cursor-pointer"
                required
              >
                <option value="dispo">Disponible</option>
                <option value="Ndispo">Non-disponible</option>
              </select>
              <label
                for="p-statut"
                class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75"
                >Statut Actuel</label
              >
            </div>

            <div class="relative">
              <select
                v-model="personDepartement"
                id="p-dep"
                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all cursor-pointer"
                required
              >
                <option value="maternite">Maternité</option>
                <option value="pediatrie">Pédiatrie</option>
                <option value="chirugie">Chirurgie</option>
                <option value="ophtamologie">Ophtalmologie</option>
                <option value="neurologue">Neurologie</option>
                <option value="cardiologie">Cardiologie</option>
                <option value="pneumologie">Pneumologie</option>
                <option value="nephrologie">Néphrologie</option>
                <option value="hematologie">Hématologie</option>
              </select>
              <label
                for="p-dep"
                class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75"
                >Département</label
              >
            </div>

            <div class="pt-4">
              <button
                type="submit"
                class="w-full py-4 rounded-xl text-white text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 shadow-lg"
                :class="
                  modifBtn
                    ? 'bg-slate-900 hover:bg-blue-600'
                    : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'
                "
              >
                {{ modifBtn ? "Mettre à jour" : "Ajouter au Staff" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div
      v-if="showModal || delectModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      ></div>
      <div
        class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-10 z-10 text-center border border-slate-100"
      >
        <div
          class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center border-4"
          :class="
            delectModal
              ? 'bg-red-50 border-red-100 text-red-500'
              : 'bg-blue-50 border-blue-100 text-blue-600'
          "
        >
          <span v-if="delectModal" class="text-xl">🗑️</span>
          <span v-else class="text-xl">✅</span>
        </div>
        <h3
          class="text-2xl font-bold text-slate-900 mb-2"
          style="font-family:'Playfair Display', serif"
        >
          {{ delectModal ? "Suppression" : "Confirmation" }}
        </h3>
        <p class="text-slate-500 text-sm mb-8 font-semibold leading-relaxed">
          {{
            delectModal
              ? "Voulez-vous vraiment retirer ce membre du staff ?"
              : "Confirmez-vous l'inscription dans le système médical ?"
          }}
        </p>
        <div class="flex gap-4">
          <button
            @click="
              closeAddModal();
              closeDelModal();
            "
            class="flex-1 py-3.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all text-xs uppercase tracking-widest"
          >
            Annuler
          </button>
          <button
            @click="delectModal ? confirmDelect() : ConfirmAdd()"
            class="flex-1 py-3.5 rounded-xl font-bold text-white transition-all text-xs uppercase tracking-widest shadow-lg"
            :class="
              delectModal
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'
            "
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  </div>
  <!-- MODALE DE DÉTAILS (S'affiche si renseignement est vrai) -->
<div v-if="renseignement && personDetailSelect" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 transform transition-all scale-100">
        <!-- En-tête avec Initiales -->
        <div class="p-8 bg-slate-50 flex justify-between items-center border-b border-slate-100">
            <div class="h-16 w-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-blue-200">
                {{ personDetailSelect.name.charAt(0) }}
            </div>
            <button @click="closeDetail" class="p-2 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
        </div>
        
        <!-- Corps des informations -->
        <div class="p-8 space-y-6">
            <div>
                <h3 class="text-2xl font-black text-slate-900">{{ personDetailSelect.role === 'doc' ? 'Dr.' : '' }} {{ personDetailSelect.name }}</h3>
                <p class="text-blue-600 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                    {{ personDetailSelect.role === 'doc' ? 'Médecin' : 'Personnel Administratif' }}
                </p>
            </div>

            <div class="grid grid-cols-1 gap-4 pt-4 border-t border-slate-100">
                <div class="flex items-center gap-3">
                    <span class="text-slate-400 text-xs font-bold uppercase w-24">Département:</span>
                    <span class="text-slate-700 font-bold">{{ personDetailSelect.departement }}</span>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-slate-400 text-xs font-bold uppercase w-24">Âge:</span>
                    <span class="text-slate-700 font-bold">{{ personDetailSelect.age }} ans</span>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-slate-400 text-xs font-bold uppercase w-24">Téléphone:</span>
                    <span class="text-slate-700 font-bold">{{ personDetailSelect.phone }}</span>
                </div>
                <!-- Spécifique aux docteurs -->
                <div v-if="personDetailSelect.speciality" class="flex items-center gap-3">
                    <span class="text-slate-400 text-xs font-bold uppercase w-24">Spécialité:</span>
                    <span class="text-blue-600 font-black">{{ personDetailSelect.speciality }}</span>
                </div>
                <div v-if="personDetailSelect.status" class="flex items-center gap-3">
                    <span class="text-slate-400 text-xs font-bold uppercase w-24">Statut:</span>
                    <span class="px-2 py-0.5 bg-green-50 text-green-600 rounded text-[10px] font-black uppercase border border-green-100">
                        {{ personDetailSelect.status }}
                    </span>
                </div>
            </div>
        </div>

        <!-- Pied de modale -->
        <div class="p-6 bg-slate-50 text-center border-t border-slate-100">
            <button @click="closeDetail" class="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors">
                Fermer l'aperçu
            </button>
        </div>
    </div>
</div>

</template>

<style scoped></style>
