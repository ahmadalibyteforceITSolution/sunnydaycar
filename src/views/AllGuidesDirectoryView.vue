<template>
  <div class="bg-[#FAF8F4] min-h-screen">
    <!-- Editorial Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="max-w-3xl space-y-4">
          <span class="tecture-tag tecture-tag-line">Complete Childcare Library · {{ allBlogLinks.length }} Guides</span>
          <h1 class="text-3xl sm:text-5xl font-display font-normal text-[#122B4A] tracking-tight leading-[1.12]">
            All Parenting &amp; Early Childhood Guides
          </h1>
          <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
            Browse our complete collection of {{ allBlogLinks.length }} CDA-reviewed childcare articles covering infant safe sleep, USDA CACFP nutrition, Fairfax County subsidies, Military MCCYN near Fort Belvoir, and Pre-K readiness.
          </p>
        </div>
      </div>
    </section>

    <!-- Categorized Internal Link Directory -->
    <section class="py-14 sm:py-20">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div
          v-for="(items, category) in groupedBlogs"
          :key="category"
          class="bg-white rounded-3xl border border-[#E8E2D6] shadow-soft p-6 sm:p-8 space-y-5"
        >
          <div class="flex items-center justify-between gap-3 pb-4 border-b border-[#E8E2D6]">
            <h2 class="text-xl sm:text-2xl font-display font-normal text-[#122B4A]">
              {{ category }}
            </h2>
            <span class="text-[11px] font-mono text-[#64748B] bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">
              {{ items.length }} {{ items.length === 1 ? 'Guide' : 'Guides' }}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <router-link
              v-for="guide in items"
              :key="guide.slug"
              :to="`/blog/${guide.slug}`"
              class="tecture-card p-5 flex items-center justify-between gap-3 group"
            >
              <span class="text-sm font-medium text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                {{ guide.title }}
              </span>
              <ArrowRight class="w-4 h-4 text-[#0E7490] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </router-link>
          </div>
        </div>

        <!-- Partner & Tour CTA Box -->
        <div class="bg-[#122B4A] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="space-y-1.5 text-center md:text-left">
            <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FCD34D]">
              Sunny Skies Daycare · Lorton, VA
            </span>
            <h3 class="text-2xl font-display font-normal text-white">
              Ready to See Our Classrooms in Person?
            </h3>
            <p class="text-xs sm:text-sm text-slate-300">
              Schedule a private tour or explore our space &amp; architectural design partner:
              <a
                href="https://www.hqdesignservices.com/"
                target="_blank"
                rel="noopener"
                class="text-[#FCD34D] underline decoration-[#FCD34D]/40 hover:decoration-[#FCD34D] font-semibold"
              >
                H&amp;Q Design Services ↗
              </a>
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <router-link to="/appointment" class="tecture-btn-amber px-6 py-3.5">
              <span>Book a Free Tour</span>
            </router-link>
            <router-link to="/blog" class="px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors">
              Blog Index
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { allBlogLinks } from '../data/blogIndex.js'

const groupedBlogs = computed(() => {
  return allBlogLinks.reduce((acc, item) => {
    const cat = item.category || 'Parenting Guides'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(item)
    return acc
  }, {})
})
</script>
