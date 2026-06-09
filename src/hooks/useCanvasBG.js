import { useEffect, useRef } from 'react'

export function useCanvasBG(theme) {
  const rafRef = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const canvas = document.getElementById('bg-canvas')
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    particlesRef.current = []

    if (theme === 'interstellar') startStars(canvas, ctx, particlesRef, rafRef)
    else if (theme === 'marvel')  startMarvel(canvas, ctx, rafRef)
    else if (theme === 'anime')   startAnime(canvas, ctx, particlesRef, rafRef)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [theme])
}

// ── INTERSTELLAR: drifting star field ──────────────────────────
function startStars(canvas, ctx, particlesRef, rafRef) {
  const make = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.2,
    a: Math.random(),
    da: (Math.random() - 0.5) * 0.006,
    spd: Math.random() * 0.25 + 0.05,
  })
  for (let i = 0; i < 220; i++) particlesRef.current.push(make())

  const draw = () => {
    ctx.fillStyle = '#0d0d14'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    particlesRef.current.forEach(p => {
      p.a += p.da
      if (p.a > 1 || p.a < 0) p.da *= -1
      p.x -= p.spd
      if (p.x < 0) { p.x = canvas.width; p.y = Math.random() * canvas.height }
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(180,170,255,${Math.max(0, p.a)})`
      ctx.fill()
    })
    rafRef.current = requestAnimationFrame(draw)
  }
  draw()
}

// ── MARVEL: hex grid shimmer ────────────────────────────────────
function startMarvel(canvas, ctx, rafRef) {
  let t = 0
  const draw = () => {
    ctx.fillStyle = '#080004'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    t += 0.008
    const s = 52
    for (let row = 0; row * s * 0.866 < canvas.height + s; row++) {
      for (let col = 0; col * s < canvas.width + s; col++) {
        const ox = (row % 2) * s * 0.5
        const px = col * s + ox
        const py = row * s * 0.866
        const v = Math.sin(px / 130 + t) * Math.cos(py / 110 - t * 0.8)
        if (v > 0.82) {
          ctx.beginPath()
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3
            const fn = i === 0 ? 'moveTo' : 'lineTo'
            ctx[fn](px + 22 * Math.cos(a), py + 22 * Math.sin(a))
          }
          ctx.closePath()
          ctx.strokeStyle = `rgba(229,62,62,${(v - 0.82) * 4})`
          ctx.lineWidth = 0.6
          ctx.stroke()
        }
      }
    }
    rafRef.current = requestAnimationFrame(draw)
  }
  draw()
}

// ── ANIME: floating luminous orbs ───────────────────────────────
function startAnime(canvas, ctx, particlesRef, rafRef) {
  for (let i = 0; i < 14; i++) {
    particlesRef.current.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 90 + 40,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      hue: Math.random() * 80 + 260,
      a: Math.random() * 0.07 + 0.03,
    })
  }
  const draw = () => {
    ctx.fillStyle = '#07001a'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    particlesRef.current.forEach(p => {
      p.x += p.vx; p.y += p.vy
      const W = canvas.width, H = canvas.height
      if (p.x < -p.r) p.x = W + p.r
      if (p.x > W + p.r) p.x = -p.r
      if (p.y < -p.r) p.y = H + p.r
      if (p.y > H + p.r) p.y = -p.r
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
      g.addColorStop(0, `hsla(${p.hue},100%,70%,${p.a})`)
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    })
    rafRef.current = requestAnimationFrame(draw)
  }
  draw()
}
