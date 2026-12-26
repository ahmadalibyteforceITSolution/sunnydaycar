import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { localPages } from '../data/localPages'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: {
      title: 'Licensed Home Daycare Lorton, VA | Infant, Toddler & Pre-K',
      description: 'Licensed, CDA-certified home daycare in Lorton, VA (22079). Infant care, toddler play, Pre-K, after-school care & free USDA CACFP meals. Call (703) 606-1557.',
      keywords: 'Sunny Skies Daycare Center, Licensed Home Daycare Lorton VA, CDA Certified Childcare, Infant Care Lorton VA, Toddler Care Lorton VA, Pre-K Readiness Lorton VA, USDA CACFP Meals, Fairfax County Childcare'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: 'CDA Certified Home Daycare Provider in Lorton, VA 22079',
      description: 'Meet our CDA-certified childcare provider in Lorton, VA. Virginia state licensed, Pediatric CPR certified, low caregiver ratios, and nurturing home-based care.',
      keywords: 'About Sunny Skies Daycare, CDA Certified Provider Lorton VA, Licensed Home Daycare Virginia, Fairfax County Childcare Provider, Pediatric CPR Certified Daycare, Fort Belvoir Childcare',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/about',
        'name': 'CDA Certified Home Daycare Provider in Lorton, VA 22079',
        'keywords': 'About Sunny Skies Daycare, CDA Certified Provider Lorton VA, Licensed Home Daycare Virginia, Fairfax County Childcare'
      }
    }
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../views/ServicesView.vue'),
    meta: {
      title: 'Infant, Toddler, Pre-K & After-School Daycare in Lorton, VA',
      description: 'Licensed childcare programs in Lorton, VA for ages 0-15: infant nursery, toddler discovery, Pre-K readiness, after-school homework club & free CACFP meals.',
      keywords: 'Childcare Programs Lorton VA, Infant Care Lorton VA, Toddler Discovery Lorton VA, Preschool Pre-K Readiness Lorton VA, Before and After School Care Lorton VA, USDA CACFP Nutrition',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'ItemPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/services',
        'name': 'Infant, Toddler, Pre-K & After-School Daycare in Lorton, VA',
        'keywords': 'Childcare Programs Lorton VA, Infant Care, Toddler Care, Pre-K Readiness, Before and After School Care, USDA CACFP Meals'
      }
    }
  },
  {
    path: '/appointment',
    name: 'Appointment',
    component: () => import('../views/AppointmentView.vue'),
    meta: {
      title: 'Book a Licensed Home Daycare Tour in Lorton, VA (22079)',
      description: 'Schedule an in-person tour of our cozy, sanitized home daycare in Lorton, VA. Meet our CDA-certified provider and view our infant, toddler, and learning rooms.',
      keywords: 'Book Daycare Tour Lorton VA, Schedule Childcare Visit 22079, Licensed Home Daycare Enrollment Lorton VA, Infant Childcare Openings Fairfax County',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/appointment',
        'name': 'Book a Licensed Home Daycare Tour in Lorton, VA (22079)',
        'keywords': 'Book Daycare Tour Lorton VA, Schedule Childcare Visit, Daycare Enrollment Lorton VA'
      }
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactView.vue'),
    meta: {
      title: 'Contact Licensed Home Daycare in Lorton, VA | (703) 606-1557',
      description: 'Contact Sunny Skies Daycare in Lorton, VA. Call or text +1 (703) 606-1557 for enrollment availability, subsidy questions, and private tour bookings.',
      keywords: 'Contact Sunny Skies Daycare, Daycare Phone Number Lorton VA, Childcare Inquiries Fairfax County 22079, Virginia Child Care Subsidy Provider',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/contact',
        'name': 'Contact Licensed Home Daycare in Lorton, VA | (703) 606-1557',
        'keywords': 'Contact Sunny Skies Daycare, Daycare Lorton VA 22079, Childcare Inquiries Fairfax County'
      }
    }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/BlogView.vue'),
    meta: {
      title: 'Childcare & Early Childhood Guides | Lorton, VA Parents',
      description: 'Evidence-based childcare guides for Northern Virginia parents on infant safe sleep, USDA CACFP nutrition, toddler speech, Pre-K readiness & VA subsidies.',
      keywords: 'Early Childhood Guides Northern Virginia, Parenting Resources Lorton VA, Infant Safe Sleep Guide, USDA CACFP Childcare Nutrition, Fairfax County Childcare Subsidy Guide',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        'url': 'https://www.sunnyskiesydaycarecenter.com/blog',
        'name': 'Childcare & Early Childhood Guides | Lorton, VA Parents',
        'keywords': 'Early Childhood Guides, Parenting Resources Lorton VA, Infant Milestones, CACFP Nutrition, Pre-K Readiness'
      }
    }
  },
  {
    path: '/all-guides',
    name: 'AllGuidesDirectory',
    component: () => import('../views/AllGuidesDirectoryView.vue'),
    meta: {
      title: 'All 50 Parenting & Childcare Guides Directory | Sunny Skies Daycare',
      description: 'Complete directory of all 50 CDA-reviewed childcare, infant safe sleep, USDA CACFP nutrition, Fairfax subsidy, and Fort Belvoir MCCYN guides.',
      keywords: 'All Childcare Guides Lorton VA, Parenting Articles Directory, Sunny Skies Daycare Blog Directory, Fairfax County Childcare Guides',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/all-guides',
        'name': 'All 50 Parenting & Childcare Guides Directory | Sunny Skies Daycare'
      }
    }
  },
  {
    path: '/blog/:slug',
    name: 'BlogPostDetail',
    component: () => import('../views/BlogPostDetailView.vue')
  },
  {
    path: '/privacy-policy',
    name: 'PrivacyPolicy',
    component: () => import('../views/PrivacyPolicyView.vue'),
    meta: {
      title: 'Privacy Policy & Family Data Protection | Lorton, VA Daycare',
      description: 'Review our official Privacy Policy. How Sunny Skies Daycare in Lorton, VA protects parent, family, and child data and security.',
      keywords: 'daycare privacy policy, child privacy COPPA compliance, family data protection, cookie policy Sunny Skies Daycare',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/privacy-policy',
        'name': 'Privacy Policy & Family Data Protection | Lorton, VA Daycare'
      }
    }
  },
  {
    path: '/citations',
    name: 'Citations',
    component: () => import('../views/CitationsView.vue'),
    meta: {
      title: 'Virginia Daycare Licensing, CDA & USDA CACFP Accreditations',
      description: 'View our Virginia state license, CDA credential, USDA CACFP nutrition active status, and Military MCCYN approvals in Lorton, VA.',
      keywords: 'statutory citations childcare, CDA Council for Professional Recognition, USDA CACFP regulations 7 CFR 226, AAP safe sleep guidelines, Virginia Department of Education licensing, pediatric CPR guidelines',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/citations',
        'name': 'Virginia Daycare Licensing, CDA & USDA CACFP Accreditations'
      }
    }
  },
  {
    path: '/accreditations',
    redirect: '/citations'
  },
  {
    path: '/terms-of-service',
    name: 'TermsOfService',
    component: () => import('../views/TermsView.vue'),
    meta: {
      title: 'Terms of Service & Childcare Editorial Policy | Lorton, VA',
      description: 'Review our Terms of Service, Google AdSense publisher disclosures, and CDA-reviewed editorial standards for our licensed home daycare in Lorton, VA 22079.',
      keywords: 'terms of service, editorial policy, Google AdSense publisher disclosures, childcare service agreement Lorton VA',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'url': 'https://www.sunnyskiesydaycarecenter.com/terms-of-service',
        'name': 'Terms of Service & Childcare Editorial Policy | Lorton, VA'
      }
    }
  },
  {
    path: '/terms',
    redirect: '/terms-of-service'
  },
  {
    path: '/privacy',
    redirect: '/privacy-policy'
  },
  ...localPages.map((lp) => ({
    path: `/${lp.slug}`,
    name: `Local_${lp.slug}`,
    component: () => import('../views/LocalLandingView.vue'),
    meta: {
      localSlug: lp.slug,
      title: lp.metaTitle,
      description: lp.metaDescription,
      keywords: lp.keywords,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            url: `https://www.sunnyskiesydaycarecenter.com/${lp.slug}`,
            name: lp.metaTitle,
            description: lp.metaDescription
          },
          {
            '@type': 'FAQPage',
            mainEntity: lp.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }
        ]
      }
    }
  })),
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, left: 0, behavior: 'instant' }
  }
})

