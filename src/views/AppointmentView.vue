<template>
  <div class="py-12 bg-[#FCFDFF]">
    <!-- Header Banner -->
    <div class="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
      <div class="bg-gradient-to-r from-brand-navy-dark via-brand-navy to-brand-navy rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-xl">
        <div class="absolute -right-10 -bottom-10 w-80 h-80 bg-[#00BDE0]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10 max-w-3xl space-y-4">
          <div class="inline-flex items-center gap-2 bg-white/10 border border-[#00BDE0]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#CCF2F9]">
            <Calendar class="w-3.5 h-3.5 inline text-amber-400" />
            <span>Schedule a Visit • Lorton, VA</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Book a Tour / Appointment
          </h1>
          <p class="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
            We would love to show you around our warm, loving home-based daycare in Lorton, VA! Pick a date and time that fits your schedule (6:00 AM – 6:00 PM).
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <!-- Booking Form Column -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-card">
            
            <div class="mb-8">
              <span class="text-xs font-bold text-[#00BDE0] uppercase tracking-wider">Fast & Easy</span>
              <h2 class="text-2xl sm:text-3xl font-bold font-heading text-brand-navy mt-1">
                Schedule Your In-Person Visit
              </h2>
              <p class="text-xs sm:text-sm text-brand-slate mt-1.5">
                Fill out the details below. Our CDA Certified provider will confirm your appointment promptly.
              </p>
            </div>

            <form @submit.prevent="submitAppointment" class="space-y-5">
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Parent / Guardian Full Name <span class="text-[#00BDE0]">*</span>
                  </label>
                  <input 
                    type="text" 
                    required 
                    v-model="form.parentName"
                    placeholder="e.g. Sarah Johnson"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all"
                  />
                </div>

                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Phone Number <span class="text-[#00BDE0]">*</span>
                  </label>
                  <input 
                    type="tel" 
                    required 
                    v-model="form.phone"
                    placeholder="e.g. (703) 555-0123"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Email Address <span class="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input 
                    type="email" 
                    v-model="form.email"
                    placeholder="e.g. sarah@example.com"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all"
                  />
                </div>

                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Child's Age & Name <span class="text-[#00BDE0]">*</span>
                  </label>
                  <input 
                    type="text" 
                    required 
                    v-model="form.childDetails"
                    placeholder="e.g. Emma (2 years old)"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all"
                  />
                </div>
              </div>

              <!-- Program Choice -->
              <div>
                <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                  Program of Interest <span class="text-gray-400 font-normal">(optional)</span>
                </label>
                <select 
                  v-model="form.program"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm bg-white transition-all text-brand-navy"
                >
                  <option value="">Select an age program (Optional)</option>
                  <option value="Infant / Newborn (0-12 Months)">Infant / Newborn Care (0 - 12 Months)</option>
                  <option value="Toddler Discovery (1-3 Years)">Toddler Discovery & Sensory Play (1 - 3 Years)</option>
                  <option value="Preschool / Pre-K Readiness (3-5 Years)">Preschool & Kindergarten Readiness (3 - 5 Years)</option>
                  <option value="Before & After-School (5-15 Years)">School-Age Care & Homework Club (5 - 15 Years)</option>
                  <option value="Flexible / Part-Time Care">Flexible / Part-Time Schedule</option>
                </select>
              </div>

              <!-- Date and Time Picker -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Preferred Tour Date <span class="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input 
                    type="date" 
                    v-model="form.preferredDate"
                    :min="minDate"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all text-brand-navy"
                  />
                </div>

                <div>
                  <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                    Preferred Time Slot <span class="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <select 
                    v-model="form.preferredTime"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm bg-white transition-all text-brand-navy"
                  >
                    <option value="">Any convenient time (6:00 AM – 6:00 PM)</option>
                    <option value="6:30 AM - Early Morning Drop-in">6:30 AM – Early Morning Drop-in</option>
                    <option value="9:30 AM - Circle Time Observation">9:30 AM – Circle Time & Activity Session</option>
                    <option value="11:30 AM - Lunch & CACFP Meal Routine">11:30 AM – Lunch & CACFP Meal Routine</option>
                    <option value="3:30 PM - Afternoon Activity Session">3:30 PM – Afternoon Arts & Outdoor Session</option>
                    <option value="5:30 PM - Evening Tour">5:30 PM – Evening Tour / After Work</option>
                    <option value="Weekend by Appointment">Weekend Tour (By Appointment)</option>
                  </select>
                </div>
              </div>

              <!-- Notes / Special Questions -->
              <div>
                <label class="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                  Special Requirements or Questions (Optional)
                </label>
                <textarea 
                  rows="3" 
                  v-model="form.notes"
                  placeholder="Tell us about your child's personality, CACFP dietary preferences or allergies, nap habits, or desired start date..."
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00BDE0]/20 focus:border-[#00BDE0] text-sm transition-all"
                ></textarea>
              </div>

              <!-- Submit Button -->
              <button 
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-4 rounded-full text-base font-bold text-white bg-[#00BDE0] hover:bg-[#00A1BE] disabled:opacity-60 border border-[#00BDE0] shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{{ isSubmitting ? 'Sending Tour Request...' : 'Confirm & Request Tour Booking' }}</span>
                <ArrowRight v-if="!isSubmitting" class="w-4 h-4 text-white" />
              </button>

            </form>

          </div>
        </div>

        <!-- Tour Guide & Direct Contact Column -->
        <div class="lg:col-span-5 space-y-6">
          
          <!-- Direct Helpline Card -->
          <div class="bg-gradient-to-br from-brand-navy-dark via-brand-navy to-brand-navy text-white rounded-3xl p-8 border border-[#00BDE0]/30 shadow-lg space-y-4 relative overflow-hidden">
            <div class="absolute -right-8 -bottom-8 w-48 h-48 bg-[#00BDE0]/10 rounded-full blur-2xl pointer-events-none"></div>
            <span class="text-xs font-bold text-[#00BDE0] uppercase tracking-wider">Prefer to call right now?</span>
            <h3 class="text-2xl font-bold font-heading">
              Call Direct for Same-Day Tour Availability
            </h3>
            <p class="text-sm text-gray-300 leading-relaxed">
              We welcome your phone call or text message to arrange an immediate visit or discuss enrollment availability.
            </p>
            <div class="pt-2">
              <a 
                href="tel:+17036061557"
                class="inline-flex items-center gap-3 bg-[#00BDE0] hover:bg-[#00A1BE] text-white px-6 py-3.5 rounded-full font-bold text-base transition-colors shadow-md border border-[#00BDE0]"
              >
                <Phone class="w-4 h-4 text-white" />
                <span>+1 (703) 606-1557</span>
              </a>
            </div>
            <div class="pt-2 text-xs text-gray-300 font-semibold flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1">
                <MapPin class="w-3.5 h-3.5 text-[#00BDE0]" />
                <span>Lorton, VA</span>
              </span>
              <span>•</span>
              <span class="bg-white/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                <Clock class="w-3.5 h-3.5 text-amber-400" />
                <span>6:00 AM – 6:00 PM (Mon-Fri)</span>
              </span>
              <span>•</span>
              <span class="bg-[#CCF2F9]/20 text-[#CCF2F9] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                <Utensils class="w-3.5 h-3.5 text-[#00BDE0]" />
                <span>CACFP / WIC Active</span>
              </span>
            </div>
          </div>

          <!-- Tour Checklist Card -->
          <div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <h3 class="text-lg font-bold font-heading text-brand-navy">
              What to Expect on Your Tour:
            </h3>
            <ul class="space-y-3 text-xs sm:text-sm text-brand-slate">
              <li class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-[#CCF2F9] text-[#0A3366] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                <span><strong>Meet Our CDA Certified Provider</strong> and learn about our gentle care philosophy and safety training.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                <span><strong>Explore Learning & Play Areas:</strong> See the alphabet wall, reading nook, sensory tables, and sanitized toy zones.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-[#CCF2F9] text-[#0A3366] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                <span><strong>Check Out the Fenced Play Yard:</strong> Inspect our safe outdoor active play equipment and green yard.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
                <span><strong>Review Daily Menus & CACFP / WIC Guidelines:</strong> View our active USDA food program menus, fresh fruit plates, and enrollment pack.</span>
              </li>
            </ul>
          </div>

          <!-- Real Daycare Classroom Preview -->
          <div class="rounded-3xl overflow-hidden shadow-md border border-gray-100">
            <img src="/images/gallery/classroom-playroom.jpg" alt="Sunny Skies Daycare Learning Room" title="Sunny Skies Daycare Learning Room in Lorton VA" class="w-full h-56 object-cover" />
            <div class="p-4 bg-white text-xs font-semibold text-brand-navy flex items-center justify-between">
              <span>Sunny Skies Daycare Learning Room</span>
              <span class="text-[#00BDE0] font-bold">Lorton, VA</span>
            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- Booking Confirmation Modal -->
    <div 
      v-if="isSubmitted"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div class="bg-white rounded-3xl max-w-lg w-full p-8 text-center shadow-2xl border border-gray-100 space-y-5 animate-scale-up">
        <div class="w-16 h-16 rounded-full bg-[#CCF2F9] text-[#00BDE0] flex items-center justify-center mx-auto shadow-inner">
          <Sun class="w-8 h-8 text-[#00BDE0]" />
        </div>
        <h3 class="text-2xl font-bold font-heading text-brand-navy">
          {{ deliveryOk ? 'Tour Request Received!' : 'One Quick Tap to Confirm!' }}
        </h3>
        <p v-if="deliveryOk" class="text-sm text-brand-slate leading-relaxed">
          Thank you, <strong class="text-brand-navy">{{ submittedInfo?.parentName }}</strong>! We have received your tour request for <strong class="text-brand-navy">{{ submittedInfo?.childDetails }}</strong><span v-if="submittedInfo?.preferredDate"> on <strong class="text-[#00BDE0]">{{ submittedInfo?.preferredDate }}</strong></span><span v-if="submittedInfo?.preferredTime"> at <strong class="text-[#00BDE0]">{{ submittedInfo?.preferredTime }}</strong></span>.
        </p>
        <p v-else class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
          Our email relay is temporarily busy — tap <strong>Send via Text (SMS)</strong> or <strong>Open in Gmail</strong> below so our director receives your tour request right away!
        </p>
        <p v-if="deliveryOk" class="text-xs text-gray-500">
          Our provider will contact you shortly at <strong>{{ submittedInfo?.phone }}</strong><span v-if="submittedInfo?.email"> or <strong>{{ submittedInfo?.email }}</strong></span> to confirm.
        </p>

        <div v-if="deliveryOk" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
          <Check class="w-3.5 h-3.5 text-emerald-600" />
          <span>Notification sent to sunnyskiescare@gmail.com</span>
        </div>

        <div class="pt-4 space-y-3 max-w-md mx-auto">
          <!-- Fallback Manual Send Buttons (only shown if automatic email delivery fails) -->
          <template v-if="!deliveryOk">
            <!-- Primary Action: Text / SMS -->
            <a 
              :href="smsUrl"
              @click="trackLeadEvent('contact_click', { channel: 'sms', location: 'appointment_confirm' })"
              class="w-full py-3.5 px-6 rounded-2xl font-bold text-sm text-white bg-[#0A3366] hover:bg-[#031B4E] shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
            >
              <MessageSquare class="w-5 h-5 text-amber-300 shrink-0" />
              <span>Send via Text / SMS (+1 703 606-1557)</span>
            </a>

            <!-- Secondary Action: Open Directly in Gmail -->
            <a 
              :href="gmailUrl" 
              target="_blank" 
              rel="noopener noreferrer"
              class="w-full py-3 px-6 rounded-2xl font-bold text-sm text-white bg-[#EA4335] hover:bg-[#d93025] shadow-md shadow-red-500/20 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
            >
              <Mail class="w-5 h-5 text-white shrink-0" />
              <span>Open in Gmail (sunnyskiescare@gmail.com)</span>
            </a>

            <!-- Tertiary Action: WhatsApp -->
            <a 
              :href="whatsappUrl" 
              target="_blank" 
              rel="noopener noreferrer"
              @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'appointment_confirm' })"
              class="w-full py-3 px-6 rounded-2xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-md shadow-emerald-500/20 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
            >
              <IconWhatsApp class="w-4 h-4 fill-current shrink-0" />
              <span>Chat on WhatsApp (+1 703 606-1557)</span>
            </a>

            <!-- Default Email App -->
            <a 
              :href="emailUrl"
              class="w-full py-2.5 px-6 rounded-2xl font-semibold text-xs text-brand-navy bg-[#ECF5FB] hover:bg-[#CCF2F9] border border-[#00BDE0]/30 shadow-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Other Email App (mailto)</span>
            </a>
          </template>

          <!-- Close Button -->
          <button 
            @click="isSubmitted = false"
            class="w-full py-3 px-6 rounded-full font-bold text-sm transition-colors cursor-pointer"
            :class="deliveryOk ? 'text-white bg-[#00BDE0] hover:bg-[#00A1BE] shadow-md shadow-[#00BDE0]/25' : 'text-slate-500 hover:text-brand-navy hover:bg-gray-100'"
          >
            Done & Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Calendar, Phone, ArrowRight, MapPin, Clock, Utensils, Sun, Mail, Check, MessageSquare } from 'lucide-vue-next'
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

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const resetForm = () => {
  form.value = {
    parentName: '',
    phone: '',
    email: '',
    childDetails: '',
    program: '',
    preferredDate: '',
    preferredTime: '',
    notes: ''
  }
}

const submitAppointment = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true

  // Capture submitted info before emptying fields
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

  // Build WhatsApp Message
  const waText = `*Sunny Skies Daycare Tour Booking Request*\n\n` +
    `👤 *Parent Name:* ${snapshot.parentName}\n` +
    `📞 *Phone:* ${snapshot.phone}\n` +
    (snapshot.email ? `✉️ *Email:* ${snapshot.email}\n` : '') +
    `👶 *Child:* ${snapshot.childDetails}\n` +
    `🎒 *Program:* ${snapshot.program || 'Not specified'}\n` +
    `📅 *Preferred Date:* ${snapshot.preferredDate || 'Flexible'}\n` +
    `⏰ *Preferred Time:* ${snapshot.preferredTime || 'Flexible'}\n` +
    `📝 *Special Notes:* ${snapshot.notes || 'None'}`

  smsUrl.value = buildSmsUrl(plainSummary)
  whatsappUrl.value = buildWhatsAppUrl(waText)

  // Build Email to sunnyskiescare@gmail.com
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

  // Reset form fields immediately so inputs are empty
  resetForm()

  // Open modal
  isSubmitted.value = true
}
</script>
