<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Sunlit Hero Section -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <!-- Left: Warm Editorial Headline & Direct Call CTA -->
          <div class="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] shadow-2xs mx-auto lg:mx-0">
              <MapPin class="w-3.5 h-3.5 text-[#D97706]" />
              <span>Virginia Licensed Home Daycare · Lorton, VA</span>
            </div>

            <h1 class="text-3xl sm:text-5xl lg:text-[54px] font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
              A Loving Home Away From Home for Your Child
            </h1>

            <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              At Sunny Skies Daycare, your child's emotional comfort, safety, curiosity, and joyful early learning come first. We serve Fairfax County families with <router-link to="/citations" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">Virginia-licensed home childcare</router-link>, structured <router-link to="/services" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">developmental programs</router-link>, and calm home interiors inspired by <a href="https://www.hqdesignservices.com/" target="_blank" rel="noopener" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">H&amp;Q Design Services</a> for ages newborn through 15.
            </p>

            <!-- High-Trust Action Buttons -->
            <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'about_hero' })"
                class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all"
              >
                <Phone class="w-4 h-4 text-amber-300" />
                <span>Call Our Director: (703) 606-1557</span>
              </a>
              <router-link
                to="/appointment"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors"
              >
                <Calendar class="w-4 h-4 text-[#0E7490]" />
                <span>Book a Free Tour</span>
              </router-link>
            </div>

            <!-- Clean Inline Trust Metrics (No Neon Badge Clutter) -->
            <div class="pt-4 border-t border-[#E8E2D6] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
              <div>
                <div class="text-xs font-semibold text-[#122B4A] flex items-center justify-center lg:justify-start gap-1.5">
                  <Award class="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <span>CDA Certified</span>
                </div>
                <p class="text-[11px] text-[#64748B] mt-0.5">National Credential</p>
              </div>
              <div>
                <div class="text-xs font-semibold text-[#122B4A] flex items-center justify-center lg:justify-start gap-1.5">
                  <ShieldCheck class="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span>Pediatric CPR</span>
                </div>
                <p class="text-[11px] text-[#64748B] mt-0.5">&amp; First Aid Certified</p>
              </div>
              <div>
                <div class="text-xs font-semibold text-[#122B4A] flex items-center justify-center lg:justify-start gap-1.5">
                  <Apple class="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
                  <span>Free CACFP Meals</span>
                </div>
                <p class="text-[11px] text-[#64748B] mt-0.5">USDA / WIC Active</p>
              </div>
              <div>
                <div class="text-xs font-semibold text-[#122B4A] flex items-center justify-center lg:justify-start gap-1.5">
                  <Clock class="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <span>6 AM – 6 PM</span>
                </div>
                <p class="text-[11px] text-[#64748B] mt-0.5">Mon – Fri Commuter</p>
              </div>
            </div>
          </div>

          <!-- Right: Real Classroom Photo Card -->
          <div class="lg:col-span-5">
            <div class="bg-white rounded-3xl p-3 shadow-card border border-[#E8E2D6]">
              <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4EFE6] relative group">
                <img
                  src="/images/gallery/classroom-playroom.jpg"
                  alt="Sunny Skies Daycare Classroom and Learning Room in Lorton, VA"
                  title="Sunny Skies Daycare Classroom and Playroom in Lorton, VA"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div class="pt-3.5 pb-1.5 px-2 flex items-center justify-between gap-3">
                <div>
                  <div class="text-xs font-semibold text-[#122B4A] flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>Warm, Sanitized Learning Environment</span>
                  </div>
                  <p class="text-[11px] text-[#64748B] mt-0.5">Lorton, VA 22079 · Subsidies &amp; Military MCCYN Accepted</p>
                </div>
                <router-link to="/appointment" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center gap-1 shrink-0">
                  <span>Tour Space</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </router-link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Main About Content Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-20">

      <!-- Story & Philosophy -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-5">
          <div class="bg-white rounded-3xl p-3 shadow-soft border border-[#E8E2D6]">
            <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4EFE6]">
              <img
                src="/images/gallery/wall-chart-learning.jpg"
                alt="Sunny Skies Daycare Early Learning Wall in Lorton VA"
                title="Sunny Skies Daycare Early Learning Curriculum"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <span class="text-xs font-semibold text-[#122B4A] block">Small Ratios, Big Attention</span>
                <span class="text-[11px] text-[#64748B]">Individualized daily routines for every age</span>
              </div>
              <div class="w-10 h-10 rounded-full overflow-hidden border border-[#E8E2D6] shrink-0">
                <img src="/logo.png" alt="Sunny Skies Daycare Seal" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-5 text-center lg:text-left">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Our Mission &amp; Care Philosophy</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#122B4A] leading-tight">
            Where Every Child Is Welcomed with Open Arms &amp; Genuine Family Warmth
          </h2>
          <p class="text-[#4B5B73] text-sm sm:text-base leading-relaxed">
            At <router-link to="/" class="text-[#122B4A] font-semibold hover:text-[#0E7490] underline decoration-[#0E7490]/30">Sunny Skies Daycare</router-link>, we believe early childhood is the most important foundation for a child's lifelong confidence, happiness, and curiosity. As a <router-link to="/citations#cda-credential" class="text-[#122B4A] font-semibold hover:text-[#0E7490] underline decoration-[#0E7490]/30">CDA (Child Development Associate) Certified Provider</router-link> trained in <router-link to="/citations#aap-safe-sleep" class="text-[#0E7490] font-semibold hover:underline">Pediatric CPR &amp; First Aid</router-link>, our mission is to give Lorton parents complete peace of mind.
          </p>
          <p class="text-[#4B5B73] text-sm sm:text-base leading-relaxed">
            In our home daycare, children receive the best of both worlds: the calm, low-stress affection of a family setting paired with a structured <router-link to="/services" class="text-[#0E7490] font-semibold hover:underline">early learning curriculum</router-link>—alphabet phonics, number counting, sensory arts, homemade meals under our <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-semibold hover:underline">USDA CACFP / WIC food program</router-link>, and <router-link to="/blog/benefits-of-screen-free-daycare-environment" class="text-[#0E7490] font-semibold hover:underline">100% screen-free active play</router-link>.
          </p>

          <!-- Clean Credentials Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E8E2D6]">
              <Check class="w-4 h-4 text-[#15803D] shrink-0" />
              <span class="text-xs font-semibold text-[#122B4A]">CDA Certified Early Childhood Care</span>
            </div>
            <div class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E8E2D6]">
              <Check class="w-4 h-4 text-[#15803D] shrink-0" />
              <span class="text-xs font-semibold text-[#122B4A]">Pediatric CPR &amp; First Aid Certified</span>
            </div>
            <div class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E8E2D6]">
              <Check class="w-4 h-4 text-[#D97706] shrink-0" />
              <span class="text-xs font-semibold text-[#122B4A]">Free USDA CACFP / WIC Meals</span>
            </div>
            <div class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E8E2D6]">
              <Check class="w-4 h-4 text-[#15803D] shrink-0" />
              <span class="text-xs font-semibold text-[#122B4A]">Safe Fenced Outdoor Play Yard</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Real Activities & Environment Gallery -->
      <div class="bg-white rounded-3xl p-6 sm:p-12 border border-[#E8E2D6] shadow-soft space-y-8">
        <div class="text-center max-w-2xl mx-auto">
          <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">A Glimpse Inside</span>
          <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1">
            Real Moments, Real Smiles at Sunny Skies
          </h2>
          <p class="text-xs sm:text-sm text-[#4B5B73] mt-2">
            Explore photos of our daily activities, counting games, sensory crafts, and homework sessions in Lorton, VA across our <router-link to="/services" class="text-[#0E7490] font-semibold hover:underline">early learning rooms</router-link>.
          </p>
        </div>
        <ShowcaseGallery />
      </div>

      <!-- Hours & Schedule a Visit Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-white p-8 sm:p-10 rounded-3xl border border-[#E8E2D6] shadow-soft">
          <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Convenient Hours</span>
          <h3 class="text-2xl font-bold font-heading text-[#122B4A] mt-1 mb-3">
            Built for Working &amp; Commuting Parents
          </h3>
          <p class="text-sm text-[#4B5B73] leading-relaxed mb-6">
            We understand Northern Virginia commuting schedules across Fairfax County, Fort Belvoir, and D.C. We open early at <strong>6:00 AM</strong> and close at <strong>6:00 PM</strong>, so drop-off and pick-up never feel rushed. Explore our <router-link to="/services" class="text-[#0E7490] font-semibold hover:underline">full-day &amp; after-school programs</router-link>.
          </p>

          <div class="space-y-3">
            <div class="flex justify-between items-center py-2.5 border-b border-[#F4EFE6] text-sm">
              <span class="font-medium text-[#4B5B73]">Monday – Friday</span>
              <span class="font-semibold text-[#122B4A]">6:00 AM – 6:00 PM</span>
            </div>
            <div class="flex justify-between items-center py-2.5 border-b border-[#F4EFE6] text-sm">
              <span class="font-medium text-[#4B5B73]">Ages Welcomed</span>
              <span class="font-semibold text-[#122B4A]">Newborn – 15 Years</span>
            </div>
            <div class="flex justify-between items-center py-2.5 border-b border-[#F4EFE6] text-sm">
              <span class="font-medium text-[#4B5B73]">Nutrition Program</span>
              <span class="font-semibold text-[#15803D]">Free USDA CACFP / WIC Meals</span>
            </div>
            <div class="flex justify-between items-center py-2.5 text-sm">
              <span class="font-medium text-[#4B5B73]">Fee Assistance</span>
              <span class="font-semibold text-[#0E7490]">VA Subsidies &amp; Military MCCYN</span>
            </div>
          </div>
        </div>

        <div class="bg-[#F4EFE6] p-8 sm:p-10 rounded-3xl border border-[#E2D9C8] flex flex-col justify-between">
          <div>
            <span class="text-xs font-semibold text-[#D97706] uppercase tracking-wider">Schedule a Visit</span>
            <h3 class="text-2xl font-bold font-heading text-[#122B4A] mt-1 mb-3">
              Come Tour Our Home Daycare in Person
            </h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed mb-6">
              Nothing compares to meeting our provider face-to-face, seeing our sanitized playrooms, and walking through our fenced backyard. Call us directly or <router-link to="/appointment" class="text-[#0E7490] font-semibold hover:underline">book a free tour online</router-link>. You can also review our <router-link to="/blog/choosing-licensed-daycare-lorton-va" class="text-[#0E7490] font-semibold hover:underline">daycare touring checklist</router-link>.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <a
              href="tel:+17036061557"
              @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'about_visit_card' })"
              class="px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-sm transition-all flex items-center gap-2"
            >
              <Phone class="w-4 h-4 text-amber-300" />
              <span>Call (703) 606-1557</span>
            </a>

            <router-link
              to="/appointment"
              class="px-6 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#FAF8F4] border border-[#D8D0C1] transition-colors flex items-center gap-2"
            >
              <Calendar class="w-4 h-4 text-[#0E7490]" />
              <span>Book an In-Person Tour</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Authoritative Research & Parenting Guides -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-3">
          <div>
            <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Parent Resources</span>
            <h3 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1">
              Parenting Guides &amp; State Standards
            </h3>
            <p class="text-xs sm:text-sm text-[#4B5B73] mt-1">
              Evidence-based childcare guides authored by our licensed CDA-credentialed provider.
            </p>
          </div>
          <router-link to="/blog" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center gap-1">
            <span>View All Childcare Guides</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          <router-link to="/blog/cda-credential-vs-unlicensed-daycare-what-parents-must-know" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">Licensing Standards</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                CDA Credential vs. Unlicensed Care: Why Qualifications Matter
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>

          <router-link to="/blog/virginia-childcare-licensing-safety-standards" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">State Regulations</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                Virginia Childcare Licensing: Safety, Background Checks &amp; Ratios
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>

          <router-link to="/blog/family-home-daycare-vs-large-commercial-centers" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">Care Comparison</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                Home-Based Family Daycare vs. Large Commercial Centers
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>

          <router-link to="/blog/safe-sleep-guidelines-infants-daycare" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">Infant Safety</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                Safe Sleep Protocols for Infants: AAP Back to Sleep Guidelines
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>

          <router-link to="/blog/cacfp-usda-food-program-benefits" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">Nutrition Standards</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                Understanding CACFP: Why Active USDA Food Programs Matter
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>

          <router-link to="/blog/preparing-for-in-person-daycare-tour" class="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[11px] font-semibold text-[#0E7490] uppercase tracking-wide block mb-1.5">Parent Preparation</span>
              <h4 class="text-sm font-bold text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                How to Prepare for Your Daycare Tour: 10 Questions Smart Parents Ask
              </h4>
            </div>
            <span class="text-xs text-[#0E7490] font-semibold mt-4 inline-flex items-center gap-1">
              <span>Read Guide</span>
              <ArrowRight class="w-3 h-3" />
            </span>
          </router-link>
        </div>
      </div>

    </div>

    <!-- Top Childcare Searches & Specialized Programs -->
    <TopSeoKeywords />

    <!-- Citations & Accreditations Showcase -->
    <CitationsAccreditationSection />
  </div>
</template>

<script setup>
import { MapPin, Award, ShieldCheck, Clock, Apple, Check, ArrowRight, Calendar, Phone } from 'lucide-vue-next'
import ShowcaseGallery from '../components/ShowcaseGallery.vue'
import CitationsAccreditationSection from '../components/CitationsAccreditationSection.vue'
import TopSeoKeywords from '../components/TopSeoKeywords.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'
</script>
