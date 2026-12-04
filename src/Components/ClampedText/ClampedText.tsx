import { FC, useEffect, useRef, useState } from 'react'

type Props = {
  text: string
  className?: string
}

/** Clamped paragraph that shows the full text in a tooltip on hover, only when it is actually cut off. */
const ClampedText: FC<Props> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null)
  const [isClamped, setIsClamped] = useState(false)
  const [preferNativeTitle, setPreferNativeTitle] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setIsClamped(el.scrollHeight > el.clientHeight + 1)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [text])

  useEffect(() => {
    const mq = globalThis.matchMedia('(hover: none)')
    const apply = () => setPreferNativeTitle(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  return (
    <div className='relative group/clamp flex-1'>
      <p ref={ref} title={isClamped && preferNativeTitle ? text : undefined} className={className}>
        {text}
      </p>
      {isClamped && (
        <div
          aria-hidden
          className='pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-max max-w-[min(calc(100vw-2rem),22rem)] translate-y-1 opacity-0 transition-[opacity,transform] duration-150 ease-out [@media(hover:hover)]:group-hover/clamp:translate-y-0 [@media(hover:hover)]:group-hover/clamp:opacity-100'
        >
          <div className='border border-portfolio-muted/25 bg-portfolio-card px-3 py-2.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]'>
            <p className='text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-[#BEBEBE]'>{text}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ClampedText
