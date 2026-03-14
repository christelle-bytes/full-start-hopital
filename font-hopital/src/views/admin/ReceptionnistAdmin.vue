<script setup>
import { computed, ref } from 'vue';

// --- RÉCUPÉRATION DE L'ADMIN CONNECTÉ ---
const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Admin', role: 'ADMIN' };

//Tableau des données
const Receptionnistes = ref(JSON.parse(localStorage.getItem('receptionniste')) || [])

// --- FONCTION DE LOG ---
const addLog = (action, details) => {
    const storedLogs = JSON.parse(localStorage.getItem("logs")) || [];
    const newEntry = {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        adminName: currentUser.name,
        role: currentUser.role,
        action: action,
        details: details
    };
    storedLogs.unshift(newEntry);
    localStorage.setItem("logs", JSON.stringify(storedLogs));
};

// constatntes de récupération des données
const receptionnisteName = ref('')
const receptionnisteAge = ref('')
const receptionnistePassword = ref('')
const receptionnisteDepartement = ref('maternite')
const receptionnistePhone = ref('')
//constantes des modales de validation
const showModal = ref(false)
const delectModal = ref(false)
//constant de suppression
const filterReceptionniste = ref(null)
//constantes de modification
const receptModif = ref(null)
const modifBtn = ref(false)

//fonctions d'ajout
function addReceptionniste(params) {
    showModal.value = true
}

function ConfirmAdd() {
    const receptionniste = {
        name: receptionnisteName.value,
        role:'recep',
        age: Number(receptionnisteAge.value),
        password: receptionnistePassword.value,
        departement: receptionnisteDepartement.value,
        phone: receptionnistePhone.value,
        id: Date.now()
    }
    Receptionnistes.value.push(receptionniste)
    localStorage.setItem('receptionniste', JSON.stringify(Receptionnistes.value))

    // 📝 AJOUT DU LOG
    addLog('CRÉATION', `A ajouté le réceptionniste : ${receptionniste.name}`);

    showModal.value = false
    receptionnisteName.value = ''
    receptionnisteAge.value = ''
    receptionnistePassword.value = ''
    receptionnisteDepartement.value = ''
    receptionnistePhone.value = ''
}

//fonctions de suppression
function delectReceptionnist(params) {
    delectModal.value = true
    filterReceptionniste.value = params
}

function confirmDelect() {
    const nameToDelete = filterReceptionniste.value?.name || 'Inconnu';
    
    Receptionnistes.value = Receptionnistes.value.filter(receptionniste => receptionniste.id !== filterReceptionniste.value.id)
    localStorage.setItem('receptionniste', JSON.stringify(Receptionnistes.value))

    // 📝 AJOUT DU LOG
    addLog('SUPPRESSION', `A supprimé le réceptionniste : ${nameToDelete}`);

    filterReceptionniste.value = null
    delectModal.value = false
}

// fonctions de modification
function modificationReceptionniste(receptionniste) {
    receptModif.value = receptionniste

    receptionnisteName.value = receptionniste.name
    receptionnisteAge.value = receptionniste.age
    receptionnistePassword.value = receptionniste.password
    receptionnisteDepartement.value = receptionniste.departement
    receptionnistePhone.value = receptionniste.phone

    modifBtn.value = true
}

function validModif() {
    const receptionniste = {
        name: receptionnisteName.value,
        age: Number(receptionnisteAge.value),
        role:'recep',
        password: receptionnistePassword.value,
        departement: receptionnisteDepartement.value,
        phone: receptionnistePhone.value,
        id: receptModif.value.id
    }
    const index = Receptionnistes.value.findIndex(receptionniste => receptionniste.id === receptModif.value.id)
    if (index !== -1) {
        Receptionnistes.value[index] = receptionniste
        localStorage.setItem('receptionniste', JSON.stringify(Receptionnistes.value))
        
        // 📝 AJOUT DU LOG
        addLog('MODIFICATION', `A modifié les infos du réceptionniste : ${receptionniste.name}`);
    }
    
    modifBtn.value = false
    receptModif.value = null

    receptionnisteName.value = ''
    receptionnisteAge.value = ''
    receptionnistePassword.value = ''
    receptionnisteDepartement.value = ''
    receptionnistePhone.value = ''
}

