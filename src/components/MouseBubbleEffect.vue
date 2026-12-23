<template>
  <div
    ref="containerRef"
    class="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    aria-hidden="true"
  >
    <!-- Soft GSAP Cursor Follower Bubble -->
    <div
      ref="cursorRingRef"
      class="fixed top-0 left-0 w-7 h-7 -ml-3.5 -mt-3.5 rounded-full opacity-0 will-change-transform"
      style="
        background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.85), rgba(56, 189, 248, 0.22) 60%, rgba(245, 158, 11, 0.14) 100%);
        border: 1.5px solid rgba(14, 116, 144, 0.35);
        box-shadow: inset -2px -2px 4px rgba(14, 116, 144, 0.15), 0 2px 8px rgba(14, 116, 144, 0.12);
      "
    ></div>

    <!-- Pooled Floating Bubbles -->
    <div
      v-for="n in POOL_SIZE"
      :key="n"
      :ref="(el) => setBubbleRef(el, n - 1)"
      class="fixed top-0 left-0 rounded-full opacity-0 will-change-transform"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

const POOL_SIZE = 28
const containerRef = ref(null)
const cursorRingRef = ref(null)
const bubbleEls = []

const setBubbleRef = (el, index) => {
  if (el) bubbleEls[index] = el
}

// Warm, playful Sunny Skies daycare bubble palettes
const BUBBLE_STYLES = [
  {
    bg: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(56,189,248,0.34) 48%, rgba(14,116,144,0.16) 100%)',
    border: 'rgba(56, 189, 248, 0.55)',
    shadow: 'inset -2px -2px 5px rgba(14, 116, 144, 0.22), 0 2px 8px rgba(56, 189, 248, 0.18)'
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.94) 0%, rgba(251,191,36,0.34) 48%, rgba(245,158,11,0.16) 100%)',
    border: 'rgba(245, 158, 11, 0.52)',
    shadow: 'inset -2px -2px 5px rgba(217, 119, 6, 0.18), 0 2px 8px rgba(251, 191, 36, 0.2)'
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(52,211,153,0.32) 48%, rgba(16,185,129,0.15) 100%)',
    border: 'rgba(52, 211, 153, 0.5)',
    shadow: 'inset -2px -2px 5px rgba(5, 150, 105, 0.18), 0 2px 8px rgba(52, 211, 153, 0.18)'
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(251,113,133,0.3) 48%, rgba(244,63,94,0.14) 100%)',
    border: 'rgba(251, 113, 133, 0.48)',
    shadow: 'inset -2px -2px 5px rgba(225, 29, 72, 0.16), 0 2px 8px rgba(251, 113, 133, 0.18)'
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.94) 0%, rgba(167,139,250,0.3) 48%, rgba(139,92,246,0.14) 100%)',
    border: 'rgba(167, 139, 250, 0.5)',
    shadow: 'inset -2px -2px 5px rgba(124, 58, 237, 0.16), 0 2px 8px rgba(167, 139, 250, 0.18)'
  }
]

let poolIndex = 0
let lastX = 0
let lastY = 0
let lastSpawnTime = 0
let hasMoved = false
let quickX = null
let quickY = null
let enabled = false

const spawnBubble = (x, y, options = {}) => {
  const el = bubbleEls[poolIndex]
  if (!el) return
  poolIndex = (poolIndex + 1) % POOL_SIZE

  const size = options.size ?? gsap.utils.random(10, 24)
  const palette = BUBBLE_STYLES[Math.floor(Math.random() * BUBBLE_STYLES.length)]
  const driftX = options.driftX ?? gsap.utils.random(-36, 36)
  const driftY = options.driftY ?? gsap.utils.random(-95, -45)
  const duration = options.duration ?? gsap.utils.random(0.85, 1.45)

  el.style.width = `${size}px`
  el.style.height = `${size}px`
  el.style.marginLeft = `${-size / 2}px`
  el.style.marginTop = `${-size / 2}px`
  el.style.background = palette.bg
  el.style.border = `1px solid ${palette.border}`
  el.style.boxShadow = palette.shadow

  gsap.killTweensOf(el)

  gsap.fromTo(
    el,
    {
      x,
      y,
      scale: 0.25,
      opacity: 0.9
    },
    {
      x: x + driftX,
      y: y + driftY,
      scale: gsap.utils.random(1.05, 1.45),
      opacity: 0,
      duration,
      ease: 'power2.out'
    }
  )
}

const handleMouseMove = (e) => {
  const x = e.clientX
  const y = e.clientY

  if (!hasMoved && cursorRingRef.value) {
    hasMoved = true
    gsap.set(cursorRingRef.value, { x, y })
    gsap.to(cursorRingRef.value, { opacity: 0.75, duration: 0.25 })
  }

  if (quickX && quickY) {
    quickX(x)
    quickY(y)
  }

  const now = performance.now()
  const dist = Math.hypot(x - lastX, y - lastY)

  // Spawn a gentle trail bubble every ~18px of movement (throttled to ~42ms)
  if (dist > 18 && now - lastSpawnTime > 42) {
    lastX = x
    lastY = y
    lastSpawnTime = now
    spawnBubble(x + gsap.utils.random(-6, 6), y + gsap.utils.random(-6, 6))
  }
}

const handleMouseDown = (e) => {
  if (cursorRingRef.value) {
    gsap.fromTo(
      cursorRingRef.value,
      { scale: 0.75 },
      { scale: 1.25, duration: 0.25, ease: 'back.out(2)', clearProps: 'scale' }
    )
  }

  // Playful mini bubble burst on click
  const burstCount = 5
  for (let i = 0; i < burstCount; i++) {
    const angle = (Math.PI * 2 * i) / burstCount + gsap.utils.random(-0.3, 0.3)
    const spread = gsap.utils.random(28, 56)
    spawnBubble(e.clientX, e.clientY, {
      size: gsap.utils.random(8, 18),
      driftX: Math.cos(angle) * spread,
      driftY: Math.sin(angle) * spread - 40,
      duration: gsap.utils.random(0.65, 1.05)
    })
  }
}

const handleMouseLeave = () => {
  if (cursorRingRef.value) {
    gsap.to(cursorRingRef.value, { opacity: 0, duration: 0.2 })
    hasMoved = false
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches
  if (prefersReducedMotion || !hasFinePointer) return

  enabled = true

  if (cursorRingRef.value) {
    quickX = gsap.quickTo(cursorRingRef.value, 'x', { duration: 0.22, ease: 'power3.out' })
    quickY = gsap.quickTo(cursorRingRef.value, 'y', { duration: 0.22, ease: 'power3.out' })
  }

  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('mousedown', handleMouseDown, { passive: true })
  document.addEventListener('mouseleave', handleMouseLeave, { passive: true })
})

onUnmounted(() => {
  if (!enabled) return
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mousedown', handleMouseDown)
  document.removeEventListener('mouseleave', handleMouseLeave)
  gsap.killTweensOf(bubbleEls)
  if (cursorRingRef.value) gsap.killTweensOf(cursorRingRef.value)
})
</script>
