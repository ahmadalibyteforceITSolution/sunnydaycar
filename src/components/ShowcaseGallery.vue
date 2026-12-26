<template>
  <div class="space-y-8">
    <!-- Editorial Filter Pills (HQ Design Style) -->
    <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
      <button
        v-for="cat in categories"
        :key="cat.id"
        @click="activeCategory = cat.id"
        class="px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
        :class="activeCategory === cat.id
          ? 'bg-[#122B4A] text-white border border-[#122B4A] shadow-sm'
          : 'bg-white text-[#4B5B73] hover:text-[#122B4A] hover:border-[#0E7490]/50 border border-[#E8E2D6]'"
      >
        <component :is="cat.icon" class="w-3.5 h-3.5 shrink-0" :class="activeCategory === cat.id ? 'text-[#FCD34D]' : 'text-[#0E7490]'" />
        <span>{{ cat.label }}</span>
      </button>
    </div>

    <!-- Crisp 3-Col Editorial Gallery Grid (HQ Design Recent Works Framing) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
      <div
        v-for="(item, index) in visibleItems"
        :key="index"
        class="group cursor-pointer flex flex-col"
        @click="openLightbox(item)"
      >
        <div class="relative aspect-[3/2] rounded overflow-hidden bg-[#F4EFE6] border border-[#E8E2D6]">
          <img
            :src="item.image"
            :alt="item.title"
            :title="item.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#122B4A]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
            <span class="text-white text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 bg-[#122B4A]/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <ZoomIn class="w-3.5 h-3.5 text-[#FCD34D]" />
              <span>View Photo</span>
            </span>
          </div>
        </div>

        <div class="pt-3.5 space-y-1">
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="font-display font-normal text-lg text-[#122B4A] group-hover:text-[#0E7490] transition-colors truncate">
              {{ item.title }}
            </h3>
            <span class="text-[11px] text-[#64748B] shrink-0 whitespace-nowrap">
              Lorton, VA
            </span>
          </div>
          <div class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0E7490]">
            {{ item.tag }}
          </div>
        </div>
      </div>
    </div>

    <!-- Show All / Show Fewer Toggle -->
    <div v-if="filteredItems.length > 6" class="text-center pt-2">
      <button
        type="button"
        @click="showAll = !showAll"
        class="tecture-btn-outline px-7 py-3 bg-white cursor-pointer"
      >
        <span>{{ showAll ? 'Show Fewer Photos' : `View All ${filteredItems.length} Classroom Photos` }}</span>
      </button>
    </div>

    <!-- Lightbox Zoom Modal -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="activeLightboxItem"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1D35]/85 backdrop-blur-sm"
        @click.self="activeLightboxItem = null"
      >
        <div class="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-[#E8E2D6]">
          <button
            @click="activeLightboxItem = null"
            class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#122B4A]/80 hover:bg-[#122B4A] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X class="w-5 h-5 text-white" />
          </button>

          <div class="max-h-[68vh] bg-[#0B1D35] flex items-center justify-center overflow-hidden">
            <img
              :src="activeLightboxItem.image"
              :alt="activeLightboxItem.title"
              :title="activeLightboxItem.title"
              class="max-h-[68vh] w-auto object-contain mx-auto"
            />
          </div>

          <div class="p-6 bg-white">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0E7490]">
                    {{ activeLightboxItem.tag }}
                  </span>
                  <span class="text-xs text-[#64748B]">· Sunny Skies Daycare, Lorton VA</span>
                </div>
                <h3 class="text-xl font-display font-normal text-[#122B4A]">
                  {{ activeLightboxItem.title }}
                </h3>
                <p class="text-sm text-[#4B5B73] mt-1">
                  {{ activeLightboxItem.description }}
                </p>
              </div>

              <div class="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
                <a
                  :href="getWhatsAppLink(activeLightboxItem)"
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'gallery_lightbox' })"
                  class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold uppercase tracking-[0.12em] shadow-md transition-colors whitespace-nowrap"
                >
                  <IconWhatsApp class="w-4 h-4 fill-current shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="tel:+17036061557"
                  @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'gallery_lightbox' })"
                  class="tecture-btn-outline px-5 py-2.5 whitespace-nowrap"
                >
                  <Phone class="w-3.5 h-3.5 shrink-0" />
                  <span>(703) 606-1557</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ZoomIn, X, Sparkles, BookOpen, Palette, Puzzle, Apple, Phone } from 'lucide-vue-next'
import IconWhatsApp from './icons/IconWhatsApp.vue'
import { buildWhatsAppUrl, trackLeadEvent } from '../utils/leadSubmit.js'

const getWhatsAppLink = (item) => {
  const msg = `Hi Sunny Skies Daycare! I saw "${item.title}" on your website and would like to inquire about openings and booking a tour.`
  return buildWhatsAppUrl(msg)
}

const categories = [
  { id: 'all', label: 'All Moments', icon: Sparkles },
  { id: 'learning', label: 'Early Literacy', icon: BookOpen },
  { id: 'art', label: 'Creative Arts', icon: Palette },
  { id: 'play', label: 'Play & Puzzles', icon: Puzzle },
  { id: 'meals', label: 'CACFP Meals', icon: Apple }
]

const activeCategory = ref('all')
const activeLightboxItem = ref(null)
const showAll = ref(false)

