<script setup>
import { ref, computed } from 'vue';

// --- RÉCUPÉRATION DE L'ADMIN CONNECTÉ ---
const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Admin', role: 'ADMIN' };

/********les tableaus d'affichage*********/
const Chambres = ref(JSON.parse(localStorage.getItem('chambres')) || [])

// --- FONCTION DE LOG (Lien avec le Journal d'Audit) ---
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

/********les constantes**********/
const NumChanbre = ref('')
const etagChambre = ref('')
const depChambre = ref('Maternité')
const capaciChambre = ref('')
const gameChambre = ref('Standard')
const statusChambre = ref('Disponible')
const ndlDispo = ref('')
const showModal = ref(false)
const delectModal = ref(false)
const chambreSup = ref(null)
const modifBtn = ref(false)
const fitrageNum = ref('all')
const fitrageEtage = ref('all')
const filtrageStatus = ref('all')
const chambreModifier = ref(null)

const chambres = computed(() => {
    let result = [...Chambres.value]

    if (fitrageNum.value !== 'all') {
        result = result.filter(
            Chambre => Chambre.number === fitrageNum.value
        )
    }

    if (fitrageEtage.value !== 'all') {
        result = result.filter(
            Chambre => Chambre.etage == fitrageEtage.value
        )
    }

    if (filtrageStatus.value !== 'all') {
        result = result.filter(
            Chambre => Chambre.status === filtrageStatus.value
        )
    }

    return result
})

const numeros = computed(() =>
    [...new Set(Chambres.value.map(c => c.number))]
)

const etages = computed(() =>
    [...new Set(Chambres.value.map(c => c.etage))]
)

//*******************les functions*************** */
//rapport avec ajout
function AddChambre() {
    showModal.value = true
}

function closeAddModal() {
    showModal.value = false
}

function ConfirmAdd() {
    modifBtn.value = false
    const chambre = {
        number: NumChanbre.value,
        etage: etagChambre.value,
        departement: depChambre.value,
        capacity: capaciChambre.value,
        disponible: ndlDispo.value,
        game: gameChambre.value,
        status: statusChambre.value,
        id: Date.now(),
    }
    Chambres.value.push(chambre)
    localStorage.setItem('chambres', JSON.stringify(Chambres.value))

    // 📝 AJOUT DU LOG
    addLog('CRÉATION', `A ajouté la chambre N°${chambre.number} au département ${chambre.departement}.`);

    NumChanbre.value = ''
    etagChambre.value = ''
    depChambre.value = 'Maternité'
    capaciChambre.value = ''
    gameChambre.value = 'Standard'
    statusChambre.value = 'Disponible'
    ndlDispo.value = ''

    showModal.value = false
}

//rapport avec suppression
function delectChambre(chambre) {
    delectModal.value = true
    chambreSup.value = chambre
}

function closeDelModal() {
    delectModal.value = false
}

function confirmDelect() {
    const numToDelete = chambreSup.value?.number || 'Inconnu';

    Chambres.value = Chambres.value.filter(cha => cha.id !== chambreSup.value.id)
    localStorage.setItem('chambres', JSON.stringify(Chambres.value))

    // 📝 AJOUT DU LOG
    addLog('SUPPRESSION', `A supprimé la chambre N°${numToDelete} de l'inventaire.`);

    delectModal.value = false
    chambreSup.value = null
}

//function de modification
function modifChambre(params) {
    chambreModifier.value = params

    NumChanbre.value = params.number
    etagChambre.value = params.etage
    depChambre.value = params.departement
    capaciChambre.value = params.capacity
    gameChambre.value = params.game
    statusChambre.value = params.status
    ndlDispo.value = params.disponible

    modifBtn.value = true
}

function validModif() {
    const chambre = {
        number: NumChanbre.value,
        etage: etagChambre.value,
        departement: depChambre.value,
        capacity: capaciChambre.value,
        disponible: ndlDispo.value,
        game: gameChambre.value,
        status: statusChambre.value,
        id: chambreModifier.value.id,
    }
    const index = Chambres.value.findIndex(x => x.id === chambreModifier.value.id)
    if (index !== -1) {
        Chambres.value[index] = chambre
        localStorage.setItem('chambres', JSON.stringify(Chambres.value))
        
        // 📝 AJOUT DU LOG
        addLog('MODIFICATION', `A mis à jour les informations de la chambre N°${chambre.number}.`);
    }

    modifBtn.value = false
    chambreModifier.value = null

    NumChanbre.value = ''
    etagChambre.value = ''
    depChambre.value = 'Maternité'
    capaciChambre.value = ''
    gameChambre.value = 'Standard'
    statusChambre.value = 'Disponible'
    ndlDispo.value = ''
}

