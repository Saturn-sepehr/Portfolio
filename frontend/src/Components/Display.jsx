"use client"

import React from 'react'
import { usePathname } from 'next/navigation'

// CRT shell for a WINDOW-scrolling document: the tube and its effects are
// fixed backdrops; content scrolls over them in normal flow. All layout =
// Tailwind; the CRT effect itself = .crt-* rules in globals.css.
export default function Display({ children }) {
  const pathname = usePathname()
  const isDrawSvg = pathname?.startsWith('/documentation/draw-svg')

  return (
    <div className='flex h-full w-full -translate-y-3 md:translate-y-0 rounded-3xl overflow-hidden border-4 bg-zinc-900 border-l-stone-700 border-r-stone-400 border-t-stone-700 border-b-stone-400 dark:border-b-stone-500 dark:border-r-stone-500 dark:border-l-stone-800 dark:border-t-stone-800 transition-colors'>
    <div className='relative h-full w-full   p-2'>
      {}
  
        {/* tube backdrop - disabled on /draw-svg to avoid paint storm with drawSVG */}

        <div
          className='crt-screen  absolute inset-0 -z-20 bg-neutral-900
           red:bg-red-900 amber:bg-amber-900 emerald:bg-emerald-900 cyan:bg-cyan-900 purple:bg-indigo-900 fuchsia:bg-fuchsia-900
           dark:red:bg-red-950 dark:amber:bg-amber-950 dark:emerald:bg-emerald-950 dark:cyan:bg-cyan-950 dark:purple:bg-indigo-950 dark:fuchsia:bg-fuchsia-950'
          aria-hidden='true'
        />
     
      {/* scrolling content - intentionally NO filter here: it would become a
          containing block and break ScrollTrigger's fixed-position pinning */}
      <div className='relative h-full font-mono text-neutral-200 red:text-red-200 amber:text-amber-200 emerald:text-emerald-200 cyan:text-cyan-200 purple:text-purple-300 fuchsia:text-fuchsia-300
       selection:bg-neutral-200 selection:text-neutral-900 red:selection:bg-red-200 red:selection:text-red-700 amber:selection:bg-amber-200 amber:selection:text-amber-700 emerald:selection:bg-emerald-200 emerald:selection:text-emerald-700 cyan:selection:bg-cyan-200 cyan:selection:text-cyan-700 purple:selection:bg-purple-300 purple:selection:text-purple-700 fuchsia:selection:bg-fuchsia-300 fuchsia:selection:text-fuchsia-700'>{children}</div>
      {/* scanlines + dither + flicker sit above everything */}

        <>
          <div className=' red:bg-red-900 amber:bg-amber-900 emerald:bg-emerald-900 cyan:bg-cyan-900 purple:bg-indigo-900 fuchsia:bg-fuchsia-900
           dark:red:bg-red-950 dark:amber:bg-amber-950 dark:emerald:bg-emerald-950 dark:cyan:bg-cyan-950 dark:purple:bg-indigo-950 dark:fuchsia:bg-fuchsia-950 opacity-100 mix-blend-color pointer-events-none absolute inset-0 z-50' aria-hidden='true' />
          <div className='crt-overlay pointer-events-none absolute inset-0 z-50' aria-hidden='true' />
          {/* fake fisheye: edge falloff reads as the tube curving away */}
          <div
            className='crt-vignette pointer-events-none absolute inset-0 z-50 overflow-hidden'
            aria-hidden='true'
          />
        </>
        
    </div>
    </div>
  )
}
