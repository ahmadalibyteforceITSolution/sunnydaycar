<template>
  <header class="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E8E2D6] transition-all">
    <!-- 1. Refined, Uncluttered Top Trust Bar -->
    <div class="bg-[#122B4A] text-white/90 text-[11px] sm:text-xs py-2 px-3 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <div class="flex items-center gap-3 sm:gap-6 min-w-0">
          <span class="flex items-center gap-1 text-white/95 font-medium truncate">
            <MapPin class="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span class="truncate">Lorton, VA 22079</span>
          </span>
          <span class="hidden sm:flex items-center gap-1.5 text-white/80 whitespace-nowrap shrink-0">
            <Clock class="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Mon – Fri · 6:00 AM – 6:00 PM</span>
          </span>
          <span class="hidden xl:inline-flex items-center gap-1.5 text-white/80 whitespace-nowrap shrink-0">
            <ShieldCheck class="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>VA Licensed · CDA Certified · Subsidies &amp; Military MCCYN Accepted</span>
          </span>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'topbar' })"
            class="flex items-center gap-1 text-white font-semibold hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            <Phone class="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>(703) 606-1557</span>
          </a>
          <div class="hidden md:block h-3.5 w-px bg-white/20"></div>
          <div class="hidden md:block">
            <SocialIcons variant="dark" />
          </div>
        </div>
      </div>
    </div>

    <!-- 2. Main Navigation Bar (100% Responsive from 320px to 2560px) -->
    <nav class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-[74px] gap-2 sm:gap-4">

        <!-- Brand Identity (Flexible on mobile so right actions never clip) -->
        <router-link to="/" class="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-none group">
          <div class="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden shadow-sm ring-2 ring-[#E8E2D6] bg-white group-hover:ring-[#0E7490] transition-all shrink-0">
            <img src="/favicon-96x96.png" width="44" height="44" alt="Sunny Skies Daycare" title="Sunny Skies Daycare Official Logo Lorton VA" class="w-full h-full object-cover" />
          </div>
          <div class="flex flex-col leading-tight min-w-0">
            <span class="text-[15px] min-[380px]:text-base sm:text-xl font-bold font-heading text-[#122B4A] tracking-tight group-hover:text-[#0E7490] transition-colors truncate">
              Sunny Skies Daycare
            </span>
            <span class="text-[11px] text-[#64748B] font-medium hidden sm:block truncate">
              Licensed Home Childcare · Ages Newborn – 15
            </span>
          </div>
        </router-link>

        <!-- Center Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-0.5 xl:gap-1.5 shrink-0">
          <router-link
            v-for="item in navLinks"
            :key="item.to"
            :to="item.to"
            class="relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap rounded-lg"
            :class="isLinkActive(item.to)
              ? 'text-[#122B4A] font-semibold bg-[#F4EFE6]'
              : 'text-[#4B5B73] hover:text-[#122B4A] hover:bg-[#FAF8F4]'"
          >
            {{ item.label }}
          </router-link>
        </div>

        <!-- Right Desktop High-Trust CTAs -->
        <div class="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'header_cta' })"
            class="inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2.5 rounded-full text-xs xl:text-sm font-semibold text-[#122B4A] bg-[#F4EFE6] hover:bg-[#EAE2D3] border border-[#E2D9C8] transition-all whitespace-nowrap group"
            title="Speak directly with our CDA-certified director: (703) 606-1557"
          >
            <span class="relative flex h-2 w-2 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <Phone class="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
            <span>(703) 606-1557</span>
          </a>

          <button
            @click="isAppointmentModalOpen = true"
            class="inline-flex items-center justify-center gap-1.5 xl:gap-2 px-4 xl:px-5 py-2.5 rounded-full text-xs xl:text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            <Calendar class="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span class="xl:hidden">Book Tour</span>
            <span class="hidden xl:inline">Book a Free Tour</span>
          </button>
        </div>

        <!-- Mobile Quick Call + Menu Toggle (Never Clips on Narrow Screens) -->
        <div class="lg:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'header_mobile' })"
            class="inline-flex items-center justify-center gap-1.5 bg-[#122B4A] hover:bg-[#0E7490] text-white px-2.5 min-[400px]:px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-semibold shadow-sm active:scale-95 transition-all whitespace-nowrap shrink-0"
            aria-label="Call Sunny Skies Daycare"
          >
            <Phone class="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span class="hidden min-[350px]:inline">Call</span>
            <span class="hidden sm:inline">Now</span>
          </a>

          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF8F4] hover:bg-[#F4EFE6] text-[#122B4A] border border-[#E8E2D6] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            :aria-expanded="mobileMenuOpen"
          >
            <Menu v-if="!mobileMenuOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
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
        <div v-if="mobileMenuOpen" class="lg:hidden border-t border-[#E8E2D6] py-4 space-y-1 bg-white">
          <div class="px-2 pb-3 mb-2 border-b border-[#F4EFE6] flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#4B5B73]">
            <span class="inline-flex items-center gap-1 bg-[#EEF7F1] text-[#15803D] px-2.5 py-1 rounded-full">
              <Check class="w-3 h-3" /> Subsidies Accepted
            </span>
            <span class="inline-flex items-center gap-1 bg-[#E6F4F7] text-[#0E7490] px-2.5 py-1 rounded-full">
              <ShieldCheck class="w-3 h-3" /> Military MCCYN
            </span>
            <span class="inline-flex items-center gap-1 bg-[#FEF7E6] text-[#B45309] px-2.5 py-1 rounded-full">
              <Award class="w-3 h-3" /> CDA Certified
            </span>
          </div>

          <router-link
            v-for="item in navLinks"
            :key="item.to"
            @click="mobileMenuOpen = false"
            :to="item.to"
            class="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            :class="isLinkActive(item.to)
              ? 'text-[#122B4A] bg-[#F4EFE6] font-semibold'
              : 'text-[#4B5B73] hover:bg-[#FAF8F4] hover:text-[#122B4A]'"
          >
            {{ item.label }}
          </router-link>

          <div class="pt-4 mt-2 border-t border-[#F4EFE6] flex flex-col gap-2.5 px-1">
            <a
              href="tel:+17036061557"
              @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'mobile_menu' })"
              class="w-full text-center py-3 rounded-full text-white font-semibold bg-[#122B4A] hover:bg-[#0E7490] text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone class="w-4 h-4 text-amber-300" />
              <span>Call Our Director: (703) 606-1557</span>
            </a>
            <button
              @click="mobileMenuOpen = false; isAppointmentModalOpen = true"
              class="w-full text-center py-3 rounded-full text-[#122B4A] font-semibold bg-[#F4EFE6] hover:bg-[#EAE2D3] border border-[#E2D9C8] text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar class="w-4 h-4 text-[#0E7490]" />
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
  Phone, MapPin, Clock, Calendar, Menu, X, Award, Check, ShieldCheck
} from 'lucide-vue-next'
import SocialIcons from './SocialIcons.vue'
import AppointmentModal from './AppointmentModal.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'

const route = useRoute()
const mobileMenuOpen = ref(false)
const isAppointmentModalOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Programs' },
  { to: '/citations', label: 'Accreditations' },
  { to: '/blog', label: 'Parent Guides' },
  { to: '/contact', label: 'Contact' },
]

const isLinkActive = (to) => {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>
