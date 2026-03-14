<script setup>
/************* les imports **************/
import { ref, computed } from 'vue';
import Swal from 'sweetalert2';

/*************** les constantes *************/
const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
const doctor = ref(JSON.parse(localStorage.getItem('doctor')) || [])

const specialityFilter = ref('all')
const ageFilter = ref('all')
const search = ref('')

// Formulaire
const personName = ref('')
const personSpecialite = ref('')
const personStatut = ref('Disponible')
const personDepartement = ref('Maternité')
const personAge = ref('')
const personPassword = ref('')
const personPhone = ref('')

// Modals & Selection
const modifBtn = ref(false)
const personSelect = ref(null)
const delectModal = ref(false)
const UserDelect = ref(null)
const showModal = ref(false)
const medecinSelect = ref(null)
const renseignement = ref(false)

/************** SYSTÈME DE LOGS UNIFIÉ **************/
function addLog(typeAction, description) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const newLog = {
    id: Date.now(),
    adminName: currentUser.name || "Admin",
    role: currentUser.role || "admin",
    action: typeAction,
    details: description,
    date: new Date().toLocaleString('fr-FR')
  };
  logs.unshift(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));
}

/*************** LOGIQUE CALCULÉE *************/
const specialities = computed(() => {
    const allSpecialities = doctor.value.map(d => d.speciality)
    return [...new Set(allSpecialities.filter(s => s))]
})

const staff = computed(() => {
    let result = [...doctor.value]

    if (specialityFilter.value !== 'all') {
        result = result.filter(p => p.speciality === specialityFilter.value)
    }

    if (ageFilter.value !== 'all') {
        if (ageFilter.value === 'moins25') result = result.filter(p => Number(p.age) < 25)
        if (ageFilter.value === '25_40') result = result.filter(p => Number(p.age) >= 25 && Number(p.age) <= 40)
        if (ageFilter.value === 'plus40') result = result.filter(p => Number(p.age) > 40)
    }

    if (search.value) {
        result = result.filter(p =>
            p.name.toLowerCase().includes(search.value.toLowerCase())
        )
    }
    return result
})

/************** LES FUNCTIONS **************/

function resetForm() {
    personName.value = ''; personSpecialite.value = ''; personStatut.value = 'Disponible';
    personDepartement.value = 'Maternité'; personAge.value = ''; personPassword.value = '';
    personPhone.value = ''; personSelect.value = null;
}

// AJOUT
function addPerson() {
    resetForm();
    showModal.value = true
}

function ConfirmAdd() {
    const user = {
        name: personName.value,
        role: 'doc',
        speciality: personSpecialite.value,
        status: personStatut.value, // 'dispo' pour tes filtres réception
        departement: personDepartement.value,
        age: Number(personAge.value),
        password: personPassword.value,
        phone: personPhone.value,
        id: Date.now()
    }

    doctor.value.push(user)
    localStorage.setItem('doctor', JSON.stringify(doctor.value))
    
    addLog("CRÉATION", `Nouveau compte médecin créé : Dr. ${user.name} (${user.speciality})`);
    
    Swal.fire({ icon: 'success', title: 'Médecin ajouté', timer: 1500, showConfirmButton: false });
    showModal.value = false;
    resetForm();
}

// MODIFICATION
function editPerson(params) {
    personSelect.value = params
    personName.value = params.name
    personStatut.value = params.status
    personDepartement.value = params.departement
    personAge.value = params.age
    personSpecialite.value = params.speciality
    personPassword.value = params.password
    personPhone.value = params.phone
    modifBtn.value = true
}

function validModif() {
    if (!personSelect.value) return

    const index = doctor.value.findIndex(p => p.id === personSelect.value.id)

    if (index !== -1) {
        doctor.value[index] = {
            ...personSelect.value,
            name: personName.value,
            speciality: personSpecialite.value,
            status: personStatut.value,
            departement: personDepartement.value,
            age: Number(personAge.value),
            password: personPassword.value,
            phone: personPhone.value
        }
        localStorage.setItem('doctor', JSON.stringify(doctor.value))
        
        addLog("MODIFICATION", `Le profil du Dr. ${personName.value} a été mis à jour.`);
        Swal.fire({ icon: 'success', title: 'Profil mis à jour', timer: 1500, showConfirmButton: false });
    }

    modifBtn.value = false
    resetForm();
}

