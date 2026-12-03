<template>
  <section class="py-16 sm:py-20 bg-gradient-to-b from-[#F7FAFD] via-white to-[#ECF5FB] border-t border-b border-[#00BDE0]/20 text-[#0A3366] relative overflow-hidden" aria-label="Parent Frequently Asked Questions and Program Guide">
    <div class="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <div class="inline-flex items-center gap-2 bg-[#00BDE0]/10 border border-[#00BDE0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#0A3366] mb-3 shadow-sm">
          <Sparkles class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>Helpful Parent Guide • Lorton & Fairfax County, VA</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold font-heading text-[#031B4E] tracking-tight leading-snug">
          Common Questions from Northern Virginia Parents
        </h2>
        <p class="text-sm sm:text-base text-[#566593] mt-3 max-w-2xl mx-auto leading-relaxed">
          Choosing a licensed family home daycare is one of the most important decisions for your family. Here are clear, transparent answers about our daily programs, nutrition standards, and tuition assistance.
        </p>
      </div>

      <!-- High-Value Editorial Q&A Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-[#CCF2F9] flex items-center justify-center text-[#0A3366] shrink-0">
                <Baby class="w-5 h-5 text-[#00BDE0]" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">How do you care for infants and toddlers?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              Every newborn and infant follows an individualized feeding, tummy-time, and nap routine aligned with American Academy of Pediatrics (AAP) safe sleep guidelines. Toddlers transition into hands-on sensory discovery, gentle potty training, early speech building, and bilingual circle-time songs in small, calm groups.
            </p>
          </div>
          <router-link to="/blog/safe-sleep-guidelines-infants-daycare" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>Read our Infant Safe Sleep Guide</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                <School class="w-5 h-5 text-amber-600" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">How do you prepare children for kindergarten?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              Led by a nationally credentialed Child Development Associate (CDA) educator, our early preschool and Pre-K program builds phonics, letter recognition, counting, tangram spatial math, pencil grip, and social-emotional confidence aligned with Fairfax County Public Schools (FCPS) readiness benchmarks.
            </p>
          </div>
          <router-link to="/blog/kindergarten-readiness-skills-fairfax-county" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>Explore Fairfax Pre-K Readiness Skills</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck class="w-5 h-5 text-emerald-600" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">Do you accept Virginia subsidies & Military MCCYN?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              Yes. Sunny Skies Daycare is a Virginia state-licensed provider participating in the Fairfax County Child Care Assistance Program (Virginia Child Care Subsidy) and Military Child Care in Your Neighborhood (MCCYN) fee assistance for active-duty and DoD families stationed near Fort Belvoir.
            </p>
          </div>
          <router-link to="/blog/fairfax-county-child-care-subsidy-application-guide" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>View Fairfax Subsidy & MCCYN Guide</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                <Heart class="w-5 h-5 text-rose-500" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">Are healthy meals and snacks included?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              Every enrolled child receives complimentary whole-grain breakfasts, freshly prepared warm lunches, and nut-free fresh fruit and vegetable snacks daily through our active USDA Child and Adult Care Food Program (CACFP) participation—at zero extra cost to parents.
            </p>
          </div>
          <router-link to="/blog/cacfp-usda-food-program-benefits" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>Learn About Our USDA CACFP Meals</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                <Clock class="w-5 h-5 text-purple-600" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">What are your hours & after-school options?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              We operate Monday through Friday from 6:00 AM to 6:00 PM to support I-95, Pentagon, and Northern Virginia commuters. We offer full-time care, before and after school homework support for ages 5–15, flexible scheduling when space permits, and weekend tours by appointment.
            </p>
          </div>
          <router-link to="/blog/before-after-school-care-lorton-elementary" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>See Before & After School Program</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

        <article class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-2xl bg-sky-50 flex items-center justify-center text-[#00BDE0] shrink-0">
                <Award class="w-5 h-5 text-[#00BDE0]" />
              </div>
              <h3 class="text-base font-bold text-[#031B4E]">Why choose a licensed home daycare over a large center?</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              Boutique licensed family day homes offer lower child-to-caregiver ratios, consistent daily bonding with the same CDA-certified educator, fewer contagious illnesses from smaller peer groups, and a calm, 100% screen-free environment with fenced outdoor yard play every day.
            </p>
          </div>
          <router-link to="/blog/family-home-daycare-vs-large-commercial-centers" class="mt-4 pt-3 border-t border-gray-100 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] inline-flex items-center gap-1.5">
            <span>Compare Home Daycare vs. Centers</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>

      </div>

      <!-- Direct Conversion Strip -->
      <div class="mt-10 p-6 rounded-2xl bg-[#031B4E] text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div class="flex items-center gap-3">
          <span class="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
          <p class="leading-relaxed">
            <strong class="text-amber-300">Have a question about current openings or tuition?</strong>
            Serving families in Lorton (22079), Fort Belvoir, Springfield, and Fairfax County, VA.
          </p>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <router-link 
            to="/appointment" 
            class="bg-[#00BDE0] hover:bg-[#00A1BE] text-white font-bold px-5 py-2.5 rounded-full transition-colors"
          >
            Book a Free Tour
          </router-link>
          <a 
            href="tel:+17036061557" 
            class="text-amber-300 hover:text-amber-200 font-bold underline transition-colors"
          >
            (703) 606-1557
          </a>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { 
  Sparkles, 
  Baby, 
  School, 
  Clock, 
  ShieldCheck, 
  Heart, 
  Award,
  ArrowRight
} from 'lucide-vue-next'
</script>