//les fonctions de fermeture des modales
function closeDelModal() {
    delectModal.value = false
}
function closeAddModal() {
    showModal.value = false
}

//les données à afficher et à filtrer 
const filterName = ref('')
const filterAge = ref('all')
const filterDepartement = ref('all')
const receptionnistes = computed(() => {
    let result = Receptionnistes.value

    if (filterName.value.trim() !== '') {
        result = result.filter(r =>
            r.name.toLowerCase().includes(filterName.value.toLowerCase())
        )
    }

    if (filterAge.value !== 'all') {
        if (filterAge.value === 'young') {
            result = result.filter(r => Number(r.age) < 25)
        }
        if (filterAge.value === 'adult') {
            result = result.filter(r => Number(r.age) >= 25 && Number(r.age) < 40)
        }
        if (filterAge.value === 'papy') {
            result = result.filter(r => Number(r.age) >= 40)
        }
    }

    if (filterDepartement.value !== 'all') {
        result = result.filter(r =>
            r.departement === filterDepartement.value
        )
    }

    return result
})

const tlDepartement = computed(() => {
    let tab = []
    for (let n of Receptionnistes.value) {
        tab.push(n.departement)
    }
    return [...new Set(tab)]
})

//Details de chaque réceptionniste
const receptionnisteSelect = ref(null)
const renseignement = ref(false)
function detailsRecptionniste(receptionniste) {
    renseignement.value = true
    receptionnisteSelect.value = receptionniste
}
function closeDetail() {
    renseignement.value = false
    receptionnisteSelect.value = null
}
</script>


