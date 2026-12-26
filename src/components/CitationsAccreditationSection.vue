<template>
  <section class="py-16 sm:py-24 bg-[#FAF8F4] relative overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10 space-y-12">

      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="max-w-2xl space-y-2.5">
          <span class="tecture-tag tecture-tag-line">Accredited Standards &amp; Verified References</span>
          <h2 class="text-3xl sm:text-4xl lg:text-[42px] font-display font-normal text-[#122B4A] tracking-tight leading-tight">
            Evidence-Based Childcare Backed by Official Standards
          </h2>
        </div>

        <router-link
          to="/citations"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-[#122B4A] hover:text-[#0E7490] transition-colors shrink-0"
        >
          <span>View All Accreditations &amp; Sources</span>
          <ArrowRight class="w-4 h-4" />
        </router-link>
      </div>

      <!-- Standards Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(std, idx) in standards"
          :key="idx"
          class="tecture-card p-7 flex flex-col justify-between group"
        >
          <div class="space-y-4">
            <div class="flex items-start justify-between gap-4">
              <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0E7490]">
                {{ std.eyebrow }}
              </span>
              <div class="w-11 h-11 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] text-[#122B4A] group-hover:bg-[#E6F4F7] group-hover:text-[#0E7490] flex items-center justify-center shrink-0 transition-colors">
                <component :is="std.icon" class="w-5 h-5" />
              </div>
            </div>

            <h3 class="text-xl font-display font-normal text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
              {{ std.title }}
            </h3>

            <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
              {{ std.description }}
            </p>

            <div class="p-3.5 bg-[#FAF8F4] rounded-xl border border-[#E8E2D6] text-[11px] text-[#4B5B73] leading-snug">
              <strong class="text-[#122B4A]">{{ std.refLabel }}:</strong> {{ std.refText }}
            </div>
          </div>

          <div class="pt-4 mt-5 border-t border-[#E8E2D6] flex items-center justify-between">
            <span class="text-[11px] font-semibold text-[#15803D] inline-flex items-center gap-1.5">
              <CheckCircle class="w-3.5 h-3.5" />
              <span>{{ std.status }}</span>
            </span>
            <router-link
              :to="std.link"
              class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#122B4A] hover:text-[#0E7490] inline-flex items-center gap-1 transition-colors"
            >
              <span>{{ std.cta }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import {
  Award,
  Utensils,
  ShieldCheck,
  BookOpen,
  Building,
  Flag,
  CheckCircle,
  ArrowRight
} from 'lucide-vue-next'

const standards = [
  {
    icon: Utensils,
    eyebrow: 'Federal Nutrition Mandate',
    title: 'USDA CACFP & WIC Nutrition Standards',
    description: 'Serving whole grains, lean proteins, calcium-rich dairy, and fresh fruits daily. 100% compliant with USDA Child and Adult Care Food Program guidelines.',
    refLabel: 'Statutory Reference',
    refText: 'Code of Federal Regulations, 7 CFR Part 226 — USDA Food and Nutrition Service.',
    status: 'Active Participant',
    link: '/citations#federal-nutrition',
    cta: 'View Source'
  },
  {
    icon: Award,
    eyebrow: 'Accredited National Benchmark',
    title: 'National CDA Credentialing Standards',
    description: 'Certified by the national Council for Professional Recognition with proven mastery in early childhood cognitive progression and safe learning spaces.',
    refLabel: 'Professional Attribution',
    refText: 'Council for Professional Recognition — National CDA Competency Standards.',
    status: 'CDA Certified',
    link: '/citations#cda-credential',
    cta: 'Verify'
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Peer-Reviewed Clinical Literature',
    title: 'AAP Infant Safe Sleep & Health Guidelines',
    description: 'Strict adherence to the American Academy of Pediatrics ABCs of safe infant sleep (Alone, on Back, in safety-approved Crib) protecting newborns daily.',
    refLabel: 'Medical Authority',
    refText: 'American Academy of Pediatrics Task Force on SIDS (Pediatrics 2022).',
    status: '100% Compliant',
    link: '/citations#aap-safe-sleep',
    cta: 'Guideline'
  },
  {
    icon: BookOpen,
    eyebrow: 'Public Health Framework',
    title: 'CDC "Learn the Signs. Act Early." Milestones',
    description: 'Monitoring speech, motor skills, social interaction, and cognitive growth against evidence-based developmental checklists from 2 months through Pre-K.',
    refLabel: 'Scientific Benchmark',
    refText: 'Centers for Disease Control and Prevention (CDC) NCBDDD Checklists.',
    status: 'Evidence-Based',
    link: '/citations#cdc-milestones',
    cta: 'Milestones'
  },
  {
    icon: Building,
    eyebrow: 'Commonwealth Statutory Code',
    title: 'Virginia VDOE & VDSS Day Home Regulations',
    description: 'Operating under strict background screening, Pediatric CPR/First Aid certification, fire inspection, and sanitary facility standards in Lorton, VA.',
    refLabel: 'Regulatory Mandate',
    refText: 'Virginia Administrative Code (8VAC20-790) — Licensed Family Day Homes.',
    status: 'Licensed & Insured',
    link: '/citations#virginia-licensing',
    cta: 'Regulation'
  },
  {
    icon: Flag,
    eyebrow: 'Department of Defense Directive',
    title: 'MCCYN Military Child Care Assistance',
    description: 'Proudly qualified to serve military families stationed at Fort Belvoir, Quantico, and Pentagon corridors with DoD childcare fee assistance subsidies.',
    refLabel: 'Federal DoD Citation',
    refText: 'DoD Instruction (DoDI) 6060.02 — Child Care Aware of America.',
    status: 'DoD Eligible',
    link: '/citations#local-nap',
    cta: 'Eligibility'
  }
]
</script>
