<template>
  <div class="min-h-screen flex flex-col bg-[#FAF8F4] selection:bg-[#E6F4F7] selection:text-[#122B4A] overflow-x-hidden w-full max-w-full pb-20 sm:pb-0">
    <HeaderNav />
    
    <main class="flex-grow w-full overflow-x-hidden">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <FooterNav />
    <QuickContactFloating />
  </div>
</template>

<script setup>
import HeaderNav from './components/HeaderNav.vue'
import FooterNav from './components/FooterNav.vue'
import QuickContactFloating from './components/QuickContactFloating.vue'
</script>

<style>
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
