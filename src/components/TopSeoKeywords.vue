<template>
  <section class="py-16 sm:py-24 bg-[#F4EFE6] border-y border-[#E8E2D6] text-[#122B4A] relative overflow-hidden" aria-label="Parent Frequently Asked Questions and Program Guide">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">

      <!-- Section Header (HQ Design Editorial Style) -->
      <div class="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span class="tecture-tag justify-center">Helpful Parent Guide · Lorton &amp; Fairfax County</span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#122B4A] tracking-tight leading-tight">
          Common Questions from Northern Virginia Parents
        </h2>
        <p class="text-sm sm:text-base text-[#4B5B73] max-w-2xl mx-auto leading-relaxed">
          Clear, transparent answers about our licensed family home daycare programs, USDA CACFP nutrition standards, and Fairfax County &amp; Military MCCYN tuition assistance.
        </p>
      </div>

      <!-- 3-Col Tecture Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="(faq, idx) in faqs"
          :key="idx"
          class="tecture-card p-7 flex flex-col justify-between group"
        >
          <div class="space-y-4">
            <div class="flex items-start justify-between gap-4">
              <h3 class="text-lg font-display font-normal text-[#122B4A] leading-snug group-hover:text-[#0E7490] transition-colors">
                {{ faq.question }}
              </h3>
              <div class="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-[#0E7490] flex items-center justify-center shrink-0">
                <component :is="faq.icon" class="w-4 h-4" />
              </div>
            </div>
            <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
              {{ faq.answer }}
            </p>
          </div>

          <router-link
            :to="faq.link"
            class="mt-6 pt-4 border-t border-[#E8E2D6] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E7490] hover:text-[#122B4A] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>{{ faq.linkLabel }}</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </router-link>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
import {
  Baby,
  School,
  Clock,
  ShieldCheck,
  Heart,
  Award,
  ArrowRight
} from 'lucide-vue-next'

const faqs = [
  {
    icon: Baby,
    question: 'How do you care for infants and toddlers?',
    answer: 'Every newborn and infant follows an individualized feeding, tummy-time, and nap routine aligned with AAP safe sleep guidelines. Toddlers transition into hands-on sensory discovery, gentle potty training, early speech building, and circle-time songs in small, calm groups.',
    link: '/blog/safe-sleep-guidelines-infants-daycare',
    linkLabel: 'Infant Safe Sleep Guide'
  },
  {
    icon: School,
    question: 'How do you prepare children for kindergarten?',
    answer: 'Led by a nationally credentialed Child Development Associate (CDA) educator, our early preschool and Pre-K program builds phonics, letter recognition, counting, tangram spatial math, pencil grip, and social-emotional confidence aligned with FCPS readiness benchmarks.',
    link: '/blog/kindergarten-readiness-skills-fairfax-county',
    linkLabel: 'Fairfax Pre-K Readiness'
  },
  {
    icon: ShieldCheck,
    question: 'Do you accept Virginia subsidies & Military MCCYN?',
    answer: 'Yes. Sunny Skies Daycare is a Virginia state-licensed provider participating in the Fairfax County Child Care Assistance Program (Virginia Child Care Subsidy) and Military Child Care in Your Neighborhood (MCCYN) for Fort Belvoir active-duty and DoD families.',
    link: '/blog/fairfax-county-child-care-subsidy-application-guide',
    linkLabel: 'Subsidy & MCCYN Guide'
  },
  {
    icon: Heart,
    question: 'Are healthy meals and snacks included?',
    answer: 'Every enrolled child receives complimentary whole-grain breakfasts, freshly prepared warm lunches, and nut-free fresh fruit and vegetable snacks daily through our active USDA Child and Adult Care Food Program (CACFP) participation — at zero extra cost.',
    link: '/blog/cacfp-usda-food-program-benefits',
    linkLabel: 'USDA CACFP Meals'
  },
  {
    icon: Clock,
    question: 'What are your hours & after-school options?',
    answer: 'We operate Monday through Friday from 6:00 AM to 6:00 PM to support I-95, Pentagon, and Northern Virginia commuters. We offer full-time care, before and after-school homework support for ages 5–15, and weekend tours by appointment.',
    link: '/blog/before-after-school-care-lorton-elementary',
    linkLabel: 'Before & After School'
  },
  {
    icon: Award,
    question: 'Why choose a licensed home daycare over a large center?',
    answer: 'Boutique licensed family day homes offer lower child-to-caregiver ratios, consistent daily bonding with the same CDA-certified educator, fewer contagious illnesses from smaller peer groups, and a calm, 100% screen-free environment with fenced yard play daily.',
    link: '/blog/family-home-daycare-vs-large-commercial-centers',
    linkLabel: 'Home Daycare vs. Centers'
  }
]
</script>