// SUPPRESSION
function confirmDelect() {
    if (!UserDelect.value) return
    const name = UserDelect.value.name;

    doctor.value = doctor.value.filter(doc => doc.id !== UserDelect.value.id)
    localStorage.setItem('doctor', JSON.stringify(doctor.value))

    addLog("SUPPRESSION", `Le compte du Dr. ${name} a été supprimé par l'admin.`);
    
    delectModal.value = false
    UserDelect.value = null
    Swal.fire({ icon: 'success', title: 'Compte supprimé', timer: 1500, showConfirmButton: false });
}

// GESTION MODALS
function closeAddModal() { showModal.value = false }
function closeDelModal() { delectModal.value = false }
function removePerson(person) { UserDelect.value = person; delectModal.value = true; }

// DÉTAILS
function detailsRecptionniste(medecin) {
    renseignement.value = true
    medecinSelect.value = medecin
}
function closeDetail() {
    renseignement.value = false
    medecinSelect.value = null
}
</script>


<template>
    <div class="bg-slate-50 min-h-screen py-10 px-6 font-sans text-slate-700">

        <div class="max-w-7xl mx-auto mb-10 flex justify-between items-center bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div>
                <h1 class="text-3xl font-bold text-slate-900 tracking-tight" style="font-family: 'Playfair Display', serif;">
                    Gestion des Médecins
                </h1>
                <p class="text-slate-500 text-sm font-medium mt-1">Consultation et gestion du corps médical</p>
            </div>
            <div class="hidden md:block">
                <span class="bg-blue-50 text-blue-700 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-blue-100">
                    Personnel Praticien
                </span>
            </div>
        </div>

        <div class="max-w-7xl mx-auto bg-white shadow-sm rounded-2xl p-6 mb-10 border border-slate-200">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Recherche</label>
                    <input v-model="search" type="text" placeholder="Nom du médecin..."
                        class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-semibold">
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Spécialité</label>
                    <select v-model="specialityFilter" class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold">
                        <option value="all">Toutes les spécialités</option>
                        <option v-for="(speciality, index) in specialities" :key="index" :value="speciality">{{ speciality }}</option>
                    </select>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tranche d'âge</label>
                    <select v-model="ageFilter" class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold">
                        <option value="all">Tous les âges</option>
                        <option value="moins25">Moins de 25 ans</option>
                        <option value="25_40">25 - 40 ans</option>
                        <option value="plus40">Plus de 40 ans</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">

            <div class="lg:col-span-8 space-y-4">
                <div v-for="doc in staff" :key="doc.id"
                    class="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 transition-all p-6 flex items-center justify-between group">
                    
                    <div class="flex items-center gap-6">
                        <div class="h-16 w-16 rounded-2xl bg-slate-50 text-slate-400 flex flex-col items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                            <span class="text-[10px] uppercase font-black">Corps</span>
                            <span class="text-lg font-extrabold leading-none text-slate-600 group-hover:text-white">MD</span>
                        </div>

                        <div>
                            <h2 class="text-xl font-bold text-slate-900 leading-tight uppercase">Dr. {{ doc.name }}</h2>
                            <div class="flex items-center gap-4 mt-1 text-sm font-bold">
                                <span class="text-blue-600 flex items-center gap-1 uppercase text-[11px] tracking-wider">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16"></path></svg>
                                    {{ doc.speciality }}
                                </span>
                                <span class="text-slate-300">|</span>
                                <span class="text-slate-400 font-medium italic">{{ doc.age }} ans</span>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <button @click="detailsRecptionniste(doc)" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                        </button>
                        <button @click="editPerson(doc)" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        </button>
                        <button @click="UserDelect = doc; delectModal = true" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-4">
                <div class="bg-white rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 sticky top-8 overflow-hidden">
                    <div class="pt-8 pb-4 px-8">
                        <h2 class="text-2xl font-bold text-slate-800 tracking-tight" style="font-family: 'Playfair Display', serif;">
                            {{ modifBtn ? 'Éditer Praticien' : 'Nouveau Médecin' }}
                        </h2>
                        <div class="h-1 w-12 bg-blue-500 mt-2 rounded-full"></div>
                    </div>

                    <form @submit.prevent="modifBtn ? validModif() : addPerson()" class="p-8 pt-4 space-y-6">
                        <div class="relative">
                            <input v-model="personName" type="text" id="doc-name" placeholder=" "
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                            <label for="doc-name" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">Nom du Médecin</label>
                        </div>

                        <div class="relative">
                            <input v-model="personSpecialite" type="text" id="doc-spec" placeholder=" "
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                            <label for="doc-spec" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">Spécialité</label>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div class="relative">
                                <input v-model.number="personAge" type="number" id="doc-age" placeholder=" "
                                    class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                                <label for="doc-age" class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Âge</label>
                            </div>
                            <div class="relative">
                                <select v-model="personStatut" id="doc-statut"
                                    class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all appearance-none cursor-pointer" required>
                                    <option value="Disponible">Disponible</option>
                                    <option value="Non-disponible">Occupé</option>
                                </select>
                                <label for="doc-statut" class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Statut</label>
                            </div>
                        </div>

                        <div class="relative">
                            <select v-model="personDepartement" id="doc-dep"
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all appearance-none cursor-pointer" required>
                                <option value="Maternité">Maternité</option>
                                <option value="Pédiatrie">Pédiatrie</option>
                                <option value="Chirugie">Chirurgie</option>
                                <option value="Cardiologie">Cardiologie</option>
                                <option value="Neurologue">Neurologie</option>
                            </select>
                            <label for="doc-dep" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">Département d'affectation</label>
                        </div>

                        <div class="relative">
                            <input v-model="personPhone" type="tel" id="doc-tel" placeholder=" "
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                            <label for="doc-tel" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Contact Direct</label>
                        </div>

                        <div class="pt-4">
                            <button type="submit" 
                                class="w-full py-4 rounded-xl text-white text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 shadow-lg"
                                :class="modifBtn ? 'bg-slate-900 hover:bg-blue-600' : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'">
                                {{ modifBtn ? 'Mettre à jour la fiche' : 'Inscrire le médecin' }}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <div v-if="showModal || delectModal || renseignement" class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" @click="closeAddModal(); closeDelModal(); closeDetail();"></div>
            
            <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-10 z-10 text-center border border-slate-100">
                <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center border-4" 
                    :class="delectModal ? 'bg-red-50 border-red-100 text-red-500' : 'bg-blue-50 border-blue-100 text-blue-600'">
                    <svg v-if="delectModal" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                    <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                
                <h3 class="text-2xl font-bold text-slate-900 mb-2" style="font-family: 'Playfair Display', serif;">
                    {{ delectModal ? 'Suppression' : (renseignement ? 'Fiche Médecin' : 'Confirmation') }}
                </h3>
                
                <div v-if="renseignement" class="text-left space-y-3 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Détails Professionnels</p>
                    <div class="text-sm font-bold text-slate-700">Nom: <span class="font-medium">Dr. {{ medecinSelect.name }}</span></div>
                    <div class="text-sm font-bold text-slate-700">Spécialité: <span class="font-medium text-blue-600 uppercase">{{ medecinSelect.speciality }}</span></div>
                    <div class="text-sm font-bold text-slate-700">Département: <span class="font-medium">{{ medecinSelect.departement }}</span></div>
                    <div class="text-[10px] text-slate-400 font-mono mt-2">REF-ID: {{ medecinSelect.id }}</div>
                </div>
                <p v-else class="text-slate-500 text-sm mb-8 font-semibold leading-relaxed">
                    {{ delectModal ? 'Voulez-vous vraiment retirer ce praticien de la base ?' : 'Confirmez-vous l\'inscription de ce médecin dans le registre ?' }}
                </p>

                <div class="flex gap-4">
                    <button @click="closeAddModal(); closeDelModal(); closeDetail();" class="flex-1 py-3.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all text-[10px] uppercase tracking-widest">
                        Annuler
                    </button>
                    <button v-if="!renseignement" @click="delectModal ? confirmDelect() : ConfirmAdd()" 
                        class="flex-1 py-3.5 rounded-xl font-bold text-white transition-all text-[10px] uppercase tracking-widest shadow-lg"
                        :class="delectModal ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'">
                        Confirmer
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
