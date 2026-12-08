"use client"
import { toggleAnimations } from 'gclass-anims'
import { Sparkle, Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'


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
      const a = new Audio("/button.mp3")
      a.play()
  }

  return (
    <div className={`flex justify-center items-center fixed h-5 w-5 rounded-full bottom-1 right-10 md:right-15 md:bottom-2 md:h-8 md:w-8 bg-stone-500 dark:bg-stone-700 border click-gc-tween-[y=2] ${enabled ? "text-emerald-500 border-emerald-500 shadow-[0px_0px_10px_1px] shadow-emerald-300" : "text-stone-800 border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900"}`} onClick={ToggleAnimations}>
      <Sparkle></Sparkle>
    </div>
  )
}