//Details de chaque chambre
const chambreSelect = ref(null)
const renseignement = ref(false)
function detailsRecptionniste(medecin) {
    renseignement.value = true
    chambreSelect.value = medecin
}
function closeDetail() {
    renseignement.value = false
    chambreSelect.value = null
}
</script>


<template>
    <div class="bg-gray-100 min-h-screen py-8 px-4 sm:px-10 font-sans text-gray-700">
 
        <div class="max-w-7xl mx-auto mb-6 flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div>
                <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
                    Gestion des Chambres
                </h1>
                <p class="text-gray-500 text-sm font-medium">Administration du parc hospitalier</p>
            </div>
            <div class="hidden md:block">
                <span class="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-blue-200">
                    Hôpital Central
                </span>
            </div>
        </div>
 
        <div class="max-w-7xl mx-auto bg-white shadow-sm rounded-xl p-6 mb-8 border border-gray-200">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[12px] font-bold text-gray-500 uppercase">Numéro</label>
                    <select v-model="fitrageNum" class="w-full border border-gray-300 bg-white rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-semibold text-gray-700">
                        <option value="all">Tous les numéros</option>
                        <option v-for="num in numeros" :key="num" :value="num">{{ num }}</option>
                    </select>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[12px] font-bold text-gray-500 uppercase">Étage</label>
                    <select v-model="fitrageEtage" class="w-full border border-gray-300 bg-white rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-semibold text-gray-700">
                        <option value="all">Tous les étages</option>
                        <option v-for="etage in etages" :key="etage" :value="etage">Étage {{ etage }}</option>
                    </select>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="ml-1 text-[12px] font-bold text-gray-500 uppercase">Statut</label>
                    <select v-model="filtrageStatus" class="w-full border border-gray-300 bg-white rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-semibold text-gray-700">
                        <option value="all">Tous les statuts</option>
                        <option value="Disponible">🟢 Disponible</option>
                        <option value="Occupée">🟠 Occupée</option>
                        <option value="Maintenance">🔴 Maintenance</option>
                    </select>
                </div>
            </div>
        </div>
 
        <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">

            <div class="lg:col-span-8 space-y-4">
                <div v-for="chambre in chambres" :key="chambre.id"
                    class="bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-400 transition-all p-5 flex items-center justify-between group">
                    
                    <div class="flex items-center gap-6">
                        <div class="h-14 w-14 rounded-xl bg-gray-50 text-gray-600 flex flex-col items-center justify-center shrink-0 border-2 border-gray-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                            <span class="text-[10px] uppercase font-bold">Étage</span>
                            <span class="text-xl font-extrabold leading-none">{{ chambre.etage }}</span>
                        </div>

                        <div class="min-w-0">
                            <div class="flex items-center gap-3 mb-1">
                                <h2 class="text-lg font-bold text-gray-900">Chambre {{ chambre.number }}</h2>
                                <span class="px-3 py-0.5 rounded-md text-[11px] font-bold border-2 uppercase tracking-wide" 
                                      :class="chambre.status === 'Disponible' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'">
                                    {{ chambre.status }}
                                </span>
                            </div>
                            <div class="flex items-center gap-4 text-sm font-semibold text-gray-500">
                                <span class="flex items-center gap-1.5 text-blue-600">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                    {{ chambre.service }}
                                </span>
                                <span class="text-gray-300">|</span>
                                <span class="flex items-center gap-1.5">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                    {{ chambre.disponible }} / {{ chambre.capacity }} lits
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-2">
                        <button @click="modifChambre(chambre)" class="p-2.5 rounded-lg bg-gray-50 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-all border border-gray-200 shadow-sm" title="Modifier">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </button>
                        <button @click="delectChambre(chambre)" class="p-2.5 rounded-lg bg-gray-50 text-gray-500 hover:bg-red-100 hover:text-red-600 transition-all border border-gray-200 shadow-sm" title="Supprimer">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

