<template>
  <div v-if="page" class="bg-[#FCFDFF] min-h-screen pb-20">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-[#031B4E] via-[#0A3366] to-[#082A5C] text-white pt-14 pb-16 sm:pt-20 sm:pb-24 overflow-hidden">
      <div class="absolute -right-20 -top-20 w-96 h-96 bg-[#00BDE0]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-sky-200/80 mb-5 flex-wrap">
          <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
          <span>/</span>
          <router-link to="/services" class="hover:text-white transition-colors">Programs & Areas</router-link>
          <span>/</span>
          <span class="text-white font-semibold">{{ page.h1 }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00BDE0]/20 border border-[#00BDE0]/40 text-xs font-bold text-[#7CE7FA]">
              <MapPin class="w-3.5 h-3.5 text-amber-300" />
              <span>{{ page.badge }}</span>
            </span>

            <h1 class="text-3xl sm:text-5xl font-extrabold font-heading leading-tight tracking-tight">
              {{ page.h1 }}
            </h1>

            <!-- AI-Overview & Parent Quick Answer Summary Box -->
            <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-sm sm:text-base text-sky-50 leading-relaxed">
              {{ page.directAnswer }}
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <router-link
                to="/appointment"
                class="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#00BDE0] hover:bg-[#00A1BE] shadow-lg shadow-[#00BDE0]/30 transition-all flex items-center gap-2"
              >
                <Calendar class="w-4 h-4" />
                <span>Book a Free Tour</span>
              </router-link>
              <a
                href="tel:+17036061557"
                class="px-7 py-3.5 rounded-full text-sm font-extrabold text-[#031B4E] bg-amber-300 hover:bg-amber-200 shadow-lg transition-all flex items-center gap-2"
              >
                <Phone class="w-4 h-4" />
                <span>Call / Text: (703) 606-1557</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 bg-white/5">
              <img
                :src="page.heroImage"
                :alt="page.h1"
                :title="page.h1"
                class="w-full h-72 sm:h-80 object-cover"
              />
              <div class="p-4 bg-[#031B4E]/90 text-xs text-sky-100 leading-relaxed flex items-start gap-2">
                <Check class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{{ page.commuteNote }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Structured Quick Facts Table (AI & Google Rich Snippet Friendly) -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 -mt-8 relative z-20">
      <div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">
        <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#0A3366] mb-5">
          At-a-Glance Childcare Facts
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="fact in page.quickFacts"
            :key="fact.label"
            class="p-4 rounded-2xl bg-[#F6FBFE] border border-[#00BDE0]/15"
          >
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#00BDE0]">{{ fact.label }}</div>
            <div class="text-sm font-bold text-[#0A3366] mt-1">{{ fact.value }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Families Choose Sunny Skies -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14">
      <div class="max-w-2xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#00BDE0]">Licensed & CDA Certified</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#0A3366] mt-1">
          Why Local Families Trust Sunny Skies Daycare
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="item in page.highlights"
          :key="item.title"
          class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-2"
        >
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full bg-[#CCF2F9] text-[#00BDE0] flex items-center justify-center shrink-0">
              <Check class="w-4 h-4" />
            </span>
            <h3 class="text-base sm:text-lg font-bold font-heading text-[#0A3366]">{{ item.title }}</h3>
          </div>
          <p class="text-sm text-[#566593] leading-relaxed pl-9">
            {{ item.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- Local FAQs (Structured for Google AI Overviews & FAQPage Schema) -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14">
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm">
        <span class="text-xs font-bold uppercase tracking-wider text-[#00BDE0]">Parent FAQs</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#0A3366] mt-1 mb-6">
          Frequently Asked Questions
        </h2>
        <div class="space-y-4">
          <div
            v-for="(faq, idx) in page.faqs"
            :key="idx"
            class="border rounded-2xl overflow-hidden transition-colors"
            :class="openFaq === idx ? 'bg-[#ECF5FB] border-[#00BDE0]/40' : 'bg-[#FCFDFF] border-gray-100'"
          >
            <button
              type="button"
              @click="openFaq = openFaq === idx ? null : idx"
              class="w-full text-left p-5 flex items-center justify-between font-bold font-heading text-sm sm:text-base text-[#0A3366] cursor-pointer"
            >
              <span>{{ faq.q }}</span>
              <span class="text-[#00BDE0] text-lg ml-4 font-extrabold">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-show="openFaq === idx" class="px-5 pb-5 text-sm text-[#566593] leading-relaxed border-t border-[#00BDE0]/20 pt-3">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Parenting Guides & Nearby Areas (Internal Linking Boost) -->
    <section class="max-w-6xl mx-auto px-4 sm:px-8 pt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
        <h2 class="text-xl font-bold font-heading text-[#0A3366]">Related Childcare Guides</h2>
        <ul class="space-y-3">
          <li v-for="guide in relatedGuides" :key="guide.slug">
            <router-link
              :to="`/blog/${guide.slug}`"
              class="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FBFE] hover:bg-[#ECF5FB] border border-gray-100 text-sm font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors"
            >
              <span>{{ guide.title }}</span>
              <ArrowRight class="w-4 h-4 shrink-0 text-[#00BDE0]" />
            </router-link>
          </li>
        </ul>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
        <h2 class="text-xl font-bold font-heading text-[#0A3366]">Explore Nearby Areas & Programs</h2>
        <div class="flex flex-wrap gap-2.5">
          <router-link
            v-for="other in otherPages"
            :key="other.slug"
            :to="`/${other.slug}`"
            class="px-3.5 py-2 rounded-full text-xs font-bold bg-[#ECF5FB] hover:bg-[#00BDE0] text-[#0A3366] hover:text-white transition-colors"
          >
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

const route = useRoute()
const openFaq = ref(0)

const page = computed(() => {
  const slug = route.meta?.localSlug || route.path.replace(/^\/+/, '')
  return getLocalPageBySlug(slug) || localPages[0]
})

const relatedGuides = computed(() => {
  if (!page.value) return []
  return page.value.relatedBlogSlugs
    .map((s) => blogs.find((b) => b.slug === s))
    .filter(Boolean)
})

const otherPages = computed(() => {
  if (!page.value) return []
  return localPages.filter((p) => p.slug !== page.value.slug)
})

function updatePageSeo() {
  if (!page.value) return
  document.title = page.value.metaTitle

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
