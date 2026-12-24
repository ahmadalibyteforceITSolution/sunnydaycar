<template>
  <div v-if="page" class="bg-[#FAF8F4] min-h-screen pb-20">

    <!-- Editorial Warm Hero Section -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-8">
        <nav aria-label="Breadcrumb" class="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#64748B] mb-5 flex-wrap">
          <router-link to="/" class="hover:text-[#0E7490] transition-colors">Home</router-link>
          <span>/</span>
          <router-link to="/services" class="hover:text-[#0E7490] transition-colors">Programs &amp; Areas</router-link>
          <span>/</span>
          <span class="text-[#122B4A] font-semibold">{{ page.h1 }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5 text-center lg:text-left">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2D9C8] text-xs font-semibold text-[#0E7490]">
              <MapPin class="w-3.5 h-3.5 text-[#D97706]" />
              <span>{{ page.badge }}</span>
            </span>

            <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] leading-[1.12] tracking-tight">
              {{ page.h1 }}
            </h1>

            <div class="bg-white border border-[#E8E2D6] rounded-2xl p-5 text-sm sm:text-base text-[#4B5B73] leading-relaxed shadow-2xs">
              {{ page.directAnswer }}
            </div>

            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'local_landing_hero' })"
                class="px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all flex items-center gap-2"
              >
                <Phone class="w-4 h-4 text-amber-300" />
                <span>Call / Text: (703) 606-1557</span>
              </a>
              <router-link
                to="/appointment"
                class="px-7 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors flex items-center gap-2"
              >
                <Calendar class="w-4 h-4 text-[#0E7490]" />
                <span>Book a Free Tour</span>
              </router-link>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="bg-white rounded-3xl p-3 shadow-card border border-[#E8E2D6]">
              <div class="rounded-2xl overflow-hidden">
                <img :src="page.heroImage" :alt="page.h1" :title="page.h1" class="w-full h-72 object-cover" />
              </div>
              <div class="p-3.5 text-xs text-[#4B5B73] leading-relaxed flex items-start gap-2">
                <Check class="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>{{ page.commuteNote }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Structured Quick Facts -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-12">
      <div class="bg-white rounded-3xl shadow-soft border border-[#E8E2D6] p-6 sm:p-8">
        <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#122B4A] mb-5">At-a-Glance Childcare Facts</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="fact in page.quickFacts" :key="fact.label" class="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6]">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">{{ fact.label }}</div>
            <div class="text-sm font-bold text-[#122B4A] mt-1">{{ fact.value }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Families Choose Sunny Skies -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14">
      <div class="max-w-2xl mb-8">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Licensed &amp; CDA Certified</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1">
          Why Local Families Trust Sunny Skies Daycare
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="item in page.highlights" :key="item.title" class="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-2xs space-y-2">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full bg-[#EEF7F1] text-[#15803D] flex items-center justify-center shrink-0">
              <Check class="w-4 h-4" />
            </span>
            <h3 class="text-base sm:text-lg font-bold font-heading text-[#122B4A]">{{ item.title }}</h3>
          </div>
          <p class="text-sm text-[#4B5B73] leading-relaxed pl-9">{{ item.text }}</p>
        </div>
      </div>
    </section>

    <!-- Local FAQs -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14">
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Parent FAQs</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1 mb-6">Frequently Asked Questions</h2>
        <div class="space-y-3">
          <div
            v-for="(faq, idx) in page.faqs"
            :key="idx"
            class="border rounded-2xl overflow-hidden transition-colors"
            :class="openFaq === idx ? 'bg-[#FAF8F4] border-[#0E7490]/40' : 'bg-white border-[#E8E2D6]'"
          >
            <button type="button" @click="openFaq = openFaq === idx ? null : idx" class="w-full text-left p-5 flex items-center justify-between font-semibold text-sm sm:text-base text-[#122B4A] cursor-pointer">
              <span>{{ faq.q }}</span>
              <span class="text-[#0E7490] text-lg ml-4 font-bold">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-show="openFaq === idx" class="px-5 pb-5 text-sm text-[#4B5B73] leading-relaxed border-t border-[#E8E2D6] pt-3">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Guides & Nearby Areas -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D6] shadow-soft space-y-4">
        <h2 class="text-xl font-bold font-heading text-[#122B4A]">Related Childcare Guides</h2>
        <ul class="space-y-2.5">
          <li v-for="guide in relatedGuides" :key="guide.slug">
            <router-link :to="`/blog/${guide.slug}`" class="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F4] hover:bg-[#F4EFE6] border border-[#E8E2D6] text-sm font-semibold text-[#122B4A] hover:text-[#0E7490] transition-colors">
              <span>{{ guide.title }}</span>
              <ArrowRight class="w-4 h-4 shrink-0 text-[#0E7490]" />
            </router-link>
          </li>
        </ul>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D6] shadow-soft space-y-4">
        <h2 class="text-xl font-bold font-heading text-[#122B4A]">Explore Nearby Areas &amp; Programs</h2>
        <div class="flex flex-wrap gap-2">
          <router-link v-for="other in otherPages" :key="other.slug" :to="`/${other.slug}`" class="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FAF8F4] hover:bg-[#122B4A] text-[#122B4A] hover:text-white border border-[#E8E2D6] transition-colors">
            {{ other.h1 }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { MapPin, Calendar, Phone, Check, ArrowRight } from 'lucide-vue-next'
import { localPages, getLocalPageBySlug } from '../data/localPages'
import { blogs } from '../data/blogs'
import { trackLeadEvent } from '../utils/leadSubmit.js'

const route = useRoute()
const openFaq = ref(0)

const page = computed(() => {
  const slug = route.meta?.localSlug || route.path.replace(/^\/+/, '')
  return getLocalPageBySlug(slug) || localPages[0]
})

const relatedGuides = computed(() => {
  if (!page.value) return []
  return page.value.relatedBlogSlugs.map((s) => blogs.find((b) => b.slug === s)).filter(Boolean)
})

const otherPages = computed(() => {
  if (!page.value) return []
  return localPages.filter((p) => p.slug !== page.value.slug)
})

function updatePageSeo() {
  if (!page.value) return
  document.title = page.value.metaTitle
  const titleMeta = document.querySelector('meta[name="title"]')
  if (titleMeta) titleMeta.setAttribute('content', page.value.metaTitle)
  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) ogTitle.setAttribute('content', page.value.metaTitle)
  const twTitle = document.querySelector('meta[property="twitter:title"]')
  if (twTitle) twTitle.setAttribute('content', page.value.metaTitle)
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', page.value.metaDescription)
  const kw = document.querySelector('meta[name="keywords"]')
  if (kw) kw.setAttribute('content', page.value.keywords)
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', `https://www.sunnyskiesydaycarecenter.com/${page.value.slug}`)
}

onMounted(updatePageSeo)
watch(() => route.fullPath, () => {
  openFaq.value = 0
  updatePageSeo()
})
</script>
