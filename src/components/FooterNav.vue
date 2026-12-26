<template>
  <footer class="bg-[#FAF8F4] text-[#4B5B73] border-t border-[#E8E2D6] pt-16 pb-24 sm:pb-24 relative overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">

      <!-- 12-Column Editorial Footer Grid (HQ Design Layout + Sunny Skies Palette) -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">

        <!-- Column 1: Brand & Mission (4 cols) -->
        <div class="md:col-span-4 space-y-5">
          <router-link to="/" class="inline-flex items-center gap-3 group">
            <div class="w-11 h-11 rounded-full overflow-hidden ring-1 ring-[#E8E2D6] bg-white shadow-xs shrink-0">
              <img
                src="/favicon-96x96.png"
                width="44"
                height="44"
                loading="lazy"
                decoding="async"
                alt="Sunny Skies Daycare"
                title="Sunny Skies Daycare Logo Lorton VA"
                class="w-full h-full object-cover"
              />
            </div>
            <div>
              <span class="block text-xl font-display font-normal text-[#122B4A] tracking-tight group-hover:text-[#0E7490] transition-colors">
                Sunny Skies Daycare
              </span>
              <span class="block text-[10px] uppercase tracking-[0.2em] text-[#64748B] font-semibold mt-0.5">
                Licensed Home Childcare · Lorton, VA
              </span>
            </div>
          </router-link>

          <p class="text-sm text-[#4B5B73] leading-relaxed max-w-sm">
            Sunny Skies Daycare Center is a Virginia-licensed, CDA-certified family home daycare in Lorton, VA — nurturing infants, toddlers, preschoolers, and school-age children with screen-free early learning and complimentary USDA CACFP homemade meals.
          </p>

          <div class="pt-1">
            <SocialIcons variant="light" />
          </div>
        </div>

        <!-- Column 2: Explore (2 cols) -->
        <div class="md:col-span-2">
          <h4 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64748B] mb-5">
            Explore
          </h4>
          <ul class="space-y-3 text-sm text-[#122B4A]">
            <li><router-link to="/" class="hover:text-[#0E7490] transition-colors">Home</router-link></li>
            <li><router-link to="/services" class="hover:text-[#0E7490] transition-colors">Programs</router-link></li>
            <li><router-link to="/about" class="hover:text-[#0E7490] transition-colors">About Provider</router-link></li>
            <li><router-link to="/citations" class="hover:text-[#0E7490] transition-colors">Accreditations</router-link></li>
            <li><router-link to="/blog" class="hover:text-[#0E7490] transition-colors">Parent Guides</router-link></li>
            <li><router-link to="/all-guides" class="hover:text-[#0E7490] transition-colors">All 50 Guides</router-link></li>
            <li><router-link to="/contact" class="hover:text-[#0E7490] transition-colors">Contact</router-link></li>
          </ul>
        </div>

        <!-- Column 3: Programs & Resources (3 cols) -->
        <div class="md:col-span-3">
          <h4 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64748B] mb-5">
            Programs &amp; Guides
          </h4>
          <ul class="space-y-3 text-sm text-[#122B4A]">
            <li><router-link to="/infant-care-lorton-va" class="hover:text-[#0E7490] transition-colors">Infant Nursery (0–12 Mo)</router-link></li>
            <li><router-link to="/toddler-preschool-lorton-va" class="hover:text-[#0E7490] transition-colors">Toddler &amp; Pre-K (1–5 Yr)</router-link></li>
            <li><router-link to="/after-school-care-lorton-va" class="hover:text-[#0E7490] transition-colors">Before &amp; After-School (5–15 Yr)</router-link></li>
            <li><router-link to="/appointment" class="hover:text-[#0E7490] transition-colors">Book a Free Private Tour</router-link></li>
            <li><router-link to="/privacy-policy" class="hover:text-[#0E7490] transition-colors">Privacy Policy</router-link></li>
            <li><router-link to="/terms-of-service" class="hover:text-[#0E7490] transition-colors">Terms of Service</router-link></li>
          </ul>
        </div>

        <!-- Column 4: Daycare Direct Contact (3 cols) -->
        <div class="md:col-span-3">
          <h4 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64748B] mb-5">
            Daycare Desk
          </h4>
          <ul class="space-y-3.5 text-sm text-[#122B4A]">
            <li class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
              <span>Lorton, VA 22079 · Fairfax County (Near I-95 &amp; Fort Belvoir)</span>
            </li>
            <li class="flex items-start gap-2.5">
              <Phone class="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'footer_contact' })"
                class="font-medium hover:text-[#0E7490] transition-colors"
              >
                +1 (703) 606-1557
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              <Mail class="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
              <a href="mailto:sunnyskiescare@gmail.com" class="hover:text-[#0E7490] transition-colors break-all">
                sunnyskiescare@gmail.com
              </a>
            </li>
            <li class="pt-1 text-xs text-[#64748B] space-y-0.5">
              <p>Mon – Fri · 6:00 AM – 6:00 PM</p>
              <p>Lorton, VA · CDA Certified · Est. 2014</p>
            </li>
          </ul>
        </div>
      </div>

      <!-- Inline Areas We Serve Directory (HQ Design Style) -->
      <div class="py-5 border-t border-[#E8E2D6] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
        <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B] shrink-0">
          Areas We Serve
        </span>
        <router-link to="/daycare-lorton-va" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Lorton, VA</router-link>
        <router-link to="/daycare-fort-belvoir-va" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Fort Belvoir MCCYN</router-link>
        <router-link to="/daycare-springfield-va" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Springfield, VA</router-link>
        <router-link to="/daycare-woodbridge-va" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Woodbridge, VA</router-link>
        <router-link to="/daycare-burke-va" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Burke &amp; Fairfax Station</router-link>
        <router-link to="/blog/fairfax-county-child-care-subsidy-application-guide" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">Fairfax Subsidies</router-link>
        <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#4B5B73] hover:text-[#0E7490] transition-colors">USDA CACFP Nutrition</router-link>
      </div>

      <!-- Signature Oversized Editorial Serif Watermark (HQ Design Motif) -->
      <div class="py-4 sm:py-6 select-none pointer-events-none text-center overflow-hidden" aria-hidden="true">
        <span class="block font-display font-normal text-[clamp(3.25rem,12vw,10.5rem)] leading-[0.95] tracking-tight text-[#122B4A]/[0.06] whitespace-nowrap">
          Sunny Skies
        </span>
      </div>

      <!-- Bottom Editorial Legal Bar -->
      <div class="pt-6 border-t border-[#E8E2D6] flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
        <p>© 2014 – {{ new Date().getFullYear() }} Sunny Skies Daycare Center. All rights reserved.</p>

        <button
          type="button"
          @click="scrollToTop"
          class="text-[#122B4A] hover:text-[#0E7490] font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>↑ Back to top</span>
        </button>

        <p class="text-[#64748B]">
          Lorton, VA · Design Partner:
          <a
            href="https://www.hqdesignservices.com/"
            target="_blank"
            rel="noopener"
            class="text-[#122B4A] hover:text-[#0E7490] font-semibold underline decoration-[#0E7490]/35 hover:decoration-[#0E7490] transition-colors"
          >
            H&amp;Q Design Services
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Phone, Mail, MapPin } from 'lucide-vue-next'
import SocialIcons from './SocialIcons.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
