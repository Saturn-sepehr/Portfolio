"use client"
import { toggleAnimations } from 'gclass-anims'
import React, { useEffect } from 'react'


function ToggleAnimations(){
    toggleAnimations()
}

export default function AnimToggle() {

  
  return (
    <div className='fixed h-5 w-5 rounded-full bottom-1 right-10 md:right-15 md:bottom-2 md:h-8 md:w-8 bg-stone-500 dark:bg-stone-700 border border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900  click-expand amount-11' onClick={ToggleAnimations}>

    </div>
  )
}
