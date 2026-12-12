import { gsap } from 'gsap'
import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { playNameIntro } from '../nameIntro'

const headings = '#hero-title svg, .profile-headline, main h2, .gallery-copy h3'
const mediaBlocks = '.profile-image img, .about-portrait, .gallery-art, .gallery-film'
const activity = '.github-contributions-loading, .github-contributions-error, .github-months, .github-calendar-wrap, .github-legend'
const content = [
  '.profile-summary, .profile-links > a',
  '.about-lead, .about-profile-photo figcaption, .about-story h3, .about-story summary, .about-story details > p',
  '.section-heading > p',
  activity,
  '.tech-row-heading, .tech-item',
  '.gallery-intro > *, .gallery-filters button',
  '.gallery-category, .gallery-summary, .gallery-stack, .gallery-notes > summary',
  '.contact-copy > :not(h2), .contact-details > div',
  '.site-footer > p, .site-footer a, .site-footer div > span',
].join(', ')
const revealTargets = [headings, mediaBlocks, content].join(', ')

export function usePortfolioMotion(root: Ref<HTMLElement | null>) {
  let media: gsap.MatchMedia | undefined
  let stopIntro: (() => void) | undefined
  const seen = new WeakSet<Element>()

  onMounted(() => {
    const page = root.value
    if (page) stopIntro = playNameIntro(() => observePage(page))
  })

  function observePage(page: HTMLElement) {
    if (!('IntersectionObserver' in window)) return
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', context => {
      const active = new Set<Element>()

      const observer = new IntersectionObserver(entries => {
        const entering = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (!entering.length) return
        context.add(() => {
          entering.forEach(({ target }, index) => {
            observer.unobserve(target)
            if (seen.has(target)) return
            seen.add(target)
            if (target.contains(document.activeElement)) return

            target.setAttribute('data-revealing', '')
            active.add(target)
            enter(target, Math.min(index * 0.035, 0.16), () => {
              target.removeAttribute('data-revealing')
              active.delete(target)
            })
          })
        })
      })

      const observe = (element: Element) => {
        if (!seen.has(element)) observer.observe(element)
      }

      page.querySelectorAll(revealTargets).forEach(observe)
      const nav = document.querySelector('.site-header .site-nav')
      nav?.querySelectorAll('.name-lockup, .nav-links a, .nav-controls button').forEach(observe)
      const chart = page.querySelector('.github-contributions')
      const chartChanges = new MutationObserver(records => {
        for (const record of records) {
          record.removedNodes.forEach(node => {
            if (node instanceof Element) observer.unobserve(node)
          })
        }
        chart?.querySelectorAll(activity).forEach(observe)
      })
      if (chart) chartChanges.observe(chart, { childList: true })
      return () => {
        observer.disconnect()
        chartChanges.disconnect()
        active.forEach(element => element.removeAttribute('data-revealing'))
        active.clear()
      }
    }, page)
  }

  onBeforeUnmount(() => {
    stopIntro?.()
    media?.revert()
  })
}

function enter(target: Element, delay: number, onComplete: () => void) {
  const heading = target.matches(headings)
  const media = target.matches(mediaBlocks)
  const y = heading ? 36 : media ? 28 : 16
  const startMask = heading ? 'inset(-5px -5px 92% -5px)' : 'inset(-5px -5px 8px -5px)'
  gsap.fromTo(target, {
    y,
    opacity: media ? 0.2 : 0,
    clipPath: startMask,
  }, {
    y: 0,
    opacity: 1,
    clipPath: 'inset(-5px -5px -5px -5px)',
    duration: heading || media ? 0.68 : 0.48,
    delay,
    ease: 'power3.out',
    clearProps: 'transform,opacity,clipPath',
    onComplete,
  })
}