<template>
    <div class="bg-slate-50 min-h-screen py-10 px-6 font-sans text-slate-700">

        <div class="max-w-7xl mx-auto mb-10 flex justify-between items-center bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div>
                <h1 class="text-3xl font-bold text-slate-900 tracking-tight" style="font-family: 'Playfair Display', serif;">
                    Gestion des Réceptionnistes
                </h1>
                <p class="text-slate-500 text-sm font-medium mt-1">Consultation et gestion du personnel administratif</p>
            </div>
            <div class="hidden md:block">
                <span class="bg-blue-50 text-blue-700 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-blue-100">
                    Staff Médical
                </span>
            </div>
        </div>

        <div class="max-w-7xl mx-auto bg-white shadow-sm rounded-2xl p-6 mb-10 border border-slate-200">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Recherche</label>
                    <input v-model="filterName" type="text" placeholder="Nom du collaborateur"
                        class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-semibold">
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Âge</label>
                    <select v-model="filterAge" class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold">
                        <option value="all">Tous les profils</option>
                        <option value="young">Moins de 25 ans</option>
                        <option value="adult">25 - 40 ans</option>
                        <option value="papy">Plus de 40 ans</option>
                    </select>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Département</label>
                    <select v-model="filterDepartement" class="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer font-semibold">
                        <option value="all">Tous les départements</option>
                        <option v-for="(departement, index) in tlDepartement" :key="index">{{ departement }}</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">

            <div class="lg:col-span-8 space-y-4">
                <div v-for="receptionniste in receptionnistes" :key="receptionniste.id"
                    class="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 transition-all p-6 flex items-center justify-between group">
                    
                    <div class="flex items-center gap-6">
                        <div class="h-16 w-16 rounded-2xl bg-slate-50 text-slate-400 flex flex-col items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                            <span class="text-[10px] uppercase font-black">Staff</span>
                            <span class="text-lg font-extrabold leading-none text-slate-600 group-hover:text-white">RP</span>
                        </div>

                        <div>
                            <h2 class="text-xl font-bold text-slate-900 leading-tight">{{ receptionniste.name }}</h2>
                            <div class="flex items-center gap-4 mt-1 text-sm font-bold">
                                <span class="text-blue-600 flex items-center gap-1">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16"></path></svg>
                                    {{ receptionniste.departement }}
                                </span>
                                <span class="text-slate-300">|</span>
                                <span class="text-slate-400 font-medium italic">{{ receptionniste.age }} ans</span>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <button @click="detailsRecptionniste(receptionniste)" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                        </button>
                        <button @click="modificationReceptionniste(receptionniste)" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        </button>
                        <button @click="delectReceptionnist(receptionniste)" class="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all border border-slate-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-4">
                <div class="bg-white rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 sticky top-8 overflow-hidden">
                    <div class="pt-8 pb-4 px-8">
                        <h2 class="text-2xl font-bold text-slate-800 tracking-tight" style="font-family: 'Playfair Display', serif;">
                            {{ modifBtn ? 'Éditer Staff' : 'Nouveau Profil' }}
                        </h2>
                        <div class="h-1 w-12 bg-blue-500 mt-2 rounded-full"></div>
                    </div>

                    <form @submit.prevent="modifBtn ? validModif() : addReceptionniste()" class="p-8 pt-4 space-y-6">
                        <div class="relative group">
                            <input v-model="receptionnisteName" type="text" id="rec-name" placeholder=" "
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                            <label for="rec-name" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">Nom Complet</label>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div class="relative">
                                <input v-model="receptionnisteAge" type="number" id="rec-age" placeholder=" "
                                    class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                                <label for="rec-age" class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Âge</label>
                            </div>
                            <div class="relative">
                                <input v-model="receptionnistePassword" type="password" id="rec-pass" placeholder=" "
                                    class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                                <label for="rec-pass" class="absolute text-[10px] font-black text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Password</label>
                            </div>
                        </div>

                        <div class="relative">
                            <select v-model="receptionnisteDepartement" id="rec-dep"
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all appearance-none cursor-pointer" required>
                                <option value="" disabled selected></option>
                                <option value="Maternité">Maternité</option>
                                <option value="Pédiatrie">Pédiatrie</option>
                                <option value="Chirugie">Chirurgie</option>
                                <option value="Cardiologie">Cardiologie</option>
                            </select>
                            <label for="rec-dep" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">Département</label>
                        </div>

                        <div class="relative group">
                            <input v-model="receptionnistePhone" type="tel" id="rec-tel" placeholder=" "
                                class="block w-full px-4 pt-6 pb-2 text-sm font-bold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                            <label for="rec-tel" class="absolute text-[10px] font-black text-slate-400 uppercase tracking-widest top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Téléphone</label>
                        </div>

                        <div class="pt-4">
                            <button type="submit" 
                                class="w-full py-4 rounded-xl text-white text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 shadow-lg"
                                :class="modifBtn ? 'bg-slate-900 hover:bg-blue-600' : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'">
                                {{ modifBtn ? 'Mettre à jour' : 'Enregistrer' }}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <div v-if="showModal || delectModal || renseignement" class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"></div>
            
            <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-10 z-10 text-center border border-slate-100">
                <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center border-4" 
                    :class="delectModal ? 'bg-red-50 border-red-100 text-red-500' : 'bg-blue-50 border-blue-100 text-blue-600'">
                    <svg v-if="delectModal" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                    <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                
                <h3 class="text-2xl font-bold text-slate-900 mb-2" style="font-family: 'Playfair Display', serif;">
                    {{ delectModal ? 'Suppression' : (renseignement ? 'Détails' : 'Confirmation') }}
                </h3>
                
                <div v-if="renseignement" class="text-left space-y-3 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Fiche Collaborateur</p>
                    <div class="text-sm font-bold text-slate-700">Nom: <span class="font-medium">{{ receptionnisteSelect.name }}</span></div>
                    <div class="text-sm font-bold text-slate-700">Tel: <span class="font-medium text-blue-600">{{ receptionnisteSelect.phone }}</span></div>
                </div>
                <p v-else class="text-slate-500 text-sm mb-8 font-semibold leading-relaxed">
                    {{ delectModal ? 'Voulez-vous vraiment supprimer ce membre du staff ?' : 'Confirmez-vous l\'inscription dans le système médical ?' }}
                </p>

                <div class="flex gap-4">
                    <button @click="closeAddModal(); closeDelModal(); closeDetail();" class="flex-1 py-3.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all text-xs uppercase tracking-widest">
                        Annuler
                    </button>
                    <button v-if="!renseignement" @click="delectModal ? confirmDelect() : ConfirmAdd()" 
                        class="flex-1 py-3.5 rounded-xl font-bold text-white transition-all text-xs uppercase tracking-widest shadow-lg"
                        :class="delectModal ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-slate-900 shadow-blue-200'">
                        Confirmer
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped></style>
