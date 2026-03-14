<script setup>
import { useNotifications } from '@/store/Notification';
const { notifications } = useNotifications()

</script>


<template>
  <div class="fixed top-5 right-5 z-[100] flex flex-col gap-3 w-80">
    <transition-group name="list">
      <div v-for="n in notifications" :key="n.id" 
        :class="[
          'p-4 rounded-2xl shadow-lg border flex items-center gap-3 transition-all duration-300',
          n.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
        ]">
        <svg v-if="n.type === 'success'" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-sm font-bold">{{ n.message }}</p>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.list-enter-from { opacity: 0; transform: translateX(30px); }
.list-leave-to { opacity: 0; transform: scale(0.9); }
</style>