const items = [
  {
    image: '/images/gallery/classroom-playroom.jpg',
    title: 'Spacious Daycare Learning Room',
    description: 'Alphabet & numbers learning wall, interactive circle-time carpet, homework desks, and child-safe toy centers.',
    category: 'learning',
    tag: 'Our Environment'
  },
  {
    image: '/images/gallery/wall-chart-learning.jpg',
    title: 'Interactive Alphabet & Calendar Wall',
    description: 'Children learn numbers, shapes, days of the week, weather forecasting, and phonics daily with learning pointers.',
    category: 'learning',
    tag: 'Daily Circle Time'
  },
  {
    image: '/images/gallery/outdoor-play-yard.jpg',
    title: 'Private Fenced Outdoor Play Yard',
    description: 'Daily fresh air, gross motor games, and safe outdoor exploration in our residential Lorton backyard.',
    category: 'play',
    tag: 'Outdoor Play'
  },
  {
    image: '/images/gallery/classroom-reading-group.jpg',
    title: 'Small Group Reading & Writing Circle',
    description: 'Children seated together at our round table practicing handwriting worksheets, early phonics, and reading.',
    category: 'learning',
    tag: 'Small Group Care'
  },
  {
    image: '/images/gallery/healthy-snack-fruit-art.jpg',
    title: 'Wholesome Fresh Fruit & Snack Plate',
    description: 'Fresh bananas, apples, grapes, and balanced warm CACFP meals reinforcing healthy eating habits.',
    category: 'meals',
    tag: 'Healthy Nutrition'
  },
  {
    image: '/images/gallery/painting-preschool-art.jpg',
    title: 'Preschool Painting & Brushwork',
    description: 'Exploring colors, fine motor brush control, and creative expression at dedicated toddler craft tables.',
    category: 'art',
    tag: 'Creative Arts'
  },
  {
    image: '/images/gallery/sunny-skies-official-flyer.jpg',
    title: 'Sunny Skies Official Program Flyer',
    description: 'Ages Newborn – 15 Yrs, CDA Certified, Virginia State Licensed & Insured, CACFP / WIC approved meals, and Military MCCYN partner.',
    category: 'learning',
    tag: 'Official Flyer'
  },
  {
    image: '/images/gallery/sensory-balloon-counting.jpg',
    title: 'Sensory Balloon Color & Number Sorting',
    description: 'Tactile color identification, counting practice, and fine motor grip development with Numbers 1-2-3 workbooks.',
    category: 'play',
    tag: 'Sensory Math'
  },
  {
    image: '/images/gallery/numbers-puzzle-math.jpg',
    title: 'Interactive Math Clock & Phonics Puzzles',
    description: 'Hands-on educational clock puzzles, wooden alphabet blocks, and guided coloring sessions building school-readiness confidence.',
    category: 'learning',
    tag: 'Early Literacy'
  },
  {
    image: '/images/gallery/bead-sorting-fine-motor.jpg',
    title: 'Fine Motor Bead & Color Sorting',
    description: 'Tray bead sorting exercises strengthening hand-eye coordination, concentration, and patience.',
    category: 'art',
    tag: 'Fine Motor Skills'
  },
  {
    image: '/images/gallery/multilevel-circle-learning.jpg',
    title: 'Multilevel Circle Time & Story Hour',
    description: 'Infants, toddlers, and school-age children learning cooperatively, exploring picture books, and sharing.',
    category: 'learning',
    tag: 'Ages Newborn – 15'
  },
  {
    image: '/images/gallery/number-writing-desk.jpg',
    title: 'Writing & Numerical Counting Practice',
    description: 'Encouraging pencil grip, number recognition from 1 to 100, and individualized school-readiness tutoring.',
    category: 'learning',
    tag: 'Pre-K Readiness'
  },
  {
    image: '/images/gallery/nature-flower-sensory.jpg',
    title: 'Flower Petal & Nature Sensory Art',
    description: 'Connecting with nature through petal sorting, tactile textures, and botanical creative collages.',
    category: 'art',
    tag: 'Sensory Craft'
  },
  {
    image: '/images/gallery/shape-puzzle.jpg',
    title: 'Geometric Tangram & Shape Puzzles',
    description: 'Hands-on spatial awareness, color matching, and cognitive problem-solving with colorful wooden pattern tiles.',
    category: 'play',
    tag: 'Cognitive Growth'
  },
  {
    image: '/images/gallery/sensory-blocks.jpg',
    title: 'Sensory Building Blocks & Snap-Dinos',
    description: 'Toddlers and infants discovering constructive play, sorting shapes, and sharing on the soft ABC mat.',
    category: 'play',
    tag: 'Toddler Play'
  },
  {
    image: '/images/gallery/sensory-crafts-highchairs.jpg',
    title: 'Safe Highchair Sensory Activities',
    description: 'Paper tearing and letter recognition tracing in ergonomic, sanitized high chairs with direct loving supervision.',
    category: 'art',
    tag: 'Infants & Toddlers'
  },
  {
    image: '/images/gallery/preschool-math-table.jpg',
    title: 'Tabletop Math & Drawing Time',
    description: 'Numbers grid exercises and healthy veggie snack breaks keeping energy and curiosity high.',
    category: 'learning',
    tag: 'Interactive Fun'
  },
  {
    image: '/images/gallery/coloring-activity.jpg',
    title: 'Dual Highchair Coloring & Hydration',
    description: 'Promoting focus, color blending, sharing crayons, and hydration breaks in a relaxed home setting.',
    category: 'art',
    tag: 'Fine Motor Skills'
  }
]

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return items
  return items.filter(item => item.category === activeCategory.value)
})

const visibleItems = computed(() => {
  return showAll.value ? filteredItems.value : filteredItems.value.slice(0, 6)
})

const openLightbox = (item) => {
  activeLightboxItem.value = item
}
</script>
