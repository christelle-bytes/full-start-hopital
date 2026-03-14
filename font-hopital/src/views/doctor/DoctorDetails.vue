<script setup>
import { ref } from "vue";
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const availible = ref(false);
</script>

<template>
  <div class="min-h-screen bg-slate-50 pb-12">
    <div class="h-48 bg-gradient-to-r from-blue-700 to-indigo-600 w-full"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="space-y-6">
          <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="p-6 text-center">
              <div class="relative inline-block">
                <img 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300" 
                  alt="Doctor" 
                  class="w-32 h-32 rounded-2xl object-cover mx-auto shadow-md border-4 border-white"
                />
                <span 
                  :class="availible ? 'bg-emerald-500' : 'bg-rose-500'"
                  class="absolute bottom-2 right-2 w-6 h-6 border-4 border-white rounded-full transition-colors duration-300"
                ></span>
              </div>
              
              <h1 class="mt-4 text-2xl font-bold text-slate-800">{{ currentUser.name }}</h1>
              <p class="text-blue-600 font-medium">{{ currentUser.speciality }}</p>
            </div>

            <div class="px-6 pb-6">
              <div 
                @click="availible = !availible"
                class="flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border"
                :class="availible ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'"
              >
                <span class="text-sm font-bold" :class="availible ? 'text-emerald-700' : 'text-rose-700'">
                  {{ availible ? 'EN SERVICE' : 'HORS SERVICE' }}
                </span>
                
                <div 
                  class="w-12 h-6 flex items-center rounded-full p-1 duration-300 ease-in-out"
                  :class="availible ? 'bg-emerald-500' : 'bg-slate-300'"
                >
                  <div 
                    class="bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out"
                    :class="{ 'translate-x-6': availible }"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-center">
              <p class="text-2xl font-bold text-slate-800">12+</p>
              <p class="text-xs text-slate-500 uppercase font-semibold">Expérience</p>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-center">
              <p class="text-2xl font-bold text-slate-800">4.9</p>
              <p class="text-xs text-slate-500 uppercase font-semibold">Note Patients</p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2 space-y-6">
          
          <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h3 class="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <span class="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </span>
              À propos du Docteur
            </h3>
            <p class="text-slate-600 leading-relaxed">
              Le Docteur {{ currentUser.name }} est expert en {{ currentUser.speciality }} au sein du département <strong>{{ currentUser.departement }}</strong>. 
              Vous pouvez modifier votre disponibilité en temps réel pour informer vos patients et le personnel administratif.
            </p>
          </div>

          <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 transition-opacity duration-300" :class="{ 'opacity-50 pointer-events-none': !availible }">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-bold text-slate-800">Prochains créneaux</h3>
              <span v-if="!availible" class="text-rose-500 text-xs font-bold italic">Planning suspendu</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <button v-for="time in ['09:00', '10:30', '14:00', '15:30']" :key="time" class="p-3 border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-500 hover:bg-blue-50 transition-all">
                {{ time }}
              </button>
            </div>
          </div>

          <div class="bg-blue-900 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
            <div class="relative z-10">
              <h3 class="text-xl font-bold mb-2">Espace Praticien</h3>
              <p class="text-blue-200 text-sm mb-6">Gérez vos dossiers patients et vos rapports hebdomadaires.</p>
              <button class="bg-white text-blue-900 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                Accéder au portail
              </button>
            </div>
            <svg class="absolute right-0 top-0 h-full w-48 text-blue-800 transform translate-x-12 opacity-50" fill="currentColor" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" /></svg>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
