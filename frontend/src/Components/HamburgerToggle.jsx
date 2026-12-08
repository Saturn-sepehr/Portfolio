"use client"
import React, { useEffect, useState } from 'react'
import MobileNav from './MobileNav'
import { usePathname } from 'next/navigation';

const playCassette = () => {
  const a = new Audio("/casette.wav");
  a.volume = 0.2;
  a.play().catch(e => console.log("audio error:", e));
  window._cassette = a; // keep it alive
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
  const audio = new Audio("/casette.wav");
  audio.volume = 0.2;
  audio.play();
}} className='fixed h-5 w-5 block lg:hidden rounded-full bottom-1 right-19 md:right-28 md:bottom-2 md:h-8 md:w-8 bg-stone-500 dark:bg-stone-700 border border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900 dark:border-emerald-500 dark:shadow-[0px_0px_10px_1px] dark:shadow-emerald-300  click-gc-tween-[y:5] ease-none time-0.2' />
      {Menu && <MobileNav onClose={() => {showMenu(false);   const audio = new Audio("/casette.wav");
  audio.volume = 0.2;
  audio.play();}}></MobileNav>}
    </>
  )
}
