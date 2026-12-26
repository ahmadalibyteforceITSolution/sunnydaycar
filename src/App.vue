<template>
  <div class="min-h-screen flex flex-col bg-[#FAF8F4] selection:bg-[#E6F4F7] selection:text-[#122B4A] overflow-x-hidden w-full max-w-full pb-20 sm:pb-0">
    <HeaderNav />
    
    <main ref="mainRef" class="flex-grow w-full overflow-x-hidden">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in" @after-enter="onPageEntered">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <FooterNav />
    <QuickContactFloating />
    <MouseBubbleEffect />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import FooterNav from './components/FooterNav.vue'
import QuickContactFloating from './components/QuickContactFloating.vue'
import MouseBubbleEffect from './components/MouseBubbleEffect.vue'
import {
  initGlobalChromeAnimations,
  initPageGsapAnimations,
  cleanupPageGsapAnimations
} from './utils/gsapAnimations.js'

const mainRef = ref(null)

const onPageEntered = () => {
  if (typeof window !== 'undefined' && !window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }
  nextTick(() => {
    initPageGsapAnimations(mainRef.value)
  })
}

onMounted(() => {
  initGlobalChromeAnimations()
  nextTick(() => {
    initPageGsapAnimations(mainRef.value)
  })
})

onUnmounted(() => {
  cleanupPageGsapAnimations()
})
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
