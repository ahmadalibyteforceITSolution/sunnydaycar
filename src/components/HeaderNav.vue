<template>
  <header class="sticky top-0 z-50 w-full glass-header border-b border-[#E8E2D6] shadow-[0_8px_30px_rgba(18,43,74,0.06)] transition-all">
    <nav class="max-w-[1440px] mx-auto px-4 sm:px-8">
      <div class="flex items-center justify-between h-[64px] lg:h-[80px] gap-3">

        <!-- Brand Identity (HQ Design Editorial Serif + Tracked Micro-Subtitle) -->
        <router-link to="/" class="flex items-center gap-3 min-w-0 group shrink-0">
          <div class="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-1 ring-[#E8E2D6] bg-white shadow-sm group-hover:ring-[#0E7490] transition-all shrink-0">
            <img
              src="/favicon-96x96.png"
              width="44"
              height="44"
              alt="Sunny Skies Daycare"
              title="Sunny Skies Daycare Official Logo Lorton VA"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex flex-col leading-none min-w-0">
            <span class="text-lg sm:text-[21px] font-display font-normal text-[#122B4A] tracking-tight group-hover:text-[#0E7490] transition-colors truncate">
              Sunny Skies Daycare
            </span>
            <span class="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#64748B] font-medium mt-1 truncate">
              Licensed Home Childcare · Lorton
            </span>
          </div>
        </router-link>

        <!-- Center Desktop Navigation (Uppercase Tracked Editorial Links) -->
        <div class="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          <router-link
            v-for="item in navLinks"
            :key="item.to"
            :to="item.to"
            class="relative py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap"
            :class="isLinkActive(item.to)
              ? 'text-[#0E7490]'
              : 'text-[#122B4A]/80 hover:text-[#0E7490]'"
          >
            {{ item.label }}
            <span
              v-if="isLinkActive(item.to)"
              class="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0E7490]"
            ></span>
          </router-link>
        </div>

        <!-- Right Desktop Actions (Circular Call Utility + Pill CTA) -->
        <div class="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'header_cta' })"
            class="w-10 h-10 rounded-full bg-white hover:bg-[#F4EFE6] text-[#122B4A] border border-[#E8E2D6] hover:border-[#0E7490]/50 flex items-center justify-center transition-all shadow-xs"
            title="Call Director Directly: (703) 606-1557"
            aria-label="Call Sunny Skies Daycare at (703) 606-1557"
          >
            <Phone class="w-4 h-4 text-[#0E7490]" />
          </a>

          <button
            @click="isAppointmentModalOpen = true"
            class="tecture-btn-primary px-5 xl:px-6 py-3 cursor-pointer"
          >
            <Calendar class="w-3.5 h-3.5 text-[#FCD34D] shrink-0" />
            <span>Book a Free Tour</span>
          </button>
        </div>

        <!-- Mobile Right Actions (Compact Phone, WhatsApp & Menu Toggle like HQ Design) -->
        <div class="lg:hidden flex items-center gap-2 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'header_mobile' })"
            class="w-9 h-9 rounded-xl bg-white hover:bg-[#F4EFE6] text-[#122B4A] border border-[#E8E2D6] flex items-center justify-center transition-colors"
            aria-label="Call Sunny Skies Daycare"
          >
            <Phone class="w-4 h-4 text-[#0E7490]" />
          </a>

          <a
            href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20enrollment."
            target="_blank"
            rel="noopener noreferrer"
            @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'header_mobile' })"
            class="w-9 h-9 rounded-xl bg-white hover:bg-[#EEF7F1] text-[#15803D] border border-[#E8E2D6] flex items-center justify-center transition-colors"
            aria-label="WhatsApp Sunny Skies Daycare"
          >
            <IconWhatsApp class="w-4 h-4 fill-current" />
          </a>

          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="w-9 h-9 rounded-xl bg-[#122B4A] hover:bg-[#0E7490] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            :aria-expanded="mobileMenuOpen"
          >
            <Menu v-if="!mobileMenuOpen" class="w-4 h-4" />
            <X v-else class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileMenuOpen" class="lg:hidden border-t border-[#E8E2D6] py-5 space-y-1.5 bg-[#FAF8F4]">
          <div class="px-2 pb-3 mb-2 border-b border-[#E8E2D6] flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#4B5B73]">
            <span class="inline-flex items-center gap-1 bg-white border border-[#E8E2D6] text-[#15803D] px-2.5 py-1 rounded-full">
              <Check class="w-3 h-3" /> Subsidies Accepted
            </span>
            <span class="inline-flex items-center gap-1 bg-white border border-[#E8E2D6] text-[#0E7490] px-2.5 py-1 rounded-full">
              <ShieldCheck class="w-3 h-3" /> Military MCCYN
            </span>
            <span class="inline-flex items-center gap-1 bg-white border border-[#E8E2D6] text-[#D97706] px-2.5 py-1 rounded-full">
              <Award class="w-3 h-3" /> CDA Certified
            </span>
          </div>

          <router-link
            v-for="item in navLinks"
            :key="item.to"
            @click="mobileMenuOpen = false"
            :to="item.to"
            class="block px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            :class="isLinkActive(item.to)
              ? 'text-[#0E7490] bg-white border border-[#E8E2D6]'
              : 'text-[#122B4A] hover:bg-white'"
          >
            {{ item.label }}
          </router-link>

          <div class="pt-4 mt-3 border-t border-[#E8E2D6] flex flex-col gap-2.5 px-1">
            <a
              href="tel:+17036061557"
              @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'mobile_menu' })"
              class="tecture-btn-primary w-full py-3.5"
            >
              <Phone class="w-3.5 h-3.5 text-[#FCD34D]" />
              <span>Call Director: (703) 606-1557</span>
            </a>
            <button
              @click="mobileMenuOpen = false; isAppointmentModalOpen = true"
              class="tecture-btn-outline w-full py-3.5 bg-white cursor-pointer"
            >
              <Calendar class="w-3.5 h-3.5 text-[#0E7490]" />
              <span>Book a Free In-Person Tour</span>
            </button>
          </div>
        </div>
      </transition>
    </nav>

    <!-- Global Appointment Booking Modal -->
    <AppointmentModal
      :is-open="isAppointmentModalOpen"
      @close="isAppointmentModalOpen = false"
    />
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  Phone, Calendar, Menu, X, Award, Check, ShieldCheck
} from 'lucide-vue-next'
import IconWhatsApp from './icons/IconWhatsApp.vue'
import AppointmentModal from './AppointmentModal.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'

const route = useRoute()
const mobileMenuOpen = ref(false)
const isAppointmentModalOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Programs' },
  { to: '/about', label: 'About' },
  { to: '/citations', label: 'Accreditations' },
  { to: '/blog', label: 'Guides' },
  { to: '/contact', label: 'Contact' },
]

const isLinkActive = (to) => {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>
