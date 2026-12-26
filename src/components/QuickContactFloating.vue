<template>
  <div>
    <!-- DESKTOP / TABLET: HQ Design Floating Layout (Bottom-Left WhatsApp + Bottom-Right Dark Pill & Call Circle) -->
    <a
      href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20childcare%20enrollment."
      target="_blank"
      rel="noopener noreferrer"
      @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'floating_desktop' })"
      class="hidden sm:flex fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-[#15803D] hover:bg-[#166534] text-white items-center justify-center shadow-xl border-2 border-white/85 transition-all hover:scale-105"
      title="Chat on WhatsApp: (703) 606-1557"
      aria-label="WhatsApp Sunny Skies Daycare"
    >
      <IconWhatsApp class="w-6 h-6 fill-current" />
    </a>

    <div class="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
      <button
        v-if="showScrollTop"
        @click="scrollToTop"
        class="w-10 h-10 rounded-full bg-white text-[#122B4A] shadow-md border border-[#E8E2D6] flex items-center justify-center hover:bg-[#F4EFE6] transition-all cursor-pointer"
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <ArrowUp class="w-4 h-4" />
      </button>

      <button
        @click="isModalOpen = true"
        class="bg-[#122B4A] hover:bg-[#0E7490] text-white px-4 py-2.5 rounded-full shadow-xl border border-[#E8E2D6]/20 transition-all flex items-center gap-2 cursor-pointer text-xs font-semibold tracking-wide"
        title="Schedule a Free Private Tour"
      >
        <span class="w-2 h-2 rounded-full bg-[#FCD34D] animate-pulse"></span>
        <Calendar class="w-3.5 h-3.5 text-[#FCD34D]" />
        <span>Free Daycare Tour</span>
      </button>

      <a
        href="tel:+17036061557"
        @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'floating_desktop' })"
        class="w-12 h-12 rounded-full bg-[#0E7490] hover:bg-[#0B5E75] text-white flex items-center justify-center shadow-xl border-2 border-white/85 transition-all hover:scale-105"
        title="Call Director: +1 (703) 606-1557"
        aria-label="Direct Call to Sunny Skies Daycare"
      >
        <Phone class="w-5 h-5 text-[#FCD34D]" />
      </a>
    </div>

    <!-- MOBILE PERSISTENT BOTTOM BAR: Call Now (Primary) | WhatsApp | Book Tour -->
    <div class="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E8E2D6] shadow-[0_-6px_20px_rgba(18,43,74,0.08)]">
      <div class="grid grid-cols-[1.5fr_1.1fr_1.1fr] w-full">
        <a
          href="tel:+17036061557"
          @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'floating_mobile' })"
          class="flex items-center justify-center gap-2 bg-[#122B4A] active:bg-[#0B1D35] text-white py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] transition-colors"
          title="Call Sunny Skies Daycare: (703) 606-1557"
          aria-label="Call Now"
        >
          <Phone class="w-4 h-4 text-[#FCD34D] shrink-0" />
          <span class="text-xs font-bold tracking-tight">Call Now</span>
        </a>

        <a
          href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20childcare%20enrollment."
          target="_blank"
          rel="noopener noreferrer"
          @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'floating_mobile' })"
          class="flex flex-col items-center justify-center gap-1 bg-[#EEF7F1] active:bg-[#dcfce7] text-[#15803D] pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] border-r border-[#E8E2D6] transition-colors"
          title="WhatsApp Sunny Skies Daycare: (703) 606-1557"
          aria-label="WhatsApp"
        >
          <IconWhatsApp class="w-4 h-4 fill-current shrink-0" />
          <span class="text-[11px] font-semibold leading-none">WhatsApp</span>
        </a>

        <button
          type="button"
          @click="isModalOpen = true"
          class="flex flex-col items-center justify-center gap-1 bg-white active:bg-[#FAF8F4] text-[#122B4A] pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] cursor-pointer transition-colors"
          title="Book an In-Person Daycare Tour"
          aria-label="Book Tour"
        >
          <CalendarCheck class="w-4 h-4 text-[#0E7490] shrink-0" />
          <span class="text-[11px] font-semibold leading-none">Book Tour</span>
        </button>
      </div>
    </div>

    <!-- Integrated Lead Capture Modal -->
    <AppointmentModal
      :is-open="isModalOpen"
      @close="isModalOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineAsyncComponent } from 'vue'
import { Phone, ArrowUp, Calendar, CalendarCheck } from 'lucide-vue-next'
import IconWhatsApp from './icons/IconWhatsApp.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'
const AppointmentModal = defineAsyncComponent(() => import('./AppointmentModal.vue'))

const showScrollTop = ref(false)
const isModalOpen = ref(false)

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
