<script setup>
import { ref, computed, onMounted } from 'vue'
import Chart from 'chart.js/auto'



const patients = JSON.parse(localStorage.getItem('patients') || '[]')

const doctor = JSON.parse(localStorage.getItem('doctor') || '{}')

const staff = JSON.parse(localStorage.getItem('hospital_users') || '[]')

const receptionniste = JSON.parse(localStorage.getItem('receptionniste') || '[]')

const patientSorti = computed(() => {

    return patients.filter(x => x.status === 'Discharged')

})

const patientDedans = computed(() => {

    return patients.filter(x => x.status !== 'Discharged')

})

const patientHospitalise = computed(() => {

    return patients.filter(x => x.status !== 'Discharged' && x.status !== 'Consultation')

})



const patientDash = computed(() => {

    return patients.slice(-4).reverse()

})



const chartRef = ref(null)

onMounted(() => {
    new Chart(chartRef.value, {
        type: 'bar',
        data: {
            labels: ['Admissions', 'Sorties', 'Urgences'],
            datasets: [{
                label: 'Activité Hospitalière',
                data: [patients.length, patientSorti.value.length, patientHospitalise.value.length],
                backgroundColor: [
                    '#3b82f6',
                    '#22c55e',
                    '#ef4444'
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    })
})
</script>





<template>
  <div class="bg-slate-50 min-h-screen py-10 px-6 font-sans text-slate-700">
    
    <div class="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60">
      <div>
        <h1 class="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight" style="font-family: 'Playfair Display', serif;">
          Tableau de Bord Administratif
        </h1>
        <p class="text-slate-500 font-medium mt-1">
          Analyse globale des performances et flux opérationnels.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <div class="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-400 uppercase tracking-widest bg-white shadow-sm">
          <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          30 Derniers Jours
        </div>
        <button class="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-slate-200 hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2a4 4 0 10-8 0v2m8-2v2m7-2v2m3-2v-2a4 4 0 10-8 0v2m8-2v2M12 3v1m0 16v1m9-9h-1M3 12H2m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" /></svg>
          Exporter Rapport
        </button>
      </div>
    </div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      
      <div class="bg-white rounded-3xl p-7 shadow-sm border border-slate-100 group hover:border-blue-400 transition-all duration-300">
        <div class="flex justify-between items-start mb-5">
          <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
          <span class="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">+{{ patientDedans.length }}</span>
        </div>
        <h3 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em] mb-1">Patients Actifs</h3>
        <p class="text-3xl font-bold text-slate-900 leading-none">{{ patientDedans.length }}</p>
      </div>

      <div class="bg-white rounded-3xl p-7 shadow-sm border border-slate-100 group hover:border-purple-400 transition-all duration-300">
        <div class="flex justify-between items-start mb-5">
          <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 group-hover:bg-purple-600 group-hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a2 2 0 01-1.78.01l-.672-.336a6 6 0 00-3.86-.517l-2.388.477a2 2 0 00-1.023.547 2.046 2.046 0 00-.505 1.488l.492 4.428a2 2 0 002.002 1.778h12.164a2 2 0 002.002-1.778l.492-4.428a2.046 2.046 0 00-.505-1.488zM12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z" /></svg>
          </div>
          <span class="text-[10px] font-black text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 uppercase">Staff</span>
        </div>
        <h3 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em] mb-1">Spécialistes</h3>
        <p class="text-3xl font-bold text-slate-900 leading-none">{{ doctor.length }}</p>
      </div>

      <div class="bg-white rounded-3xl p-7 shadow-sm border border-slate-100 group hover:border-amber-400 transition-all duration-300">
        <div class="flex justify-between items-start mb-5">
          <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 group-hover:bg-amber-600 group-hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          </div>
        </div>
        <h3 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em] mb-1">Accueil & RH</h3>
        <p class="text-3xl font-bold text-slate-900 leading-none">{{ receptionniste.length }}</p>
      </div>

      <div class="bg-white rounded-3xl p-7 shadow-sm border border-slate-100 group hover:border-emerald-400 transition-all duration-300">
        <div class="flex justify-between items-start mb-5">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <span class="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">+8.4%</span>
        </div>
        <h3 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em] mb-1">Chiffre d'Affaire</h3>
        <p class="text-3xl font-bold text-slate-900 leading-none">184,320€</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 mb-10">
      <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
        <div>
          <h3 class="text-2xl font-bold text-slate-900" style="font-family: 'Playfair Display', serif;">Activité Hospitalière</h3>
          <p class="text-sm text-slate-400 font-medium">Flux des admissions vs sorties en temps réel</p>
        </div>
        
        <div class="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
          <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm text-[10px] font-black text-blue-600 uppercase tracking-widest border border-slate-100">
            <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Admissions
          </div>
          <div class="flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span> Sorties
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div class="relative overflow-hidden bg-slate-50/50 rounded-3xl p-8 border border-slate-100">
          <p class="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-2">Entrées du jour</p>
          <div class="flex items-baseline gap-2">
            <h2 class="text-5xl font-bold text-slate-900 leading-none">{{ patients.length }}</h2>
            <span class="text-sm font-bold text-slate-400">Patients</span>
          </div>
        </div>

        <div class="relative overflow-hidden bg-slate-50/50 rounded-3xl p-8 border border-slate-100">
          <p class="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-2">Sorties autorisées</p>
          <div class="flex items-baseline gap-2">
            <h2 class="text-5xl font-bold text-slate-900 leading-none">{{ patientSorti.length }}</h2>
            <span class="text-sm font-bold text-slate-400">Guérisons</span>
          </div>
        </div>

        <div class="relative overflow-hidden bg-rose-50/30 rounded-3xl p-8 border border-rose-100">
          <p class="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] mb-2">Urgences critiques</p>
          <div class="flex items-baseline gap-2">
            <h2 class="text-5xl font-bold text-rose-600 leading-none">{{ patientHospitalise.length }}</h2>
            <span class="text-sm font-bold text-rose-400 italic">Hospitalisés</span>
          </div>
        </div>
      </div>

      <div class="h-96 w-full bg-slate-50/40 rounded-3xl border border-dashed border-slate-200 flex items-center justify-center p-6">
        <canvas ref="chartRef" id="hospitalChart" class="w-full h-full"></canvas>
      </div>
    </div>

    <div class="max-w-7xl mx-auto bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-8 border-b border-slate-50 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h3 class="text-xl font-bold text-slate-900" style="font-family: 'Playfair Display', serif;">Dernières Admissions</h3>
          <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-1">Registre temps réel</p>
        </div>
        <button class="px-5 py-2.5 rounded-xl border border-slate-200 text-[10px] font-black text-blue-600 uppercase tracking-[0.1em] hover:bg-blue-50 transition-all">
          Voir l'historique complet
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/30">
              <th class="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Patient / Identité</th>
              <th class="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Profil démographique</th>
              <th class="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Référent Médical</th>
              <th class="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">État Actuel</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="(patient, index) in patientDash" :key="index" class="hover:bg-blue-50/30 transition-all group">
              <td class="px-8 py-6">
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs group-hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200">
                    {{ patient.firstName.charAt(0) }}{{ patient.lastName.charAt(0) }}
                  </div>
                  <div>
                    <span class="block font-bold text-slate-800 text-sm uppercase tracking-tight">{{ patient.firstName }} {{ patient.lastName }}</span>
                    <span class="text-[9px] font-mono text-slate-400">ID-{{ (index + 100).toString(16).toUpperCase() }}</span>
                  </div>
                </div>
              </td>
              <td class="px-8 py-6">
                <div class="flex items-center gap-3">
                  <span class="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-lg">{{ patient.gender }}</span>
                  <span class="text-xs font-medium text-slate-400 italic">{{ patient.age }} ans</span>
                </div>
              </td>
              <td class="px-8 py-6">
                <span class="px-3 py-1.5 bg-blue-50 rounded-xl text-[10px] font-black text-blue-600 border border-blue-100">
                  REF: {{ patient.doctorId }}
                </span>
              </td>
              <td class="px-8 py-6">
                <span class="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] font-black rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-widest shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {{ patient.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>



<style scoped></style>
