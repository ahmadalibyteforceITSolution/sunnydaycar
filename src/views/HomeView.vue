<template>
  <div class="bg-[#FAF8F4] overflow-hidden">

    <!-- 1. SUNLIT EDITORIAL HERO SECTION -->
    <section class="relative pt-8 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E8E2D6] overflow-hidden bg-[#F4EFE6]">
      <!-- Sunlit Nursery Background Image -->
      <div class="absolute inset-0 pointer-events-none select-none">
        <img
          src="/images/hero-classy-bg.jpg"
          srcset="/images/hero-classy-bg-mobile.jpg 720w, /images/hero-classy-bg.jpg 1440w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          fetchpriority="high"
          decoding="async"
          class="w-full h-full object-cover object-center opacity-55"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/95 via-[#FAF8F4]/88 to-[#FAF8F4]/60"></div>
        <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F4] to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <!-- Left Column: High-Trust Value Proposition & Immediate Call CTA -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div class="inline-flex items-center justify-center gap-2 bg-white/95 px-4 py-1.5 rounded-full border border-[#E2D9C8] shadow-2xs text-xs font-semibold text-[#122B4A] mx-auto lg:mx-0">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Now Enrolling in Lorton, VA · Newborn to 15 Years</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-[56px] font-bold font-heading text-[#122B4A] tracking-tight leading-[1.1]">
              Warm, Licensed Home Daycare Your Family Can Trust
            </h1>

            <p class="text-base sm:text-lg text-[#4B5B73] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Welcome to <strong class="text-[#122B4A]">Sunny Skies Daycare</strong> in Lorton, VA. Led by a <router-link to="/about" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">CDA-certified early educator</router-link>, we offer small ratios, nurturing <router-link to="/services" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">infant through after-school care</router-link>, and complimentary <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">USDA CACFP homemade meals</router-link> from 6:00 AM to 6:00 PM.
            </p>

            <!-- Primary Conversion CTAs (Call First!) -->
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'home_hero' })"
                class="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-lg transition-all"
              >
                <Phone class="w-4 h-4 text-amber-300" />
                <span>Call Our Director: (703) 606-1557</span>
              </a>

              <router-link
                to="/appointment"
                class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] shadow-sm transition-colors"
              >
                <Calendar class="w-4 h-4 text-[#0E7490]" />
                <span>Book a Free Tour</span>
              </router-link>
            </div>

            <!-- Reassurance Sub-line -->
            <p class="text-xs text-[#64748B] flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1">
              <span class="inline-flex items-center gap-1"><Check class="w-3.5 h-3.5 text-[#15803D]" /> Speak directly with our provider</span>
              <span class="inline-flex items-center gap-1"><Check class="w-3.5 h-3.5 text-[#15803D]" /> Same-week private tours available</span>
              <span class="inline-flex items-center gap-1"><Check class="w-3.5 h-3.5 text-[#15803D]" /> VA Subsidies &amp; Military MCCYN accepted</span>
            </p>

            <!-- Compact Quick Callback / Message Form -->
            <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-[#E8E2D6] mt-4 text-left">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 class="text-base sm:text-lg font-bold font-heading text-[#122B4A]">
                    Request a Quick Callback or Tour Time
                  </h2>
                  <p class="text-xs text-[#64748B]">
                    Leave your number and child's age — our director replies quickly during daycare hours.
                  </p>
                </div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EEF7F1] text-[#15803D] text-[11px] font-semibold">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
                  <span>Fast Parent Reply</span>
                </span>
              </div>

              <!-- Success State -->
              <div v-if="isMobileSubmitted" class="bg-[#EEF7F1] border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check class="w-5 h-5" />
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-[#122B4A]">
                      {{ mobileDeliveryOk ? 'Request Received!' : 'One Quick Tap to Confirm!' }}
                    </p>
                    <p class="text-xs text-[#4B5B73]">
                      Thank you, <strong>{{ mobileSubmittedInfo?.parentName }}</strong> — we will call or text <strong>{{ mobileSubmittedInfo?.phone }}</strong> shortly.
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <template v-if="!mobileDeliveryOk">
                    <a :href="mobileWhatsappUrl" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-full bg-[#15803D] text-white text-xs font-semibold flex items-center gap-1.5">
                      <IconWhatsApp class="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>
                    <a :href="mobileSmsUrl" class="px-3.5 py-2 rounded-full bg-[#122B4A] text-white text-xs font-semibold">
                      Send SMS
                    </a>
                  </template>
                  <button type="button" @click="isMobileSubmitted = false" class="px-3 py-1.5 rounded-full text-xs font-semibold text-[#0E7490] hover:underline cursor-pointer">
                    Send Another
                  </button>
                </div>
              </div>

              <!-- Form -->
              <form v-else @submit.prevent="submitMobileForm" class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div class="sm:col-span-4">
                  <label class="block text-[11px] font-semibold text-[#122B4A] mb-1">Parent Name *</label>
                  <input
                    type="text"
                    required
                    v-model="mobileForm.parentName"
                    placeholder="Your name"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-[#E2D9C8] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A] bg-[#FAF8F4] focus:bg-white"
                  />
                </div>
                <div class="sm:col-span-4">
                  <label class="block text-[11px] font-semibold text-[#122B4A] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    v-model="mobileForm.phone"
                    placeholder="(703) 555-0192"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-[#E2D9C8] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A] bg-[#FAF8F4] focus:bg-white"
                  />
                </div>
                <div class="sm:col-span-4">
                  <label class="block text-[11px] font-semibold text-[#122B4A] mb-1">Child's Age *</label>
                  <input
                    type="text"
                    required
                    v-model="mobileForm.childDetails"
                    placeholder="e.g. 9 months or 3 yrs"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-[#E2D9C8] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A] bg-[#FAF8F4] focus:bg-white"
                  />
                </div>
                <div class="sm:col-span-8">
                  <label class="block text-[11px] font-semibold text-[#122B4A] mb-1">Question or Preferred Tour Day (Optional)</label>
                  <input
                    type="text"
                    v-model="mobileForm.message"
                    placeholder="e.g. Full-time infant spot starting next month, subsidy question..."
                    class="w-full px-3.5 py-2.5 rounded-xl border border-[#E2D9C8] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A] bg-[#FAF8F4] focus:bg-white"
                  />
                </div>
                <div class="sm:col-span-4">
                  <button
                    type="submit"
                    :disabled="isMobileSubmitting"
                    class="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-[#0E7490] hover:bg-[#0B5E75] disabled:opacity-60 shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare class="w-4 h-4 shrink-0" />
                    <span>{{ isMobileSubmitting ? 'Sending...' : 'Request Callback' }}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Right Column: Warm Interactive Real-Photo Showcase -->
          <div class="lg:col-span-5">
            <div class="bg-white rounded-3xl p-3.5 sm:p-4 shadow-elevated border border-[#E8E2D6]">
              <!-- Tab Switcher -->
              <div class="flex items-center gap-1 mb-3 bg-[#F4EFE6] p-1 rounded-xl text-xs font-semibold">
                <button
                  @click="activeHeroTab = 'classroom'"
                  class="flex-1 py-2 px-2 rounded-lg transition-all cursor-pointer"
                  :class="activeHeroTab === 'classroom' ? 'bg-white text-[#122B4A] shadow-xs' : 'text-[#64748B] hover:text-[#122B4A]'"
                >
                  Classroom
                </button>
                <button
                  @click="activeHeroTab = 'learning'"
                  class="flex-1 py-2 px-2 rounded-lg transition-all cursor-pointer"
                  :class="activeHeroTab === 'learning' ? 'bg-white text-[#122B4A] shadow-xs' : 'text-[#64748B] hover:text-[#122B4A]'"
                >
                  Learning
                </button>
                <button
                  @click="activeHeroTab = 'outdoor'"
                  class="flex-1 py-2 px-2 rounded-lg transition-all cursor-pointer"
                  :class="activeHeroTab === 'outdoor' ? 'bg-white text-[#122B4A] shadow-xs' : 'text-[#64748B] hover:text-[#122B4A]'"
                >
                  Outdoor Yard
                </button>
                <button
                  @click="activeHeroTab = 'flyer'"
                  class="flex-1 py-2 px-2 rounded-lg transition-all cursor-pointer"
                  :class="activeHeroTab === 'flyer' ? 'bg-white text-[#122B4A] shadow-xs' : 'text-[#64748B] hover:text-[#122B4A]'"
                >
                  Flyer
                </button>
              </div>

              <!-- Real Photo Frame -->
              <div class="relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#F4EFE6]">
                <img
                  v-if="activeHeroTab === 'classroom'"
                  src="/images/gallery/classroom-playroom.jpg"
                  alt="Sunny Skies Daycare Classroom and Playroom in Lorton VA"
                  width="460"
                  height="520"
                  fetchpriority="high"
                  class="w-full h-full object-cover"
                />
                <img
                  v-else-if="activeHeroTab === 'learning'"
                  src="/images/gallery/wall-chart-learning.jpg"
                  alt="Sunny Skies Daycare Interactive Phonics Learning Wall"
                  width="460"
                  height="520"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />
                <img
                  v-else-if="activeHeroTab === 'outdoor'"
                  src="/images/gallery/outdoor-play-yard.jpg"
                  alt="Sunny Skies Daycare Fenced Outdoor Play Yard"
                  width="460"
                  height="520"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />
                <img
                  v-else
                  src="/images/hero-flyer.jpg"
                  alt="Sunny Skies Daycare Program Flyer"
                  width="460"
                  height="520"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />

                <!-- Clean Bottom Caption -->
                <div class="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-md border border-[#E8E2D6] flex items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-bold text-[#122B4A]">
                      {{
                        activeHeroTab === 'classroom' ? 'Bright, Sanitized Playroom' :
                        activeHeroTab === 'learning' ? 'Phonics, Numbers & Circle Time' :
                        activeHeroTab === 'outdoor' ? 'Private Fenced Backyard' :
                        'Newborn – 15 Years Enrolling'
                      }}
                    </div>
                    <div class="text-[11px] text-[#64748B]">Lorton, VA · 6:00 AM – 6:00 PM</div>
                  </div>
                  <a
                    href="tel:+17036061557"
                    class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] shrink-0 inline-flex items-center gap-1"
                  >
                    <Phone class="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 2. CREDENTIALS & TRUST STRIP -->
    <section class="bg-white border-b border-[#E8E2D6] py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div class="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left gap-2.5 sm:gap-3 p-4 lg:p-0 rounded-2xl bg-[#FAF8F4] lg:bg-transparent border border-[#E8E2D6] lg:border-0">
            <div class="w-10 h-10 rounded-xl bg-[#FEF7E6] text-[#D97706] flex items-center justify-center shrink-0">
              <Award class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-[#122B4A] font-ui">CDA Certified Provider</h3>
              <p class="text-xs text-[#64748B] mt-0.5">Virginia Licensed &amp; Pediatric CPR/AED</p>
            </div>
          </div>

          <div class="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left gap-2.5 sm:gap-3 p-4 lg:p-0 rounded-2xl bg-[#FAF8F4] lg:bg-transparent border border-[#E8E2D6] lg:border-0">
            <div class="w-10 h-10 rounded-xl bg-[#EEF7F1] text-[#15803D] flex items-center justify-center shrink-0">
              <Utensils class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-[#122B4A] font-ui">Free USDA CACFP Meals</h3>
              <p class="text-xs text-[#64748B] mt-0.5">Breakfast, warm lunch &amp; fresh fruit daily</p>
            </div>
          </div>

          <div class="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left gap-2.5 sm:gap-3 p-4 lg:p-0 rounded-2xl bg-[#FAF8F4] lg:bg-transparent border border-[#E8E2D6] lg:border-0">
            <div class="w-10 h-10 rounded-xl bg-[#E6F4F7] text-[#0E7490] flex items-center justify-center shrink-0">
              <ShieldCheck class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-[#122B4A] font-ui">Subsidies &amp; MCCYN</h3>
              <p class="text-xs text-[#64748B] mt-0.5">Fairfax Subsidy &amp; Fort Belvoir Military</p>
            </div>
          </div>

          <div class="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left gap-2.5 sm:gap-3 p-4 lg:p-0 rounded-2xl bg-[#FAF8F4] lg:bg-transparent border border-[#E8E2D6] lg:border-0">
            <div class="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center shrink-0">
              <Clock class="w-5 h-5 text-[#0E7490]" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-[#122B4A] font-ui">6:00 AM – 6:00 PM</h3>
              <p class="text-xs text-[#64748B] mt-0.5">Commuter-friendly Mon–Fri hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. AGE-SPECIFIC PROGRAMS SHOWCASE -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4]">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 text-center md:text-left items-center">
          <div class="max-w-2xl space-y-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Programs by Age</span>
            <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#122B4A]">
              Nurturing Care From Newborn Through 15 Years
            </h2>
            <p class="text-sm sm:text-base text-[#4B5B73]">
              Every age group follows a thoughtful, screen-free daily routine designed for safety, emotional warmth, and school readiness.
            </p>
          </div>
          <router-link to="/services" class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] hover:text-[#122B4A] shrink-0">
            <span>View Full Curriculum &amp; Schedule</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center md:text-left">
          <!-- Infant -->
          <div class="bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-soft hover:shadow-card transition-all flex flex-col">
            <div class="aspect-[4/3] overflow-hidden bg-[#F4EFE6]">
              <img src="/images/gallery/sensory-crafts-highchairs.jpg" alt="Infant Care in Lorton VA" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">0 – 12 Months</span>
                <h3 class="text-xl font-bold font-heading text-[#122B4A]">Infant Nursery</h3>
                <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
                  AAP safe-sleep nursery, individualized bottle feeding, tummy time, and warm daily milestone updates.
                </p>
              </div>
              <router-link to="/infant-care-lorton-va" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center gap-1">
                <span>Explore Infant Care</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>

          <!-- Toddler -->
          <div class="bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-soft hover:shadow-card transition-all flex flex-col">
            <div class="aspect-[4/3] overflow-hidden bg-[#F4EFE6]">
              <img src="/images/gallery/shape-puzzle.jpg" alt="Toddler Discovery in Lorton VA" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">1 – 3 Years</span>
                <h3 class="text-xl font-bold font-heading text-[#122B4A]">Toddler Discovery</h3>
                <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
                  Sensory crafts, shape puzzles, early language building, music circle, and gentle potty-training support.
                </p>
              </div>
              <router-link to="/toddler-preschool-lorton-va" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center gap-1">
                <span>Explore Toddler Care</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>

          <!-- Preschool -->
          <div :class="showAllPrograms ? 'flex' : 'hidden md:flex'" class="bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-soft hover:shadow-card transition-all flex-col">
            <div class="aspect-[4/3] overflow-hidden bg-[#F4EFE6]">
              <img src="/images/gallery/wall-chart-learning.jpg" alt="Preschool & Pre-K Readiness in Lorton VA" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">3 – 5 Years</span>
                <h3 class="text-xl font-bold font-heading text-[#122B4A]">Preschool &amp; Pre-K</h3>
                <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
                  Alphabet phonics, 1–100 counting, handwriting grip, calendar &amp; weather circle for Fairfax kindergarten readiness.
                </p>
              </div>
              <router-link to="/toddler-preschool-lorton-va" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center justify-center md:justify-start gap-1">
                <span>Explore Pre-K Program</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>

          <!-- Before & After School -->
          <div :class="showAllPrograms ? 'flex' : 'hidden md:flex'" class="bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] shadow-soft hover:shadow-card transition-all flex-col">
            <div class="aspect-[4/3] overflow-hidden bg-[#F4EFE6]">
              <img src="/images/gallery/afterschool-group-learning.jpg" alt="Before and After School Care in Lorton VA" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-[#122B4A]">5 – 15 Years</span>
                <h3 class="text-xl font-bold font-heading text-[#122B4A]">After-School Club</h3>
                <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
                  Quiet homework study tables, reading help, healthy afternoon CACFP snacks, board games, and outdoor sports.
                </p>
              </div>
              <router-link to="/after-school-care-lorton-va" class="text-xs font-semibold text-[#0E7490] hover:text-[#122B4A] inline-flex items-center justify-center md:justify-start gap-1">
                <span>Explore After-School</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>
        </div>

        <!-- Mobile Show More Programs Button -->
        <div class="md:hidden text-center pt-1">
          <button
            type="button"
            @click="showAllPrograms = !showAllPrograms"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-[#F4EFE6] text-[#122B4A] font-semibold text-xs border border-[#D8D0C1] shadow-2xs cursor-pointer"
          >
            <span>{{ showAllPrograms ? 'Show Fewer Programs' : 'Show More Programs (+2)' }}</span>
            <ArrowRight class="w-3.5 h-3.5 text-[#0E7490] transition-transform" :class="showAllPrograms ? '-rotate-90' : 'rotate-90'" />
          </button>
        </div>
      </div>
    </section>

    <!-- 4. WHY PARENTS CHOOSE SUNNY SKIES (Editorial Trust Section) -->
    <section class="py-16 sm:py-24 bg-white border-y border-[#E8E2D6]">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">The Sunny Skies Difference</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#122B4A]">
            Why Lorton &amp; Fort Belvoir Parents Trust Us With Their Children
          </h2>
          <p class="text-sm sm:text-base text-[#4B5B73]">
            The warmth and consistency of a loving family home, backed by Virginia state licensing and national CDA early-childhood credentials.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center md:text-left">
          <div class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#0E7490] flex items-center justify-center shadow-2xs">
              <Heart class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">Small Ratios &amp; One Consistent Caregiver</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              Unlike high-turnover commercial centers, your child bonds with the same CDA-certified caregiver every single day in a calm, low-illness home setting.
            </p>
          </div>

          <div class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#15803D] flex items-center justify-center shadow-2xs">
              <Apple class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">Complimentary USDA CACFP Meals</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              Fresh whole-grain breakfasts, warm homemade lunches, and daily fruit snacks are included at zero extra cost in a 100% peanut-safe kitchen.
            </p>
          </div>

          <div :class="showAllReasons ? 'flex' : 'hidden md:flex'" class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#D97706] flex items-center justify-center shadow-2xs">
              <ShieldCheck class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">Subsidies &amp; Military MCCYN Approved</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              We proudly accept the Virginia Child Care Subsidy Program (Fairfax County) and Military Child Care in Your Neighborhood (MCCYN) for Fort Belvoir families.
            </p>
          </div>

          <div :class="showAllReasons ? 'flex' : 'hidden md:flex'" class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#0E7490] flex items-center justify-center shadow-2xs">
              <Palette class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">100% Screen-Free Hands-On Learning</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              Every day is filled with real books, phonics charts, shape puzzles, art projects, and imaginative play—never parked in front of tablets or TVs.
            </p>
          </div>

          <div :class="showAllReasons ? 'flex' : 'hidden md:flex'" class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#15803D] flex items-center justify-center shadow-2xs">
              <Trees class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">Private Fenced Outdoor Play Yard</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              Daily fresh air, gross motor games, and quiet Lorton residential neighborhood walks under constant Pediatric CPR &amp; First Aid certified supervision.
            </p>
          </div>

          <div :class="showAllReasons ? 'flex' : 'hidden md:flex'" class="p-7 rounded-3xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-3 flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-white border border-[#E8E2D6] text-[#D97706] flex items-center justify-center shadow-2xs">
              <Clock class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">Commuter-Friendly 6 AM – 6 PM Hours</h3>
            <p class="text-sm text-[#4B5B73] leading-relaxed">
              Conveniently located near I-95 and Route 1 in Lorton, VA (22079) with early drop-off and evening pick-up built for Northern Virginia working parents.
            </p>
          </div>
        </div>

        <!-- Mobile Show More Benefits Button -->
        <div class="md:hidden text-center pt-1">
          <button
            type="button"
            @click="showAllReasons = !showAllReasons"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FAF8F4] hover:bg-[#F4EFE6] text-[#122B4A] font-semibold text-xs border border-[#D8D0C1] cursor-pointer"
          >
            <span>{{ showAllReasons ? 'Show Fewer Benefits' : 'Show More Benefits (+4)' }}</span>
            <ArrowRight class="w-3.5 h-3.5 text-[#0E7490] transition-transform" :class="showAllReasons ? '-rotate-90' : 'rotate-90'" />
          </button>
        </div>
      </div>
    </section>

    <!-- 5. REAL MOMENTS PHOTO GALLERY -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4]">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Inside Sunny Skies</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#122B4A]">
            See Our Real Classrooms, Crafts &amp; Play Spaces
          </h2>
          <p class="text-sm sm:text-base text-[#4B5B73]">
            Take a peek inside our sanitized Lorton home daycare before visiting in person.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <ShowcaseGallery />
        </div>
      </div>
    </section>

    <!-- 6. FEATURED PARENTING GUIDES -->
    <section class="py-16 sm:py-24 bg-white border-t border-[#E8E2D6]">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 text-center md:text-left items-center">
          <div class="max-w-2xl space-y-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Parent Resource Library</span>
            <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#122B4A]">
              Evidence-Based Guides for Northern Virginia Parents
            </h2>
            <p class="text-sm sm:text-base text-[#4B5B73]">
              Practical, CDA-reviewed articles on safe sleep, USDA CACFP nutrition, Fairfax County childcare subsidies, and Pre-K readiness.
            </p>
          </div>
          <router-link
            to="/blog"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF8F4] hover:bg-[#F4EFE6] text-[#122B4A] font-semibold text-xs sm:text-sm border border-[#E2D9C8] transition-all shrink-0 self-start md:self-auto"
          >
            <span>Explore All Guides</span>
            <ArrowRight class="w-4 h-4 text-[#0E7490]" />
          </router-link>
        </div>

        <!-- 3-Column Blog Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <article
            v-for="(post, idx) in featuredBlogs"
            :key="post.id"
            :class="idx < 2 || showAllBlogs ? 'flex' : 'hidden md:flex'"
            class="bg-[#FAF8F4] rounded-3xl overflow-hidden border border-[#E8E2D6] hover:shadow-card flex-col justify-between transition-all duration-300 group text-center md:text-left"
          >
            <div>
              <router-link :to="`/blog/${post.slug}`" class="block relative aspect-video overflow-hidden bg-[#F4EFE6]">
                <img
                  :src="post.image"
                  :alt="post.title"
                  :title="post.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span class="absolute top-3 left-3 bg-white/95 text-[#122B4A] text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
                  {{ post.category }}
                </span>
              </router-link>

              <div class="p-6">
                <div class="flex items-center gap-2 text-xs text-[#64748B] mb-2.5">
                  <span>{{ post.date }}</span>
                  <span>·</span>
                  <span>{{ post.readTime }}</span>
                </div>

                <h3 class="text-lg font-bold font-heading text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug line-clamp-2 mb-2.5">
                  <router-link :to="`/blog/${post.slug}`">
                    {{ post.title }}
                  </router-link>
                </h3>

                <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed line-clamp-3">
                  {{ post.excerpt }}
                </p>
              </div>
            </div>

            <div class="px-6 pb-5 pt-3 border-t border-[#E8E2D6]/70 flex items-center justify-between">
              <span class="text-xs text-[#4B5B73] font-medium">{{ post.author }}</span>
              <router-link
                :to="`/blog/${post.slug}`"
                class="text-xs font-semibold text-[#0E7490] group-hover:text-[#122B4A] inline-flex items-center gap-1"
              >
                <span>Read Guide</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </article>
        </div>

        <!-- Mobile Show More Guides Button -->
        <div v-if="featuredBlogs.length > 2" class="md:hidden text-center pt-1">
          <button
            type="button"
            @click="showAllBlogs = !showAllBlogs"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FAF8F4] hover:bg-[#F4EFE6] text-[#122B4A] font-semibold text-xs border border-[#D8D0C1] cursor-pointer"
          >
            <span>{{ showAllBlogs ? 'Show Fewer Guides' : `Show More Guides (+${featuredBlogs.length - 2})` }}</span>
            <ArrowRight class="w-3.5 h-3.5 text-[#0E7490] transition-transform" :class="showAllBlogs ? '-rotate-90' : 'rotate-90'" />
          </button>
        </div>
      </div>
    </section>

    <!-- Local SEO & Citations -->
    <TopSeoKeywords />
    <CitationsAccreditationSection />

  </div>
</template>

<script setup>
import { ref, defineAsyncComponent } from 'vue'
import {
  Clock,
  ArrowRight,
  Phone,
  Palette,
  ShieldCheck,
  Apple,
  Trees,
  Calendar,
  Utensils,
  Award,
  Heart,
  Check,
  MessageSquare
} from 'lucide-vue-next'
import IconWhatsApp from '../components/icons/IconWhatsApp.vue'
import { featuredBlogs } from '../data/featuredBlogs.js'
const ShowcaseGallery = defineAsyncComponent(() => import('../components/ShowcaseGallery.vue'))
const CitationsAccreditationSection = defineAsyncComponent(() => import('../components/CitationsAccreditationSection.vue'))
const TopSeoKeywords = defineAsyncComponent(() => import('../components/TopSeoKeywords.vue'))
import {
  submitLead,
  buildSmsUrl,
  buildWhatsAppUrl,
  buildGmailUrl,
  buildMailtoUrl,
  trackLeadEvent
} from '../utils/leadSubmit.js'

const activeHeroTab = ref('classroom')
const showAllPrograms = ref(false)
const showAllReasons = ref(false)
const showAllBlogs = ref(false)

const mobileForm = ref({
  parentName: '',
  phone: '',
  email: '',
  childDetails: '',
  message: '',
  program: '',
  preferredDate: '',
  preferredTime: ''
})
const isMobileSubmitted = ref(false)
const isMobileSubmitting = ref(false)
const mobileDeliveryOk = ref(true)
const mobileSubmittedInfo = ref(null)
const mobileSmsUrl = ref('')
const mobileWhatsappUrl = ref('')
const mobileEmailUrl = ref('')
const mobileGmailUrl = ref('')

const submitMobileForm = async () => {
  if (isMobileSubmitting.value) return
  isMobileSubmitting.value = true

  const snapshot = { ...mobileForm.value }
  mobileSubmittedInfo.value = snapshot

  const plainSummary =
    `Hi Sunny Skies Daycare! Quick Parent Message:\n` +
    `Parent: ${snapshot.parentName}\n` +
    `Phone: ${snapshot.phone}\n` +
    (snapshot.email ? `Email: ${snapshot.email}\n` : '') +
    `Child's Age: ${snapshot.childDetails}\n` +
    (snapshot.message ? `Message: ${snapshot.message}\n` : '')

  const waText = `*Sunny Skies Daycare Parent Message*\n\n` +
    `Parent Name: ${snapshot.parentName}\n` +
    `Phone: ${snapshot.phone}\n` +
    `Child's Age: ${snapshot.childDetails}\n` +
    (snapshot.message ? `Message: ${snapshot.message}\n` : '')

  mobileSmsUrl.value = buildSmsUrl(plainSummary)
  mobileWhatsappUrl.value = buildWhatsAppUrl(waText)

  const mailSubject = `Quick Parent Message: ${snapshot.parentName} (Child: ${snapshot.childDetails})`
  const mailBody = `${plainSummary}\nSubmitted via Sunny Skies Daycare Home Quick Message Form`

  mobileEmailUrl.value = buildMailtoUrl(mailSubject, mailBody)
  mobileGmailUrl.value = buildGmailUrl(mailSubject, mailBody)

  const result = await submitLead({
    formName: 'Home Quick Parent Message Form',
    subject: mailSubject,
    replyTo: snapshot.email,
    fields: {
      'Parent Name': snapshot.parentName,
      'Phone': snapshot.phone,
      'Child Details': snapshot.childDetails,
      'Message': snapshot.message || 'Requested callback / tour availability'
    }
  })

  mobileDeliveryOk.value = result.ok
  isMobileSubmitting.value = false

  mobileForm.value = {
    parentName: '',
    phone: '',
    email: '',
    childDetails: '',
    message: '',
    program: '',
    preferredDate: '',
    preferredTime: ''
  }
  isMobileSubmitted.value = true
}
</script>