<div class="lg:col-span-4">
    <div class="bg-white rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 sticky top-8 overflow-hidden">
        
        <div class="pt-8 pb-4 px-8">
            <h2 class="text-2xl font-bold text-slate-800 tracking-tight" style="font-family: 'Playfair Display', serif;">
                {{ modifBtn ? 'Éditer l\'unité' : 'Nouvelle Unité' }}
            </h2>
            <div class="h-1 w-12 bg-blue-500 mt-2 rounded-full"></div>
        </div>

        <form @submit.prevent="AddChambre" class="p-8 pt-4 space-y-6">
            
            <div class="relative group">
                <input v-model="NumChanbre" type="text" id="num" placeholder=" "
                    class="block w-full px-4 pt-6 pb-2 text-sm font-semibold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer transition-all" required />
                <label for="num" 
                    class="absolute text-xs font-bold text-slate-400 uppercase tracking-widest duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">
                    Numéro de Chambre
                </label>
            </div>

            <div class="relative group">
                <input v-model="etagChambre" type="number" id="etage" placeholder=" "
                    class="block w-full px-4 pt-6 pb-2 text-sm font-semibold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer transition-all" required />
                <label for="etage" 
                    class="absolute text-xs font-bold text-slate-400 uppercase tracking-widest duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">
                    Étage / Niveau
                </label>
            </div>

            <div class="relative">
                <select v-model="depChambre" id="service"
                    class="block w-full px-4 pt-6 pb-2 text-sm font-semibold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:ring-0 focus:border-blue-500 peer transition-all appearance-none cursor-pointer" required>
                    <option value="" disabled selected></option>
                    <option value="maternite">Maternité</option>
                    <option value="pediatrie">Pédiatrie</option>
                    <option value="chirugie">Chirurgie</option>
                    <option value="cardiologie">Cardiologie</option>
                </select>
                <label for="service" 
                    class="absolute text-xs font-bold text-slate-400 uppercase tracking-widest duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500">
                    Département Médical
                </label>
            </div>

            <div class="grid grid-cols-2 gap-6">
                <div class="relative">
                    <input v-model="capaciChambre" type="number" id="capa" placeholder=" "
                        class="block w-full px-4 pt-6 pb-2 text-sm font-semibold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                    <label for="capa" class="absolute text-[10px] font-bold text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Lits Totaux</label>
                </div>
                <div class="relative">
                    <input v-model="ndlDispo" type="number" id="dispo" placeholder=" "
                        class="block w-full px-4 pt-6 pb-2 text-sm font-semibold text-slate-700 bg-slate-50/50 border-b-2 border-slate-200 focus:outline-none focus:border-blue-500 peer transition-all" required />
                    <label for="dispo" class="absolute text-[10px] font-bold text-slate-400 uppercase top-4 left-4 duration-300 transform -translate-y-3 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">Libres</label>
                </div>
            </div>

            <div class="flex gap-4 pt-2">
                <div class="flex-1">
                    <select v-model="statusChambre" class="w-full text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 rounded-lg p-2 focus:border-blue-400 outline-none transition-all">
                        <option value="Disponible">Disponible</option>
                        <option value="Occupée">Occupée</option>
                        <option value="Maintenance">Maintenance</option>
                    </select>
                </div>
                <div class="flex-1">
                    <select v-model="gameChambre" class="w-full text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 rounded-lg p-2 focus:border-blue-400 outline-none transition-all">
                        <option value="Standard">Standard</option>
                        <option value="Privée">Privée</option>
                        <option value="Réanimation">Réa</option>
                    </select>
                </div>
            </div>

            <div class="pt-4">
                <button v-if="modifBtn" @click="validModif" type="button" 
                    class="w-full py-4 rounded-xl bg-slate-900 text-white text-[11px] font-bold uppercase tracking-[0.3em] shadow-xl hover:bg-blue-600 transition-all active:scale-95">
                    Mettre à jour
                </button>
                <button v-else type="submit" 
                    class="w-full py-4 rounded-xl bg-blue-600 text-white text-[11px] font-bold uppercase tracking-[0.3em] shadow-lg shadow-blue-200 hover:bg-slate-900 transition-all active:scale-95">
                    Enregistrer
                </button>
            </div>
        </form>
    </div>
</div>
        </div>

        <div v-if="showModal || delectModal || renseignement" class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"></div>
            
            <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 z-10 text-center scale-100">
                <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center border-4" 
                    :class="delectModal ? 'bg-red-50 border-red-100 text-red-500' : 'bg-blue-50 border-blue-100 text-blue-600'">
                    <span class="text-2xl">{{ delectModal ? '⚠️' : 'ℹ️' }}</span>
                </div>
                
                <h3 class="text-xl font-black text-gray-900 mb-2">
                    {{ delectModal ? 'Suppression' : 'Confirmation' }}
                </h3>
                
                <p class="text-gray-500 text-sm mb-8 font-semibold leading-relaxed">
                    {{ delectModal ? 'Êtes-vous absolument sûr de vouloir supprimer cette chambre ?' : 'Souhaitez-vous valider cette action dans le système ?' }}
                </p>

                <div class="flex gap-4">
                    <button @click="closeAddModal(); closeDelModal(); closeDetail();" class="flex-1 py-3 rounded-lg bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-all text-xs uppercase">
                        Annuler
                    </button>
                    <button v-if="!renseignement" @click="delectModal ? confirmDelect() : ConfirmAdd()" 
                        class="flex-1 py-3 rounded-lg font-bold text-white transition-all text-xs uppercase"
                        :class="delectModal ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'">
                        Confirmer
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
 

<style scoped></style>
