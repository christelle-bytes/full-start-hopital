<script setup>
import Sidebar from '@/components/Sidebar.vue'
</script>
<template>
  <div class="flex min-h-screen bg-slate-50">
    <Sidebar role="admin" class="fixed inset-y-0 left-0" />
    <main class="flex-1 ml-64">
      <header class="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between">
        <h2 class="text-slate-600 font-semibold italic text-sm">Zone Administrative</h2>
      </header>
      
      <div class="p-8">
        <router-view />
      </div>
    </main>
  </div>
</template>



<style scoped>


</style>