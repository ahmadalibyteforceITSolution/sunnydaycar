<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="max-w-3xl space-y-4 text-center lg:text-left mx-auto lg:mx-0">
          <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] mx-auto lg:mx-0">
            <Calendar class="w-3.5 h-3.5 text-[#D97706]" />
            <span>Private In-Person Visit · Lorton, VA</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
            Book a Free Daycare Tour
          </h1>
          <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed">
            Come see our sanitized learning rooms, meet our CDA-certified provider face-to-face, and ask every question you have about your child's daily routine, meals, and tuition.
          </p>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

        <!-- Booking Form Column -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8E2D6] shadow-card">
            <div class="mb-7">
              <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Fast &amp; Personal</span>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1">
                Schedule Your In-Person Visit
              </h2>
              <p class="text-sm text-[#4B5B73] mt-1">
                Pick a convenient day and time. Our director will confirm your private tour promptly.
              </p>
            </div>

            <form @submit.prevent="submitAppointment" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    v-model="form.parentName"
                    placeholder="e.g. Sarah Johnson"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    v-model="form.phone"
                    placeholder="e.g. (703) 555-0123"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Email Address <span class="text-[#64748B] font-normal">(optional)</span></label>
                  <input
                    type="email"
                    v-model="form.email"
                    placeholder="e.g. sarah@example.com"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Child's Age &amp; Name *</label>
                  <input
                    type="text"
                    required
                    v-model="form.childDetails"
                    placeholder="e.g. Emma (2 years old)"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Program of Interest <span class="text-[#64748B] font-normal">(optional)</span></label>
                <select
                  v-model="form.program"
                  class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                >
                  <option value="">Select an age program (Optional)</option>
                  <option value="Infant / Newborn (0-12 Months)">Infant / Newborn Care (0 - 12 Months)</option>
                  <option value="Toddler Discovery (1-3 Years)">Toddler Discovery &amp; Sensory Play (1 - 3 Years)</option>
                  <option value="Preschool / Pre-K Readiness (3-5 Years)">Preschool &amp; Kindergarten Readiness (3 - 5 Years)</option>
                  <option value="Before & After-School (5-15 Years)">School-Age Care &amp; Homework Club (5 - 15 Years)</option>
                  <option value="Flexible / Part-Time Care">Flexible / Part-Time Schedule</option>
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Preferred Tour Date <span class="text-[#64748B] font-normal">(optional)</span></label>
                  <input
                    type="date"
                    v-model="form.preferredDate"
                    :min="minDate"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Preferred Time Slot <span class="text-[#64748B] font-normal">(optional)</span></label>
                  <select
                    v-model="form.preferredTime"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  >
                    <option value="">Any convenient time (6:00 AM – 6:00 PM)</option>
                    <option value="6:30 AM - Early Morning Drop-in">6:30 AM – Early Morning</option>
                    <option value="9:30 AM - Circle Time Observation">9:30 AM – Circle Time Observation</option>
                    <option value="11:30 AM - Lunch & CACFP Meal Routine">11:30 AM – Lunch &amp; CACFP Routine</option>
                    <option value="3:30 PM - Afternoon Activity Session">3:30 PM – Afternoon Activities</option>
                    <option value="5:30 PM - Evening Tour">5:30 PM – After Work Tour</option>
                    <option value="Weekend by Appointment">Weekend Tour (By Appointment)</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Questions or Notes (Optional)</label>
                <textarea
                  rows="3"
                  v-model="form.notes"
                  placeholder="Share dietary preferences, allergies, subsidy / MCCYN questions, or desired start date..."
                  class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                ></textarea>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] disabled:opacity-60 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{{ isSubmitting ? 'Sending Tour Request...' : 'Request My Free Tour' }}</span>
                <ArrowRight v-if="!isSubmitting" class="w-4 h-4 text-amber-300" />
              </button>
            </form>
          </div>
        </div>

        <!-- Direct Call & What to Expect Column -->
        <div class="lg:col-span-5 space-y-6">
          <div class="bg-[#122B4A] text-white rounded-3xl p-8 shadow-lg space-y-4">
            <span class="text-xs font-semibold text-amber-300 uppercase tracking-wider">Prefer to Call Right Now?</span>
            <h3 class="text-2xl font-bold font-heading">
              Call Direct for Same-Week Tour Availability
            </h3>
            <p class="text-sm text-slate-300 leading-relaxed">
              Speak directly with our CDA-certified provider to check immediate openings for your child's age group or arrange a visit today.
            </p>
            <div class="pt-1">
              <a
                href="tel:+17036061557"
                @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'appointment_sidebar' })"
                class="inline-flex items-center gap-2.5 bg-white hover:bg-[#FAF8F4] text-[#122B4A] px-6 py-3.5 rounded-full font-semibold text-sm transition-colors shadow-md"
              >
                <Phone class="w-4 h-4 text-[#0E7490]" />
                <span>Call +1 (703) 606-1557</span>
              </a>
            </div>
            <div class="pt-2 text-xs text-slate-300 flex flex-wrap items-center gap-3">
              <span class="inline-flex items-center gap-1"><MapPin class="w-3.5 h-3.5 text-amber-300" /> Lorton, VA 22079</span>
              <span class="inline-flex items-center gap-1"><Clock class="w-3.5 h-3.5 text-amber-300" /> 6:00 AM – 6:00 PM</span>
            </div>
          </div>

          <div class="bg-white rounded-3xl p-8 border border-[#E8E2D6] shadow-soft space-y-4">
            <h3 class="text-lg font-bold font-heading text-[#122B4A]">What to Expect on Your Tour</h3>
            <ul class="space-y-3 text-sm text-[#4B5B73]">
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                <span><strong class="text-[#122B4A]">Meet Our CDA Provider:</strong> Discuss your child's needs, feeding, naps, and gentle care philosophy.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                <span><strong class="text-[#122B4A]">Explore Our Rooms:</strong> See our nursery, alphabet wall, sensory tables, and sanitized toys.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                <span><strong class="text-[#122B4A]">Walk the Fenced Yard:</strong> Inspect our private outdoor play space.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-[#F4EFE6] text-[#122B4A] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
                <span><strong class="text-[#122B4A]">Review Menus &amp; Tuition:</strong> See our USDA CACFP meals, subsidy options, and enrollment packet.</span>
              </li>
            </ul>
          </div>

          <div class="rounded-3xl overflow-hidden shadow-soft border border-[#E8E2D6] bg-white">
            <img src="/images/gallery/classroom-playroom.jpg" alt="Sunny Skies Daycare Learning Room" class="w-full h-52 object-cover" />
            <div class="p-4 text-xs font-semibold text-[#122B4A] flex items-center justify-between">
              <span>Sunny Skies Daycare Learning Room</span>
              <span class="text-[#0E7490]">Lorton, VA</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Parent Tour Preparation & Enrollment Overview -->
      <div class="mt-14 bg-white rounded-3xl p-8 sm:p-10 border border-[#E8E2D6] shadow-soft space-y-6">
        <div class="max-w-3xl space-y-2">
          <span class="tecture-tag tecture-tag-line">Tour Preparation Guide</span>
          <h2 class="text-2xl sm:text-3xl font-display font-normal text-[#122B4A]">
            What to Expect When Visiting Our Lorton Home Daycare
          </h2>
          <p class="text-sm text-[#4B5B73] leading-relaxed">
            Every private tour at Sunny Skies Daycare Center is relaxed, unhurried, and tailored to your child's age group. Whether you are preparing for your first infant drop-off, transitioning a curious toddler into screen-free discovery, or looking for dependable before- and after-school care near I-95 and Fort Belvoir, visiting in person gives you complete confidence in your childcare choice.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-[#4B5B73]">
          <div class="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-2">
            <h3 class="text-base font-display font-normal text-[#122B4A]">Licensing &amp; Safety Walkthrough</h3>
            <p class="text-xs leading-relaxed">
              Inspect our Virginia family day home license, CDA credentials, Pediatric CPR &amp; First Aid certifications, AAP-compliant infant safe-sleep cribs, and sanitized daily play zones.
            </p>
          </div>
          <div class="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-2">
            <h3 class="text-base font-display font-normal text-[#122B4A]">Curriculum &amp; CACFP Menus</h3>
            <p class="text-xs leading-relaxed">
              Review our screen-free daily schedule, phonics and tangram math stations, fenced backyard play area, and complimentary USDA CACFP weekly breakfast, warm lunch, and fruit snack menus.
            </p>
          </div>
          <div class="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-2">
            <h3 class="text-base font-display font-normal text-[#122B4A]">Subsidies &amp; Military MCCYN</h3>
            <p class="text-xs leading-relaxed">
              Bring any questions about private-pay tuition, Fairfax County Virginia Child Care Subsidy vouchers, or Military Child Care in Your Neighborhood (MCCYN) fee assistance for Fort Belvoir families.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Booking Confirmation Modal -->
    <div v-if="isSubmitted" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-white rounded-3xl max-w-lg w-full p-8 text-center shadow-2xl border border-[#E8E2D6] space-y-5">
        <div class="w-14 h-14 rounded-full bg-[#EEF7F1] text-[#15803D] flex items-center justify-center mx-auto">
          <Check class="w-7 h-7" />
        </div>
        <h3 class="text-2xl font-bold font-heading text-[#122B4A]">
          {{ deliveryOk ? 'Tour Request Received!' : 'One Quick Tap to Confirm!' }}
        </h3>
        <p v-if="deliveryOk" class="text-sm text-[#4B5B73] leading-relaxed">
          Thank you, <strong class="text-[#122B4A]">{{ submittedInfo?.parentName }}</strong>! We received your tour request for <strong class="text-[#122B4A]">{{ submittedInfo?.childDetails }}</strong><span v-if="submittedInfo?.preferredDate"> on <strong>{{ submittedInfo?.preferredDate }}</strong></span>. Our provider will reach out shortly at <strong>{{ submittedInfo?.phone }}</strong>.
        </p>
        <p v-else class="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
          Our email relay is temporarily busy — tap <strong>Send via Text (SMS)</strong> or <strong>Open in Gmail</strong> below so our director receives your tour request right away!
        </p>

        <div class="pt-2 space-y-2.5 max-w-md mx-auto">
          <template v-if="!deliveryOk">
            <a :href="smsUrl" @click="trackLeadEvent('contact_click', { channel: 'sms', location: 'appointment_confirm' })" class="w-full py-3 px-6 rounded-full font-semibold text-sm text-white bg-[#122B4A] hover:bg-[#0E7490] flex items-center justify-center gap-2">
              <MessageSquare class="w-4 h-4 text-amber-300" />
              <span>Send via Text / SMS (+1 703 606-1557)</span>
            </a>
            <a :href="gmailUrl" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-6 rounded-full font-semibold text-sm text-white bg-[#EA4335] hover:bg-[#d93025] flex items-center justify-center gap-2">
              <Mail class="w-4 h-4" />
              <span>Open in Gmail</span>
            </a>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'appointment_confirm' })" class="w-full py-3 px-6 rounded-full font-semibold text-sm text-white bg-[#15803D] hover:bg-[#166534] flex items-center justify-center gap-2">
              <IconWhatsApp class="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          </template>
          <button @click="isSubmitted = false" class="w-full py-3 px-6 rounded-full font-semibold text-sm cursor-pointer bg-[#122B4A] hover:bg-[#0E7490] text-white">
            Done &amp; Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Calendar, Phone, ArrowRight, MapPin, Clock, Mail, Check, MessageSquare } from 'lucide-vue-next'
