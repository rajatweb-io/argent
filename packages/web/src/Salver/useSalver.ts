import type { MetalSettings } from '@rajatweb/argent-core'
import { useEffect, useRef } from 'react'
import { outlinePath } from '@rajatweb/argent-core'
import { ringPath, samplePath, step, toPath, type Box, type Point } from './geometry'

const HOME = { x: 0.06, y: 0.02 }

type Plate = { element: HTMLElement; box: Box }

/**
 * Runs the shine and the ring for one salver. Positions are measured only when
 * the layout changes; frames only write styles, so React never re-renders.
 */
export function useSalver({ corners, cornerSize }: MetalSettings) {
  const ref = useRef<HTMLDivElement>(null)
  const ringRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const salver = ref.current
    const ring = ringRef.current
    if (!salver || !ring) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lines = [...ring.querySelectorAll('path')]
    let plates: Plate[] = []
    let size = { width: 1, height: 1 }
    const light = { ...HOME }
    let wanted = { ...HOME }
    let active: HTMLElement | null = null
    let points: Point[] | null = null
    let goal: Point[] = []
    let frame = 0
    let observed = new Set<Element>()

    function measure() {
      size = { width: salver!.clientWidth, height: salver!.clientHeight }
      plates = [...salver!.querySelectorAll<HTMLElement>(':scope > [data-argent-plate]')].map(
        (element) => ({
          element,
          box: {
            x: element.offsetLeft,
            y: element.offsetTop,
            width: element.offsetWidth,
            height: element.offsetHeight,
          },
        }),
      )
      const cut = corners === 'chamfer' || corners === 'scoop'
      for (const { element, box } of plates) {
        const { width, height } = box
        element.style.clipPath = cut
          ? `path("${outlinePath(0, 0, width, height, cornerSize, corners)}")`
          : ''
        element
          .querySelector(':scope > [data-argent-edge] path')
          ?.setAttribute(
            'd',
            outlinePath(1, 1, Math.max(0, width - 2), Math.max(0, height - 2), cornerSize, corners),
          )
      }
      for (const { element } of plates) {
        if (!observed.has(element)) {
          observed.add(element)
          observer?.observe(element)
        }
      }
      points = null
      if (active) aim(active)
      request()
    }

    function aim(element: HTMLElement) {
      const plate = plates.find((candidate) => candidate.element === element)
      if (!plate) return
      goal = samplePath(ringPath(plate.box, cornerSize, corners))
      if (!points || still.matches) points = goal.map(([x, y]) => [x, y])
      request()
    }

    function paint() {
      frame = 0
      light.x += (wanted.x - light.x) * 0.18
      light.y += (wanted.y - light.y) * 0.18
      const lx = light.x * size.width
      const ly = light.y * size.height
      for (const { element, box } of plates) {
        const gx = lx - box.x
        const gy = ly - box.y
        const angle = (Math.atan2(gx - box.width / 2, box.height / 2 - gy) * 180) / Math.PI
        element.style.setProperty('--argent-gx', `${gx.toFixed(0)}px`)
        element.style.setProperty('--argent-gy', `${gy.toFixed(0)}px`)
        element.style.setProperty('--argent-angle', `${angle.toFixed(1)}deg`)
      }
      let moving = Math.abs(wanted.x - light.x) + Math.abs(wanted.y - light.y) > 0.001
      if (points && active) {
        if (step(points, goal) > 0.4) moving = true
        const d = toPath(points)
        for (const line of lines) line.setAttribute('d', d)
      }
      if (moving) request()
    }

    function request() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function show(element: HTMLElement | null) {
      const hidden = !ring!.hasAttribute('data-on')
      ring!.toggleAttribute('data-on', Boolean(element))
      if (!element) return
      active = element
      if (hidden) points = null
      aim(element)
    }

    const plateOf = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>('[data-argent-plate]') : null
    const focused = () =>
      salver.contains(document.activeElement) ? plateOf(document.activeElement) : null

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || still.matches) return
      const rect = salver!.getBoundingClientRect()
      wanted = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      }
      request()
    }
    function onOver(event: PointerEvent) {
      const plate = plateOf(event.target)
      if (plate) show(plate)
    }
    function onLeave() {
      wanted = { ...HOME }
      show(focused())
      request()
    }
    function onFocus(event: FocusEvent) {
      const plate = plateOf(event.target)
      if (plate) show(plate)
    }
    function onBlur(event: FocusEvent) {
      const next = event.relatedTarget
      if (!(next instanceof Node && salver!.contains(next)) && !salver!.matches(':hover'))
        show(null)
    }

    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(salver)
    // Plates added, removed or reordered.
    const children = new MutationObserver(() => {
      observed = new Set([...observed].filter((element) => salver.contains(element)))
      measure()
    })
    children.observe(salver, { childList: true })
    salver.addEventListener('pointermove', onMove)
    salver.addEventListener('pointerover', onOver)
    salver.addEventListener('pointerleave', onLeave)
    salver.addEventListener('focusin', onFocus)
    salver.addEventListener('focusout', onBlur)
    measure()

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      children.disconnect()
      salver.removeEventListener('pointermove', onMove)
      salver.removeEventListener('pointerover', onOver)
      salver.removeEventListener('pointerleave', onLeave)
      salver.removeEventListener('focusin', onFocus)
      salver.removeEventListener('focusout', onBlur)
    }
  }, [corners, cornerSize])

  return { ref, ringRef }
}
