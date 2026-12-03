import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { blogs } from '../src/data/blogs.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const blogsFilePath = path.resolve(__dirname, '../src/data/blogs.js')

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function countWords(html) {
  const text = stripHtml(html)
  return text ? text.split(' ').length : 0
}

function getTopicModule(blog) {
  const s = `${blog.slug} ${blog.category} ${blog.title}`.toLowerCase()

  if (s.includes('sleep') || s.includes('infant') || s.includes('nap')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Evidence-Based Infant Care &amp; Sleep Practices for Northern Virginia Families</h2>
<p class="mb-4 text-brand-slate leading-relaxed">Consistent sleep and feeding rhythms during the first twelve months lay the biological groundwork for healthy brain architecture, immune regulation, and calm emotional attachment. Pediatric sleep researchers and the American Academy of Pediatrics (AAP) emphasize that predictable wake windows, a firm flat sleep surface free of loose blankets, and responsive daytime caregiving work together to help infants settle faster both at home and in licensed care.</p>
<p class="mb-4 text-brand-slate leading-relaxed">In a small-group Virginia licensed family day home, caregivers track each baby's individual hunger cues, diaper changes, tummy-time minutes, and nap lengths in real time rather than forcing infants onto a rigid institutional clock. This individualized pace prevents overtiredness—the leading cause of evening fussiness and bedtime resistance for working parents.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Practical Parent &amp; Caregiver Alignment Checklist</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Share Morning Wake Times at Drop-Off:</strong> Letting your caregiver know the exact minute your baby woke up helps calculate the optimal first morning nap window within 60 to 120 minutes.</li>
  <li><strong>Keep Sleep Cues Consistent Across Settings:</strong> Using a wearable sleep sack, soft white noise, and a dim, cool room (68–72°F) signals restfulness whether your infant is napping at home or in the nursery.</li>
  <li><strong>Label Expressed Milk &amp; Formula Clearly:</strong> Virginia licensing standards require every bottle to carry your child's full name and date of preparation so feedings remain safe, accurate, and timely.</li>
  <li><strong>Prioritize Floor-Based Tummy Time:</strong> Short, frequent supervised floor sessions during alert wake windows strengthen neck, shoulder, and core muscles while naturally building healthy sleep pressure.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions from Lorton &amp; Fairfax Parents</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How long does it take a baby to adjust to napping at daycare?</p>
    <p>Most infants adapt to a new nursery environment within 7 to 14 days. Because small home daycares have quieter rooms and fewer caregivers rotating in and out, babies typically form secure attachment bonds and settle into reliable nap stretches noticeably faster than in high-volume classrooms.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Will daycare naps interfere with nighttime sleep at home?</p>
    <p>Well-timed daytime naps actually improve overnight sleep by preventing cortisol spikes caused by overtiredness. Coordinating the final afternoon nap cutoff with your child's home bedtime ensures smooth evenings.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How are infant cribs monitored during rest periods?</p>
    <p>Every sleeping infant is placed strictly on their back in an individual safety-approved crib with a fitted sheet, and caregivers perform regular visual breathing and comfort checks throughout the entire nap.</p>
  </div>
</div>`
  }

  if (s.includes('cacfp') || s.includes('snack') || s.includes('lunch') || s.includes('fruit') || s.includes('allergy') || s.includes('peanut') || s.includes('nutrition') || s.includes('menu')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">How Balanced Early Childhood Nutrition Shapes Focus, Immunity &amp; Growth</h2>
<p class="mb-4 text-brand-slate leading-relaxed">Between ages one and five, a child's brain consumes nearly half of the body's daily metabolic energy. When toddlers and preschoolers rely on ultra-processed snacks or sugary pouches, rapid blood-glucose swings often trigger mid-morning irritability, shortened attention spans, and afternoon meltdowns. By contrast, whole-food meals combining complex carbohydrates, lean proteins, healthy fats, and colorful produce keep energy steady across learning blocks and outdoor play.</p>
<p class="mb-4 text-brand-slate leading-relaxed">Under the federal USDA Child and Adult Care Food Program (CACFP), participating Virginia childcare providers follow strict nutritional meal patterns—serving whole grains, iron-rich proteins, low-fat or whole milk appropriate by age, and fresh fruits and vegetables with minimal added sugar. Families save both hours of weekly meal prep and hundreds of dollars in monthly grocery costs.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">What Parents Should Verify in a Daycare Nutrition &amp; Allergy Policy</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Written Allergy Action Plans:</strong> Confirm that every food sensitivity, dietary restriction, or cultural food preference is documented clearly in the kitchen and classroom before your child's first day.</li>
  <li><strong>Choking-Safe Preparation for Toddlers:</strong> Grapes, cherry tomatoes, berries, and crisp vegetables should always be quartered lengthwise or steamed soft for children under age four.</li>
  <li><strong>Family-Style Seated Meals:</strong> Eating together at child-height tables teaches self-feeding coordination, polite mealtime conversation, and healthy peer modeling that encourages picky eaters to try new foods.</li>
  <li><strong>Zero Sugary Drinks or Juice Reliance:</strong> Water and age-appropriate milk remain the primary hydration choices throughout the day to protect dental health and appetite balance.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions About Daycare Meals</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Are USDA CACFP meals really included at no extra tuition fee?</p>
    <p>Yes. Participating licensed providers receive federal nutritional guidance and reimbursement support so enrolled children receive breakfast, warm lunch, and afternoon snacks daily without additional meal surcharges.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How do caregivers handle picky toddlers without mealtime stress?</p>
    <p>We follow the Division of Responsibility approach: caregivers offer balanced, appealing plates alongside at least one familiar favorite, while children decide how much to eat—never pressured, bribed, or rushed.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How are peanut and tree-nut allergies managed safely?</p>
    <p>Our kitchen operates with strict peanut-safe protocols, dedicated prep surfaces, ingredient label verification, and immediate handwashing before and after every meal and snack.</p>
  </div>
</div>`
  }

  if (s.includes('subsidy') || s.includes('mccyn') || s.includes('military') || s.includes('fort-belvoir') || s.includes('cost') || s.includes('rate') || s.includes('tuition')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Navigating Northern Virginia Childcare Costs, Subsidies &amp; Military Fee Assistance</h2>
<p class="mb-4 text-brand-slate leading-relaxed">Fairfax County and Northern Virginia consistently rank among the highest-cost childcare regions in the United States, making financial planning a top priority for working parents and military households near Fort Belvoir. Fortunately, several state and federal programs significantly reduce out-of-pocket tuition when you enroll with an approved, Virginia state-licensed provider.</p>
<p class="mb-4 text-brand-slate leading-relaxed">Both the Virginia Child Care Subsidy Program (administered locally through Fairfax County's Child Care Assistance and Referral office) and Military Child Care in Your Neighborhood (MCCYN) through Child Care Aware of America require providers to maintain active licensing, verified background clearances, and health/safety inspections—protecting both your budget and your child's safety.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Step-by-Step Enrollment &amp; Fee Assistance Checklist</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Verify Active Provider Approval Early:</strong> Confirm your chosen home daycare or center holds an active Virginia Department of Education license and participates in Virginia Subsidy or MCCYN before submitting paperwork.</li>
  <li><strong>Gather Eligibility Documents Together:</strong> Keep recent pay stubs, employment or school schedules, military orders (for MCCYN), and your child's immunization record ready to prevent processing delays.</li>
  <li><strong>Factor In Hidden Costs When Comparing Tuition:</strong> A licensed home daycare that includes complimentary USDA CACFP meals, extended 6:00 AM – 6:00 PM hours, and low ratios often saves families $250–$400 per month compared to centers charging extra for food or extended care.</li>
  <li><strong>Tour Early for Infant &amp; Toddler Spots:</strong> Licensed infant ratios in Virginia are strictly capped for safety, so scheduling a tour 4 to 8 weeks ahead of your return-to-work date gives you the best chance of securing a spot.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions About Virginia Childcare Financial Assistance</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How long does Fairfax County Child Care Subsidy approval take?</p>
    <p>Processing timelines vary by household documentation completeness, typically ranging from 2 to 6 weeks. Submitting complete income verification and selecting an already-approved local provider speeds up final authorization.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Can Fort Belvoir military families use MCCYN at a licensed home daycare?</p>
    <p>Yes. When on-base Child Development Centers (CDCs) have waitlists, eligible active-duty and DoD civilian families can apply through MilitaryChildCare.com to use MCCYN fee assistance with approved off-base licensed providers in Lorton and Fairfax County.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">What makes licensed family day homes more cost-effective than commercial centers?</p>
    <p>Family home daycares have lower facility overhead than large corporate chains, allowing them to pass those savings to parents while maintaining small group sizes, consistent CDA-certified educators, and included CACFP meals.</p>
  </div>
</div>`
  }

  if (s.includes('pre-k') || s.includes('kindergarten') || s.includes('phonics') || s.includes('stem') || s.includes('tangram') || s.includes('handwriting') || s.includes('montessori') || s.includes('circle-time')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Building True Kindergarten Readiness Through Play-Based Early Learning</h2>
<p class="mb-4 text-brand-slate leading-relaxed">Early childhood research consistently shows that children ages three to five retain phonics, numeracy, and problem-solving skills far more deeply through hands-on play than through passive worksheets or screen drills. Fairfax County Public Schools (FCPS) kindergarten teachers emphasize that the most successful incoming students combine foundational literacy and counting skills with emotional self-regulation, curiosity, and cooperative peer habits.</p>
<p class="mb-4 text-brand-slate leading-relaxed">In a CDA-guided preschool environment, daily circle time, tactile letter building, tangram spatial puzzles, storytelling, and guided art stations weave academic readiness naturally into joyful exploration. Small group sizes allow educators to notice each child's emerging strengths and gently scaffold skills like scissor control, tripod pencil grip, and multi-step listening.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Key Readiness Milestones Parents Can Reinforce at Home</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>15 Minutes of Interactive Reading Daily:</strong> Ask open-ended questions like "What do you think happens next?" to strengthen comprehension, vocabulary, and narrative sequencing.</li>
  <li><strong>Everyday Counting &amp; Pattern Play:</strong> Count stairs, sort laundry by color, or arrange fruit slices into repeating patterns to build intuitive early math fluency.</li>
  <li><strong>Fine Motor Strength Before Writing:</strong> Playdough sculpting, clothespin transfers, bead threading, and block stacking strengthen the small hand muscles needed for effortless handwriting.</li>
  <li><strong>Independent Self-Help Habits:</strong> Practicing zipping jackets, washing hands thoroughly, tidying toys, and asking for help with words builds confidence for elementary classrooms.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions About Pre-K &amp; Early Learning</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Does a home daycare prepare children as well as a large preschool center?</p>
    <p>Yes—often even better for individual pacing. With a CDA-certified educator working closely with a small group, preschoolers receive direct 1-on-1 phonics, math, and social coaching every day instead of getting lost in a 20-child classroom.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">When should my child start practicing letter sounds and writing their name?</p>
    <p>Playful exposure to letter sounds, rhymes, and shapes begins around age three, while comfortable name-writing and sound blending naturally blossom between ages four and five without pressure.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How does screen-free learning help preschool focus?</p>
    <p>Avoiding tablets and television encourages children to sustain attention during story time, converse actively with peers, and solve physical puzzles—skills directly tied to classroom readiness.</p>
  </div>
</div>`
  }

  if (s.includes('speech') || s.includes('bilingual') || s.includes('language') || s.includes('potty') || s.includes('sensory') || s.includes('social-emotional') || s.includes('mixed-age')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Supporting Toddler Communication, Independence &amp; Social-Emotional Growth</h2>
<p class="mb-4 text-brand-slate leading-relaxed">The toddler years (ages one through three) represent an extraordinary explosion in language comprehension, physical coordination, and emerging independence. According to CDC developmental milestones and early childhood speech specialists, rich back-and-forth "serve-and-return" conversations with attentive adults are the single strongest driver of vocabulary growth and emotional resilience.</p>
<p class="mb-4 text-brand-slate leading-relaxed">In a calm, mixed-age licensed home daycare, younger toddlers naturally observe and imitate older peers' speech, sharing, and self-help routines, while older children develop empathy and leadership. Combined with tactile sensory play, music, and unhurried daily transitions, children build confidence at their own developmental pace.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Daily Habits That Accelerate Toddler Milestones</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Narrate Everyday Moments:</strong> Describing colors, actions, textures, and feelings during dressing, cooking, and walks exposes toddlers to thousands of rich vocabulary words each week.</li>
  <li><strong>Expand Rather Than Correct:</strong> When a toddler says "big dog," respond warmly with "Yes, that is a big brown dog running fast!" to model grammar naturally without discouragement.</li>
  <li><strong>Offer Two Positive Choices:</strong> Letting toddlers choose between two books, two snacks, or two shirts satisfies their growing need for autonomy while keeping daily routines smooth.</li>
  <li><strong>Coordinate Potty &amp; Routine Signals with Your Caregiver:</strong> Consistent language and gentle encouragement between home and daycare prevent confusion and build pride in every small victory.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions About Toddler Development</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Does bilingual exposure cause speech delays in toddlers?</p>
    <p>No. Decades of pediatric and linguistic research confirm that dual-language exposure does not cause speech delays. Bilingual toddlers reach total vocabulary milestones on time while gaining long-term advantages in memory, focus, and cognitive flexibility.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How do I know my toddler is ready to begin gentle potty training?</p>
    <p>Common readiness signs include staying dry for two or more hours, showing curiosity about the bathroom, expressing discomfort in a wet diaper, and following simple two-step directions.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Why is tactile sensory play so important before age four?</p>
    <p>Hands-on exploration with water, dough, natural textures, and sorting trays strengthens neural pathways linking touch, language, and problem-solving while calming busy nervous systems.</p>
  </div>
</div>`
  }

  if (s.includes('after-school') || s.includes('homework') || s.includes('extended-hours') || s.includes('screen-free') || s.includes('outdoor')) {
    return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Balancing Active Outdoor Play, Focused Study &amp; Working-Family Schedules</h2>
<p class="mb-4 text-brand-slate leading-relaxed">Modern Northern Virginia families juggle demanding commutes along I-95, Route 1, and the Beltway alongside their children's academic and physical well-being. Pediatric guidelines from the American Academy of Pediatrics recommend daily unstructured outdoor movement and strict limits on recreational screen time so children build cardiovascular strength, healthy sleep cycles, and resilient peer relationships.</p>
<p class="mb-4 text-brand-slate leading-relaxed">A thoughtfully structured daily routine bridges the gap between school dismissal and family dinner. When school-age children arrive to a nourishing afternoon snack, active yard play, and a quiet supervised homework table, evenings at home transform from stressful catch-up marathons into relaxed family connection time.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Checklist for Choosing Quality Extended &amp; After-School Care</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Commuter-Friendly Operating Hours:</strong> Reliable 6:00 AM to 6:00 PM coverage eliminates last-minute pickup stress during Northern Virginia rush-hour traffic.</li>
  <li><strong>Dedicated Quiet Homework &amp; Reading Space:</strong> A calm, distraction-free table with educator guidance helps elementary and middle-school students finish assignments accurately before pickup.</li>
  <li><strong>Daily Fenced Outdoor Movement:</strong> Running, ball games, and fresh air recharge focus after a full day sitting in school classrooms.</li>
  <li><strong>Wholesome Afternoon Fuel:</strong> Fresh fruit, whole grains, and protein-rich CACFP snacks prevent the late-afternoon hunger crash that stalls homework and moods.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions from Working Parents</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How much outdoor play should young children get each day?</p>
    <p>Early childhood health guidelines recommend at least 60 minutes of active, weather-permitting outdoor movement daily split across morning and afternoon sessions to support gross motor strength and vitamin D synthesis.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How does supervised after-school homework time benefit older kids?</p>
    <p>Completing assignments while classroom lessons are still fresh improves retention, builds independent study habits, and frees up family evenings for dinner, sports, and restful bedtimes.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">What happens on rainy or very hot Virginia afternoons?</p>
    <p>When weather limits yard time, children transition smoothly to indoor gross-motor movement games, music and dance circles, STEM building blocks, and creative art projects—still 100% screen-free.</p>
  </div>
</div>`
  }

  // Default: Virginia Licensing, CDA, Health/Sanitization, Tours, Separation Anxiety & Routines
  return `
<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">What Virginia State Licensing &amp; CDA Credentials Mean for Your Child's Daily Safety</h2>
<p class="mb-4 text-brand-slate leading-relaxed">When evaluating childcare options in Lorton and Fairfax County, verifying state licensing and educator credentials is the single most effective way to safeguard your child's physical safety and developmental progress. Licensed Virginia family day homes undergo comprehensive background screenings, unannounced Virginia Department of Education (VDOE) inspections, fire and sanitation compliance checks, and strict child-to-caregiver ratio limits.</p>
<p class="mb-4 text-brand-slate leading-relaxed">Pairing state licensing with a national Child Development Associate (CDA) credential—awarded by the Council for Professional Recognition—demonstrates specialized training in child psychology, safe environments, health and hygiene, family communication, and age-appropriate curriculum planning. For parents, this combination delivers the warmth of a loving home with the professional accountability of an accredited learning program.</p>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Essential Parent Inspection Checklist During Your Daycare Tour</h3>
<ul class="list-disc list-inside space-y-2 text-sm my-4 text-brand-slate">
  <li><strong>Verify Posted Credentials &amp; Emergency Readiness:</strong> Look for current Virginia licensing documentation, Pediatric CPR/AED and First Aid certificates, and clear emergency evacuation plans.</li>
  <li><strong>Observe Caregiver-Child Interactions:</strong> Notice whether the educator speaks warmly at eye level, responds calmly to tears or questions, and maintains an organized, welcoming learning space.</li>
  <li><strong>Ask About Daily Sanitization &amp; Illness Exclusion:</strong> Confirm how mouthed infant toys, changing areas, and meal tables are disinfected daily and review the 24-hour fever-free return policy.</li>
  <li><strong>Review Communication &amp; Transition Support:</strong> Consistent drop-off goodbye rituals and daily updates on meals, naps, and milestones make the first two weeks smooth for both parents and children.</li>
</ul>

<h3 class="text-xl font-bold font-heading text-brand-navy mt-6 mb-3">Frequently Asked Questions About Choosing Licensed Care in Lorton, VA</h3>
<div class="space-y-4 my-4 text-sm text-brand-slate">
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How can I verify a childcare provider's license in Virginia?</p>
    <p>Parents can search any licensed childcare facility or family day home by city or ZIP code (such as 22079) directly through the Virginia Department of Education's public Child Care Search portal to review licensing status and inspection histories.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">How long does daycare separation anxiety typically last?</p>
    <p>Brief tears at drop-off are a normal sign of healthy parent-child attachment. With a warm, predictable 2-minute goodbye routine and attentive caregiver comfort, most children settle happily within 5 to 10 minutes and adjust fully within two weeks.</p>
  </div>
  <div class="p-4 bg-[#F8FBFE] rounded-2xl border border-gray-100">
    <p class="font-bold text-brand-navy mb-1">Why do small licensed home daycares often have fewer seasonal illnesses?</p>
    <p>Smaller, stable peer groups reduce the number of daily germ exposures compared to 100-child commercial facilities, especially when paired with consistent handwashing songs, HEPA air filtration, and daily toy sanitization.</p>
  </div>
</div>`
}

const cleanTagsMap = {
  'screen time vs outdoor time': 'Screen-Free Outdoor Play',
  'infant sleep regressions solutions': 'Infant Sleep Solutions',
  'how to ensure daycare has a healthy snack policy': 'Healthy Snack Policy',
  'increase language exposure bilingual toddlers': 'Bilingual Toddler Care',
  'how does bilingualism affect language development in early childhood': 'Bilingual Development',
  'daycares in lorton': 'Lorton Childcare',
  'daycare lorton va': 'Lorton VA Daycare',
  'home daycare in lorton': 'Licensed Home Daycare',
  'home daycares in lorton': 'Family Day Home'
}

let enrichedCount = 0
const updatedBlogs = blogs.map((b) => {
  const copy = { ...b }

  // Clean any spammy long-query tags
  if (Array.isArray(copy.tags)) {
    const seen = new Set()
    copy.tags = copy.tags
      .map((t) => cleanTagsMap[t.toLowerCase()] || t)
      .filter((t) => {
        const k = t.toLowerCase()
        if (seen.has(k)) return false
        seen.add(k)
        return true
      })
      .slice(0, 5)
  }

  // Enrich thin posts (< 600 words) with genuinely useful editorial depth
  if (countWords(copy.content) < 600) {
    const addition = getTopicModule(copy)
    const tourHeadingIdx = copy.content.indexOf('<h2 class="text-2xl font-bold font-heading text-brand-navy mt-8 mb-4">Tour Sunny Skies Daycare')
    if (tourHeadingIdx !== -1) {
      copy.content =
        copy.content.slice(0, tourHeadingIdx) +
        addition +
        '\n\n' +
        copy.content.slice(tourHeadingIdx)
    } else {
      copy.content = copy.content + '\n\n' + addition
    }
    enrichedCount++
  }

  // Update read time accurately based on actual word count
  const finalWords = countWords(copy.content)
  copy.readTime = `${Math.max(4, Math.round(finalWords / 180))} min read`
  return copy
})

// Preserve everything after the blogs array in src/data/blogs.js
const originalSrc = fs.readFileSync(blogsFilePath, 'utf8')
const tailStart = originalSrc.indexOf('export function getBlogBySlug')
if (tailStart === -1) {
  throw new Error('Could not locate export function getBlogBySlug in src/data/blogs.js')
}
const tailSrc = originalSrc.slice(tailStart)

const newSrc = `export const blogs = ${JSON.stringify(updatedBlogs, null, 2)};\n\n${tailSrc}`
fs.writeFileSync(blogsFilePath, newSrc, 'utf8')

const wordCounts = updatedBlogs.map((b) => countWords(b.content))
const avg = Math.round(wordCounts.reduce((a, c) => a + c, 0) / wordCounts.length)
const min = Math.min(...wordCounts)
const max = Math.max(...wordCounts)
console.log(`Enriched ${enrichedCount} blog posts. New stats -> avg: ${avg} words, min: ${min} words, max: ${max} words.`)
