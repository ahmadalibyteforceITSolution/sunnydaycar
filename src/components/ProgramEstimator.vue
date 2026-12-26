<template>
  <div id="estimator" class="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E8E2D6] shadow-2xl relative overflow-hidden">
    <div class="space-y-8">
      <!-- Top Header Row (HQ Design Estimation Suite Layout) -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E2D6]">
        <div class="space-y-2.5 max-w-2xl">
          <span class="tecture-tag tecture-tag-line">Program &amp; Ratio Suite</span>
          <h2 class="text-2xl sm:text-4xl font-display font-normal text-[#122B4A] leading-tight">
            Interactive Age-Group Care &amp; Ratio Explorer
          </h2>
          <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
            Select your child's age group to preview Virginia regulated caregiver ratios, daily screen-free milestones, complimentary USDA CACFP meals, and accepted subsidy programs.
          </p>
        </div>

        <router-link
          to="/services"
          class="tecture-btn-outline px-6 py-3 shrink-0 self-start lg:self-auto"
        >
          <span>View Full Curriculum</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </router-link>
      </div>

      <!-- 3-Column Interactive Grid (Matches HQ Design Cost Estimator) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        <!-- Column 1: Select Age Group (4 cols) -->
        <div class="lg:col-span-4 rounded-2xl border border-[#E8E2D6] bg-[#FAF8F4]/70 p-5 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
              1. Select Child's Age Group
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              <button
                v-for="prog in programs"
                :key="prog.id"
                type="button"
                @click="selectedId = prog.id"
                :class="[
                  'w-full px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between border cursor-pointer',
                  selectedId === prog.id
                    ? 'bg-[#122B4A] text-white border-[#122B4A] shadow-md'
                    : 'bg-white text-[#122B4A] border-[#E8E2D6] hover:border-[#0E7490]/50 hover:bg-[#F4EFE6]/60'
                ]"
              >
                <span class="flex items-center gap-2.5">
                  <span class="text-base">{{ prog.icon }}</span>
                  <span>{{ prog.name }}</span>
                </span>
                <span
                  class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
                  :class="selectedId === prog.id ? 'bg-white/15 text-[#FCD34D]' : 'bg-[#F4EFE6] text-[#64748B]'"
                >
                  {{ prog.shortAge }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Column 2: Daily Care Highlights (4 cols) -->
        <div class="lg:col-span-4 rounded-2xl border border-[#E8E2D6] bg-[#FAF8F4]/70 p-5 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
              2. Daily Curriculum &amp; Care
            </div>
            <h3 class="text-xl font-display font-normal text-[#122B4A] leading-snug">
              {{ currentProgram.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
              {{ currentProgram.description }}
            </p>
            <ul class="space-y-2.5 pt-2">
              <li
                v-for="(feat, idx) in currentProgram.features"
                :key="idx"
                class="flex items-start gap-2 text-xs text-[#122B4A]"
              >
                <CheckCircle2 class="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <div class="pt-3 border-t border-[#E8E2D6] flex flex-wrap gap-2 text-[11px] font-semibold">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF7F1] text-[#15803D]">
              <Utensils class="w-3 h-3" /> 4 Free CACFP Meals
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F4F7] text-[#0E7490]">
              <ShieldCheck class="w-3 h-3" /> MCCYN &amp; VA Subsidy
            </span>
          </div>
        </div>

        <!-- Column 3: Highlighted Readout Box (4 cols — HQ Design Budget Box Counterpart) -->
        <div class="lg:col-span-4 rounded-2xl border-2 border-[#0E7490]/35 bg-white p-6 shadow-xl flex flex-col justify-between text-center space-y-5">
          <div class="space-y-2">
            <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E7490]">
              Virginia Regulated Care Ratio
            </div>
            <div class="text-4xl sm:text-5xl font-display font-normal text-[#122B4A] tracking-tight py-1">
              {{ currentProgram.ratio }}
            </div>
            <p class="text-xs text-[#64748B]">
              Age Group: <strong class="text-[#122B4A]">{{ currentProgram.ageRange }}</strong>
            </p>
            <p class="text-xs text-[#64748B]">
              Hours: <strong class="text-[#122B4A]">Mon–Fri · 6:00 AM – 6:00 PM</strong>
            </p>
          </div>

          <div class="bg-[#FAF8F4] rounded-xl p-3.5 border border-[#E8E2D6] text-left space-y-1.5 text-xs text-[#4B5B73]">
            <div class="flex items-center justify-between">
              <span>USDA CACFP Meals</span>
              <span class="font-semibold text-[#15803D]">Included Free</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Educator Credential</span>
              <span class="font-semibold text-[#122B4A]">CDA &amp; Pediatric CPR</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Fee Assistance</span>
              <span class="font-semibold text-[#0E7490]">Subsidy &amp; MCCYN</span>
            </div>
          </div>

          <div class="space-y-2.5">
            <router-link
              :to="{ path: '/appointment', query: { program: currentProgram.name } }"
              class="tecture-btn-primary w-full py-3.5 px-5"
            >
              <Calendar class="w-3.5 h-3.5 text-[#FCD34D]" />
              <span>Book Tour for {{ currentProgram.name }}</span>
            </router-link>

            <a
              href="tel:+17036061557"
              class="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] transition-colors pt-1"
            >
              <Phone class="w-3.5 h-3.5" />
              <span>Or Call Director: (703) 606-1557</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ArrowRight, CheckCircle2, ShieldCheck, Utensils, Calendar, Phone } from 'lucide-vue-next'

const selectedId = ref('infant')

const programs = [
  {
    id: 'infant',
    name: 'Infant & Baby',
    shortAge: '0–16 Mo',
    icon: '🍼',
    ageRange: 'Newborn to 16 Months',
    ratio: '1 : 4',
    title: 'Nurturing Infant Nursery & Sensory Care',
    description: 'A calm, sanitized infant haven designed for AAP-compliant safe naps, personalized bottle feedings, tummy time, and gentle caregiver bonding.',
    features: [
      'Individualized feeding & sleep logs shared daily',
      'Sensory tactile tracking, lullabies & gentle rocking',
      'Sanitized individual cribs with fresh bedding',
      'Warm transition support for working & military parents'
    ]
  },
  {
    id: 'toddler',
    name: 'Toddler Discovery',
    shortAge: '16–24 Mo',
    icon: '🧸',
    ageRange: '16 to 24 Months',
    ratio: '1 : 5',
    title: 'Curious Toddler Motor & Language Exploration',
    description: 'Toddlers build confidence through shape sorting tangrams, safe climbing blocks, vocabulary expansion, and joyful small-group discovery.',
    features: [
      'Tangram shape puzzles and wooden building blocks',
      'Daily phonics songs, gestures & speech vocabulary',
      'Gentle, stress-free potty-training partnership',
      'Supervised indoor motor play & fenced yard games'
    ]
  },
  {
    id: 'preschool',
    name: 'Early Preschool',
    shortAge: '2–3 Yrs',
    icon: '🎨',
    ageRange: '2 to 3 Years',
    ratio: '1 : 8',
    title: 'Creative Preschool Arts, Numbers & Phonics',
    description: 'Screen-free early learning emphasizing social-emotional sharing, brushwork, early counting, and healthy family-style meal habits.',
    features: [
      'Interactive morning circle: calendar, weather & feelings',
      'Sensory crafts, playdough modeling & finger painting',
      'Early math counting 1–20 and primary colors mastery',
      'Family-style dining promoting utensil skills & courtesy'
    ]
  },
  {
    id: 'prek',
    name: 'Pre-K Readiness',
    shortAge: '4–5 Yrs',
    icon: '📚',
    ageRange: '4 to 5 Years',
    ratio: '1 : 10',
    title: 'Kindergarten Readiness & Early Literacy',
    description: 'Structured curriculum preparing young learners for Fairfax County Public Schools (FCPS) with phonics, letter formation, and curiosity.',
    features: [
      'Sight-word recognition, handwriting & name writing',
      'Early STEAM logic, nature walks & weather charts',
      'Group cooperation and independent problem solving',
      'Nutritious USDA CACFP meals fueling morning learning'
    ]
  },
  {
    id: 'schoolage',
    name: 'School-Age Club',
    shortAge: '5–15 Yrs',
    icon: '🎒',
    ageRange: 'Ages 5 to 15 Years',
    ratio: '1 : 15',
    title: 'Before & After School Homework & Enrichment',
    description: 'Supportive home setting for older children offering quiet homework tables, wholesome afternoon snacks, outdoor sports, and social games.',
    features: [
      'Quiet, supervised homework assistance daily',
      'Wholesome afternoon snack upon school arrival',
      'Private fenced yard for outdoor sports & fresh air',
      'Extended commuter hours from 6:00 AM to 6:00 PM'
    ]
  }
]

const currentProgram = computed(() => {
  return programs.find(p => p.id === selectedId.value) || programs[0]
})
</script>
