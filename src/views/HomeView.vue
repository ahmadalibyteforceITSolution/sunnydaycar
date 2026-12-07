<template>
  <div class="overflow-hidden">
    
    <!-- ADVANCED HERO SECTION (Classy Sunlit Nursery Background & Professional Parent Trust) -->
    <section class="relative pt-6 pb-12 lg:pt-12 lg:pb-16 overflow-hidden bg-[#F8FBFE]">
      <!-- Classy Sunlit Montessori Nursery Background Image -->
      <div class="absolute inset-0 pointer-events-none select-none">
        <img
          src="/images/hero-classy-bg.jpg"
          srcset="/images/hero-classy-bg-mobile.jpg 720w, /images/hero-classy-bg.jpg 1440w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          fetchpriority="high"
          decoding="async"
          class="w-full h-full object-cover object-center opacity-90"
        />
        <!-- Refined daylight readability veil (crisp left-to-right gradient + gentle bottom fade) -->
        <div class="absolute inset-0 bg-gradient-to-r from-white/90 via-white/78 to-white/40"></div>
        <div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Hero Text & Value Proposition -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <!-- Location & Credential Pill -->
            <div class="hero-badge inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-[#00BDE0]/30">
              <span class="flex h-2.5 w-2.5 rounded-full bg-[#00BDE0] animate-ping"></span>
              <span class="text-xs font-bold text-[#0A3366] flex items-center gap-1.5">
                <Sun class="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Based in Lorton, VA • CDA Certified • Subsidies Accepted • Military MCCYN Approved</span>
              </span>
            </div>

            <!-- Main Headline -->
            <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-[#0A3366] tracking-tight leading-tight">
              Sunny Skies Daycare <br class="hidden sm:inline" />
              <span class="gradient-text-brand">CDA Certified Provider</span>
            </h1>

            <!-- Subtitle -->
            <p class="hero-subtitle text-base sm:text-lg text-[#566593] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Welcome to <router-link to="/" class="font-bold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30 hover:decoration-[#00BDE0]">Sunny Skies Daycare</router-link> in Lorton, VA! Our experienced <router-link to="/about" class="font-bold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30 hover:decoration-[#00BDE0]">CDA certified provider</router-link> provides specialized <router-link to="/services" class="text-[#0A3366] font-semibold hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30 hover:decoration-[#00BDE0]">infant care and early learning</router-link> with an <router-link to="/blog/cacfp-usda-food-program-benefits" class="font-bold text-[#00BDE0] hover:text-[#0A3366] transition-colors underline decoration-[#00BDE0]/40">active CACFP WIC food program</router-link>, daily fresh fruits, and loving care for <router-link to="/services" class="text-[#566593] font-medium hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">newborns up to 15 years</router-link>.
            </p>

            <!-- Key Spec Highlights Grid (Single line on larger screens) -->
            <div class="hero-specs grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl mx-auto lg:mx-0">
              <div class="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-amber-50 text-brand-yellow flex items-center justify-center shrink-0">
                  <Clock class="w-4 h-4 text-amber-500" />
                </div>
                <div class="text-left">
                  <span class="block text-[10px] text-gray-400 uppercase font-bold">Hours</span>
                  <span class="block text-xs font-bold text-[#0A3366]">6:00 AM – 6:00 PM</span>
                </div>
              </div>

              <div class="bg-white p-3 rounded-2xl border border-sky-100 shadow-sm flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-[#CCF2F9] text-[#0A3366] flex items-center justify-center shrink-0">
                  <Users class="w-4 h-4 text-[#00BDE0]" />
                </div>
                <div class="text-left">
                  <span class="block text-[10px] text-gray-400 uppercase font-bold">Ages</span>
                  <span class="block text-xs font-bold text-[#0A3366]">Newborn – 15 Yrs</span>
                </div>
              </div>

              <div class="bg-white p-3 rounded-2xl border border-amber-100 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
                <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                  <Utensils class="w-4 h-4 text-amber-500" />
                </div>
                <div class="text-left">
                  <span class="block text-[10px] text-amber-500 uppercase font-bold">Food Program</span>
                  <span class="block text-xs font-bold text-[#0A3366]">Active CACFP / WIC</span>
                </div>
              </div>
            </div>

            <!-- Action CTAs -->
            <div class="hero-cta pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <router-link 
                to="/appointment"
                class="px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-[#00BDE0] hover:bg-[#00A1BE] shadow-lg shadow-[#00BDE0]/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
              >
                <span>Book a Tour / Appointment</span>
                <ArrowRight class="w-4 h-4 text-white" />
              </router-link>

              <a 
                href="tel:+17036061557"
                class="px-6 py-3.5 rounded-full text-sm sm:text-base font-extrabold text-[#0A3366] bg-white hover:bg-[#ECF5FB] border-2 border-emerald-500/40 hover:border-emerald-500 shadow-md transition-all duration-300 flex items-center gap-2.5 group transform hover:-translate-y-0.5"
                title="Call our Lorton daycare director directly"
              >
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <Phone class="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span>Call Now: (703) 606-1557</span>
              </a>
            </div>

            <!-- Social badges -->
            <div class="pt-2 flex items-center justify-center lg:justify-start gap-3">
              <span class="text-xs text-brand-slate font-medium">Follow our adventures:</span>
              <SocialIcons />
            </div>

          </div>

          <!-- Advanced Hero Visual (Interactive Showcase Slider & Floating Badges) - DESKTOP ONLY -->
          <div class="hidden lg:block lg:col-span-5 hero-visual relative">
            <div class="relative mx-auto max-w-md lg:max-w-none">
              
              <!-- Ambient Glow -->
              <div class="absolute inset-0 bg-gradient-to-tr from-brand-cyan/25 to-brand-yellow/25 rounded-3xl blur-2xl transform rotate-2"></div>

              <!-- Main Visual Card -->
              <div class="relative bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border-4 border-white ring-1 ring-gray-100">
                
                <!-- Quick Tab Buttons to switch views in the hero -->
                <div class="flex items-center justify-between mb-3 bg-gray-50 p-1 rounded-xl text-[11px] font-bold">
                  <button 
                    @click="activeHeroTab = 'flyer'"
                    class="flex-1 py-1.5 px-2 rounded-lg transition-all"
                    :class="activeHeroTab === 'flyer' ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-500 hover:text-brand-navy'"
                  >
                    Program Flyer
                  </button>
                  <button 
                    @click="activeHeroTab = 'classroom'"
                    class="flex-1 py-1.5 px-2 rounded-lg transition-all"
                    :class="activeHeroTab === 'classroom' ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-500 hover:text-brand-navy'"
                  >
                    Learning Wall
                  </button>
                  <button 
                    @click="activeHeroTab = 'outdoor'"
                    class="flex-1 py-1.5 px-2 rounded-lg transition-all"
                    :class="activeHeroTab === 'outdoor' ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-500 hover:text-brand-navy'"
                  >
                    Outdoor Play
                  </button>
                </div>

                <!-- Showcase Image Display -->
                <div class="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100">
                  <img 
                    v-if="activeHeroTab === 'flyer'"
                    src="/images/hero-flyer.jpg" 
                    alt="Sunny Skies Daycare Program Flyer" 
                    title="Sunny Skies Daycare Program Flyer - Ages Newborn to 15 Years"
                    width="400"
                    height="500"
                    fetchpriority="high"
                    class="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <img 
                    v-else-if="activeHeroTab === 'classroom'"
                    src="/images/gallery/wall-chart-learning.jpg" 
                    alt="Sunny Skies Daycare Learning Wall and Phonics" 
                    title="Sunny Skies Daycare Interactive Phonics Learning Wall"
                    width="400"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <img 
                    v-else
                    src="/images/gallery/outdoor-play-yard.jpg" 
                    alt="Sunny Skies Daycare Outdoor Play Yard" 
                    title="Sunny Skies Daycare Fenced Outdoor Play Yard in Lorton VA"
                    width="400"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover transition-opacity duration-300"
                  />

                  <!-- Overlay Tag -->
                  <div class="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between">
                    <div>
                      <span class="block text-[10px] uppercase font-bold text-brand-cyan tracking-wider">Sunny Skies Daycare</span>
                      <span class="block text-xs font-bold text-brand-navy">A Warm, Nurturing Home Environment</span>
                    </div>
                    <router-link to="/appointment" class="text-xs font-bold text-white bg-brand-navy px-3 py-1.5 rounded-full hover:bg-brand-cyan transition-colors">
                      Visit
                    </router-link>
                  </div>
                </div>

                <!-- Floating Interactive Badges -->
                <div class="absolute -top-4 -right-4 bg-white px-3.5 py-1.5 rounded-full shadow-lg border border-brand-yellow/50 flex items-center gap-1.5 animate-float">
                  <Award class="w-4 h-4 text-amber-500" />
                  <span class="text-xs font-bold text-brand-navy">CDA Certified</span>
                </div>

                <div class="absolute -bottom-4 -left-4 bg-white px-3.5 py-1.5 rounded-full shadow-lg border border-[#CCF2F9] flex items-center gap-1.5 animate-float-delayed">
                  <MapPin class="w-4 h-4 text-[#00BDE0]" />
                  <span class="text-xs font-bold text-brand-navy">Lorton, VA</span>
                </div>

              </div>

            </div>
          </div>

          <!-- Hero Lead & Tour Booking Form - MOBILE VIEW ONLY (Right side part changed to easy-to-fill form on mobile) -->
          <div class="block lg:hidden w-full relative pt-2 hero-mobile-form">
            <div class="relative mx-auto max-w-lg">
              
              <!-- Ambient Glow -->
              <div class="absolute inset-0 bg-gradient-to-tr from-[#00BDE0]/20 to-brand-yellow/20 rounded-3xl blur-xl"></div>

              <!-- Main Mobile Card -->
              <div class="relative bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border-2 border-[#00BDE0]/30 ring-1 ring-black/5">
                
                <!-- Floating CDA & Location Badges on Mobile -->
                <div class="flex items-center justify-between gap-2 mb-3">
                  <div class="inline-flex items-center gap-1 bg-[#CCF2F9] px-2.5 py-1 rounded-full text-[11px] font-bold text-[#0A3366] border border-[#00BDE0]/30">
                    <MapPin class="w-3.5 h-3.5 text-[#00BDE0]" />
                    <span>Lorton, VA</span>
                  </div>
                  <div class="inline-flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full text-[11px] font-bold text-amber-800 border border-amber-200">
                    <Award class="w-3.5 h-3.5 text-amber-500" />
                    <span>CDA Certified</span>
                  </div>
                </div>

                <!-- Form Header -->
                <div class="mb-4 text-left">
                  <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[#0A3366] text-xs font-bold border border-amber-200/80 mb-2">
                    <Baby class="w-3.5 h-3.5 text-[#00BDE0]" />
                    <span>Quick Parent Message • Reply in Minutes</span>
                  </div>
                  <h2 class="text-xl sm:text-2xl font-extrabold font-heading text-[#0A3366] leading-snug">
                    Send Us a Quick Message or Book a Tour
                  </h2>
                  <p class="text-xs text-[#566593] mt-1 leading-relaxed">
                    Newborn – 15 Yrs • Warm Safe-Sleep Nursery • Mon – Fri 6 AM – 6 PM • Free CACFP Meals.
                  </p>
                </div>

                <!-- Submitted Success Screen -->
                <div v-if="isMobileSubmitted" class="py-4 text-center space-y-4">
                  <div class="w-14 h-14 rounded-full bg-[#CCF2F9] text-[#00BDE0] flex items-center justify-center mx-auto shadow-inner border border-[#00BDE0]/30">
                    <Check class="w-7 h-7 text-[#00BDE0]" />
                  </div>
                  <h3 class="text-xl font-bold font-heading text-[#0A3366]">
                    {{ mobileDeliveryOk ? 'Tour Request Received!' : 'One Quick Tap to Confirm!' }}
                  </h3>
                  <p v-if="mobileDeliveryOk" class="text-xs text-[#566593] leading-relaxed px-2">
                    Thank you, <strong class="text-[#0A3366]">{{ mobileSubmittedInfo?.parentName }}</strong>! Your tour request for <strong class="text-[#0A3366]">{{ mobileSubmittedInfo?.childDetails }}</strong> on <strong class="text-[#00BDE0]">{{ mobileSubmittedInfo?.preferredDate || 'Upcoming date' }}</strong> ({{ mobileSubmittedInfo?.preferredTime || 'Preferred time' }}) has been sent to our director.
                  </p>
                  <p v-else class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
                    Our email relay is temporarily busy — tap <strong>Send via Text (SMS)</strong> or <strong>Call Now</strong> below so our director gets your request instantly!
                  </p>

                  <div class="space-y-2.5 pt-2">
                    <!-- Fallback Manual Send Buttons (only shown if automatic email delivery fails) -->
                    <template v-if="!mobileDeliveryOk">
                      <!-- Instant Text (SMS) Direct Confirm -->
                      <a 
                        :href="mobileSmsUrl"
                        @click="trackLeadEvent('contact_click', { channel: 'sms', location: 'mobile_hero_confirm' })"
                        class="w-full py-3.5 px-5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-[#0A3366] hover:bg-[#031B4E] shadow-md flex items-center justify-center gap-2.5 transition-all"
                      >
                        <MessageSquare class="w-4 h-4 text-amber-300 shrink-0" />
                        <span>Send via Text / SMS (+1 703 606-1557)</span>
                      </a>

                      <!-- Direct Call -->
                      <a 
                        href="tel:+17036061557"
                        @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'mobile_hero_confirm' })"
                        class="w-full py-3 px-5 rounded-2xl font-bold text-xs text-[#0A3366] bg-[#ECF5FB] hover:bg-[#CCF2F9] border border-[#00BDE0]/30 flex items-center justify-center gap-2 transition-all"
                      >
                        <Phone class="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Call Director: (703) 606-1557</span>
                      </a>

                      <!-- WhatsApp Direct Confirm -->
                      <a 
                        :href="mobileWhatsappUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'mobile_hero_confirm' })"
                        class="w-full py-3 px-5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-md flex items-center justify-center gap-2.5 transition-all"
                      >
                        <IconWhatsApp class="w-4 h-4 fill-current shrink-0" />
                        <span>Chat on WhatsApp</span>
                      </a>

                      <!-- Gmail Direct Confirm -->
                      <a 
                        :href="mobileGmailUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="w-full py-2.5 px-5 rounded-2xl font-bold text-xs text-[#EA4335] bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-center gap-2 transition-all"
                      >
                        <Mail class="w-3.5 h-3.5 text-[#EA4335] shrink-0" />
                        <span>Open in Gmail (sunnyskiescare@gmail.com)</span>
                      </a>
                    </template>

                    <button 
                      type="button" 
                      @click="isMobileSubmitted = false"
                      class="w-full py-2.5 px-5 rounded-full text-xs font-bold transition-colors cursor-pointer"
                      :class="mobileDeliveryOk ? 'text-white bg-[#00BDE0] hover:bg-[#00A1BE] shadow-sm' : 'text-gray-500 hover:text-brand-navy underline pt-2'"
                    >
                      Book Another Tour or Edit Details
                    </button>
                  </div>
                </div>

                <!-- Super Easy 4-Field Quick Parent Message Form -->
                <form v-else @submit.prevent="submitMobileForm" class="space-y-3 text-left">
                  
                  <!-- Parent Name & Phone -->
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">
                        Parent Name <span class="text-[#00BDE0]">*</span>
                      </label>
                      <input 
                        type="text" 
                        required 
                        v-model="mobileForm.parentName"
                        autocomplete="name"
                        placeholder="e.g. Sarah Johnson"
                        class="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/50 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">
                        Phone Number <span class="text-[#00BDE0]">*</span>
                      </label>
                      <input 
                        type="tel" 
                        required 
                        v-model="mobileForm.phone"
                        inputmode="tel"
                        autocomplete="tel"
                        placeholder="e.g. (703) 555-0192"
                        class="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <!-- Child's Age -->
                  <div>
                    <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">
                      Child's Age <span class="text-[#00BDE0]">*</span>
                    </label>
                    <input 
                      type="text" 
                      required 
                      v-model="mobileForm.childDetails"
                      placeholder="e.g. 6 months old, or 2 years old"
                      class="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/50 focus:bg-white transition-all"
                    />
                  </div>

                  <!-- Quick Message (Optional) -->
                  <div>
                    <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">
                      Your Message or Tour Question <span class="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <textarea 
                      rows="2"
                      v-model="mobileForm.message"
                      placeholder="e.g. Looking for infant care starting next month, or would love to book a tour..."
                      class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/50 focus:bg-white transition-all"
                    ></textarea>
                  </div>

                  <!-- Submit CTA Button -->
                  <div class="pt-1">
                    <button 
                      type="submit"
                      :disabled="isMobileSubmitting"
                      class="w-full py-3.5 px-6 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#00BDE0] to-[#0284C7] hover:from-[#00A1BE] hover:to-[#0369A1] disabled:opacity-60 shadow-lg shadow-[#00BDE0]/25 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer transform active:scale-95"
                    >
                      <MessageSquare class="w-4 h-4 text-white" />
                      <span>{{ isMobileSubmitting ? 'Sending Message...' : 'Send Quick Message' }}</span>
                      <ArrowRight v-if="!isMobileSubmitting" class="w-4 h-4 text-white" />
                    </button>
                  </div>

                  <!-- Quick One-Tap Contact Pills -->
                  <div class="grid grid-cols-2 gap-2 pt-1 text-center">
                    <a 
                      href="https://wa.me/17036061557?text=Hi%20Sunny%20Skies%20Daycare!%20I%20would%20like%20to%20inquire%20about%20daycare%20openings%20and%20book%20a%20tour."
                      target="_blank"
                      rel="noopener noreferrer"
                      @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'mobile_hero_form' })"
                      class="py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center justify-center gap-1.5 hover:bg-emerald-100 transition-colors"
                    >
                      <IconWhatsApp class="w-3.5 h-3.5 fill-current shrink-0" />
                      <span>WhatsApp Us</span>
                    </a>
                    <a 
                      href="tel:+17036061557"
                      @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'mobile_hero_form' })"
                      class="py-2.5 px-3 rounded-xl bg-blue-50 text-[#0A3366] text-xs font-bold border border-blue-200 flex items-center justify-center gap-1.5 hover:bg-blue-100 transition-colors"
                    >
                      <Phone class="w-3.5 h-3.5 text-[#00BDE0] shrink-0" />
                      <span>Call (703) 606-1557</span>
                    </a>
                  </div>

                </form>

              </div>
            </div>
          </div>

        </div>

        <!-- DESKTOP INSTANT QUICK MESSAGE BAR (Parents can message in 10 seconds right from Home) -->
        <div class="hidden lg:block mt-12">
          <div class="bg-white rounded-3xl p-6 shadow-xl border-2 border-[#00BDE0]/25 ring-1 ring-amber-200/40 relative overflow-hidden">
            <div class="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-amber-100/50 blur-2xl pointer-events-none"></div>
            <div class="relative z-10">
              <div class="flex items-center justify-between gap-4 mb-4">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#CCF2F9] to-amber-100 flex items-center justify-center border border-[#00BDE0]/30 shrink-0">
                    <Baby class="w-6 h-6 text-[#0A3366]" />
                  </div>
                  <div>
                    <h2 class="text-lg font-extrabold font-heading text-[#0A3366] leading-tight">
                      Send Us a Quick Message — Fast Reply for Lorton &amp; Fairfax Parents
                    </h2>
                    <p class="text-xs text-[#566593]">
                      Ask about newborn/infant openings, tuition, subsidies, or schedule a private tour in seconds.
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0 text-xs font-bold">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Accepting New Babies &amp; Kids</span>
                  </span>
                </div>
              </div>

              <!-- Desktop Success State -->
              <div v-if="isMobileSubmitted" class="bg-[#F8FBFE] border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check class="w-5 h-5" />
                  </div>
                  <div class="text-left">
                    <p class="text-sm font-bold text-[#0A3366]">
                      {{ mobileDeliveryOk ? 'Message Sent to Our Director!' : 'One Quick Tap to Confirm Your Message!' }}
                    </p>
                    <p class="text-xs text-[#566593]">
                      Thank you, <strong>{{ mobileSubmittedInfo?.parentName }}</strong> — we will reach out shortly at <strong>{{ mobileSubmittedInfo?.phone }}</strong>.
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-2.5">
                  <template v-if="!mobileDeliveryOk">
                    <a 
                      :href="mobileWhatsappUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="px-4 py-2 rounded-full bg-[#117A37] hover:bg-[#0D622C] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <IconWhatsApp class="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp Us</span>
                    </a>
                    <a 
                      :href="mobileGmailUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="px-4 py-2 rounded-full bg-[#EA4335] hover:bg-[#d93025] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Mail class="w-3.5 h-3.5" />
                      <span>Open Gmail</span>
                    </a>
                  </template>
                  <button 
                    type="button"
                    @click="isMobileSubmitted = false"
                    class="px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer"
                    :class="mobileDeliveryOk ? 'bg-[#00BDE0] hover:bg-[#00A1BE] text-white' : 'text-gray-500 hover:text-[#0A3366] underline'"
                  >
                    Send Another
                  </button>
                </div>
              </div>

              <!-- Desktop 1-Row Quick Message Form -->
              <form v-else @submit.prevent="submitMobileForm" class="grid grid-cols-12 gap-3 items-end">
                <div class="col-span-3">
                  <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">Parent Name *</label>
                  <input 
                    type="text" 
                    required 
                    v-model="mobileForm.parentName"
                    placeholder="Your name"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/60 focus:bg-white"
                  />
                </div>
                <div class="col-span-2">
                  <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    v-model="mobileForm.phone"
                    placeholder="(703) 555-0192"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/60 focus:bg-white"
                  />
                </div>
                <div class="col-span-2">
                  <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">Child's Age *</label>
                  <input 
                    type="text" 
                    required 
                    v-model="mobileForm.childDetails"
                    placeholder="e.g. 8 months"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/60 focus:bg-white"
                  />
                </div>
                <div class="col-span-3">
                  <label class="block text-[11px] font-bold text-[#0A3366] uppercase tracking-wider mb-1">Quick Message (Optional)</label>
                  <input 
                    type="text" 
                    v-model="mobileForm.message"
                    placeholder="Tour date, start month, or question..."
                    class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/40 focus:border-[#00BDE0] text-sm text-[#0A3366] bg-gray-50/60 focus:bg-white"
                  />
                </div>
                <div class="col-span-2">
                  <button 
                    type="submit"
                    :disabled="isMobileSubmitting"
                    class="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#00BDE0] to-[#0284C7] hover:from-[#00A1BE] hover:to-[#0369A1] disabled:opacity-60 shadow-md shadow-[#00BDE0]/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare class="w-4 h-4 shrink-0" />
                    <span>{{ isMobileSubmitting ? 'Sending...' : 'Send' }}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Trust Stats & Badges Bar (Single-Line High Impact) -->
    <section class="bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#031B4E] py-6 text-white relative z-20 shadow-md border-y-2 border-[#00BDE0]/40">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div class="p-2 border-r border-white/10 last:border-r-0">
            <div class="text-xl sm:text-2xl font-extrabold font-heading text-[#00BDE0]">Newborn – 15yr</div>
            <div class="text-xs text-gray-300 mt-0.5">All Ages Welcomed</div>
          </div>
          <div class="p-2 border-r border-white/10 last:border-r-0">
            <div class="text-xl sm:text-2xl font-extrabold font-heading text-brand-yellow">6:00 AM – 6:00 PM</div>
            <div class="text-xs text-gray-300 mt-0.5">Extended Working Hours</div>
          </div>
          <div class="p-2 border-r border-white/10 last:border-r-0">
            <div class="text-xl sm:text-2xl font-extrabold font-heading text-[#00BDE0]">100% CPR & First Aid</div>
            <div class="text-xs text-gray-300 mt-0.5">CDA Certified Safety Provider</div>
          </div>
          <div class="p-2">
            <div class="text-xl sm:text-2xl font-extrabold font-heading text-brand-yellow">Active CACFP / WIC</div>
            <div class="text-xs text-gray-300 mt-0.5">Free Balanced Meals & Fresh Fruits</div>
          </div>
        </div>

      </div>
    </section>

    <!-- The 6 Official Credentials & Badges from the Flyer (Midnight Navy to Sky Cyan) -->
    <section class="py-10 bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#0284C7] text-white shadow-xl relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div class="text-center mb-7">
          <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-extrabold text-white border border-white/30 shadow-sm">
            <Sparkles class="w-4 h-4 text-amber-300" />
            <span>NOW ACCEPTING SUMMER & FALL ENROLLMENT • LIMITED SPOTS AVAILABLE!</span>
          </div>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <ShieldCheck class="w-7 h-7 text-emerald-300 mb-2" />
            <span class="text-xs font-bold leading-tight">Licensed & Insured</span>
          </div>
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <Award class="w-7 h-7 text-amber-300 mb-2" />
            <span class="text-xs font-bold leading-tight">Virginia State Licensed</span>
          </div>
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <Heart class="w-7 h-7 text-[#00BDE0] mb-2" />
            <span class="text-xs font-bold leading-tight">CPR & First Aid Certified</span>
          </div>
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <Users class="w-7 h-7 text-cyan-200 mb-2" />
            <span class="text-xs font-bold leading-tight">Subsidy Program Accepted</span>
          </div>
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <Home class="w-7 h-7 text-amber-200 mb-2" />
            <span class="text-xs font-bold leading-tight">Small Group Home-Based Care</span>
          </div>
          <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center hover:bg-white/20 transition-all transform hover:-translate-y-1">
            <Star class="w-7 h-7 text-yellow-300 fill-yellow-300 mb-2" />
            <span class="text-xs font-bold leading-tight">Military Child Care (MCCYN)</span>
          </div>
        </div>

      </div>
    </section>

    <!-- The 4 Core Pillars Section (from the Flyer - Perfectly Aligned) -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="inline-flex items-center gap-1.5 bg-[#CCF2F9] text-[#0A3366] px-3.5 py-1 rounded-full text-xs font-bold mb-3 border border-[#00BDE0]/30">
            <Sparkles class="w-3.5 h-3.5 text-amber-500" />
            <span>What Sets Sunny Skies Daycare Apart</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] tracking-tight">
            CDA Certified Provider Standards for Your Child's Growth & Safety
          </h2>
          <p class="text-[#566593] text-sm sm:text-base mt-3">
            Every day is thoughtfully planned around four core pillars of home-based excellence, combining accredited <router-link to="/citations" class="font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">Virginia licensing standards</router-link> with personalized <router-link to="/services" class="font-semibold text-[#00BDE0] hover:underline">early childhood programs</router-link>.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          
          <!-- Pillar 1: Engaging Activities & Learning -->
          <div class="group bg-white hover:bg-[#ECF5FB] p-7 rounded-3xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 h-full">
            <div class="flex flex-col flex-1">
              <div class="flex items-center justify-between mb-5">
                <div class="w-14 h-14 rounded-2xl bg-amber-50 group-hover:bg-amber-100 border border-amber-200 flex items-center justify-center transition-colors">
                  <Palette class="w-7 h-7 text-amber-600" />
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  Curriculum
                </span>
              </div>
              <h3 class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition-colors min-h-[56px] flex items-center">
                Engaging Activities & Learning
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] mt-2.5 leading-relaxed flex-1">
                Hands-on <router-link to="/services" class="font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">alphabet adventures</router-link>, number counting, <router-link to="/blog/tangram-puzzles-spatial-reasoning-toddlers" class="text-[#00BDE0] hover:underline font-medium">tangram shape puzzles</router-link>, sensory crafts, and phonics tailored to milestones in our <router-link to="/blog/benefits-of-screen-free-daycare-environment" class="text-[#00BDE0] hover:underline font-medium">screen-free learning space</router-link>.
              </p>
            </div>
            <router-link to="/services" class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] transition-colors">
              <span>View Curriculum</span>
              <ArrowRight class="w-3.5 h-3.5 text-[#00BDE0] group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>

          <!-- Pillar 2: CPR-Certified, Loving Care -->
          <div class="group bg-white hover:bg-[#ECF5FB] p-7 rounded-3xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 h-full">
            <div class="flex flex-col flex-1">
              <div class="flex items-center justify-between mb-5">
                <div class="w-14 h-14 rounded-2xl bg-[#CCF2F9] group-hover:bg-[#CCF2F9]/80 border border-[#00BDE0]/30 flex items-center justify-center transition-colors">
                  <ShieldCheck class="w-7 h-7 text-[#00BDE0]" />
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#CCF2F9] text-[#0A3366] border border-[#00BDE0]/30">
                  Safety First
                </span>
              </div>
              <h3 class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition-colors min-h-[56px] flex items-center">
                CPR-Certified, Loving Care
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] mt-2.5 leading-relaxed flex-1">
                Licensed <router-link to="/about" class="font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">CDA Certified provider</router-link> thoroughly certified in <router-link to="/citations#aap-safe-sleep" class="text-[#00BDE0] hover:underline font-medium">Pediatric CPR, AED, and First Aid</router-link>. Calm supervision and individualized loving attention backed by proven <router-link to="/about" class="font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">family childcare experience</router-link>.
              </p>
            </div>
            <router-link to="/about" class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] transition-colors">
              <span>Safety Credentials</span>
              <ArrowRight class="w-3.5 h-3.5 text-[#00BDE0] group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>

          <!-- Pillar 3: Active CACFP / WIC Food Program & Meals -->
          <div class="group bg-white hover:bg-[#ECF5FB] p-7 rounded-3xl border border-amber-100 hover:border-amber-300 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 h-full">
            <div class="flex flex-col flex-1">
              <div class="flex items-center justify-between mb-5">
                <div class="w-14 h-14 rounded-2xl bg-amber-50 group-hover:bg-amber-100 border border-amber-200 flex items-center justify-center transition-colors">
                  <Apple class="w-7 h-7 text-amber-600" />
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  Active CACFP / WIC
                </span>
              </div>
              <h3 class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-amber-700 transition-colors min-h-[56px] flex items-center">
                Wholesome Food Program & Fresh Fruit
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] mt-2.5 leading-relaxed flex-1">
                Active participant in the <router-link to="/blog/cacfp-usda-food-program-benefits" class="font-semibold text-amber-700 hover:text-[#0A3366] transition-colors underline decoration-amber-400">USDA CACFP / WIC program</router-link> providing balanced hot lunches, wholesome breakfasts, and fresh daily fruit plates featured in our <router-link to="/services" class="text-[#00BDE0] hover:underline font-medium">childcare nutrition plans</router-link> at zero extra fee to parents.
              </p>
            </div>
            <router-link to="/services" class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0A3366] group-hover:text-amber-700 transition-colors">
              <span>View CACFP Nutrition</span>
              <ArrowRight class="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>

          <!-- Pillar 4: Outdoor Play & Story Time -->
          <div class="group bg-white hover:bg-[#ECF5FB] p-7 rounded-3xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 h-full">
            <div class="flex flex-col flex-1">
              <div class="flex items-center justify-between mb-5">
                <div class="w-14 h-14 rounded-2xl bg-emerald-50 group-hover:bg-emerald-100/60 border border-emerald-200 flex items-center justify-center transition-colors">
                  <Trees class="w-7 h-7 text-emerald-600" />
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Outdoor Play
                </span>
              </div>
              <h3 class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-emerald-700 transition-colors min-h-[56px] flex items-center">
                Outdoor Play & Story Time
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] mt-2.5 leading-relaxed flex-1">
                Safe, fenced outdoor play yard with basketball and balloon games, <router-link to="/blog/outdoor-nature-play-gross-motor-skills" class="text-emerald-700 hover:text-[#0A3366] transition-colors underline decoration-emerald-400 font-medium">neighborhood nature walks</router-link>, and cozy circle story sessions as part of our <router-link to="/services" class="text-[#00BDE0] hover:underline font-medium">daily gross motor routine</router-link>.
              </p>
            </div>
            <router-link to="/services" class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0A3366] group-hover:text-emerald-700 transition-colors">
              <span>Outdoor & Stories</span>
              <ArrowRight class="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>

        </div>

      </div>
    </section>

    <!-- What We Offer & Why Families Choose Us (Directly from the Official Flyer) -->
    <section class="py-16 sm:py-20 bg-gradient-to-b from-[#FCFDFF] via-[#ECF5FB] to-white border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        <div class="text-center max-w-3xl mx-auto">
          <span class="text-xs font-bold text-[#0A3366] bg-[#CCF2F9] border border-[#00BDE0]/30 px-3.5 py-1 rounded-full uppercase tracking-wider">
            Official Program Features
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-3 tracking-tight">
            Active CACFP WIC Food Program, Fresh Fruits & Infant Care
          </h2>
          <p class="text-[#566593] text-sm sm:text-base mt-2">
            Where little learners grow bright every day through play, structured routines, and loving home-based attention. Explore our full range of <router-link to="/services" class="font-semibold text-[#00BDE0] hover:underline">childcare services</router-link> and review our <router-link to="/citations" class="font-semibold text-[#0A3366] hover:text-[#00BDE0] transition-colors underline decoration-[#00BDE0]/30">licensed quality standards</router-link>.
          </p>
        </div>

        <!-- 8 Offerings Grid from Flyer -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-[#CCF2F9] text-[#0A3366] flex items-center justify-center mb-4">
              <Users class="w-6 h-6 text-[#00BDE0]" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Small Group Home-Based Care</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              Personalized attention in a safe, loving environment with low child-to-caregiver ratios at our <router-link to="/about" class="text-[#00BDE0] font-semibold hover:underline">Lorton home daycare</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <BookOpen class="w-6 h-6 text-amber-500" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Daily Learning Activities</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              Fun, educational activities, alphabet tracing, and number puzzles that build confidence, detailed in our <router-link to="/services" class="text-[#00BDE0] font-semibold hover:underline">preschool curriculum</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Apple class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Healthy Meals & Snacks Included</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              Active CACFP / WIC participant providing balanced hot lunches, breakfasts, and fresh fruit daily under our <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#00BDE0] font-semibold hover:underline">CACFP nutrition program</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-[#CCF2F9] text-[#00BDE0] flex items-center justify-center mb-4">
              <Heart class="w-6 h-6 text-[#00BDE0]" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">CPR & First Aid Certified</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              <router-link to="/about" class="text-[#00BDE0] font-semibold hover:underline">CDA Certified safety credentials</router-link> and <router-link to="/citations" class="text-[#00BDE0] font-semibold hover:underline">verified licensing</router-link> ensuring your child's wellness, health, and comfort come first.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-sky-50 text-[#00BDE0] flex items-center justify-center mb-4">
              <Baby class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Potty Training Assistance</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              Patient, encouraging, and consistent potty training support outlined in our <router-link to="/blog/gentle-potty-training-strategies-daycare" class="text-[#00BDE0] font-semibold hover:underline">gentle potty training guide</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Clock class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Structured Daily Routine</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              A balanced schedule for early circle time learning, active indoor & outdoor play, meals, and rest shown in our <router-link to="/services" class="text-[#00BDE0] font-semibold hover:underline">daily timetable</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-4">
              <School class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Before & After School Care</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              Convenient care for busy families with homework tutoring and constructive leisure for <router-link to="/services" class="text-[#00BDE0] font-semibold hover:underline">school-age children (Ages 5–15)</router-link>.
            </p>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck class="w-6 h-6 text-emerald-600" />
            </div>
            <h3 class="font-bold text-base text-[#0A3366]">Safe, Nurturing Environment</h3>
            <p class="text-xs text-[#566593] mt-2 leading-relaxed">
              A true home away from home where every child thrives socially, emotionally, and cognitively—<router-link to="/appointment" class="text-[#00BDE0] font-semibold hover:underline">book a visit to see our space</router-link>.
            </p>
          </div>
        </div>

        <!-- Why Families Choose Us Banner & Checklist from Flyer -->
        <div class="bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#031B4E] rounded-3xl p-8 sm:p-12 text-white border-2 border-[#00BDE0]/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div class="space-y-4 max-w-xl text-center lg:text-left">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold text-[#0A3366] bg-brand-yellow">
              Why Families Choose Us
            </span>
            <h3 class="text-2xl sm:text-3xl font-bold font-heading text-white">
              The Gold Standard in Home-Based Childcare
            </h3>
            <p class="text-xs sm:text-sm text-gray-200 leading-relaxed">
              Located in Lorton, VA. Serving Northern Virginia families with full <router-link to="/citations" class="text-[#00BDE0] font-semibold hover:underline">Virginia state licensing</router-link>, military <router-link to="/blog/military-childcare-subsidies-mccyn-northern-va" class="text-[#00BDE0] font-semibold hover:underline">MCCYN fee assistance</router-link>, and certified <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-amber-300 font-semibold hover:underline">CACFP nutrition</router-link>.
            </p>
            <div class="pt-2 flex flex-wrap gap-4 justify-center lg:justify-start">
              <router-link 
                to="/appointment"
                class="px-6 py-3 rounded-full text-sm font-bold text-white bg-[#00BDE0] hover:bg-[#00A1BE] transition-all shadow-md shadow-[#00BDE0]/30 flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <Calendar class="w-4 h-4 text-white" />
                <span>Schedule a Free Tour</span>
              </router-link>
              <a 
                href="tel:+17036061557"
                class="px-6 py-3 rounded-full text-sm font-bold text-white border border-[#00BDE0]/50 hover:bg-[#00BDE0]/20 transition-colors flex items-center gap-2"
              >
                <Phone class="w-4 h-4 text-[#00BDE0]" />
                <span>Call (703) 606-1557</span>
              </a>
            </div>
          </div>

          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 w-full lg:max-w-md space-y-3">
            <h4 class="font-bold text-sm text-brand-yellow uppercase tracking-wider mb-2">Our Quality Guarantee:</h4>
            <div class="flex items-center gap-3 text-xs sm:text-sm">
              <Check class="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Experienced & Caring <router-link to="/about" class="text-white hover:text-amber-300 transition-colors underline decoration-white/40">CDA Certified Provider</router-link></span>
            </div>
            <div class="flex items-center gap-3 text-xs sm:text-sm">
              <Check class="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Clean, Safe, Sanitized & Secure Home (<router-link to="/appointment" class="text-white hover:text-amber-300 transition-colors underline decoration-white/40">Book In-Person Tour</router-link>)</span>
            </div>
            <div class="flex items-center gap-3 text-xs sm:text-sm">
              <Check class="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Fun, Purposeful & Engaging <router-link to="/services" class="text-white hover:text-amber-300 transition-colors underline decoration-white/40">Early Learning Curriculum</router-link></span>
            </div>
            <div class="flex items-center gap-3 text-xs sm:text-sm">
              <Check class="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Strong Daily Parent Communication & Photo Updates</span>
            </div>
            <div class="flex items-center gap-3 text-xs sm:text-sm">
              <Check class="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Affordable & Reliable (<router-link to="/contact" class="text-white hover:text-amber-300 transition-colors underline decoration-white/40">Subsidy & MCCYN Accepted</router-link>)</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Professional Real-Life Activities Showcase Gallery -->
    <section class="py-16 bg-[#F6FAFC] border-y border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        <div class="text-center max-w-2xl mx-auto">
          <span class="text-xs font-bold text-brand-cyan uppercase tracking-wider">Authentic Classroom Gallery</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-brand-navy mt-1">
            Real Activities & Learning in Action
          </h2>
          <p class="text-xs sm:text-sm text-brand-slate mt-2">
            Click on any photo below to inspect our real learning materials, sensory crafts, math desks, and play areas across our <router-link to="/services" class="text-[#00BDE0] font-semibold hover:underline">learning classrooms</router-link>, or <router-link to="/appointment" class="text-[#00BDE0] font-semibold hover:underline">book an in-person tour</router-link>.
          </p>
        </div>

        <!-- Interactive Showcase Gallery Component -->
        <ShowcaseGallery />

      </div>
    </section>

    <!-- Parent Reviews / Testimonials -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="text-xs font-bold text-brand-cyan tracking-wider uppercase">Parent Reviews</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-brand-navy mt-1">
            Loved by Families in Lorton, VA
          </h2>
          <p class="text-brand-slate text-xs sm:text-sm mt-2">
            Hear why local parents trust Sunny Skies Daycare with their most precious treasures.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-[#FCFDFF] p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-1 text-amber-400 mb-3">
                <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p class="text-xs sm:text-sm text-brand-slate italic leading-relaxed">
                "Finding Sunny Skies Daycare was the biggest blessing for our family. Our daughter has blossomed socially and loves reading Animal Alphabet Adventures. The provider is so loving, attentive, and CPR certified. Read more <router-link to="/about" class="text-[#00BDE0] hover:underline font-semibold not-italic">about our provider</router-link>."
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-gray-100 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-brand-cyan-light text-brand-navy font-bold flex items-center justify-center text-sm">
                SJ
              </div>
              <div>
                <div class="text-xs font-bold text-brand-navy">Sarah J.</div>
                <div class="text-[11px] text-gray-400">Mother of 2-year-old • Lorton, VA</div>
              </div>
            </div>
          </div>

          <div class="bg-[#FCFDFF] p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-1 text-amber-400 mb-3">
                <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p class="text-xs sm:text-sm text-brand-slate italic leading-relaxed">
                "The 6:00 AM hours are a lifesaver for my commute into DC. Plus, knowing my son gets <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#00BDE0] hover:underline font-semibold not-italic">active CACFP / WIC approved nutritious meals</router-link> and safe outdoor playtime gives me complete peace of mind while at work."
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-gray-100 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-brand-yellow-light text-brand-navy font-bold flex items-center justify-center text-sm">
                MR
              </div>
              <div>
                <div class="text-xs font-bold text-brand-navy">Marcus R.</div>
                <div class="text-[11px] text-gray-400">Father of 4-year-old • Lorton, VA</div>
              </div>
            </div>
          </div>

          <div class="bg-[#FCFDFF] p-7 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-1 text-amber-400 mb-3">
                <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p class="text-xs sm:text-sm text-brand-slate italic leading-relaxed">
                "A true home away from home. Clean, cheerful, organized, and genuinely caring. The CDA credentials show in how each activity is purposeful and fun. Review our <router-link to="/services" class="text-[#00BDE0] hover:underline font-semibold not-italic">programs for all ages</router-link>!"
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-gray-100 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#CCF2F9] text-[#0A3366] font-bold flex items-center justify-center text-sm">
                EL
              </div>
              <div>
                <div class="text-xs font-bold text-[#0A3366]">Elena L.</div>
                <div class="text-[11px] text-[#566593]">Parent of infant & 6-yr-old</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Latest Childcare Guides & Parenting Articles (New SEO & Internal Linking Hub) -->
    <section class="py-16 sm:py-20 bg-[#F6FAFC] border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <span class="text-xs font-bold text-[#00BDE0] uppercase tracking-wider">Expert Parenting & Early Learning</span>
            <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-1">
              Latest Childcare Guides & Parenting Tips
            </h2>
            <p class="text-xs sm:text-sm text-[#566593] mt-2 leading-relaxed">
              Explore evidence-based articles written by our <router-link to="/about" class="text-[#00BDE0] font-semibold hover:underline">CDA-certified educators</router-link> in Lorton, VA—covering <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#00BDE0] font-semibold hover:underline">CACFP nutrition</router-link>, early literacy, <router-link to="/blog/infant-milestones-first-year-guide" class="text-[#00BDE0] font-semibold hover:underline">toddler milestones</router-link>, and <router-link to="/services" class="text-[#00BDE0] font-semibold hover:underline">Pre-K readiness</router-link>.
            </p>
          </div>

          <router-link 
            to="/blog"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#ECF5FB] text-[#0A3366] font-bold text-xs sm:text-sm border-2 border-[#00BDE0]/40 hover:border-[#00BDE0] shadow-sm hover:shadow transition-all shrink-0 self-start md:self-auto group"
          >
            <span>Explore All 50 Guides</span>
            <ArrowRight class="w-4 h-4 text-[#00BDE0] group-hover:translate-x-1 transition-transform" />
          </router-link>
        </div>

        <!-- 5 Childcare Topic Pillars Directory Bar (High Authority SEO Clustered Links) -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
          <router-link to="/blog/safe-sleep-guidelines-infants-daycare" class="p-3.5 bg-white rounded-2xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-2xs hover:shadow-sm transition-all text-center group">
            <span class="text-xl block mb-1">🍼</span>
            <span class="text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] block truncate">Infant & Safe Sleep</span>
            <span class="text-[10px] text-[#566593] block mt-0.5">5 Expert Guides</span>
          </router-link>
          <router-link to="/blog/cacfp-usda-food-program-benefits" class="p-3.5 bg-white rounded-2xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-2xs hover:shadow-sm transition-all text-center group">
            <span class="text-xl block mb-1">🍎</span>
            <span class="text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] block truncate">CACFP Nutrition</span>
            <span class="text-[10px] text-[#566593] block mt-0.5">5 Healthy Guides</span>
          </router-link>
          <router-link to="/blog/kindergarten-readiness-skills-fairfax-county" class="p-3.5 bg-white rounded-2xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-2xs hover:shadow-sm transition-all text-center group">
            <span class="text-xl block mb-1">🎨</span>
            <span class="text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] block truncate">Pre-K & Phonics</span>
            <span class="text-[10px] text-[#566593] block mt-0.5">7 Learning Guides</span>
          </router-link>
          <router-link to="/blog/cda-credential-vs-unlicensed-daycare-what-parents-must-know" class="p-3.5 bg-white rounded-2xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-2xs hover:shadow-sm transition-all text-center group">
            <span class="text-xl block mb-1">🛡️</span>
            <span class="text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] block truncate">Licensing & Subsidies</span>
            <span class="text-[10px] text-[#566593] block mt-0.5">8 Policy Guides</span>
          </router-link>
          <router-link to="/blog/gentle-potty-training-strategies-daycare" class="p-3.5 bg-white rounded-2xl border border-gray-100 hover:border-[#00BDE0]/40 shadow-2xs hover:shadow-sm transition-all text-center group col-span-2 sm:col-span-1">
            <span class="text-xl block mb-1">🏡</span>
            <span class="text-xs font-bold text-[#0A3366] group-hover:text-[#00BDE0] block truncate">Routines & Care</span>
            <span class="text-[10px] text-[#566593] block mt-0.5">10 Care Guides</span>
          </router-link>
        </div>

        <!-- 3-Column Responsive Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article 
            v-for="post in featuredBlogs" 
            :key="post.id"
            class="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 group"
          >
            <div>
              <router-link :to="`/blog/${post.slug}`" class="block relative aspect-video overflow-hidden bg-gray-100">
                <img 
                  :src="post.image" 
                  :alt="post.title"
                  :title="post.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span class="absolute top-3 left-3 bg-[#0A3366]/90 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  {{ post.category }}
                </span>
              </router-link>

              <div class="p-6">
                <div class="flex items-center gap-3 text-xs text-[#566593] mb-3">
                  <span>{{ post.date }}</span>
                  <span>•</span>
                  <span>{{ post.readTime }}</span>
                </div>

                <h3 class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition-colors leading-snug line-clamp-2 mb-3">
                  <router-link :to="`/blog/${post.slug}`">
                    {{ post.title }}
                  </router-link>
                </h3>

                <p class="text-xs sm:text-sm text-[#566593] leading-relaxed line-clamp-3">
                  {{ post.excerpt }}
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 pt-2 border-t border-gray-50 flex items-center justify-between">
              <span class="text-xs text-[#0A3366] font-semibold">{{ post.author }}</span>
              <router-link 
                :to="`/blog/${post.slug}`" 
                class="text-xs font-bold text-[#00BDE0] group-hover:text-[#0A3366] flex items-center gap-1 transition-colors"
                :title="'Read childcare guide: ' + post.title"
                :aria-label="'Read guide: ' + post.title"
              >
                <span>Read Childcare Guide</span>
                <ArrowRight class="w-3.5 h-3.5 text-[#00BDE0]" />
              </router-link>
            </div>
          </article>
        </div>

      </div>
    </section>

    <!-- Verified Childcare Searches & Specialized Programs in Lorton VA -->
    <TopSeoKeywords />

    <!-- Evidence-Based Citations & Accreditations Showcase (Google AdSense E-E-A-T & Authority) -->
    <CitationsAccreditationSection />

    <!-- Bottom Booking CTA Banner (Midnight Dark Navy #031B4E & Sky Cyan #00BDE0) -->
    <section class="py-16 sm:py-20 bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#031B4E] text-white relative shadow-2xl border-t border-[#0A3366] overflow-hidden">
      <div class="absolute -right-10 -bottom-10 w-96 h-96 bg-[#00BDE0]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6 relative z-10">
        <div class="inline-flex items-center gap-2 bg-[#00BDE0]/20 border border-[#00BDE0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#00BDE0]">
          <Sparkles class="w-3.5 h-3.5 text-amber-300" />
          <span>Newborn to 15 Years • Active CACFP / WIC Program • 6:00 AM – 6:00 PM</span>
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
          Ready to Give Your Child a Sunny, Caring Future?
        </h2>
        <p class="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto font-normal">
          We invite you and your child to visit our warm home daycare in Lorton, VA. Meet our <router-link to="/about" class="text-[#00BDE0] font-bold hover:underline">CDA Certified provider</router-link>, explore our <router-link to="/services" class="text-[#00BDE0] font-bold hover:underline">daycare programs</router-link>, or <router-link to="/contact" class="text-[#00BDE0] font-bold hover:underline">contact us</router-link> to experience our welcoming environment firsthand.
        </p>

        <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
          <router-link 
            to="/appointment"
            class="px-8 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#00BDE0] hover:bg-[#00A1BE] shadow-xl shadow-[#00BDE0]/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            <Calendar class="w-4 h-4 text-white" />
            <span>Book Your Free Tour Now</span>
          </router-link>

          <a 
            href="tel:+17036061557"
            class="px-8 py-4 rounded-full text-sm sm:text-base font-extrabold text-[#031B4E] bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-400/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2.5"
          >
            <Phone class="w-4 h-4 text-[#031B4E] animate-pulse" />
            <span>Call for Immediate Spot: (703) 606-1557</span>
          </a>
        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, defineAsyncComponent } from 'vue'
import { 
  Clock, 
  Users, 
  ArrowRight, 
  Phone, 
  Sparkles, 
  Palette, 
  ShieldCheck, 
  Apple, 
  Trees, 
  Calendar, 
  Utensils, 
  Award, 
  MapPin, 
  Sun, 
  Star,
  Heart,
  Home,
  BookOpen,
  Baby,
  School,
  Check,
  Mail,
  MessageSquare
} from 'lucide-vue-next'
import IconWhatsApp from '../components/icons/IconWhatsApp.vue'
import SocialIcons from '../components/SocialIcons.vue'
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

const activeHeroTab = ref('flyer')

// Hero Quick Message Form State (Desktop & Mobile)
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

const todayStr = new Date().toISOString().split('T')[0]
const minDate = ref(todayStr)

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
    (snapshot.message ? `Message: ${snapshot.message}\n` : '') +
    (snapshot.program ? `Program: ${snapshot.program}\n` : '')

  const waText = `*Sunny Skies Daycare Parent Message*\n\n` +
    `👤 *Parent Name:* ${snapshot.parentName}\n` +
    `📞 *Phone:* ${snapshot.phone}\n` +
    `👶 *Child's Age:* ${snapshot.childDetails}\n` +
    (snapshot.message ? `💬 *Message:* ${snapshot.message}\n` : '')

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
