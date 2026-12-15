<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="max-w-3xl space-y-4 text-center lg:text-left mx-auto lg:mx-0">
          <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] mx-auto lg:mx-0">
            <BookOpen class="w-3.5 h-3.5 text-[#D97706]" />
            <span>Parent Resource Library · {{ blogs.length }} Comprehensive Guides</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
            Childcare Articles &amp; Parenting Guides
          </h1>
          <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed">
            Trusted insights on infant safe sleep, USDA CACFP nutrition, gentle potty training, Virginia childcare licensing, and kindergarten readiness from our CDA-certified provider in Lorton, VA.
          </p>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">

      <!-- Search & Category Filters -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D6] shadow-soft space-y-5">
        <div class="relative max-w-xl mx-auto">
          <Search class="absolute left-4 top-3.5 w-5 h-5 text-[#64748B]" />
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search guides (e.g. CACFP, infant milestones, potty training, Pre-K)..."
            class="w-full pl-12 pr-14 py-3 rounded-full border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A] placeholder:text-[#64748B]"
          />
          <button
            v-if="searchQuery"
            @click="searchQuery = ''"
            class="absolute right-4 top-3.5 text-[#64748B] hover:text-[#122B4A] text-xs font-semibold cursor-pointer"
          >
            Clear
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat; currentPage = 1"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            :class="selectedCategory === cat
              ? 'bg-[#122B4A] text-white shadow-xs'
              : 'bg-[#FAF8F4] text-[#4B5B73] hover:bg-[#F4EFE6] hover:text-[#122B4A] border border-[#E8E2D6]'"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <AdSenseUnit format="auto" container-class="bg-white rounded-3xl p-4 sm:p-5 border border-[#E8E2D6] shadow-2xs" />

      <div class="flex items-center justify-between text-xs sm:text-sm text-[#4B5B73] px-1">
        <span>Showing <strong class="text-[#122B4A]">{{ filteredBlogs.length }}</strong> guides <span v-if="selectedCategory !== 'All Guides'">in <strong>{{ selectedCategory }}</strong></span></span>
        <span class="text-xs text-[#64748B]">Page {{ currentPage }} of {{ totalPages || 1 }}</span>
      </div>

      <!-- Blog Cards Grid -->
      <div v-if="paginatedBlogs.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        <article
          v-for="blog in paginatedBlogs"
          :key="blog.id"
          class="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-soft hover:shadow-card transition-all duration-300 flex flex-col"
        >
          <router-link :to="'/blog/' + blog.slug" class="relative block aspect-[16/10] overflow-hidden bg-[#F4EFE6]">
            <img
              :src="blog.image"
              :alt="blog.title"
              :title="blog.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <span class="absolute top-3 left-3 bg-white/95 text-[#122B4A] text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
              {{ blog.category }}
            </span>
            <span class="absolute bottom-3 right-3 bg-[#122B4A]/80 text-white text-[10px] font-medium px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1">
              <Clock class="w-3 h-3 text-amber-300" />
              <span>{{ blog.readTime }}</span>
            </span>
          </router-link>

          <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
            <div class="space-y-2.5">
              <div class="flex items-center gap-2 text-xs text-[#64748B]">
                <Calendar class="w-3.5 h-3.5 text-[#0E7490]" />
                <time :datetime="blog.date">{{ formatDate(blog.date) }}</time>
                <span>·</span>
                <span class="truncate">{{ blog.author }}</span>
              </div>

              <h2 class="text-lg font-bold font-heading text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug line-clamp-2">
                <router-link :to="'/blog/' + blog.slug">{{ blog.title }}</router-link>
              </h2>

              <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed line-clamp-3">
                {{ blog.excerpt }}
              </p>
            </div>

            <div class="pt-4 border-t border-[#F4EFE6] flex items-center justify-between">
              <div class="flex flex-wrap gap-1">
                <span v-for="tag in blog.tags.slice(0, 2)" :key="tag" class="text-[10px] bg-[#FAF8F4] text-[#64748B] border border-[#E8E2D6] px-2 py-0.5 rounded-full">
                  #{{ tag }}
                </span>
              </div>
              <router-link :to="'/blog/' + blog.slug" class="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7490] group-hover:text-[#122B4A] shrink-0">
                <span>Read Guide</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-16 bg-white rounded-3xl border border-[#E8E2D6] p-8 space-y-4">
        <div class="w-14 h-14 rounded-full bg-[#F4EFE6] text-[#0E7490] flex items-center justify-center mx-auto">
          <Search class="w-6 h-6" />
        </div>
        <h3 class="text-xl font-bold font-heading text-[#122B4A]">No articles found</h3>
        <p class="text-sm text-[#4B5B73] max-w-md mx-auto">
          Try searching for "CACFP", "infant", "potty training", or select "All Guides".
        </p>
        <button @click="searchQuery = ''; selectedCategory = 'All Guides'" class="px-6 py-2.5 rounded-full bg-[#122B4A] hover:bg-[#0E7490] text-white font-semibold text-xs cursor-pointer">
          Reset All Filters
        </button>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 pt-4">
        <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1" class="px-4 py-2 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1 cursor-pointer" :class="currentPage === 1 ? 'border-[#E8E2D6] text-slate-300 cursor-not-allowed' : 'border-[#D8D0C1] text-[#122B4A] hover:bg-[#F4EFE6]'">
          <ChevronLeft class="w-4 h-4" /><span>Previous</span>
        </button>
        <div class="flex items-center gap-1">
          <button v-for="page in totalPages" :key="page" @click="changePage(page)" class="w-9 h-9 rounded-full text-xs font-semibold transition-all cursor-pointer" :class="currentPage === page ? 'bg-[#122B4A] text-white' : 'text-[#122B4A] hover:bg-[#F4EFE6]'">
            {{ page }}
          </button>
        </div>
        <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages" class="px-4 py-2 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1 cursor-pointer" :class="currentPage === totalPages ? 'border-[#E8E2D6] text-slate-300 cursor-not-allowed' : 'border-[#D8D0C1] text-[#122B4A] hover:bg-[#F4EFE6]'">
          <span>Next</span><ChevronRight class="w-4 h-4" />
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { blogs, getAllCategories } from '../data/blogs.js'
import AdSenseUnit from '../components/AdSenseUnit.vue'
import { BookOpen, Search, Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const searchQuery = ref('')
const selectedCategory = ref('All Guides')
const categories = getAllCategories()
const currentPage = ref(1)
const itemsPerPage = 9

const filteredBlogs = computed(() => {
  return blogs.filter(b => {
    const matchesCat = selectedCategory.value === 'All Guides' || b.category === selectedCategory.value
    const q = searchQuery.value.toLowerCase().trim()
    if (!q) return matchesCat

    const matchesSearch = b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.tags.some(t => t.toLowerCase().includes(q)) ||
      b.category.toLowerCase().includes(q)

    return matchesCat && matchesSearch
  })
})

const totalPages = computed(() => Math.ceil(filteredBlogs.value.length / itemsPerPage))

const paginatedBlogs = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredBlogs.value.slice(start, start + itemsPerPage)
})

function changePage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 300, behavior: 'smooth' })
  }
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>
