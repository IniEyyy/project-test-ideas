import { useEffect, useRef } from 'react'
import { BANNER } from '../config'

const IMAGE_SPEED = 0.35
const TEXT_SPEED = 0.18

export default function Banner() {
  const imgRef = useRef<HTMLImageElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${y * IMAGE_SPEED}px, 0)`
      }
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(0, ${y * TEXT_SPEED}px, 0)`
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="banner" aria-label="Ideas banner">
      <img ref={imgRef} className="banner__image" src={BANNER.imageUrl} alt="" aria-hidden="true" />
      <div className="banner__overlay" aria-hidden="true" />
      <div ref={textRef} className="banner__content">
        <h1 className="banner__title">{BANNER.title}</h1>
        <p className="banner__subtitle">{BANNER.subtitle}</p>
      </div>
    </section>
  )
}
