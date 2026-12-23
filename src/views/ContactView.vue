<template>
  <div class="bg-[#FAF8F4]">

    <!-- Editorial Warm Hero -->
    <section class="editorial-hero-bg border-b border-[#E8E2D6] pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="max-w-3xl space-y-4 text-center lg:text-left mx-auto lg:mx-0">
          <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D9C8] mx-auto lg:mx-0">
            <MapPin class="w-3.5 h-3.5 text-[#D97706]" />
            <span>Direct Parent Line · Lorton, VA 22079</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#122B4A] tracking-tight leading-[1.12]">
            Contact Sunny Skies Daycare
          </h1>
          <p class="text-base sm:text-lg text-[#4B5B73] leading-relaxed">
            Have questions about openings, tuition, subsidies, Military MCCYN, or our <router-link to="/services" class="text-[#0E7490] font-semibold underline decoration-[#0E7490]/30 hover:decoration-[#0E7490]">daily programs</router-link>? Speak directly with our CDA-certified provider — no call centers, no waitlists to get answers.
          </p>
          <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="tel:+17036061557"
              @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'contact_hero' })"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] shadow-md transition-all"
            >
              <Phone class="w-4 h-4 text-amber-300" />
              <span>Call or Text: (703) 606-1557</span>
            </a>
            <router-link
              to="/appointment"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#122B4A] bg-white hover:bg-[#F4EFE6] border border-[#D8D0C1] transition-colors"
            >
              <span>Book an In-Person Tour</span>
              <ArrowRight class="w-4 h-4 text-[#0E7490]" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-16">

      <!-- Contact Cards Row -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-center md:text-left">
        <a
          href="tel:+17036061557"
          @click="trackLeadEvent('contact_click', { channel: 'phone', location: 'contact_card' })"
          class="bg-white p-7 rounded-3xl border border-[#E8E2D6] shadow-soft hover:shadow-card hover:border-[#0E7490]/40 transition-all flex flex-col items-center md:items-start justify-between group"
        >
          <div class="flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-[#F4EFE6] text-[#122B4A] group-hover:bg-[#122B4A] group-hover:text-white transition-colors flex items-center justify-center mb-4">
              <Phone class="w-5 h-5" />
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Call or Text Direct</span>
            <h3 class="text-lg font-bold font-heading text-[#122B4A] group-hover:text-[#0E7490] transition-colors mt-1">
              +1 (703) 606-1557
            </h3>
            <p class="text-xs text-[#4B5B73] mt-2 leading-relaxed">
              Available 6:00 AM – 6:00 PM for enrollment questions, openings, and private tour scheduling.
            </p>
          </div>
          <span class="mt-4 text-xs font-semibold text-[#0E7490] inline-flex items-center gap-1">
            <span>Tap to Call</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </span>
        </a>

        <a
          href="mailto:sunnyskiescare@gmail.com"
          class="bg-white p-7 rounded-3xl border border-[#E8E2D6] shadow-soft hover:shadow-card hover:border-[#0E7490]/40 transition-all flex flex-col items-center md:items-start justify-between group"
        >
          <div class="flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-[#E6F4F7] text-[#0E7490] group-hover:bg-[#0E7490] group-hover:text-white transition-colors flex items-center justify-center mb-4">
              <Mail class="w-5 h-5" />
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Email Inquiries</span>
            <h3 class="text-base font-bold font-heading text-[#122B4A] group-hover:text-[#0E7490] transition-colors mt-1 break-all">
              sunnyskiescare@gmail.com
            </h3>
            <p class="text-xs text-[#4B5B73] mt-2 leading-relaxed">
              Send registration questions, subsidy paperwork questions, or schedule notes anytime.
            </p>
          </div>
          <span class="mt-4 text-xs font-semibold text-[#0E7490] inline-flex items-center gap-1">
            <span>Send Email</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </span>
        </a>

        <div class="bg-white p-7 rounded-3xl border border-[#E8E2D6] shadow-soft flex flex-col items-center md:items-start justify-between">
          <div class="flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-[#EEF7F1] text-[#15803D] flex items-center justify-center mb-4">
              <MapPin class="w-5 h-5" />
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Location</span>
            <h3 class="text-lg font-bold font-heading text-[#122B4A] mt-1">Lorton, VA 22079</h3>
            <p class="text-xs text-[#4B5B73] mt-2 leading-relaxed">
              Convenient Northern Virginia location near I-95, Route 1, and Fort Belvoir in a quiet residential neighborhood.
            </p>
          </div>
          <span class="mt-4 text-xs font-medium text-[#15803D] inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5" />
            <span>Fairfax County, Virginia</span>
          </span>
        </div>

        <div class="bg-white p-7 rounded-3xl border border-[#E8E2D6] shadow-soft flex flex-col items-center md:items-start justify-between">
          <div class="flex flex-col items-center md:items-start">
            <div class="w-11 h-11 rounded-2xl bg-[#FEF7E6] text-[#D97706] flex items-center justify-center mb-4">
              <Clock class="w-5 h-5" />
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Operating Hours</span>
            <h3 class="text-lg font-bold font-heading text-[#122B4A] mt-1">6:00 AM – 6:00 PM</h3>
            <p class="text-xs text-[#4B5B73] mt-2 leading-relaxed">
              Monday through Friday. Evening &amp; weekend tour appointments available upon request.
            </p>
          </div>
          <span class="mt-4 text-xs font-medium text-[#15803D] inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5" />
            <span>12 Commuter-Friendly Hours</span>
          </span>
        </div>
      </div>

      <!-- Inquiry Form & Map Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

        <!-- Contact Form Column -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8E2D6] shadow-soft">
            <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Send a Message</span>
            <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#122B4A] mt-1 mb-2">
              How Can We Help Your Family?
            </h2>
            <p class="text-sm text-[#4B5B73] mb-8">
              Fill out the form below and our CDA-certified provider will reply promptly within 24 hours.
            </p>

            <form @submit.prevent="sendMessage" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    v-model="contactForm.name"
                    placeholder="Full name"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    v-model="contactForm.phone"
                    placeholder="(703) 555-0192"
                    class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Email Address <span class="text-[#64748B] font-normal">(optional)</span></label>
                <input
                  type="email"
                  v-model="contactForm.email"
                  placeholder="name@example.com"
                  class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Subject</label>
                <input
                  type="text"
                  v-model="contactForm.subject"
                  placeholder="e.g. Infant opening, subsidy question, or tour request"
                  class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-[#122B4A] mb-1.5">Message *</label>
                <textarea
                  rows="4"
                  required
                  v-model="contactForm.message"
                  placeholder="Share your child's age, desired start date, or any questions..."
                  class="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/25 focus:border-[#0E7490] text-sm text-[#122B4A]"
                ></textarea>
              </div>

              <button
                type="submit"
                :disabled="isSending"
                class="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#122B4A] hover:bg-[#0E7490] disabled:opacity-60 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{{ isSending ? 'Sending Message...' : 'Send Message' }}</span>
                <Send class="w-4 h-4 text-amber-300" />
              </button>

              <!-- Success Alert -->
              <transition
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
              >
                <div v-if="sentSuccess" class="p-6 bg-[#FAF8F4] border rounded-2xl space-y-4" :class="deliveryOk ? 'border-emerald-300' : 'border-amber-300'">
                  <div class="flex items-center gap-2 font-semibold text-sm" :class="deliveryOk ? 'text-[#15803D]' : 'text-[#B45309]'">
                    <Check class="w-5 h-5 shrink-0" />
                    <span>{{ deliveryOk ? 'Inquiry Sent to Our Director!' : 'Tap Below to Send Instantly!' }}</span>
                  </div>
                  <p v-if="deliveryOk" class="text-xs text-[#4B5B73] leading-relaxed">
                    Thank you <strong class="text-[#122B4A]">{{ lastSentInfo?.name }}</strong>! Your inquiry has been delivered to <strong class="text-[#122B4A]">sunnyskiescare@gmail.com</strong>. We will get back to you promptly.
                  </p>
                  <p v-else class="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
                    Our email relay is temporarily busy — tap <strong>Send via Text (SMS)</strong>, <strong>Open in Gmail</strong>, or <strong>Call (703) 606-1557</strong> below so we receive your inquiry immediately.
                  </p>

                  <div v-if="!deliveryOk" class="pt-1 space-y-2.5">
                    <a :href="smsUrl" @click="trackLeadEvent('contact_click', { channel: 'sms', location: 'contact_confirm' })" class="w-full py-3 px-5 rounded-full font-semibold text-sm text-white bg-[#122B4A] hover:bg-[#0E7490] flex items-center justify-center gap-2">
                      <MessageSquare class="w-4 h-4 text-amber-300" />
                      <span>Send via Text / SMS (+1 703 606-1557)</span>
                    </a>
                    <a :href="gmailUrl" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-5 rounded-full font-semibold text-sm text-white bg-[#EA4335] hover:bg-[#d93025] flex items-center justify-center gap-2">
                      <Mail class="w-4 h-4" />
                      <span>Open in Gmail</span>
                    </a>
                    <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" @click="trackLeadEvent('contact_click', { channel: 'whatsapp', location: 'contact_confirm' })" class="w-full py-3 px-5 rounded-full font-semibold text-sm text-white bg-[#15803D] hover:bg-[#166534] flex items-center justify-center gap-2">
                      <IconWhatsApp class="w-4 h-4 fill-current" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <a :href="mailtoUrl" class="w-full py-2.5 px-5 rounded-full font-medium text-xs text-[#122B4A] bg-white border border-[#E2D9C8] flex items-center justify-center">
                      <span>Other Email App (mailto)</span>
                    </a>
                  </div>
                </div>
              </transition>
            </form>
          </div>
        </div>

        <!-- Map & Social Channels -->
        <div class="lg:col-span-5 space-y-6">
          <div class="bg-white rounded-3xl p-5 border border-[#E8E2D6] shadow-soft space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold font-heading text-base text-[#122B4A]">Location: Lorton, VA</h3>
                <p class="text-xs text-[#64748B]">Fairfax County, Northern Virginia</p>
              </div>
              <span class="text-xs bg-[#F4EFE6] text-[#122B4A] font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <MapPin class="w-3 h-3 text-[#0E7490]" />
                <span>22079</span>
              </span>
            </div>

            <div class="w-full h-64 rounded-2xl overflow-hidden border border-[#E8E2D6]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49826.06941151624!2d-77.26002931454556!3d38.70889215039207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b653457a44f9df%3A0x868b446ea9fa2b22!2sLorton%2C%20VA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                class="border-0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Sunny Skies Daycare Lorton VA Map"
              ></iframe>
            </div>
          </div>

          <div class="bg-[#122B4A] rounded-3xl p-7 text-white space-y-4">
            <h3 class="text-xl font-bold font-heading">Follow Our Daily Moments</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              See classroom crafts, learning activities, and seasonal fun on our official pages:
            </p>
            <div class="space-y-2">
              <a href="https://www.instagram.com/sunnyskiesdaycare_/" target="_blank" rel="me noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-medium">
                <div class="flex items-center gap-2.5"><Instagram class="w-4 h-4 text-amber-300" /><span>Instagram: @sunnyskiesdaycare_</span></div>
                <ArrowRight class="w-4 h-4 text-slate-400" />
              </a>
              <a href="https://www.tiktok.com/@sunnyskiesdaycare" target="_blank" rel="me noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-medium">
                <div class="flex items-center gap-2.5"><IconTikTok class="w-4 h-4 fill-current text-amber-300" /><span>TikTok: @sunnyskiesdaycare</span></div>
                <ArrowRight class="w-4 h-4 text-slate-400" />
              </a>
              <a href="https://www.facebook.com/share/1DrwMMXzaZ/?mibextid=wwXIfr" target="_blank" rel="me noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-medium">
                <div class="flex items-center gap-2.5"><Facebook class="w-4 h-4 text-amber-300" /><span>Facebook: Sunny Skies Daycare</span></div>
                <ArrowRight class="w-4 h-4 text-slate-400" />
              </a>
              <a href="https://www.youtube.com/@sunnyskiescare" target="_blank" rel="me noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-medium">
                <div class="flex items-center gap-2.5"><Youtube class="w-4 h-4 text-amber-300" /><span>YouTube: @sunnyskiescare</span></div>
                <ArrowRight class="w-4 h-4 text-slate-400" />
              </a>
              <a href="https://www.linkedin.com/company/sunny-skies-daycare-center/" target="_blank" rel="me noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-medium">
                <div class="flex items-center gap-2.5"><Linkedin class="w-4 h-4 text-amber-300" /><span>LinkedIn: Sunny Skies Daycare Center</span></div>
                <ArrowRight class="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2D6] shadow-soft space-y-8">
        <div class="text-center max-w-2xl mx-auto">
          <span class="text-xs font-semibold text-[#0E7490] uppercase tracking-wider">Common Questions</span>
          <h2 class="text-3xl font-bold font-heading text-[#122B4A] mt-1">Frequently Asked Questions</h2>
          <p class="text-sm text-[#4B5B73] mt-2">
            Answers to what Lorton &amp; Fairfax County parents ask most before scheduling a visit.
          </p>
        </div>

        <div class="max-w-4xl mx-auto space-y-3">
          <div
            v-for="(faq, idx) in faqs"
            :key="idx"
            class="border rounded-2xl overflow-hidden transition-colors"
            :class="openFaq === idx ? 'bg-[#FAF8F4] border-[#0E7490]/40' : 'bg-white border-[#E8E2D6]'"
          >
            <button
              @click="openFaq = openFaq === idx ? null : idx"
              class="w-full text-left p-5 flex items-center justify-between font-semibold text-sm sm:text-base text-[#122B4A] focus:outline-none cursor-pointer"
            >
              <span>{{ faq.q }}</span>
              <span class="text-[#0E7490] text-lg ml-4 font-bold">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-show="openFaq === idx" class="px-5 pb-5 text-sm text-[#4B5B73] leading-relaxed border-t border-[#E8E2D6] pt-3">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, Check, Instagram, Facebook, Youtube, Linkedin, MessageSquare } from 'lucide-vue-next'
import IconWhatsApp from '../components/icons/IconWhatsApp.vue'
import IconTikTok from '../components/icons/IconTikTok.vue'
import {
  submitLead,
  buildSmsUrl,
  buildWhatsAppUrl,
  buildGmailUrl,
  buildMailtoUrl,
  trackLeadEvent
} from '../utils/leadSubmit.js'

const sentSuccess = ref(false)
const isSending = ref(false)
const deliveryOk = ref(true)
const openFaq = ref(0)
const lastSentInfo = ref(null)
const smsUrl = ref('')
const whatsappUrl = ref('')
const mailtoUrl = ref('')
const gmailUrl = ref('')

const contactForm = ref({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: ''
})

const sendMessage = async () => {
  if (isSending.value) return
  isSending.value = true

  const name = contactForm.value.name.trim()
  const phone = contactForm.value.phone.trim()
  const email = contactForm.value.email.trim()
  const subject = contactForm.value.subject.trim() || 'New Daycare Inquiry'
  const message = contactForm.value.message.trim()

  lastSentInfo.value = { name, phone, email, subject, message }

  const plainSummary =
    `Hi Sunny Skies Daycare! Inquiry from ${name}\n` +
    `Phone: ${phone}\n` +
    (email ? `Email: ${email}\n` : '') +
    `Subject: ${subject}\n` +
    `Message: ${message}`

  const waText = `*Sunny Skies Daycare Inquiry*\n\n` +
    `Parent Name: ${name}\n` +
    `Phone: ${phone}\n` +
    (email ? `Email: ${email}\n` : '') +
    `Subject: ${subject}\n\n` +
    `Message:\n${message}`

  smsUrl.value = buildSmsUrl(plainSummary)
  whatsappUrl.value = buildWhatsAppUrl(waText)

  const emailSubject = `Daycare Inquiry from ${name}: ${subject}`
  const emailBody = `Parent Name: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nSubject: ${subject}\n\nMessage:\n${message}\n\n---\nSent via Sunny Skies Daycare Website`
  mailtoUrl.value = buildMailtoUrl(emailSubject, emailBody)
  gmailUrl.value = buildGmailUrl(emailSubject, emailBody)

  const result = await submitLead({
    formName: 'Contact Page Inquiry Form',
    subject: emailSubject,
    replyTo: email,
    fields: {
      'Parent Name': name,
      'Phone': phone,
      'Email': email || 'Not provided',
      'Subject': subject,
      'Message': message
    }
  })

  deliveryOk.value = result.ok
  isSending.value = false
  sentSuccess.value = true

  contactForm.value = { name: '', phone: '', email: '', subject: '', message: '' }
}

const faqs = [
  {
    q: 'What age groups do you accept?',
    a: 'Sunny Skies Daycare welcomes children from Newborn through 15 years old. We have dedicated programs for Infants, Toddlers, Preschoolers (Pre-K readiness), and Before & After-School care with homework support.'
  },
  {
    q: 'What certifications does the caregiver hold?',
    a: 'Our provider is a CDA (Child Development Associate) Certified early childhood professional, Virginia state licensed, and certified in Pediatric CPR, AED, First Aid, and nutrition standards.'
  },
  {
    q: 'What are your operating hours?',
    a: 'We are open Monday through Friday from 6:00 AM to 6:00 PM (12 continuous hours daily to accommodate Northern Virginia commuters). Weekend tours are available by appointment.'
  },
  {
    q: 'Are meals and snacks provided under CACFP / WIC?',
    a: 'Yes! We are an active participant in the USDA CACFP and WIC food programs. Complimentary breakfasts, hot lunches, and fresh fruit snacks are included at zero extra cost to parents.'
  },
  {
    q: 'How do I schedule a tour or check current openings?',
    a: 'Call or text us directly at +1 (703) 606-1557, or use our online Book a Tour form. We love welcoming parents in person to see our classrooms and meet our provider.'
  }
]
</script>
