"use client"
import React, { useEffect, useState } from 'react'
import MobileNav from './MobileNav'
import { usePathname } from 'next/navigation';
import { playSound } from '@/lib/sound';
import { MenuIcon } from 'lucide-react';

const playCassette = () => {
  window._cassette = playSound("/casette.wav"); // keep it alive
};
export default function HamburgerToggle() {
    const [Menu , showMenu] = useState(false)
    const pathname = usePathname()
    useEffect(() => {
        showMenu(false)
    },[pathname])

  return (
    <>
    
      <div onClick={() => {
  showMenu(true);
 
}} onMouseDown={() => playSound("/togglepress.mp3")} onMouseUp={() => playSound("/casette.wav")} className='fixed h-7 w-7 flex justify-center items-center p-1 md:p-0 lg:hidden rounded-full bottom-1 right-25 md:right-35 md:bottom-2 md:h-10 md:w-10 bg-stone-500 dark:bg-stone-700 border  border-neutral-400  shadow-[0px_0px_10px_1px]  shadow-neutral-300  red:border-red-400  red:shadow-red-300  amber:border-amber-400  amber:shadow-amber-300  emerald:border-emerald-400  emerald:shadow-emerald-300  cyan:border-cyan-400  cyan:shadow-cyan-300  purple:border-purple-400  purple:shadow-purple-300  fuchsia:border-fuchsia-400  fuchsia:shadow-fuchsia-300 text-neutral-200 red:text-red-200 amber:text-amber-200 emerald:text-emerald-200 cyan:text-cyan-200 purple:text-purple-300 fuchsia:text-fuchsia-300  click-gc-tween-[y:5] ease-none time-0.2' >
  <MenuIcon></MenuIcon>
</div>
      
      {Menu && <MobileNav onClose={() => {showMenu(false); playSound("/casette.wav");}}></MobileNav>}
    </>
  )
}
