import { gsap } from 'gsap'

// The wordmark is present in the first HTML response, before Vue is ready.
export function playNameIntro(onReady: () => void) {
  const intro = document.getElementById('portfolio-intro')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const initialHash = window.location.hash

  function revealPage() {
    if (initialHash && window.location.hash === initialHash) {
      document.getElementById(initialHash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    onReady()
  }

  if (!intro || reduced.matches || document.hidden) {
    intro?.remove()
    revealPage()
    return
  }

  const name = intro.querySelector('.intro-name')
  const brackets = intro.querySelectorAll('.intro-bracket')
  const rails = intro.querySelectorAll('.intro-rail')
  const cursor = intro.querySelector('.intro-cursor')
  const stage = intro.querySelector('.intro-stage')
  if (!name || !cursor || !stage || !brackets.length || !rails.length) {
    intro.remove()
    revealPage()
    return
  }
  const listeners = new AbortController()
  const { signal } = listeners
  let ended = false
  const timeline = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => finish(true),
  })

  function finish(continueToPage: boolean) {
    if (ended) return
    ended = true
    listeners.abort()
    timeline.kill()
    intro?.remove()
    if (continueToPage) revealPage()
  }

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' || event.key === 'Tab') finish(true)
  }, { signal })
  window.addEventListener('pointerdown', () => finish(true), { passive: true, signal })
  document.addEventListener('focusin', () => finish(true), { signal })
  window.addEventListener('hashchange', () => finish(true), { signal })
  window.addEventListener('wheel', () => finish(true), { passive: true, signal })
  window.addEventListener('touchmove', () => finish(true), { passive: true, signal })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finish(true)
  }, { signal })
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish(true)
  }, { signal })

  intro.classList.add('is-playing')
  timeline
    .from(rails, { scaleX: 0, stagger: 0.055, duration: 0.52 }, 0)
    .from(brackets, {
      x: index => (index === 0 ? -0.16 : 0.16) * window.innerWidth,
      scaleY: 1.35, duration: 0.46, ease: 'power3.inOut',
    }, 0.02)
    .fromTo(name, { '--intro-position': '0%' }, {
      '--intro-position': '100%', duration: 0.57, ease: 'power2.inOut',
    }, 0.14)
    .to(cursor, { scaleY: 0.22, duration: 0.15 }, 0.75)
    .to(stage, { opacity: 0.45, duration: 0.15, ease: 'power1.in' }, 0.92)
    .to(intro, { clipPath: 'inset(50% 0 50% 0)', duration: 0.33, ease: 'power3.inOut' }, 0.95)

  return () => finish(false)
}
