
"use client"
import { initAnimations } from 'gclass-anims'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

export default function AnimManager({ insideBoot = false }) {
    const pathname = usePathname()
    useEffect(() => {
        // The boot screen owns its own init. If the layout-level manager ran
        // first it would mutate the boot DOM before the streamed page segment
        // hydrates, which is what causes the hydration mismatch.
        const bootPending = document.querySelector('.boot-up:not([data-gclass-boot-hidden])')
        if (bootPending && !insideBoot) return
        initAnimations()
},[pathname, insideBoot])
  return null
   
  
}
