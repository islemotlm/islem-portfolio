import { useEffect, useRef } from "react"
import "./PencilCursor.css"

type TrailPoint = { x: number; y: number; time: number; gap: boolean }

function PencilCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)")
    let stopActiveCursor: (() => void) | undefined

    const syncCursor = () => {
      stopActiveCursor?.()
      stopActiveCursor = undefined
      document.documentElement.classList.remove("has-pencil-cursor")

      const cursor = cursorRef.current
      const canvas = canvasRef.current
      if (
        !cursor ||
        !canvas ||
        !pointerQuery.matches ||
        !motionQuery.matches ||
        navigator.maxTouchPoints > 0
      ) {
        if (cursor) cursor.dataset.visible = "false"
        return
      }

      const context = canvas.getContext("2d")
      if (!context) return

      document.documentElement.classList.add("has-pencil-cursor")
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const points: TrailPoint[] = []
      let cursorFrame = 0
      let trailFrame = 0
      let clickTimer = 0
      let targetX = 0
      let targetY = 0
      let x = 0
      let y = 0
      let initialized = false

      const resizeCanvas = () => {
        canvas.width = Math.round(window.innerWidth * dpr)
        canvas.height = Math.round(window.innerHeight * dpr)
      }

      const updateCursor = () => {
        cursorFrame = 0
        x += (targetX - x) * 0.28
        y += (targetY - y) * 0.28
        cursor.style.setProperty("--cursor-x", `${x - 3.2}px`)
        cursor.style.setProperty("--cursor-y", `${y - 30.5}px`)
        if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
          cursorFrame = requestAnimationFrame(updateCursor)
        }
      }

      const drawTrail = () => {
        trailFrame = 0
        const now = performance.now()
        const lifetime = 720
        while (points.length && now - points[0].time > lifetime) points.shift()

        context.setTransform(dpr, 0, 0, dpr, 0, 0)
        context.clearRect(0, 0, window.innerWidth, window.innerHeight)
        context.lineCap = "round"
        context.lineJoin = "round"
        context.strokeStyle =
          getComputedStyle(document.querySelector(".mgn-root") || document.documentElement)
            .getPropertyValue("--mgn-pen")
            .trim() || "#7d84ef"

        for (let index = 1; index < points.length; index += 1) {
          const previous = points[index - 1]
          const point = points[index]
          if (point.gap) continue
          const life = Math.max(0, 1 - (now - point.time) / lifetime)
          context.globalAlpha = life * 0.46
          context.lineWidth = 0.8 + life * 0.6
          context.beginPath()
          context.moveTo(previous.x, previous.y)
          context.lineTo(point.x, point.y)
          context.stroke()
        }

        if (points.length) trailFrame = requestAnimationFrame(drawTrail)
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return
        const now = performance.now()
        targetX = event.clientX
        targetY = event.clientY
        if (!initialized) {
          x = targetX
          y = targetY
          initialized = true
        }
        cursor.dataset.visible = "true"
        if (!cursorFrame) cursorFrame = requestAnimationFrame(updateCursor)

        const previous = points[points.length - 1]
        if (
          !previous ||
          now - previous.time >= 8 ||
          Math.hypot(event.clientX - previous.x, event.clientY - previous.y) > 6
        ) {
          points.push({
            x: event.clientX,
            y: event.clientY,
            time: now,
            gap: !previous || now - previous.time > 90,
          })
          if (!trailFrame) trailFrame = requestAnimationFrame(drawTrail)
        }
      }

      const interactiveTarget = (target: EventTarget | null) =>
        target instanceof Element ? target.closest("a, button, [role='button']") : null

      const onPointerOver = (event: PointerEvent) => {
        if (event.pointerType !== "touch") {
          cursor.dataset.interactive = interactiveTarget(event.target) ? "true" : "false"
        }
      }

      const onPointerOut = (event: PointerEvent) => {
        if (event.pointerType === "touch") return
        const nextTarget = interactiveTarget(event.relatedTarget)
        cursor.dataset.interactive = nextTarget ? "true" : "false"
        if (!event.relatedTarget) cursor.dataset.visible = "false"
      }

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === "touch" || event.button !== 0) return
        cursor.dataset.clicked = "true"
        window.clearTimeout(clickTimer)
        clickTimer = window.setTimeout(() => {
          cursor.dataset.clicked = "false"
        }, 420)
      }

      resizeCanvas()
      window.addEventListener("resize", resizeCanvas)
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      document.addEventListener("pointerover", onPointerOver)
      document.addEventListener("pointerout", onPointerOut)
      document.addEventListener("pointerdown", onPointerDown)

      stopActiveCursor = () => {
        window.removeEventListener("resize", resizeCanvas)
        window.removeEventListener("pointermove", onPointerMove)
        document.removeEventListener("pointerover", onPointerOver)
        document.removeEventListener("pointerout", onPointerOut)
        document.removeEventListener("pointerdown", onPointerDown)
        window.clearTimeout(clickTimer)
        cancelAnimationFrame(cursorFrame)
        cancelAnimationFrame(trailFrame)
        cursor.dataset.visible = "false"
        context.clearRect(0, 0, canvas.width, canvas.height)
      }
    }

    syncCursor()
    pointerQuery.addEventListener("change", syncCursor)
    motionQuery.addEventListener("change", syncCursor)

    return () => {
      pointerQuery.removeEventListener("change", syncCursor)
      motionQuery.removeEventListener("change", syncCursor)
      stopActiveCursor?.()
      document.documentElement.classList.remove("has-pencil-cursor")
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="pencil-cursor-trail" aria-hidden="true" />
      <div ref={cursorRef} className="pencil-cursor" aria-hidden="true" data-visible="false">
        <svg className="pencil-cursor__svg" viewBox="0 0 32 32" focusable="false">
          <path
            className="pencil-cursor__body"
            d="M3.2 30.5 4.4 26.8 21.5 4.6 27.1 9 8.1 29.5 3.2 30.5Z"
          />
          <path className="pencil-cursor__wood" d="m3.2 30.5 1.2-3.7 3.7 2.7-4.9 1Z" />
          <path className="pencil-cursor__graphite" d="m3.2 30.5 1.2-3.7" />
          <path className="pencil-cursor__lead" d="m3.2 30.5 1.2-1.6" />
          <path className="pencil-cursor__cap" d="m21.5 4.6 2.2-2.1 5.3 4.2L27.1 9" />
          <path className="pencil-cursor__detail" d="m7.2 25.7 16.9-20.2m-13.6 22 17-20.1" />
          <path className="pencil-cursor__mark" d="M7 22c-4-3-7 1-4 4 3 3 8 0 7-4m3 1 2-2m-1 5 2-1" />
        </svg>
      </div>
    </>
  )
}

export default PencilCursor
