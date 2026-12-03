<template>
  <div>
    <!-- DESKTOP / TABLET: Floating Call & WhatsApp Pill on Bottom-Right -->
    <div class="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
      <!-- Back to Top Button -->
      <button 
        v-if="showScrollTop"
        @click="scrollToTop"
        class="w-10 h-10 rounded-full bg-white text-[#0A3366] shadow-lg border border-gray-200 flex items-center justify-center hover:bg-[#ECF5FB] hover:text-[#00BDE0] transition-all duration-200 cursor-pointer"
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <ArrowUp class="w-4 h-4 text-[#0A3366]" />
      </button>

      <!-- Quick Tour Button -->
      <button 
        @click="isModalOpen = true"
        class="group bg-white hover:bg-[#ECF5FB] text-[#0A3366] px-4 py-2.5 rounded-full shadow-lg border border-[#00BDE0]/40 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer text-xs font-bold"
        title="Schedule a Tour"
      >
        <Calendar class="w-3.5 h-3.5 text-[#00BDE0]" />
        <span>Book Tour</span>
      </button>

      <!-- WhatsApp Button -->
      <a 
        href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20childcare%20enrollment."
        target="_blank"
        rel="noopener noreferrer"
        @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'floating_desktop' })"
        class="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 border border-white text-xs font-bold"
        title="Chat on WhatsApp: +1 (703) 606-1557"
        aria-label="WhatsApp"
      >
        <IconWhatsApp class="w-4 h-4 fill-current shrink-0" />
        <span>WhatsApp</span>
      </a>

      <!-- Direct Phone Call Button -->
      <a 
        href="tel:+17036061557"
        @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'floating_desktop' })"
        class="group flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#031B4E] to-[#0A3366] hover:from-[#0A3366] hover:to-[#00BDE0] text-white px-4 py-2.5 rounded-full shadow-lg border border-[#00BDE0]/30 transition-all duration-300 transform hover:-translate-y-0.5 text-xs font-bold"
        title="Call Sunny Skies Daycare: +1 (703) 606-1557"
        aria-label="Direct Call to Sunny Skies Daycare"
      >
        <Phone class="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
        <span>(703) 606-1557</span>
      </a>
    </div>

    <!-- MOBILE PERSISTENT BOTTOM BAR: Call | WhatsApp us | Book -->
    <div 
      class="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <div class="grid grid-cols-[1fr_2fr_1fr] w-full">
        <!-- 1. Direct Phone Call -->
        <a 
          href="tel:+17036061557"
          @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'floating_mobile' })"
          class="flex flex-col items-center justify-center gap-1 bg-white active:bg-gray-100 text-[#0F2A2A] pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-colors"
          title="Call Sunny Skies Daycare: (703) 606-1557"
          aria-label="Call"
        >
          <Phone class="w-5 h-5 fill-current shrink-0" />
          <span class="text-xs font-semibold leading-none tracking-tight">Call</span>
        </a>

        <!-- 2. WhatsApp us (Prominent Center Green Block) -->
        <a 
          href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20childcare%20enrollment."
          target="_blank"
          rel="noopener noreferrer"
          @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'floating_mobile' })"
          class="flex flex-col items-center justify-center gap-1 bg-[#117A37] active:bg-[#0D622C] text-white pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-colors"
          title="WhatsApp Sunny Skies Daycare: (703) 606-1557"
          aria-label="WhatsApp us"
        >
          <IconWhatsApp class="w-5 h-5 fill-current shrink-0" />
          <span class="text-xs font-semibold leading-none tracking-tight">WhatsApp us</span>
        </a>

        <!-- 3. Book Tour -->
        <button 
          type="button"
          @click="isModalOpen = true"
          class="flex flex-col items-center justify-center gap-1 bg-white active:bg-gray-100 text-[#0F2A2A] pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] cursor-pointer transition-colors"
          title="Book an In-Person Daycare Tour"
          aria-label="Book"
        >
          <CalendarCheck class="w-5 h-5 shrink-0" />
          <span class="text-xs font-semibold leading-none tracking-tight">Book</span>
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
