<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="max-w-4xl space-y-5 text-center lg:text-left mx-auto lg:mx-0">
          <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] mx-auto lg:mx-0">
            <Award class="w-3.5 h-3.5 text-[#D97706]" />
            <span>Verified Credentials &amp; Regulatory Standards</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
            Accreditations, Licensing &amp; Care Standards
          </h1>
          <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed max-w-3xl mx-auto lg:mx-0">
            Sunny Skies Daycare operates under strict compliance with Virginia child safety statutes, federal <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30">USDA CACFP nutrition frameworks</router-link>, national <router-link to="/about" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30">CDA educator credentials</router-link>, and pediatric safe-sleep guidelines.
          </p>
          <div class="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="tel:+17036061557"
              @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'citations_hero' })"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all"
            >
              <Phone class="w-4 h-4 text-amber-300" />
              <span>Ask About Licensing: (703) 606-1557</span>
            </a>
            <router-link
              to="/appointment"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors"
            >
              <span>Schedule an In-Person Tour</span>
              <ArrowRight class="w-4 h-4 text-[#0E7490]" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">

      <!-- Quick Jump Strip -->
      <div class="bg-white rounded-2xl p-4 border border-[#E8E2D6] shadow-2xs flex flex-wrap items-center gap-2 text-xs font-semibold text-[#122B4A]">
        <span class="text-[#64748B] uppercase tracking-wider text-[10px] mr-1">Jump to:</span>
        <a href="#federal-nutrition" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">1. USDA CACFP</a>
        <a href="#cda-credential" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">2. CDA Credential</a>
        <a href="#virginia-licensing" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">3. Virginia Licensing</a>
        <a href="#aap-safe-sleep" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">4. AAP Safe Sleep</a>
        <a href="#cdc-milestones" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">5. CDC Milestones</a>
        <a href="#local-nap" class="hover:text-[#0E7490] px-2.5 py-1 rounded-lg hover:bg-[#FAF8F4]">6. Verified NAP Proof</a>
      </div>

      <!-- 1. USDA CACFP -->
      <section id="federal-nutrition" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#FEF7E6] text-[#D97706] flex items-center justify-center shrink-0">
            <Utensils class="w-5 h-5" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">Federal Nutrition Framework</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              USDA Child &amp; Adult Care Food Program (CACFP) &amp; WIC Rules
            </h2>
          </div>
        </div>
        <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
          Sunny Skies Daycare is an active participant in the federal USDA CACFP meal program. All meals—breakfast, warm lunch, and afternoon snacks—meet or exceed USDA requirements for whole grains, lean proteins, fresh produce, and whole dairy milk.
        </p>
        <div class="bg-[#FAF8F4] border border-[#E8E2D6] rounded-2xl p-5 space-y-3">
          <h4 class="text-xs font-semibold uppercase tracking-wider text-[#122B4A] flex items-center gap-2">
            <BookmarkCheck class="w-4 h-4 text-[#0E7490]" />
            <span>Statutory Citation</span>
          </h4>
          <blockquote class="text-xs sm:text-sm text-[#122B4A] italic bg-white p-3.5 rounded-xl border-l-4 border-[#0E7490]">
            "United States Department of Agriculture (USDA), Food and Nutrition Service (FNS). Child and Adult Care Food Program (CACFP) Meal Patterns. Codified in Title 7, Code of Federal Regulations, Part 226 (7 CFR § 226.20)."
          </blockquote>
          <ul class="text-xs text-[#4B5B73] space-y-1.5 list-disc list-inside">
            <li><strong>Governing Agency:</strong> USDA Food and Nutrition Service (<a href="https://www.fns.usda.gov/cacfp" target="_blank" rel="noopener noreferrer" class="text-[#0E7490] underline font-semibold">fns.usda.gov/cacfp</a>).</li>
            <li><strong>Compliance Status:</strong> Active monitored menu audits and peanut-safe preparation in Lorton, VA.</li>
          </ul>
        </div>
      </section>

      <!-- 2. CDA Credential -->
      <section id="cda-credential" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#E6F4F7] text-[#0E7490] flex items-center justify-center shrink-0">
            <Award class="w-5 h-5" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">National Educator Certification</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              Council for Professional Recognition: Child Development Associate (CDA)
            </h2>
          </div>
        </div>
        <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
          Our provider holds the nationally recognized Child Development Associate (CDA) credential administered by the Council for Professional Recognition, evaluating mastery across 6 Core Competency Goals and 13 Functional Areas.
        </p>
        <div class="bg-[#FAF8F4] border border-[#E8E2D6] rounded-2xl p-5 space-y-3">
          <blockquote class="text-xs sm:text-sm text-[#122B4A] italic bg-white p-3.5 rounded-xl border-l-4 border-[#122B4A]">
            "Council for Professional Recognition. (2020). Child Development Associate (CDA) National Credentialing Program: Competency Standards for Family Child Care. Washington, DC."
          </blockquote>
          <ul class="text-xs text-[#4B5B73] space-y-1.5 list-disc list-inside">
            <li><strong>Accrediting Entity:</strong> Council for Professional Recognition (<a href="https://www.cdacouncil.org" target="_blank" rel="noopener noreferrer" class="text-[#0E7490] underline font-semibold">cdacouncil.org</a>).</li>
            <li><strong>Verification:</strong> Completed portfolio review, 120 clock hours of professional education, and formal verification visit.</li>
          </ul>
        </div>
      </section>

      <!-- 3. Virginia Licensing -->
      <section id="virginia-licensing" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center shrink-0">
            <Building class="w-5 h-5" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#122B4A]">Commonwealth Statutory Code</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              Virginia Department of Education (VDOE) &amp; Social Services (VDSS)
            </h2>
          </div>
        </div>
        <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
          Sunny Skies Daycare operates in full compliance with Virginia laws governing licensed Family Day Homes—maintaining state-mandated ratios, FBI fingerprint background checks, central registry clearances, TB screenings, and fire marshal inspections.
        </p>
        <div class="bg-[#FAF8F4] border border-[#E8E2D6] rounded-2xl p-5 space-y-3">
          <blockquote class="text-xs sm:text-sm text-[#122B4A] italic bg-white p-3.5 rounded-xl border-l-4 border-[#D97706]">
            "Commonwealth of Virginia Administrative Code (VAC). 8VAC20-790: Standards for Licensed Family Day Homes in Virginia."
          </blockquote>
          <ul class="text-xs text-[#4B5B73] space-y-1.5 list-disc list-inside">
            <li><strong>State Department:</strong> Virginia Department of Education (<a href="https://www.doe.virginia.gov/early-childhood" target="_blank" rel="noopener noreferrer" class="text-[#0E7490] underline font-semibold">doe.virginia.gov</a>).</li>
            <li><strong>Local Jurisdiction:</strong> Fairfax County Office for Children &amp; Fairfax County Health Department.</li>
          </ul>
        </div>
      </section>

      <!-- 4. AAP Safe Sleep -->
      <section id="aap-safe-sleep" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#EEF7F1] text-[#15803D] flex items-center justify-center shrink-0">
            <ShieldCheck class="w-5 h-5" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">Pediatric Clinical Standards</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              American Academy of Pediatrics (AAP) Safe Sleep &amp; CPR/AED
            </h2>
          </div>
        </div>
        <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
          Every infant sleeps <strong>Alone</strong>, on their <strong>Back</strong>, in a CPSC-approved <strong>Crib</strong> with a firm fitted mattress and zero loose blankets or bumpers. Our provider is certified in Pediatric CPR, AED, and First Aid.
        </p>
        <div class="bg-[#FAF8F4] border border-[#E8E2D6] rounded-2xl p-5 space-y-3">
          <blockquote class="text-xs sm:text-sm text-[#122B4A] italic bg-white p-3.5 rounded-xl border-l-4 border-[#15803D]">
            "Moon, R. Y., Carlin, R. F., Hand, I., &amp; AAP Task Force on SIDS. (2022). Sleep-Related Infant Deaths: Updated 2022 Recommendations. Pediatrics, 150(1)."
          </blockquote>
        </div>
      </section>

      <!-- 5. CDC Milestones -->
      <section id="cdc-milestones" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#E6F4F7] text-[#0E7490] flex items-center justify-center shrink-0">
            <BookOpen class="w-5 h-5" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">Early Learning Benchmarks</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              CDC "Learn the Signs. Act Early." &amp; NAEYC Practice
            </h2>
          </div>
        </div>
        <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
          We integrate CDC developmental milestone checklists alongside NAEYC Developmentally Appropriate Practice (DAP) across motor skills, language, numeracy, and emotional growth.
        </p>
      </section>

      <!-- 6. Verified NAP Proof -->
      <section id="local-nap" class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center shrink-0">
            <MapPin class="w-5 h-5 text-[#0E7490]" />
          </div>
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">Directory Proof</span>
            <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A]">
              Verified Business Information (NAP)
            </h2>
          </div>
        </div>
        <div class="p-5 bg-[#FAF8F4] rounded-2xl border border-[#E8E2D6] grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-[#4B5B73]">
          <div><strong class="text-[#122B4A] block text-xs uppercase">Business Name</strong>Sunny Skies Daycare Center</div>
          <div><strong class="text-[#122B4A] block text-xs uppercase">Location</strong>Lorton, VA 22079, USA</div>
          <div><strong class="text-[#122B4A] block text-xs uppercase">Direct Phone</strong><a href="tel:+17036061557" class="text-[#0E7490] font-semibold">+1 (703) 606-1557</a></div>
        </div>
      </section>

      <AdSenseUnit format="auto" container-class="bg-white rounded-3xl p-4 sm:p-5 border border-[#E8E2D6] shadow-2xs" />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AdSenseUnit from '../components/AdSenseUnit.vue'
import { Award, Utensils, Building, ShieldCheck, BookOpen, MapPin, BookmarkCheck, ArrowRight, Phone } from 'lucide-vue-next'
import { trackLeadEvent } from '../utils/leadSubmit.js'

onMounted(() => {
  document.title = 'Accreditations, Research Sources & Standards - Sunny Skies Daycare Lorton VA'
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>
