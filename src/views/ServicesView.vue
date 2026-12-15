<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] mx-auto lg:mx-0">
              <Sparkles class="w-3.5 h-3.5 text-[#D97706]" />
              <span>Ages Newborn – 15 Years · Lorton, VA</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
              Childcare Programs Designed for Every Stage of Growth
            </h1>
            <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Individualized attention, <router-link to="/about" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">CDA-certified early learning</router-link>, complimentary <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">USDA CACFP nutritious meals</router-link>, homework support, and daily outdoor play in a calm, screen-free home.
            </p>
            <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'services_hero' })"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all"
              >
                <Phone class="w-4 h-4 text-amber-300" />
                <span>Check Openings: (703) 606-1557</span>
              </a>
              <router-link
                to="/appointment"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors"
              >
                <Calendar class="w-4 h-4 text-[#0E7490]" />
                <span>Book a Free Tour</span>
              </router-link>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="bg-white rounded-3xl p-3 shadow-card border border-[#E8E2D6]">
              <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4EFE6]">
                <img src="/images/gallery/preschool-math-table.jpg" alt="Early learning activities at Sunny Skies Daycare" class="w-full h-full object-cover" />
              </div>
              <div class="pt-3 pb-1 px-2 flex items-center justify-between text-xs">
                <span class="font-semibold text-[#122B4A]">Mon – Fri · 6:00 AM – 6:00 PM</span>
                <span class="text-[#15803D] font-semibold">Subsidies &amp; MCCYN Accepted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-20">

      <!-- Detailed Programs List -->
      <div class="space-y-10">

        <!-- 1. Infant & Newborn Care -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 order-2 lg:order-1">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/sensory-crafts-highchairs.jpg" alt="Infant and Toddler Highchair Care" title="Infant and Toddler Highchair Care in Lorton VA" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <div class="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#E6F4F7] text-[#0E7490] px-3 py-1 rounded-full text-xs font-semibold">
                <Baby class="w-3.5 h-3.5" />
                <span>Newborn to 12 Months</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Tender Infant &amp; Newborn Care
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                For our youngest little ones, we provide a calm, sanitized nursery space with constant cuddles, personalized feeding, bottle warming, and nap routines following <router-link to="/citations#aap-safe-sleep" class="text-[#0E7490] font-semibold hover:underline">AAP safe sleep standards</router-link>. Learn more in our <router-link to="/blog/infant-milestones-first-year-guide" class="text-[#0E7490] font-semibold hover:underline">first-year infant milestones guide</router-link>.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Individualized sleep &amp; feeding log</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Tummy time &amp; motor strength</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Sensory visual &amp; tactile tracking</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Strict diapering &amp; hygiene protocols</span></div>
              </div>
              <div class="pt-4 border-t border-[#F4EFE6] flex flex-wrap items-center gap-2 text-xs">
                <span class="font-semibold text-[#64748B] uppercase tracking-wider text-[10px]">Helpful Guides:</span>
                <router-link to="/blog/safe-sleep-guidelines-infants-daycare" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Safe Sleep Standards</router-link>
                <router-link to="/blog/infant-milestones-first-year-guide" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Infant Milestones</router-link>
                <router-link to="/blog/infant-sleep-regression-solutions-consistent-daycare-naps" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Sleep Regressions</router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. Toddler Discovery -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#FEF7E6] text-[#B45309] px-3 py-1 rounded-full text-xs font-semibold">
                <Sparkles class="w-3.5 h-3.5" />
                <span>Ages 1 – 3 Years</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Toddler Discovery, Puzzles &amp; Sensory Play
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                Toddlers learn by doing. Through shape-sorting tangrams, building blocks, finger painting, and sensory crafts in a <router-link to="/blog/benefits-of-screen-free-daycare-environment" class="text-[#0E7490] font-semibold hover:underline">screen-free environment</router-link>, children build fine motor skills and early language confidence alongside our <router-link to="/blog/gentle-potty-training-strategies-daycare" class="text-[#0E7490] font-semibold hover:underline">gentle potty-training routine</router-link>.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#D97706] shrink-0" /> <span>Tangram shape puzzles &amp; blocks</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#D97706] shrink-0" /> <span>Sensory arts &amp; petal crafts</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#D97706] shrink-0" /> <span>Language expansion &amp; speech</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#D97706] shrink-0" /> <span>Gentle potty-training support</span></div>
              </div>
              <div class="pt-4 border-t border-[#F4EFE6] flex flex-wrap items-center gap-2 text-xs">
                <span class="font-semibold text-[#64748B] uppercase tracking-wider text-[10px]">Helpful Guides:</span>
                <router-link to="/blog/gentle-potty-training-strategies-daycare" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Gentle Potty Training</router-link>
                <router-link to="/blog/sensory-play-fine-motor-development" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Sensory Motor Play</router-link>
                <router-link to="/blog/speech-milestones-toddler-language-boost" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Toddler Speech</router-link>
              </div>
            </div>
            <div class="lg:col-span-5">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/shape-puzzle.jpg" alt="Toddler shape puzzles and fine motor play" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Preschool & Early Literacy -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 order-2 lg:order-1">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/wall-chart-learning.jpg" alt="Interactive alphabet and calendar chart learning" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <div class="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#E6F4F7] text-[#0E7490] px-3 py-1 rounded-full text-xs font-semibold">
                <BookOpen class="w-3.5 h-3.5" />
                <span>Ages 3 – 5 Years</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Preschool &amp; Kindergarten Readiness
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                Our CDA-certified curriculum introduces phonics, handwriting, early math, weather observation, and calendar time so children enter Fairfax County kindergarten confident and prepared. Read our <router-link to="/blog/kindergarten-readiness-skills-fairfax-county" class="text-[#0E7490] font-semibold hover:underline">kindergarten readiness guide</router-link>.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Animal Alphabet phonics</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Counting (1 to 100) &amp; tracing</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Daily weather &amp; calendar circle</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Scissor skills &amp; creative arts</span></div>
              </div>
              <div class="pt-4 border-t border-[#F4EFE6] flex flex-wrap items-center gap-2 text-xs">
                <span class="font-semibold text-[#64748B] uppercase tracking-wider text-[10px]">Helpful Guides:</span>
                <router-link to="/blog/kindergarten-readiness-skills-fairfax-county" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Fairfax Pre-K Readiness</router-link>
                <router-link to="/blog/animal-alphabet-phonics-early-reading" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Phonics &amp; Reading</router-link>
                <router-link to="/blog/handwriting-readiness-pencil-grip-exercises" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Pencil Grip Exercises</router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Before & After-School Care -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#F4EFE6] text-[#122B4A] px-3 py-1 rounded-full text-xs font-semibold">
                <School class="w-3.5 h-3.5 text-[#0E7490]" />
                <span>Ages 5 – 15 Years</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Before &amp; After-School Care &amp; Homework Club
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                A safe, structured haven for school-age children up to 15 years with quiet study tables, dedicated homework assistance, wholesome afternoon snacks, classic board games, and outdoor sports. <router-link to="/contact" class="text-[#0E7490] font-semibold hover:underline">Contact us for slot availability</router-link>.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#0E7490] shrink-0" /> <span>Dedicated homework help &amp; reading</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#0E7490] shrink-0" /> <span>Chess, UNO &amp; constructive games</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Nutritious CACFP after-school snacks</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#0E7490] shrink-0" /> <span>Extended hours (6:00 AM – 6:00 PM)</span></div>
              </div>
              <div class="pt-4 border-t border-[#F4EFE6] flex flex-wrap items-center gap-2 text-xs">
                <span class="font-semibold text-[#64748B] uppercase tracking-wider text-[10px]">Helpful Guides:</span>
                <router-link to="/blog/homework-club-benefits-for-working-parents-school-age-care" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">Homework Club Benefits</router-link>
                <router-link to="/blog/extended-hours-care-supporting-commuters" class="text-[#0E7490] font-medium hover:underline bg-[#FAF8F4] border border-[#E8E2D6] px-3 py-1 rounded-full">6 AM – 6 PM Hours</router-link>
              </div>
            </div>
            <div class="lg:col-span-5">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/afterschool-group-learning.jpg" alt="After-school study table and homework help" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>

        <!-- 5. Nutritious Meals -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 order-2 lg:order-1">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/healthy-snack-fruit-art.jpg" alt="Fresh fruits and USDA CACFP nutritious daycare meals" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <div class="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#EEF7F1] text-[#15803D] px-3 py-1 rounded-full text-xs font-semibold">
                <Utensils class="w-3.5 h-3.5" />
                <span>Complimentary USDA CACFP / WIC Meals</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Healthy Homemade Meals &amp; Fresh Daily Fruits
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                As an active participant in the <router-link to="/blog/cacfp-usda-food-program-benefits" class="text-[#0E7490] font-semibold hover:underline">USDA CACFP / WIC food program</router-link>, we serve balanced breakfasts, warm lunches, fresh seasonal fruits, whole milk, and afternoon snacks every day at <strong>zero extra cost</strong> to parents.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>USDA CACFP / WIC compliant</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Breakfast, hot lunch &amp; snack included</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Fresh daily fruits &amp; veggies</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>100% peanut-safe / allergy conscious</span></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 6. Outdoor Play Yard -->
        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 space-y-4">
              <div class="inline-flex items-center gap-1.5 bg-[#EEF7F1] text-[#15803D] px-3 py-1 rounded-full text-xs font-semibold">
                <Trees class="w-3.5 h-3.5" />
                <span>Fresh Air &amp; Gross Motor Fun</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
                Fenced Outdoor Play Yard &amp; Nature Walks
              </h2>
              <p class="text-sm sm:text-base text-[#4B5B73] leading-relaxed">
                Weather permitting, children enjoy daily outdoor playtime in our private fenced yard and quiet Lorton residential walks—developing healthy active habits under constant CPR-certified supervision.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#122B4A] font-medium">
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Private fenced backyard play space</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Basketball hoops &amp; active games</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>Quiet Lorton residential neighborhood</span></div>
                <div class="flex items-center gap-2"><Check class="w-4 h-4 text-[#15803D] shrink-0" /> <span>100% screen-free active exploration</span></div>
              </div>
            </div>
            <div class="lg:col-span-5">
              <div class="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F4EFE6] border border-[#E8E2D6]">
                <img src="/images/gallery/outdoor-play-yard.jpg" alt="Sunny outdoor fenced play yard in Lorton" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive Program & Ratio Estimator -->
      <ProgramEstimator />

      <!-- Daily Routine Schedule Table -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-6">
        <div>
          <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Predictable, Loving Rhythm</span>
          <h3 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1">
            Our Typical Daily Schedule (6:00 AM – 6:00 PM)
          </h3>
          <p class="text-sm text-[#4B5B73] mt-1">
            Children thrive when they know what to expect. Below is our balanced rhythm of learning, meals, outdoor play, and restful naps.
          </p>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-[#E8E2D6]">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr class="bg-[#F4EFE6] border-b border-[#E8E2D6] text-[#122B4A]">
                <th class="p-4 font-semibold">Time Slot</th>
                <th class="p-4 font-semibold">Activity / Routine</th>
                <th class="p-4 font-semibold hidden sm:table-cell">Development Focus</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#F4EFE6]">
              <tr><td class="p-4 font-semibold text-[#0E7490]">6:00 AM – 8:00 AM</td><td class="p-4 text-[#122B4A]">Early Drop-off, Calm Welcome &amp; Free Play</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Gentle transition from home</td></tr>
              <tr class="bg-[#FAF8F4]/70"><td class="p-4 font-semibold text-[#122B4A]">8:00 AM – 8:45 AM</td><td class="p-4 text-[#122B4A]">Fresh CACFP Breakfast &amp; Fruits</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Nutrition &amp; table manners</td></tr>
              <tr><td class="p-4 font-semibold text-[#122B4A]">8:45 AM – 9:30 AM</td><td class="p-4 text-[#122B4A]">Morning Circle, Calendar, Weather &amp; Songs</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Social bonding &amp; rhythm</td></tr>
              <tr class="bg-[#FAF8F4]/70"><td class="p-4 font-semibold text-[#122B4A]">9:30 AM – 10:45 AM</td><td class="p-4 text-[#122B4A]">Phonics, 1-2-3 Counting &amp; Shape Puzzles</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Early literacy &amp; Pre-K focus</td></tr>
              <tr><td class="p-4 font-semibold text-[#122B4A]">10:45 AM – 11:45 AM</td><td class="p-4 text-[#122B4A]">Outdoor Play Yard &amp; Gross Motor Games</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Fresh air &amp; physical health</td></tr>
              <tr class="bg-[#FAF8F4]/70"><td class="p-4 font-semibold text-[#122B4A]">11:45 AM – 12:30 PM</td><td class="p-4 text-[#122B4A]">Warm Nutritious CACFP Lunch &amp; Handwashing</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Family-style meal &amp; hygiene</td></tr>
              <tr><td class="p-4 font-semibold text-[#122B4A]">12:30 PM – 2:30 PM</td><td class="p-4 text-[#122B4A]">Naptime &amp; Quiet Restful Reading</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Rejuvenating rest for brain growth</td></tr>
              <tr class="bg-[#FAF8F4]/70"><td class="p-4 font-semibold text-[#122B4A]">2:30 PM – 3:30 PM</td><td class="p-4 text-[#122B4A]">Afternoon Snack &amp; After-School Homework Club</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Quiet tutoring &amp; snack recharge</td></tr>
              <tr><td class="p-4 font-semibold text-[#122B4A]">3:30 PM – 4:45 PM</td><td class="p-4 text-[#122B4A]">Creative Arts, Painting &amp; Sensory Crafts</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Imagination &amp; fine motor skills</td></tr>
              <tr class="bg-[#FAF8F4]/70"><td class="p-4 font-semibold text-[#0E7490]">4:45 PM – 6:00 PM</td><td class="p-4 text-[#122B4A] font-medium">Story Time, Daily Updates &amp; Parent Pick-up</td><td class="p-4 text-[#64748B] hidden sm:table-cell">Calm wind-down &amp; parent debrief</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Weekly CACFP Nutrition Planner -->
      <WeeklyMenuExplorer />

      <!-- Quick Conversion CTA -->
      <div class="text-center bg-[#F4EFE6] p-8 sm:p-12 rounded-3xl border border-[#E2D9C8] max-w-4xl mx-auto space-y-4">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#0E7490]">Personal Guidance</span>
        <h3 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A]">
          Not Sure Which Program Fits Your Family Best?
        </h3>
        <p class="text-sm sm:text-base text-[#4B5B73] max-w-xl mx-auto">
          Call our CDA-certified provider directly to ask about current openings, tuition, subsidies, or schedule a private tour.
        </p>
        <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+17036061557"
            @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'services_bottom_cta' })"
            class="px-7 py-3.5 rounded-full font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all flex items-center gap-2 text-sm"
          >
            <Phone class="w-4 h-4 text-amber-300" />
            <span>Call (703) 606-1557</span>
          </a>
          <router-link
            to="/appointment"
            class="px-7 py-3.5 rounded-full font-semibold text-[#122B4A] bg-white hover:bg-[#FAF8F4] border border-[#D8D0C1] transition-colors flex items-center gap-2 text-sm"
          >
            <Calendar class="w-4 h-4 text-[#0E7490]" />
            <span>Book a Free Tour</span>
          </router-link>
        </div>
      </div>

    </div>

    <TopSeoKeywords />
  </div>
</template>

<script setup>
import { Check, Sparkles, Calendar, Phone, Baby, BookOpen, School, Utensils, Trees } from 'lucide-vue-next'
import ProgramEstimator from '../components/ProgramEstimator.vue'
import WeeklyMenuExplorer from '../components/WeeklyMenuExplorer.vue'
import TopSeoKeywords from '../components/TopSeoKeywords.vue'
import { trackLeadEvent } from '../utils/leadSubmit.js'
</script>