router.afterEach((to) => {
  // Always move viewport immediately to the top on route change (unless navigating to an anchor hash)
  if (typeof window !== 'undefined' && !to.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }
  // 1. Dynamic Unique Document Title & Title Meta Tags
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
    const titleMeta = document.querySelector('meta[name="title"]')
    if (titleMeta) titleMeta.setAttribute('content', to.meta.title)
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', to.meta.title)
    const twTitle = document.querySelector('meta[property="twitter:title"]')
    if (twTitle) twTitle.setAttribute('content', to.meta.title)
  }

  // 2. Dynamic Unique Meta Description
  let descMeta = document.querySelector('meta[name="description"]')
  if (!descMeta) {
    descMeta = document.createElement('meta')
    descMeta.setAttribute('name', 'description')
    document.head.appendChild(descMeta)
  }
  if (to.meta && to.meta.description) {
    descMeta.setAttribute('content', to.meta.description)
  }

  // 3. Unique Canonical Tag (Prevents Duplicate Canonical Tags)
  let canonicalLink = document.querySelector('link[rel="canonical"]')
  if (!canonicalLink) {
    canonicalLink = document.createElement('link')
    canonicalLink.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalLink)
  }
  if (!to.params.slug) {
    const cleanPath = to.path === '/' ? '/' : to.path
    canonicalLink.setAttribute('href', `https://www.sunnyskiesydaycarecenter.com${cleanPath}`)
  }

  // 4. Dynamic Unique Meta Keywords
  let kwMeta = document.querySelector('meta[name="keywords"]')
  if (!kwMeta) {
    kwMeta = document.createElement('meta')
    kwMeta.setAttribute('name', 'keywords')
    document.head.appendChild(kwMeta)
  }
  if (to.meta && to.meta.keywords) {
    kwMeta.setAttribute('content', to.meta.keywords)
  }

  // 5. Dynamic Unique Route Schema
  let schemaScript = document.querySelector('#route-schema')
  if (!schemaScript) {
    schemaScript = document.createElement('script')
    schemaScript.id = 'route-schema'
    schemaScript.type = 'application/ld+json'
    document.head.appendChild(schemaScript)
  }
  if (to.meta && to.meta.schema) {
    schemaScript.textContent = JSON.stringify(to.meta.schema)
  } else if (!to.params.slug) {
    schemaScript.textContent = ''
  }

  // 6. Push Virtual Page View to Google Analytics & GTM
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: 'page_view',
      page_path: to.fullPath,
      page_title: document.title,
      page_location: window.location.href
    })
  }
})

export default router