import IconWhatsApp from '../components/icons/IconWhatsApp.vue'
import {
  submitLead,
  buildSmsUrl,
  buildWhatsAppUrl,
  buildGmailUrl,
  buildMailtoUrl,
  trackLeadEvent
} from '../utils/leadSubmit.js'

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const deliveryOk = ref(true)
const submittedInfo = ref(null)
const smsUrl = ref('')
const whatsappUrl = ref('')
const emailUrl = ref('')
const gmailUrl = ref('')

const form = ref({
  parentName: '',
  phone: '',
  email: '',
  childDetails: '',
  program: '',
  preferredDate: '',
  preferredTime: '',
  notes: ''
})

const minDate = computed(() => new Date().toISOString().split('T')[0])

const resetForm = () => {
  form.value = { parentName: '', phone: '', email: '', childDetails: '', program: '', preferredDate: '', preferredTime: '', notes: '' }
}

const submitAppointment = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true

  const snapshot = { ...form.value }
  submittedInfo.value = snapshot

  const plainSummary =
    `Hi Sunny Skies Daycare! Tour Booking Request:\n` +
    `Parent: ${snapshot.parentName}\n` +
    `Phone: ${snapshot.phone}\n` +
    (snapshot.email ? `Email: ${snapshot.email}\n` : '') +
    `Child: ${snapshot.childDetails}\n` +
    `Program: ${snapshot.program || 'General Tour'}\n` +
    `Date: ${snapshot.preferredDate || 'Flexible'} | Time: ${snapshot.preferredTime || 'Flexible'}\n` +
    (snapshot.notes ? `Notes: ${snapshot.notes}` : '')

  const waText = `*Sunny Skies Daycare Tour Booking Request*\n\n` +
    `Parent Name: ${snapshot.parentName}\n` +
    `Phone: ${snapshot.phone}\n` +
    (snapshot.email ? `Email: ${snapshot.email}\n` : '') +
    `Child: ${snapshot.childDetails}\n` +
    `Program: ${snapshot.program || 'Not specified'}\n` +
    `Preferred Date: ${snapshot.preferredDate || 'Flexible'}\n` +
    `Preferred Time: ${snapshot.preferredTime || 'Flexible'}\n` +
    `Special Notes: ${snapshot.notes || 'None'}`

  smsUrl.value = buildSmsUrl(plainSummary)
  whatsappUrl.value = buildWhatsAppUrl(waText)

  const mailSubject = `Tour Booking: ${snapshot.childDetails} (${snapshot.preferredDate || 'Flexible Date'})`
  const mailBody = `${plainSummary}\n\nSent via Sunny Skies Daycare Website`
  emailUrl.value = buildMailtoUrl(mailSubject, mailBody)
  gmailUrl.value = buildGmailUrl(mailSubject, mailBody)

  const result = await submitLead({
    formName: 'Appointment Page Tour Form',
    subject: `New Daycare Tour Request: ${snapshot.childDetails} (${snapshot.preferredDate || 'Flexible'})`,
    replyTo: snapshot.email,
    fields: {
      'Parent Name': snapshot.parentName,
      'Phone': snapshot.phone,
      'Email': snapshot.email || 'Not provided',
      'Child Details': snapshot.childDetails,
      'Program': snapshot.program || 'General Tour',
      'Preferred Date': snapshot.preferredDate || 'Flexible',
      'Preferred Time': snapshot.preferredTime || 'Flexible',
      'Notes': snapshot.notes || 'None'
    }
  })

  deliveryOk.value = result.ok
  isSubmitting.value = false
  resetForm()
  isSubmitted.value = true
}
</script>
