"use client"
import { toggleAnimations } from 'gclass-anims'
import { Sparkle, Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { playSound } from '@/lib/sound'


export default function AnimToggle() {
  const [animState , setAnimState] = useState()
  useEffect(() => {
    const enabled = localStorage.getItem("gclass-animations-enabled")
    setAnimState(enabled)
  })

  const enabled = animState === "true"

  function ToggleAnimations(){
      toggleAnimations()
      setAnimState(localStorage.getItem("gclass-animations-enabled"))
      playSound("/button.mp3")
  }

  return (
    <div className={`flex p-1 md:p-0 justify-center items-center fixed h-7 w-7 rounded-full bottom-1 right-13 md:right-18 md:bottom-2 md:h-10 md:w-10 bg-stone-500 dark:bg-stone-700 border click-gc-tween-[y=2] ${enabled ? "text-neutral-200 border-neutral-400 shadow-[0px_0px_10px_1px] shadow-neutral-300 red:text-red-200 red:border-red-400 red:shadow-red-300 amber:text-amber-200 amber:border-amber-400 amber:shadow-amber-300 emerald:text-emerald-200 emerald:border-emerald-400 emerald:shadow-emerald-300 cyan:text-cyan-200 cyan:border-cyan-400 cyan:shadow-cyan-300 purple:text-purple-300 purple:border-purple-400 purple:shadow-purple-300 fuchsia:text-fuchsia-300 fuchsia:border-fuchsia-400 fuchsia:shadow-fuchsia-300" : "text-stone-800 border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900"}`} onClick={ToggleAnimations}>
      <Sparkle></Sparkle>
    </div>
  )
}
