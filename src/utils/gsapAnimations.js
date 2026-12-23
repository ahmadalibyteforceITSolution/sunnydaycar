import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let activePageContext = null

/**
 * Checks whether the user prefers reduced motion.
 */
function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Animates the header once on initial application mount.
 */
export function initGlobalChromeAnimations() {
  if (typeof window === 'undefined' || prefersReducedMotion()) return

  const header = document.querySelector('header')
  if (header) {
    gsap.from(header, {
      y: -16,
      opacity: 0,
      duration: 0.55,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    })
  }
}

/**
 * Initializes GSAP + ScrollTrigger animations for the currently rendered page
 * inside <main> and the <footer>. Safe to re-run on every route change.
 */
export function initPageGsapAnimations(mainEl) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return

  // Clean up any previous page's GSAP context and ScrollTriggers
  if (activePageContext) {
    activePageContext.revert()
    activePageContext = null
  }

  const root = mainEl || document.querySelector('main')
  if (!root) return

  activePageContext = gsap.context(() => {
    const sections = Array.from(root.querySelectorAll('section'))
    const heroSection = sections[0] || root.firstElementChild

    // 1. Hero / Above-the-fold staggered entrance
    if (heroSection) {
      const heroTargets = []
      const h1 = heroSection.querySelector('h1')
      if (h1) heroTargets.push(h1)

      // Grab immediate hero copy, badges, CTA groups, and hero visual card
      const heroBlock = h1 ? h1.parentElement : heroSection
      if (heroBlock) {
        Array.from(heroBlock.children).forEach((child) => {
          if (child !== h1 && !child.classList.contains('pointer-events-none')) {
            heroTargets.push(child)
          }
        })
      }

      // Also include sibling column in a hero grid (e.g. hero image card)
      const heroGrid = heroSection.querySelector('.grid')
      if (heroGrid) {
        Array.from(heroGrid.children).forEach((col) => {
          if (!col.contains(h1) && !heroTargets.includes(col)) {
            heroTargets.push(col)
          }
        })
      }

      if (heroTargets.length > 0) {
        gsap.from(heroTargets, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        })
      }
    }

    // 2. Scroll-triggered reveals for section headings (h2) below the hero
    const headings = Array.from(root.querySelectorAll('h2')).filter((el) => {
      if (heroSection && heroSection.contains(el)) return false
      if (el.closest('[class*="fixed"]')) return false
      return true
    })

    headings.forEach((heading) => {
      gsap.from(heading, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: heading,
          start: 'top 90%',
          once: true
        }
      })
    })

    // 3. Scroll-triggered batched card & grid item staggers across all pages
    const cardSet = new Set()
    const cardCandidates = root.querySelectorAll(
      'article, .grid > div, .grid > a'
    )

    cardCandidates.forEach((el) => {
      if (heroSection && heroSection.contains(el)) return
      if (el.closest('[class*="fixed"]')) return
      // Skip tiny inline wrappers, hidden elements, or items already scrolled above viewport
      const rect = el.getBoundingClientRect()
      if (rect.height < 48 || rect.bottom < 0) return
      // Avoid animating both a parent and its nested card
      let parent = el.parentElement
      while (parent && parent !== root) {
        if (cardSet.has(parent)) return
        parent = parent.parentElement
      }
      cardSet.add(el)
    })

    const cards = Array.from(cardSet)
    if (cards.length > 0) {
      gsap.set(cards, { y: 28, opacity: 0 })
      const revealBatch = (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        })
      }
      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        once: true,
        onEnter: revealBatch,
        onEnterBack: revealBatch
      })
    }

    // 4. Standalone content blocks (e.g. Services cards, Contact form/FAQ blocks, Privacy/Terms blocks)
    const standaloneBlocks = Array.from(
      root.querySelectorAll('.rounded-3xl, .rounded-2xl')
    ).filter((el) => {
      if (heroSection && heroSection.contains(el)) return false
      if (el.closest('[class*="fixed"]')) return false
      if (cardSet.has(el)) return false
      const rect = el.getBoundingClientRect()
      if (rect.height < 80 || rect.bottom < 0) return false
      // Skip if an ancestor is already animated
      let p = el.parentElement
      while (p && p !== root) {
        if (cardSet.has(p) || p.classList.contains('rounded-3xl')) return false
        p = p.parentElement
      }
      return true
    })

    if (standaloneBlocks.length > 0) {
      gsap.set(standaloneBlocks, { y: 24, opacity: 0 })
      const revealBlocks = (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        })
      }
      ScrollTrigger.batch(standaloneBlocks, {
        start: 'top 92%',
        once: true,
        onEnter: revealBlocks,
        onEnterBack: revealBlocks
      })
    }

    // 5. Footer columns subtle scroll reveal
    const footerCols = Array.from(document.querySelectorAll('footer .grid > div'))
    if (footerCols.length > 0) {
      gsap.from(footerCols, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: document.querySelector('footer'),
          start: 'top 92%',
          once: true
        }
      })
    }
  }, root)

  // Refresh ScrollTrigger positions once layout settles
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}

/**
 * Tears down active GSAP animations cleanly.
 */
export function cleanupPageGsapAnimations() {
  if (activePageContext) {
    activePageContext.revert()
    activePageContext = null
  }
}
