<template>
  <footer class="bg-[#122B4A] text-slate-300 pt-16 pb-10 border-t border-[#1E3F66]">
    <div class="max-w-7xl mx-auto px-4 sm:px-8">

      <!-- Warm High-Trust Call & Tour Banner -->
      <div class="bg-[#FAF8F4] text-[#122B4A] p-7 sm:p-10 rounded-3xl shadow-xl mb-14 flex flex-col lg:flex-row items-center justify-between gap-6 border border-[#E8E2D6]">
        <div class="space-y-2 text-center lg:text-left max-w-2xl">
          <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Immediate &amp; Upcoming Openings · Lorton, VA</span>
          </div>
          <h3 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] leading-tight">
            Have Questions? Speak Directly with Our Director Today
          </h3>
          <p class="text-sm text-[#4B5B73]">
            No call centers or waitlists to talk to a real person. Call or book a private tour to see our classrooms, meet our CDA-certified provider, and discuss tuition or subsidy options.
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'footer_cta' })"
            class="px-6 py-3.5 rounded-full font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all text-sm flex items-center gap-2"
          >
            <Phone class="w-4 h-4 text-amber-300" />
            <span>Call (703) 606-1557</span>
          </a>
          <router-link
            to="/appointment"
            class="px-6 py-3.5 rounded-full font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors text-sm flex items-center gap-2"
          >
            <Calendar class="w-4 h-4 text-[#0E7490]" />
            <span>Book a Free Tour</span>
          </router-link>
        </div>
      </div>

      <!-- Footer Grid Columns -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10 text-center md:text-left">

        <!-- Column 1: Brand & Mission -->
        <div class="space-y-4 flex flex-col items-center md:items-start">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-full overflow-hidden ring-2 ring-white/20 bg-white shadow-sm shrink-0">
              <img src="/favicon-96x96.png" width="44" height="44" loading="lazy" decoding="async" alt="Sunny Skies Daycare" title="Sunny Skies Daycare Logo Lorton VA" class="w-full h-full object-cover" />
            </div>
            <div>
              <span class="text-xl font-bold font-heading text-white tracking-tight">Sunny Skies</span>
              <span class="block text-xs text-amber-300 font-medium">Licensed Home Daycare · Lorton, VA</span>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
            A warm, nurturing Virginia-licensed home daycare providing individualized care, early childhood learning, complimentary USDA CACFP meals, and safe outdoor play for ages newborn through 15.
          </p>

          <div class="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-200">
            <Award class="w-4 h-4 text-amber-300 shrink-0" />
            <span>CDA Certified · Pediatric CPR/AED</span>
          </div>

          <div class="pt-1">
            <span class="block text-xs text-slate-400 mb-2 font-medium">Follow Our Daily Moments</span>
            <SocialIcons variant="dark" />
          </div>
        </div>

        <!-- Column 2: Quick Navigation -->
        <div>
          <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Explore
          </h4>
          <ul class="space-y-2.5 text-sm flex flex-col items-center md:items-start">
            <li><router-link to="/" class="hover:text-amber-300 transition-colors">Home</router-link></li>
            <li><router-link to="/about" class="hover:text-amber-300 transition-colors">About Our Provider</router-link></li>
            <li><router-link to="/services" class="hover:text-amber-300 transition-colors">Programs &amp; Curriculum</router-link></li>
            <li><router-link to="/appointment" class="hover:text-amber-300 transition-colors">Book an In-Person Tour</router-link></li>
            <li><router-link to="/citations" class="hover:text-amber-300 transition-colors">Accreditations &amp; Licensing</router-link></li>
            <li><router-link to="/blog" class="hover:text-amber-300 transition-colors">Parenting &amp; Childcare Guides</router-link></li>
            <li><router-link to="/contact" class="hover:text-amber-300 transition-colors">Contact &amp; Inquiries</router-link></li>
          </ul>
        </div>

        <!-- Column 3: Programs -->
        <div>
          <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Age Programs
          </h4>
          <ul class="space-y-2.5 text-sm flex flex-col items-center md:items-start">
            <li>
              <router-link to="/infant-care-lorton-va" class="flex items-center gap-2 hover:text-amber-300 transition-colors">
                <Check class="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Infant &amp; Newborn Care (0–12 Mo)</span>
              </router-link>
            </li>
            <li>
              <router-link to="/toddler-preschool-lorton-va" class="flex items-center gap-2 hover:text-amber-300 transition-colors">
                <Check class="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Toddler Discovery (1–3 Yr)</span>
              </router-link>
            </li>
            <li>
              <router-link to="/toddler-preschool-lorton-va" class="flex items-center gap-2 hover:text-amber-300 transition-colors">
                <Check class="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Preschool &amp; Pre-K Readiness (3–5 Yr)</span>
              </router-link>
            </li>
            <li>
              <router-link to="/after-school-care-lorton-va" class="flex items-center gap-2 hover:text-amber-300 transition-colors">
                <Check class="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Before &amp; After-School (5–15 Yr)</span>
              </router-link>
            </li>
            <li class="flex items-center gap-2 text-emerald-300 font-medium pt-1">
              <Check class="w-3.5 h-3.5 shrink-0" />
              <span>Free USDA CACFP / WIC Meals Included</span>
            </li>
            <li class="flex items-center gap-2 text-slate-200">
              <Check class="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>VA Subsidies &amp; Military MCCYN</span>
            </li>
          </ul>
        </div>

        <!-- Column 4: Direct Contact -->
        <div>
          <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Contact &amp; Hours
          </h4>
          <ul class="space-y-3.5 text-sm flex flex-col items-center md:items-start">
            <li class="flex items-start gap-2.5">
              <Phone class="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <a href="tel:+17036061557" class="text-white font-semibold hover:text-amber-300 transition-colors block">
                  +1 (703) 606-1557
                </a>
                <span class="text-xs text-slate-400">Call or text anytime</span>
              </div>
            </li>
            <li class="flex items-start gap-2.5">
              <Mail class="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <a href="mailto:sunnyskiescare@gmail.com" class="hover:text-amber-300 transition-colors break-all">
                sunnyskiescare@gmail.com
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>Lorton, VA 22079 · Fairfax County</span>
            </li>
            <li class="flex items-start gap-2.5">
              <Clock class="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <span class="block text-white font-medium">Mon – Fri: 6:00 AM – 6:00 PM</span>
                <span class="text-xs text-slate-400">Weekend tours by appointment</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Northern Virginia Service Areas (Local SEO) -->
      <div class="py-5 border-b border-white/10 text-xs text-slate-400">
        <span class="text-slate-200 font-semibold block mb-2">Northern Virginia Service Areas:</span>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 leading-relaxed">
          <router-link to="/daycare-lorton-va" class="hover:text-amber-300 transition-colors">Daycare in Lorton, VA</router-link>
          <span>·</span>
          <router-link to="/daycare-fort-belvoir-va" class="hover:text-amber-300 transition-colors">Fort Belvoir MCCYN Daycare</router-link>
          <span>·</span>
          <router-link to="/daycare-springfield-va" class="hover:text-amber-300 transition-colors">Daycare Near Springfield, VA</router-link>
          <span>·</span>
          <router-link to="/daycare-woodbridge-va" class="hover:text-amber-300 transition-colors">Daycare Near Woodbridge, VA</router-link>
          <span>·</span>
          <router-link to="/daycare-burke-va" class="hover:text-amber-300 transition-colors">Daycare Near Burke &amp; Fairfax Station</router-link>
          <span>·</span>
          <router-link to="/infant-care-lorton-va" class="hover:text-amber-300 transition-colors">Infant Care Lorton VA</router-link>
          <span>·</span>
          <router-link to="/toddler-preschool-lorton-va" class="hover:text-amber-300 transition-colors">Early Preschool Lorton VA</router-link>
          <span>·</span>
          <router-link to="/after-school-care-lorton-va" class="hover:text-amber-300 transition-colors">After-School Care Lorton VA</router-link>
        </div>
      </div>

      <!-- Featured Parent Guides -->
      <div class="py-5 border-b border-white/10 text-xs text-slate-400">
        <span class="text-slate-200 font-semibold block mb-2">Featured Parent Guides:</span>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 leading-relaxed">
          <router-link to="/blog/choosing-licensed-daycare-lorton-va" class="hover:text-amber-300 transition-colors">Choosing Licensed Daycare</router-link>
          <span>·</span>
          <router-link to="/blog/safe-sleep-guidelines-infants-daycare" class="hover:text-amber-300 transition-colors">Infant Safe Sleep Standards</router-link>
          <span>·</span>
          <router-link to="/blog/cacfp-usda-food-program-benefits" class="hover:text-amber-300 transition-colors">USDA CACFP Nutrition</router-link>
          <span>·</span>
          <router-link to="/blog/kindergarten-readiness-skills-fairfax-county" class="hover:text-amber-300 transition-colors">Fairfax Pre-K Readiness</router-link>
          <span>·</span>
          <router-link to="/blog/fairfax-county-child-care-subsidy-application-guide" class="hover:text-amber-300 transition-colors">Fairfax Child Care Subsidy</router-link>
          <span>·</span>
          <router-link to="/blog/military-childcare-subsidies-mccyn-northern-va" class="hover:text-amber-300 transition-colors">Military MCCYN Assistance</router-link>
        </div>
      </div>

      <!-- Bottom Copyright -->
      <div class="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© 2014 – {{ new Date().getFullYear() }} Sunny Skies Daycare Center · Lorton, VA. All Rights Reserved.</p>
        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <router-link to="/citations" class="hover:text-white transition-colors">Accreditations</router-link>
          <span>·</span>
          <router-link to="/privacy-policy" class="hover:text-white transition-colors">Privacy Policy</router-link>
          <span>·</span>
          <router-link to="/terms-of-service" class="hover:text-white transition-colors">Terms of Service</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Phone, Mail, MapPin, Clock, Calendar, Check, Award } from 'lucide-vue-next'
import SocialIcons from './SocialIcons.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'
</script>
