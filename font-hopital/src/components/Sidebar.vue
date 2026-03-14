<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuth } from "@/store/auth";
import Swal from 'sweetalert2';

const props = defineProps(["role"]);
const route = useRoute();
const router = useRouter();
const { logout, user } = useAuth();

const menuConfig = {
  admin: [
    { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
    { name: "Utilisateurs", path: "/admin/users", icon: "👥" },
    { name: "Médecins", path: "/admin/doctors", icon: "👨‍⚕️" },
    { name: "Réceptionnistes", path: "/admin/receptionists", icon: "🛎️" },
    { name: "Patients", path: "/admin/patients", icon: "🤒" },
    { name: "Rendez-vous", path: "/admin/appointments", icon: "📅" },
    { name: "Chambres", path: "/admin/rooms", icon: "🏥" },
    { name: "Historiques", path: "/admin/logs", icon: "📜" },
  ],
  doctor: [
    { name: "Dashboard", path: "/doctor/dashboard", icon: "📊" },
    { name: "Mes Patients", path: "/doctor/my-patients", icon: "📂" },
    { name: "Rendez-vous", path: "/doctor/appointments", icon: "📅" },
    { name: "Details", path: "/doctor/details-doctor", icon: "🩺" },
  ],
  receptionist: [
    { name: "Dashboard", path: "/reception/dashboard", icon: "📊" },
    { name: "Patients", path: "/reception/patients", icon: "📝" },
    { name: "Chambres", path: "/reception/rooms", icon: "🛏️" },
    { name: "Rendez-vous", path: "/reception/appointments", icon: "📅" },
  ],
};

const currentMenu = computed(() => menuConfig[props.role] || []);

const handleLogout = async () => {
  const result = await Swal.fire({
    title: 'Déconnexion ?',
    text: "Êtes-vous sûr de vouloir quitter votre session ?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444', 
    cancelButtonColor: '#6b7280',  
    confirmButtonText: 'Oui, me déconnecter',
    cancelButtonText: 'Annuler',
    background: '#0f172a', 
    color: '#ffffff',
    reverseButtons: true 
  });
  if (result.isConfirmed) {
    logout();
    router.push("/login");
  }
};
</script>

<template>
  <aside class="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm font-sans">
    
    <div class="p-8 border-b border-slate-100">
      <h1 class="text-2xl font-bold flex items-center gap-3 text-slate-900" style="font-family: 'Playfair Display', serif;">
        <span class="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-100 text-base">🏥</span> 
        <span class="tracking-tight">App <span class="text-blue-600">Hospital</span></span>
      </h1>
      <p class="text-[10px] text-slate-400 mt-2 uppercase tracking-[0.3em] font-black">
        {{ props.role }}
      </p>
    </div>

    <nav class="flex-1 p-6 space-y-2">
      <router-link
        v-for="item in currentMenu"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group border"
        :class="
          route.path === item.path
            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100'
            : 'bg-transparent border-transparent text-slate-500 hover:bg-slate-50 hover:text-blue-600'
        "
      >
        <span class="text-lg group-hover:scale-110 transition-transform">{{ item.icon }}</span>
        <span class="font-bold text-sm tracking-wide">{{ item.name }}</span>
      </router-link>
    </nav>

    <div class="p-6 bg-slate-50/50 border-t border-slate-100">
      <div class="flex items-center gap-4 mb-6 px-1">
        <div class="h-12 w-12 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center shrink-0 shadow-sm">
          <span class="text-[8px] uppercase font-black text-slate-400">User</span>
          <span class="text-sm font-extrabold text-blue-600 leading-none">
            {{ user?.name?.charAt(0) }}{{ user?.name?.split(' ')[1]?.charAt(0) || '' }}
          </span>
        </div>
        
        <div class="overflow-hidden">
          <p class="text-sm font-bold text-slate-900 truncate">{{ user?.name }}</p>
          <div class="flex items-center gap-1.5 mt-0.5">
            <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
            <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">En Ligne</span>
          </div>
        </div>
      </div>
      
      <button
        @click="handleLogout"
        class="w-full flex items-center justify-center gap-2 bg-white hover:bg-red-50 text-slate-400 hover:text-red-600 py-3 rounded-xl transition-all text-[11px] font-black uppercase tracking-widest border border-slate-200 hover:border-red-100 shadow-sm active:scale-95"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Déconnexion
      </button>
    </div>
  </aside>
</template>

<style scoped></style>
