<template>
  <div class="bg-[#FAF8F4] overflow-hidden">

    <!-- 1. FULL-BLEED EDITORIAL DARK SLIDESHOW HERO (HQ Design Architecture + Sunny Skies Navy/Teal/Amber Palette) -->
    <section class="relative min-h-[680px] lg:min-h-[730px] flex flex-col justify-between bg-[#0B1D35] text-white overflow-hidden">
      <!-- Background Slideshow with Ken Burns Zoom -->
      <div class="absolute inset-0 pointer-events-none select-none">
        <img
          :key="activeSlideIndex"
          :src="heroSlides[activeSlideIndex].image"
          :alt="heroSlides[activeSlideIndex].alt"
          fetchpriority="high"
          decoding="async"
          class="w-full h-full object-cover object-center animate-hero-ken opacity-65"
        />
        <div
          class="absolute inset-0"
          style="background: linear-gradient(90deg, rgba(11, 29, 53, 0.93) 0%, rgba(18, 43, 74, 0.78) 54%, rgba(18, 43, 74, 0.48) 100%);"
        ></div>
        <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B1D35] via-[#0B1D35]/60 to-transparent"></div>
      </div>

      <!-- Main Hero Container -->
      <div class="max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-7 pb-12 lg:pt-9 lg:pb-16 relative z-10 flex-grow flex flex-col justify-between gap-8">

        <!-- Hero Top Bar: Status Pills + Monospace Slide Counter -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="inline-flex items-center gap-2 bg-[#0B1D35]/80 backdrop-blur-md border border-[#E8E2D6]/20 px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF8F4]">
              <span class="w-2 h-2 rounded-full bg-[#FCD34D] animate-pulse"></span>
              <span>{{ heroSlides[activeSlideIndex].tag }}</span>
            </span>
            <span class="hidden sm:inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-[11px] font-medium text-white/90">
              <Award class="w-3.5 h-3.5 text-[#FCD34D]" />
              <span>VA Licensed · CDA Certified · Military MCCYN</span>
            </span>
          </div>

          <div class="inline-flex items-center gap-1.5 bg-[#0B1D35]/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full font-mono text-xs text-white/90">
            <span class="text-[#FCD34D] font-semibold">0{{ activeSlideIndex + 1 }}</span>
            <span class="text-white/40">/</span>
            <span>0{{ heroSlides.length }}</span>
          </div>
        </div>

        <!-- Hero 12-Col Grid: Editorial Headline Left + Dark Glass Director Desk Form Right -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto">

          <!-- Left Column (7 cols) -->
          <div class="lg:col-span-7 space-y-6 text-left">
            <h1 class="text-4xl sm:text-5xl lg:text-[58px] font-display font-normal text-white tracking-tight leading-[1.12]">
              {{ heroSlides[activeSlideIndex].headlineTop }}
              <span class="block text-[#FCD34D] mt-1">
                {{ heroSlides[activeSlideIndex].headlineAccent }}
              </span>
            </h1>

            <p class="text-sm sm:text-base lg:text-lg text-slate-200/95 max-w-xl leading-relaxed">
              {{ heroSlides[activeSlideIndex].description }}
            </p>

            <!-- Primary CTA Row + Trust Rating -->
            <div class="flex flex-wrap items-center gap-4 pt-2">
              <router-link
                to="/services"
                class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FAF8F4] hover:bg-white text-[#122B4A] text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition-all hover:-translate-y-0.5"
              >
                <span>Explore Programs</span>
                <ArrowRight class="w-3.5 h-3.5 text-[#0E7490]" />
              </router-link>

              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'home_hero' })"
                class="inline-flex items-center gap-2.5 text-xs sm:text-sm text-white/95 hover:text-[#FCD34D] transition-colors"
              >
                <span class="flex items-center gap-0.5 text-[#FCD34D]">
                  <Star class="w-3.5 h-3.5 fill-current" />
                  <Star class="w-3.5 h-3.5 fill-current" />
                  <Star class="w-3.5 h-3.5 fill-current" />
                  <Star class="w-3.5 h-3.5 fill-current" />
                  <Star class="w-3.5 h-3.5 fill-current" />
                </span>
                <span class="font-semibold">5.0</span>
                <span class="text-white/50">·</span>
                <span class="text-slate-200">Lorton &amp; Fort Belvoir Families</span>
              </a>
            </div>
          </div>

          <!-- Right Column (5 cols): Dark Glassmorphism Director Desk Card (HQ Design Hero Card) -->
          <div class="lg:col-span-5">
            <div class="bg-[#0B1D35]/90 backdrop-blur-xl border border-[#E8E2D6]/20 rounded-2xl p-6 sm:p-7 shadow-2xl">
              <div class="flex items-start justify-between gap-3 mb-4">
                <div class="space-y-2">
                  <span class="inline-flex items-center gap-2 bg-white/10 border border-[#FCD34D]/30 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FCD34D]">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#FCD34D]"></span>
                    <span>Direct Director Desk</span>
                  </span>
                  <h2 class="text-xl sm:text-2xl font-display font-normal text-white leading-snug">
                    Free Tour &amp; Enrollment Callback
                  </h2>
                  <p class="text-xs text-slate-300">
                    Speak directly with our CDA-certified director. Fast reply during daycare hours.
                  </p>
                </div>

                <a
                  href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20book%20a%20free%20tour."
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'hero_live_desk' })"
                  class="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-white/5 hover:bg-white/10 border border-[#E8E2D6]/20 text-[#FCD34D] shrink-0 transition-colors"
                  title="WhatsApp Live Desk"
                >
                  <IconWhatsApp class="w-5 h-5 fill-current" />
                  <span class="text-[9px] text-slate-300 mt-1">Live Desk</span>
                </a>
              </div>

              <!-- Success State -->
              <div v-if="isMobileSubmitted" class="bg-emerald-950/60 border border-emerald-400/30 rounded-xl p-4 space-y-3">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-[#15803D] text-white flex items-center justify-center shrink-0">
                    <Check class="w-5 h-5" />
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-white">
                      {{ mobileDeliveryOk ? 'Callback Request Received!' : 'One Quick Tap to Confirm!' }}
                    </p>
                    <p class="text-xs text-slate-300">
                      Thank you, <strong>{{ mobileSubmittedInfo?.parentName }}</strong> — we will call or text <strong>{{ mobileSubmittedInfo?.phone }}</strong> shortly.
                    </p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <template v-if="!mobileDeliveryOk">
                    <a :href="mobileWhatsappUrl" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-full bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5">
                      <IconWhatsApp class="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>
                    <a :href="mobileSmsUrl" class="px-3.5 py-2 rounded-full bg-[#0E7490] text-white text-xs font-semibold">
                      Send SMS
                    </a>
                  </template>
                  <button type="button" @click="isMobileSubmitted = false" class="text-xs font-semibold text-[#FCD34D] hover:underline cursor-pointer">
                    Send Another Inquiry
                  </button>
                </div>
              </div>

              <!-- Glass Form -->
              <form v-else @submit.prevent="submitMobileForm" class="space-y-3.5">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1.5">
                      Parent Name <span class="text-[#FCD34D]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      v-model="mobileForm.parentName"
                      placeholder="Your Full Name"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 focus:outline-none focus:border-[#FCD34D] text-xs sm:text-sm text-white placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1.5">
                      Phone / WhatsApp <span class="text-[#FCD34D]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      v-model="mobileForm.phone"
                      placeholder="(703) 555-0192"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 focus:outline-none focus:border-[#FCD34D] text-xs sm:text-sm text-white placeholder-slate-400"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1.5">
                      Child's Age / Program <span class="text-[#FCD34D]">*</span>
                    </label>
                    <select
                      required
                      v-model="mobileForm.childDetails"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-[#122B4A] border border-white/15 focus:outline-none focus:border-[#FCD34D] text-xs sm:text-sm text-white"
                    >
                      <option value="Infant Care (0–12 Months)">Infant Care (0–12 Mo)</option>
                      <option value="Toddler Discovery (1–3 Years)">Toddler Care (1–3 Yrs)</option>
                      <option value="Preschool & Pre-K (3–5 Years)">Preschool &amp; Pre-K (3–5 Yrs)</option>
                      <option value="Before & After-School (5–15 Years)">After-School (5–15 Yrs)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1.5">
                      Payment / Subsidy
                    </label>
                    <select
                      v-model="mobileForm.program"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-[#122B4A] border border-white/15 focus:outline-none focus:border-[#FCD34D] text-xs sm:text-sm text-white"
                    >
                      <option value="Private Pay">Private Pay</option>
                      <option value="Fairfax / VA Child Care Subsidy">VA Child Care Subsidy</option>
                      <option value="Military MCCYN (Fort Belvoir)">Military MCCYN</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1.5">
                    Preferred Tour Day or Question
                  </label>
                  <textarea
                    rows="2"
                    v-model="mobileForm.message"
                    placeholder="e.g. Looking for a full-time toddler spot starting next month, available for a tour..."
                    class="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 focus:outline-none focus:border-[#FCD34D] text-xs sm:text-sm text-white placeholder-slate-400 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  :disabled="isMobileSubmitting"
                  class="tecture-btn-amber w-full py-3.5 px-5 disabled:opacity-60 cursor-pointer"
                >
                  <Calendar class="w-4 h-4 shrink-0" />
                  <span>{{ isMobileSubmitting ? 'Sending Inquiry...' : 'Request Callback & Free Tour' }}</span>
                </button>

                <div class="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300">
                  <span class="inline-flex items-center gap-1"><Clock class="w-3 h-3 text-[#FCD34D]" /> Fast Director Reply</span>
                  <span class="inline-flex items-center gap-1"><ShieldCheck class="w-3 h-3 text-[#FCD34D]" /> 100% Privacy</span>
                  <span class="inline-flex items-center gap-1"><Check class="w-3 h-3 text-[#FCD34D]" /> Free Private Tour</span>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>

      <!-- Hero Bottom Strip: Slide Selector Pills + Trust Metrics + Prev/Next Arrows (HQ Design Hero Footer) -->
      <div class="relative z-10 bg-[#0B1D35]/95 border-t border-white/10 pb-24 sm:pb-28">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-8 pt-4 pb-3 flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="(slide, idx) in heroSlides"
              :key="slide.id"
              type="button"
              @click="goToSlide(idx)"
              class="relative overflow-hidden px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all inline-flex items-center gap-1.5 border cursor-pointer"
              :class="activeSlideIndex === idx
                ? 'bg-[#FCD34D] text-[#122B4A] border-[#FCD34D]'
                : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10'"
            >
              <component :is="slide.icon" class="w-3.5 h-3.5 shrink-0" />
              <span>{{ slide.shortLabel }}</span>
            </button>
          </div>

          <div class="hidden xl:flex items-center gap-5 text-[11px] text-slate-300 font-medium">
            <span class="inline-flex items-center gap-1.5"><Award class="w-3.5 h-3.5 text-[#FCD34D]" /> Newborn – 15 Years</span>
            <span class="inline-flex items-center gap-1.5"><Utensils class="w-3.5 h-3.5 text-[#FCD34D]" /> Free USDA CACFP Meals</span>
            <span class="inline-flex items-center gap-1.5"><Clock class="w-3.5 h-3.5 text-[#FCD34D]" /> 6:00 AM – 6:00 PM</span>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="prevSlide"
              class="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-[#0E7490] hover:border-[#0E7490] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ArrowLeft class="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              @click="nextSlide"
              class="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-[#0E7490] hover:border-[#0E7490] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ArrowRight class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. INSTANT ENROLLMENT INQUIRY BAR (Half Over Dark Hero, Half Over Cream Below) -->
    <section class="relative z-20 -mt-20 sm:-mt-24 pb-10 px-4 sm:px-8">
      <div class="max-w-[1440px] mx-auto bg-white/95 backdrop-blur-2xl rounded-3xl border border-[#E8E2D6] shadow-2xl p-6 sm:p-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E8E2D6]">
          <div>
            <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0E7490] block mb-1">
              Instant Enrollment Inquiry
            </span>
            <h2 class="text-xl sm:text-2xl font-display font-normal text-[#122B4A]">
              Check Current Openings &amp; Schedule a Private Tour in Lorton, VA
            </h2>
          </div>
          <span class="inline-flex items-center gap-2 text-xs font-semibold text-[#122B4A] bg-[#FAF8F4] border border-[#E8E2D6] px-4 py-2 rounded-full shrink-0 self-start md:self-auto">
            <ShieldCheck class="w-4 h-4 text-[#0E7490]" />
            <span>VA Subsidies &amp; Military MCCYN Accepted</span>
          </span>
        </div>

        <div v-if="isQuickSubmitted" class="bg-[#EEF7F1] border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-[#15803D] text-white flex items-center justify-center shrink-0">
              <Check class="w-4 h-4" />
            </div>
            <p class="text-sm text-[#122B4A]">
              <strong>Thank you!</strong> We received your openings inquiry for <strong>{{ quickBarLastPhone }}</strong> and our director will reply shortly.
            </p>
          </div>
          <button type="button" @click="isQuickSubmitted = false" class="text-xs font-semibold text-[#0E7490] hover:underline cursor-pointer">
            New Inquiry
          </button>
        </div>

        <form v-else @submit.prevent="submitQuickBarForm" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B] mb-1.5">
              Phone / WhatsApp
            </label>
            <input
              type="tel"
              required
              v-model="quickForm.phone"
              placeholder="e.g. (703) 555-0192"
              class="w-full px-4 py-3 rounded-xl border border-[#E8E2D6] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0E7490] text-sm text-[#122B4A]"
            />
          </div>

          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B] mb-1.5">
              Program Needed
            </label>
            <select
              v-model="quickForm.program"
              class="w-full px-4 py-3 rounded-xl border border-[#E8E2D6] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0E7490] text-sm text-[#122B4A]"
            >
              <option>Infant Care (0–12 Mo)</option>
              <option>Toddler Discovery (1–3 Yrs)</option>
              <option>Preschool &amp; Pre-K (3–5 Yrs)</option>
              <option>Before &amp; After-School (5–15 Yrs)</option>
            </select>
          </div>

          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B] mb-1.5">
              Care Schedule
            </label>
            <select
              v-model="quickForm.schedule"
              class="w-full px-4 py-3 rounded-xl border border-[#E8E2D6] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0E7490] text-sm text-[#122B4A]"
            >
              <option>Full-Time (Mon–Fri)</option>
              <option>Part-Time / Flexible</option>
              <option>Before &amp; After School</option>
              <option>Drop-In / Backup Care</option>
            </select>
          </div>

          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B] mb-1.5">
              Location / Assistance
            </label>
            <select
              v-model="quickForm.assistance"
              class="w-full px-4 py-3 rounded-xl border border-[#E8E2D6] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0E7490] text-sm text-[#122B4A]"
            >
              <option>Lorton / Private Pay</option>
              <option>Fort Belvoir · Military MCCYN</option>
              <option>Fairfax County VA Subsidy</option>
              <option>Springfield / Woodbridge</option>
            </select>
          </div>

          <div>
            <button
              type="submit"
              :disabled="isQuickSubmitting"
              class="tecture-btn-primary w-full py-3.5 px-4 cursor-pointer disabled:opacity-60"
            >
              <Phone class="w-3.5 h-3.5 text-[#FCD34D] shrink-0" />
              <span>{{ isQuickSubmitting ? 'Sending...' : 'Check Openings' }}</span>
            </button>
          </div>
        </form>
      </div>
    </section>

    <!-- 3. EDITORIAL HORIZONTAL MARQUEE TICKER (HQ Design Capability Strip) -->
    <section class="bg-white border-y border-[#E8E2D6] py-5 ticker-wrap" aria-label="Sunny Skies Daycare Highlights">
      <div class="animate-marquee flex items-center gap-10 text-sm font-display text-[#122B4A]">
        <template v-for="repeat in 2" :key="repeat">
          <span class="whitespace-nowrap">Virginia State Licensed Home Daycare</span>
          <span class="text-[#0E7490]">—</span>
          <span class="whitespace-nowrap">National CDA Certified Early Educator</span>
          <span class="text-[#0E7490]">—</span>
          <span class="whitespace-nowrap">Complimentary USDA CACFP Homemade Meals</span>
          <span class="text-[#0E7490]">—</span>
          <span class="whitespace-nowrap">Military MCCYN &amp; Fairfax County Subsidies</span>
          <span class="text-[#0E7490]">—</span>
          <span class="whitespace-nowrap">Direct Director Desk: (703) 606-1557</span>
          <span class="text-[#0E7490]">—</span>
          <span class="whitespace-nowrap">6:00 AM – 6:00 PM · Lorton, VA 22079</span>
          <span class="text-[#0E7490]">—</span>
        </template>
      </div>
    </section>

    <!-- 4. ABOUT OUR DAYCARE SPLIT SECTION (HQ Design About Studio Layout) -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          <!-- Left Column: Rounded-3xl Photo + Overlapping Floating Stat Card -->
          <div class="lg:col-span-6 relative pb-8 sm:pb-10 lg:pb-0">
            <div class="rounded-3xl overflow-hidden shadow-2xl border border-[#E8E2D6] aspect-[4/3.6] bg-[#F4EFE6]">
              <img
                src="/images/gallery/classroom-playroom.jpg"
                alt="Sunny Skies Licensed Home Daycare Classroom in Lorton VA"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- Overlapping Glass Stat Badge -->
            <div class="relative sm:absolute sm:-bottom-6 sm:-right-6 mt-4 sm:mt-0 bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-[#E8E2D6] max-w-xs">
              <div class="flex items-center gap-3 pb-3 mb-3 border-b border-[#E8E2D6]">
                <span class="text-4xl font-display font-normal text-[#0E7490]">10+</span>
                <span class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#122B4A] leading-snug">
                  Years of Licensed<br />Childcare Excellence
                </span>
              </div>
              <p class="text-xs text-[#4B5B73] leading-relaxed">
                Serving Lorton (22079), Fort Belvoir, Springfield, and Fairfax County families with calm, small-group early education.
              </p>
            </div>
          </div>

          <!-- Right Column: Editorial Story + 2x2 Feature Cards + Dual Pill Buttons -->
          <div class="lg:col-span-6 space-y-6">
            <span class="tecture-tag tecture-tag-line">About Sunny Skies</span>

            <h2 class="text-3xl sm:text-4xl lg:text-[44px] font-display font-normal text-[#122B4A] leading-[1.15]">
              A Warm, Licensed Home Daycare Built Around Your Child
            </h2>

            <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
              Welcome to <strong class="text-[#122B4A]">Sunny Skies Daycare Center</strong> in Lorton, VA. Led by a
              <router-link to="/about" class="text-[#0E7490] font-medium underline decoration-[#0E7490]/35 hover:decoration-[#0E7490]">nationally CDA-certified early educator</router-link>,
              we pair the emotional warmth of a thoughtfully designed home — with clean, child-friendly space aesthetics inspired by
              <a href="https://www.hqdesignservices.com/" target="_blank" rel="noopener" class="text-[#0E7490] font-medium underline decoration-[#0E7490]/35 hover:decoration-[#0E7490]">H&amp;Q Design Services</a>
              — alongside Virginia state licensing,
              <router-link to="/services" class="text-[#0E7490] font-medium underline decoration-[#0E7490]/35 hover:decoration-[#0E7490]">screen-free early learning</router-link>,
              and complimentary
              <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-medium underline decoration-[#0E7490]/35 hover:decoration-[#0E7490]">USDA CACFP homemade meals</router-link>.
            </p>

            <!-- 2x2 Compact Feature Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="tecture-card p-5 space-y-1.5">
                <Heart class="w-4 h-4 text-[#0E7490] mb-1" />
                <h3 class="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#122B4A]">
                  Small Ratios &amp; 1 Caregiver
                </h3>
                <p class="text-xs text-[#4B5B73] leading-relaxed">
                  Consistent daily bonding with the same CDA-certified caregiver in a low-illness setting.
                </p>
              </div>

              <div class="tecture-card p-5 space-y-1.5">
                <Utensils class="w-4 h-4 text-[#15803D] mb-1" />
                <h3 class="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#122B4A]">
                  Free USDA CACFP Meals
                </h3>
                <p class="text-xs text-[#4B5B73] leading-relaxed">
                  Whole-grain breakfasts, warm homemade lunches, and fresh fruit snacks included daily.
                </p>
              </div>

              <div class="tecture-card p-5 space-y-1.5">
                <ShieldCheck class="w-4 h-4 text-[#D97706] mb-1" />
                <h3 class="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#122B4A]">
                  Subsidies &amp; Military MCCYN
                </h3>
                <p class="text-xs text-[#4B5B73] leading-relaxed">
                  Approved for Fairfax County VA Child Care Subsidies and Fort Belvoir Military MCCYN.
                </p>
              </div>

              <div class="tecture-card p-5 space-y-1.5">
                <Palette class="w-4 h-4 text-[#0E7490] mb-1" />
                <h3 class="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#122B4A]">
                  100% Screen-Free Days
                </h3>
                <p class="text-xs text-[#4B5B73] leading-relaxed">
                  Phonics charts, real books, shape puzzles, crafts, and fenced outdoor yard play every day.
                </p>
              </div>
            </div>

            <!-- Dual Editorial Pill Buttons -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <router-link to="/about" class="tecture-btn-primary px-7 py-3.5">
                <span>Meet Our Caregiver</span>
                <ArrowRight class="w-3.5 h-3.5 text-[#FCD34D]" />
              </router-link>
              <router-link to="/appointment" class="tecture-btn-outline px-7 py-3.5 bg-white">
                <span>Schedule Private Tour</span>
              </router-link>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 5. SPECIALIZED AGE PROGRAMS & CARE SERVICES (HQ Design 3-Col Tecture Cards Grid) -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4] border-t border-[#E8E2D6]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="max-w-2xl space-y-2.5">
            <span class="tecture-tag tecture-tag-line">Specialized Programs</span>
            <h2 class="text-3xl sm:text-4xl lg:text-[42px] font-display font-normal text-[#122B4A] leading-tight">
              Nurturing Care From Newborn Through 15 Years
            </h2>
          </div>
          <router-link
            to="/services"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-[#122B4A] hover:text-[#0E7490] transition-colors shrink-0"
          >
            <span>View Full Curriculum &amp; Daily Schedule</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="service in careServices"
            :key="service.title"
            class="tecture-card p-7 flex flex-col justify-between group"
          >
            <div class="space-y-5">
              <!-- Top-Right Icon Badge (HQ Design Card Signature) -->
              <div class="flex items-start justify-between gap-4">
                <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0E7490]">
                  {{ service.eyebrow }}
                </span>
                <div class="w-12 h-12 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] text-[#122B4A] group-hover:bg-[#E6F4F7] group-hover:text-[#0E7490] flex items-center justify-center shrink-0 transition-colors">
                  <component :is="service.icon" class="w-5 h-5" />
                </div>
              </div>

              <div class="space-y-2.5">
                <h3 class="text-2xl font-display font-normal text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug">
                  {{ service.title }}
                </h3>
                <p class="text-sm text-[#4B5B73] leading-relaxed">
                  {{ service.description }}
                </p>
              </div>

              <ul class="space-y-2 pt-1">
                <li
                  v-for="bullet in service.bullets"
                  :key="bullet"
                  class="flex items-center gap-2.5 text-xs text-[#122B4A]"
                >
                  <CheckCircle2 class="w-4 h-4 text-[#0E7490] shrink-0" />
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>

            <div class="pt-6 mt-6">
              <router-link
                :to="service.to"
                class="tecture-btn-outline tecture-btn-outline-group w-full py-3.5 px-5"
              >
                <span>{{ service.cta }}</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 6. OUR STRUCTURED CARE JOURNEY BAND (HQ Design Warm Sand 4-Col Workflow Band) -->
    <section class="py-16 sm:py-24 bg-[#F4EFE6] border-y border-[#E8E2D6]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="tecture-tag justify-center">Our Structured Enrollment Process</span>
          <h2 class="text-3xl sm:text-4xl lg:text-[44px] font-display font-normal text-[#122B4A] leading-tight">
            How Families Join Sunny Skies Daycare
          </h2>
          <p class="text-sm sm:text-base text-[#4B5B73]">
            From your first private walkthrough to your child's daily milestone updates, our 4-step process makes starting daycare calm and transparent.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(step, idx) in workflowSteps"
            :key="step.title"
            class="tecture-card p-7 space-y-4"
          >
            <div class="flex items-center justify-between">
              <div class="w-12 h-12 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] text-[#0E7490] flex items-center justify-center">
                <component :is="step.icon" class="w-5 h-5" />
              </div>
              <span class="font-mono text-xs text-[#64748B]">0{{ idx + 1 }}</span>
            </div>
            <h3 class="text-xl font-display font-normal text-[#122B4A] leading-snug">
              {{ step.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. INTERACTIVE PROGRAM & RATIO SUITE (HQ Design Estimator Card) -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <ProgramEstimator />
      </div>
    </section>

    <!-- 8. INSIDE SUNNY SKIES — REAL CLASSROOMS & ACTIVITIES (HQ Design Recent Works Section) -->
    <section class="py-16 sm:py-24 bg-[#FAF8F4] border-t border-[#E8E2D6]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="max-w-2xl space-y-2.5">
            <span class="tecture-tag tecture-tag-line">Inside Sunny Skies</span>
            <h2 class="text-3xl sm:text-4xl lg:text-[42px] font-display font-normal text-[#122B4A] leading-tight">
              Real Classrooms, Crafts &amp; Play Spaces in Lorton
            </h2>
            <p class="text-sm text-[#4B5B73]">
              Warm, organized learning zones styled for calm focus · Interior &amp; architectural design partner:
              <a
                href="https://www.hqdesignservices.com/"
                target="_blank"
                rel="noopener"
                class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/35 hover:decoration-[#0E7490]"
              >
                H&amp;Q Design Services ↗
              </a>
            </p>
          </div>
          <router-link
            to="/appointment"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-[#122B4A] hover:text-[#0E7490] transition-colors shrink-0"
          >
            <span>Book an In-Person Tour</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <ShowcaseGallery />
      </div>
    </section>

    <!-- 9. DAYCARE METRICS STRIP (HQ Design Horizontal White Stats Card) -->
    <section class="py-8 sm:py-12 bg-[#FAF8F4]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="tecture-card p-8 sm:p-10">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div class="space-y-1.5">
              <div class="text-3xl sm:text-5xl font-display font-normal text-[#122B4A]">
                10<span class="text-[#0E7490]">+</span>
              </div>
              <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                Years Serving Lorton
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="text-3xl sm:text-5xl font-display font-normal text-[#122B4A]">
                0–15
              </div>
              <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                Ages Welcomed
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="text-3xl sm:text-5xl font-display font-normal text-[#122B4A]">
                4<span class="text-[#D97706]">×</span>
              </div>
              <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                Free Daily CACFP Meals
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="text-3xl sm:text-5xl font-display font-normal text-[#122B4A]">
                100<span class="text-[#0E7490]">%</span>
              </div>
              <div class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                VA Licensed &amp; CDA
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. HIGH-CONTRAST DEEP NAVY CONSULTATION CTA BANNER (HQ Design Dark Umber Banner Counterpart) -->
    <section class="py-10 sm:py-14 bg-[#FAF8F4]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="bg-[#122B4A] rounded-2xl p-8 sm:p-14 lg:p-16 border border-[#E8E2D6]/15 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <span class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FCD34D] block">
            Begin Your Enrollment
          </span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#FAF8F4] max-w-3xl mx-auto leading-tight">
            Schedule a Private Tour With Our CDA-Certified Director
          </h2>
          <p class="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            No call centers or waitlists to talk to a real person. Visit our sanitized classrooms in Lorton, VA, meet our caregiver in person, and review tuition,
            <router-link to="/blog/fairfax-county-child-care-subsidy-application-guide" class="text-[#FCD34D] underline decoration-[#FCD34D]/40 hover:decoration-[#FCD34D]">Fairfax County subsidies</router-link>,
            and
            <router-link to="/blog/military-childcare-subsidies-mccyn-northern-va" class="text-[#FCD34D] underline decoration-[#FCD34D]/40 hover:decoration-[#FCD34D]">Fort Belvoir MCCYN</router-link>
            options.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <router-link to="/appointment" class="tecture-btn-amber px-7 py-4">
              <Calendar class="w-4 h-4 shrink-0" />
              <span>Book a Free Private Tour</span>
            </router-link>
            <a
              href="https://wa.me/17036061557?text=Hello%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20schedule%20a%20tour."
              target="_blank"
              rel="noopener noreferrer"
              @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'home_cta_banner' })"
              class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/30 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-all"
            >
              <IconWhatsApp class="w-4 h-4 fill-current text-[#FCD34D]" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. PARENT RESOURCE LIBRARY & POPULAR GUIDES (HQ Design Studio Resources Container) -->
    <section class="py-12 sm:py-20 bg-[#FAF8F4]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="bg-white rounded-3xl border border-[#E8E2D6] shadow-soft p-6 sm:p-10 lg:p-12 space-y-10">

          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-2">
              <span class="tecture-tag tecture-tag-line">Parent Resource Library</span>
              <h2 class="text-3xl sm:text-4xl font-display font-normal text-[#122B4A] leading-tight">
                Evidence-Based Guides for Northern Virginia Parents
              </h2>
            </div>
            <router-link to="/blog" class="tecture-btn-outline px-6 py-3 shrink-0 self-start md:self-auto">
              <span>Explore All Guides</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>

          <!-- 3-Column Editorial Article Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <article
              v-for="post in featuredBlogs"
              :key="post.id"
              class="bg-[#FAF8F4] rounded-2xl overflow-hidden border border-[#E8E2D6] hover:border-[#0E7490]/40 hover:shadow-card flex flex-col justify-between transition-all duration-300 group"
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
                  <span class="absolute top-3 left-3 bg-white/95 text-[#122B4A] text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full border border-[#E8E2D6]">
                    {{ post.category }}
                  </span>
                </router-link>

                <div class="p-6 space-y-2.5">
                  <div class="flex items-center gap-2 text-xs text-[#64748B]">
                    <span>{{ post.date }}</span>
                    <span>·</span>
                    <span>{{ post.readTime }}</span>
                  </div>
                  <h3 class="text-lg font-display font-normal text-[#122B4A] group-hover:text-[#0E7490] transition-colors leading-snug line-clamp-2">
                    <router-link :to="`/blog/${post.slug}`">
                      {{ post.title }}
                    </router-link>
                  </h3>
                  <p class="text-xs sm:text-sm text-[#4B5B73] leading-relaxed line-clamp-3">
                    {{ post.excerpt }}
                  </p>
                </div>
              </div>

              <div class="px-6 pb-5 pt-3 border-t border-[#E8E2D6] flex items-center justify-between">
                <span class="text-xs text-[#64748B]">{{ post.author }}</span>
                <router-link
                  :to="`/blog/${post.slug}`"
                  class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E7490] group-hover:text-[#122B4A] inline-flex items-center gap-1"
                >
                  <span>Read Guide</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </router-link>
              </div>
            </article>
          </div>

          <!-- Clean 2-Row Popular Guides Pill Strip (HQ Design Style, Expandable to All 50) -->
          <div class="pt-6 border-t border-[#E8E2D6] space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#64748B]">
                Popular Lorton, Fairfax &amp; Fort Belvoir Parent Guides
              </div>
              <button
                type="button"
                @click="showAllGuideLinks = !showAllGuideLinks"
                class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E7490] hover:text-[#122B4A] transition-colors cursor-pointer"
              >
                {{ showAllGuideLinks ? 'Show Fewer Guides −' : `View All ${allBlogLinks.length} Guides +` }}
              </button>
            </div>
            <div class="flex flex-wrap gap-2">
              <router-link
                v-for="pill in visibleGuidePills"
                :key="pill.slug"
                :to="`/blog/${pill.slug}`"
                class="px-3.5 py-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#122B4A] text-[#122B4A] hover:text-white border border-[#E8E2D6] text-xs font-medium transition-colors"
              >
                {{ pill.label }}
              </router-link>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 12. COMMON QUESTIONS & ACCREDITED STANDARDS -->
    <TopSeoKeywords />
    <CitationsAccreditationSection />

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, defineAsyncComponent } from 'vue'
import {
  Clock,
  ArrowRight,
  ArrowLeft,
  Phone,
  Palette,
  ShieldCheck,
  Trees,
  Calendar,
  Utensils,
  Award,
  Heart,
  Check,
  CheckCircle2,
  Star,
  Baby,
  BookOpen,
  School,
  Sparkles,
  FileCheck,
  MessageSquare
} from 'lucide-vue-next'
import IconWhatsApp from '../components/icons/IconWhatsApp.vue'
import { featuredBlogs } from '../data/featuredBlogs.js'
import { allBlogLinks } from '../data/blogIndex.js'
const ProgramEstimator = defineAsyncComponent(() => import('../components/ProgramEstimator.vue'))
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

const heroSlides = [
  {
    id: 'classroom',
    shortLabel: 'Classroom & Play',
    tag: 'Licensed Home Daycare · Lorton, VA',
    headlineTop: 'Warm, Licensed Home Daycare',
    headlineAccent: 'Your Family Can Trust',
    description: 'Led by a CDA-certified early educator in Lorton, VA — offering small ratios, nurturing infant through after-school care, and complimentary USDA CACFP homemade meals from 6:00 AM to 6:00 PM.',
    image: '/images/gallery/classroom-playroom.jpg',
    alt: 'Sunny Skies Daycare Classroom and Playroom in Lorton VA',
    icon: Sparkles
  },
  {
    id: 'learning',
    shortLabel: 'Early Learning',
    tag: '100% Screen-Free Early Education',
    headlineTop: 'Hands-On Phonics, Math',
    headlineAccent: '& Pre-K Readiness',
    description: 'Daily circle time, alphabet phonics, wooden shape puzzles, and creative crafts designed to prepare Lorton and Fairfax County children for kindergarten with confidence.',
    image: '/images/gallery/wall-chart-learning.jpg',
    alt: 'Sunny Skies Daycare Interactive Phonics Learning Wall',
    icon: BookOpen
  },
  {
    id: 'outdoor',
    shortLabel: 'Outdoor Yard',
    tag: 'Private Fenced Residential Yard',
    headlineTop: 'Daily Fresh Air & Safe',
    headlineAccent: 'Outdoor Discovery',
    description: 'Supervised gross-motor play, nature walks, and seasonal sensory exploration in our private fenced Lorton backyard under Pediatric CPR & First Aid certified care.',
    image: '/images/gallery/outdoor-play-yard.jpg',
    alt: 'Sunny Skies Daycare Fenced Outdoor Play Yard',
    icon: Trees
  },
  {
    id: 'nutrition',
    shortLabel: 'CACFP & Meals',
    tag: 'Active USDA CACFP Participant',
    headlineTop: 'Nutritious Homemade Meals',
    headlineAccent: 'Included Every Day',
    description: 'Complimentary whole-grain breakfasts, warm lunches, and fresh fruit snacks served daily in a 100% nut-safe kitchen — plus Virginia Child Care Subsidy and Military MCCYN support.',
    image: '/images/hero-classy-bg.jpg',
    alt: 'Sunny Skies Daycare Warm Sunlit Nursery',
    icon: Utensils
  }
]

const activeSlideIndex = ref(0)
let slideTimer = null

const startSlideTimer = () => {
  stopSlideTimer()
  slideTimer = setInterval(() => {
    activeSlideIndex.value = (activeSlideIndex.value + 1) % heroSlides.length
  }, 6500)
}

const stopSlideTimer = () => {
  if (slideTimer) {
    clearInterval(slideTimer)
    slideTimer = null
  }
}

const goToSlide = (idx) => {
  activeSlideIndex.value = idx
  startSlideTimer()
}

const nextSlide = () => {
  activeSlideIndex.value = (activeSlideIndex.value + 1) % heroSlides.length
  startSlideTimer()
}

const prevSlide = () => {
  activeSlideIndex.value = (activeSlideIndex.value - 1 + heroSlides.length) % heroSlides.length
  startSlideTimer()
}

onMounted(() => {
  startSlideTimer()
})

onUnmounted(() => {
  stopSlideTimer()
})

const careServices = [
  {
    eyebrow: '0 – 12 Months',
    title: 'Infant Nursery Care',
    description: 'Calm, low-ratio newborn and infant care following strict AAP safe-sleep standards, individualized feeding schedules, and gentle sensory bonding.',
    bullets: ['AAP Safe-Sleep Compliant Nursery', 'Personalized Bottle & Nap Logs', 'Daily Tummy Time & Milestone Updates'],
    cta: 'Explore Infant Care',
    to: '/infant-care-lorton-va',
    icon: Baby
  },
  {
    eyebrow: '1 – 3 Years',
    title: 'Toddler Discovery',
    description: 'Joyful hands-on exploration with wooden tangram puzzles, music circle, early vocabulary building, and gentle potty-training support.',
    bullets: ['Sensory Crafts & Shape Puzzles', 'Early Language & Music Circle', 'Stress-Free Potty Training Partner'],
    cta: 'Explore Toddler Care',
    to: '/toddler-preschool-lorton-va',
    icon: Palette
  },
  {
    eyebrow: '3 – 5 Years',
    title: 'Preschool & Pre-K Readiness',
    description: 'Structured screen-free learning building alphabet phonics, 1–100 counting, pencil grip, and social confidence for Fairfax County kindergarten.',
    bullets: ['Phonics & Handwriting Practice', 'Calendar, Weather & Early Math', 'FCPS Kindergarten Readiness Focus'],
    cta: 'Explore Pre-K Program',
    to: '/toddler-preschool-lorton-va',
    icon: BookOpen
  },
  {
    eyebrow: '5 – 15 Years',
    title: 'Before & After-School Club',
    description: 'Quiet homework study tables, reading support, wholesome afternoon CACFP snacks, and fenced yard games built for Northern Virginia commuters.',
    bullets: ['Supervised Homework Study Tables', 'Hot Afternoon CACFP Snacks', '6:00 AM – 6:00 PM Commuter Hours'],
    cta: 'Explore After-School',
    to: '/after-school-care-lorton-va',
    icon: School
  },
  {
    eyebrow: 'USDA 7 CFR Part 226',
    title: 'Complimentary CACFP Nutrition',
    description: 'Fresh whole-grain breakfasts, warm homemade lunches, and fruit and vegetable snacks included at zero extra cost in a nut-safe kitchen.',
    bullets: ['4 Nutritious Meals & Snacks Daily', '100% Peanut-Free Home Kitchen', 'Saves Families $150+/Month'],
    cta: 'View Nutrition Standards',
    to: '/blog/cacfp-usda-food-program-benefits',
    icon: Utensils
  },
  {
    eyebrow: 'VA DSS & DoD Approved',
    title: 'Subsidies & Military MCCYN',
    description: 'Proudly serving Fort Belvoir military families and working Fairfax County parents through approved fee assistance and subsidy programs.',
    bullets: ['Military MCCYN / Child Care Aware', 'Fairfax County VA Subsidy Vendor', 'Simple Enrollment Verification'],
    cta: 'Check Subsidy Eligibility',
    to: '/blog/military-childcare-subsidies-mccyn-northern-va',
    icon: ShieldCheck
  }
]

const workflowSteps = [
  {
    icon: MessageSquare,
    title: 'Director Call & Tour',
    description: 'Speak directly with our CDA-certified provider and schedule a private, relaxed tour of our sanitized Lorton home daycare.'
  },
  {
    icon: FileCheck,
    title: 'Personalized Care Plan',
    description: 'Review your child\'s feeding, sleep, allergy, and learning goals along with Virginia Subsidy or Military MCCYN paperwork if needed.'
  },
  {
    icon: Sparkles,
    title: 'Screen-Free Daily Rhythm',
    description: 'Your child settles into warm small-group routines with phonics circle, crafts, homemade CACFP meals, and fenced outdoor yard play.'
  },
  {
    icon: Heart,
    title: 'Daily Parent Updates',
    description: 'Stay connected with real-time communication, milestone check-ins, and ongoing partnership with the same trusted caregiver.'
  }
]

const showAllGuideLinks = ref(false)

const shortPopularGuides = [
  { slug: 'choosing-licensed-daycare-lorton-va', label: 'Choosing Licensed Daycare' },
  { slug: 'safe-sleep-guidelines-infants-daycare', label: 'Infant Safe Sleep (AAP)' },
  { slug: 'cacfp-usda-food-program-benefits', label: 'USDA CACFP Nutrition' },
  { slug: 'kindergarten-readiness-skills-fairfax-county', label: 'Fairfax Pre-K Readiness' },
  { slug: 'fairfax-county-child-care-subsidy-application-guide', label: 'Fairfax VA Subsidies' },
  { slug: 'military-childcare-subsidies-mccyn-northern-va', label: 'Fort Belvoir MCCYN' },
  { slug: 'benefits-of-screen-free-daycare-environment', label: '100% Screen-Free Care' },
  { slug: 'family-home-daycare-vs-large-commercial-centers', label: 'Home Daycare vs. Centers' },
  { slug: 'before-after-school-care-lorton-elementary', label: 'After-School Homework Club' },
  { slug: 'childcare-costs-rates-fairfax-county-lorton-va', label: '2026 Fairfax Daycare Rates' }
]

const visibleGuidePills = computed(() => {
  if (!showAllGuideLinks.value) return shortPopularGuides
  return allBlogLinks.map((b) => ({ slug: b.slug, label: b.title }))
})

// Hero Glass Form State
const mobileForm = ref({
  parentName: '',
  phone: '',
  email: '',
  childDetails: 'Infant Care (0–12 Months)',
  message: '',
  program: 'Private Pay',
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
    `Program/Age: ${snapshot.childDetails}\n` +
    `Payment/Subsidy: ${snapshot.program}\n` +
    (snapshot.message ? `Message: ${snapshot.message}\n` : '')

  const waText = `*Sunny Skies Daycare Parent Inquiry*\n\n` +
    `Parent Name: ${snapshot.parentName}\n` +
    `Phone: ${snapshot.phone}\n` +
    `Program/Age: ${snapshot.childDetails}\n` +
    `Payment/Subsidy: ${snapshot.program}\n` +
    (snapshot.message ? `Message: ${snapshot.message}\n` : '')

  mobileSmsUrl.value = buildSmsUrl(plainSummary)
  mobileWhatsappUrl.value = buildWhatsAppUrl(waText)

  const mailSubject = `Quick Parent Inquiry: ${snapshot.parentName} (${snapshot.childDetails})`
  const mailBody = `${plainSummary}\nSubmitted via Sunny Skies Daycare Hero Direct Desk`

  mobileEmailUrl.value = buildMailtoUrl(mailSubject, mailBody)
  mobileGmailUrl.value = buildGmailUrl(mailSubject, mailBody)

  const result = await submitLead({
    formName: 'Home Hero Direct Director Desk',
    subject: mailSubject,
    replyTo: snapshot.email,
    fields: {
      'Parent Name': snapshot.parentName,
      'Phone': snapshot.phone,
      'Child / Program': snapshot.childDetails,
      'Payment / Subsidy': snapshot.program,
      'Message': snapshot.message || 'Requested callback / tour availability'
    }
  })

  mobileDeliveryOk.value = result.ok
  isMobileSubmitting.value = false

  mobileForm.value = {
    parentName: '',
    phone: '',
    email: '',
    childDetails: 'Infant Care (0–12 Months)',
    message: '',
    program: 'Private Pay',
    preferredDate: '',
    preferredTime: ''
  }
  isMobileSubmitted.value = true
}

// Instant Enrollment Inquiry Bar State
const quickForm = ref({
  phone: '',
  program: 'Infant Care (0–12 Mo)',
  schedule: 'Full-Time (Mon–Fri)',
  assistance: 'Lorton / Private Pay'
})
const isQuickSubmitting = ref(false)
const isQuickSubmitted = ref(false)
const quickBarLastPhone = ref('')

const submitQuickBarForm = async () => {
  if (isQuickSubmitting.value) return
  isQuickSubmitting.value = true
  const snapshot = { ...quickForm.value }
  quickBarLastPhone.value = snapshot.phone

  await submitLead({
    formName: 'Home Instant Enrollment Inquiry Bar',
    subject: `Openings Check: ${snapshot.program} (${snapshot.phone})`,
    fields: {
      'Phone / WhatsApp': snapshot.phone,
      'Program Needed': snapshot.program,
      'Care Schedule': snapshot.schedule,
      'Location / Assistance': snapshot.assistance
    }
  })

  isQuickSubmitting.value = false
  isQuickSubmitted.value = true
  quickForm.value.phone = ''
}
</script>
