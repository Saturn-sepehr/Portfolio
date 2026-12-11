"use client"
import { Moon } from 'lucide-react'
import React, { useEffect } from 'react'
import { playSound } from '@/lib/sound'


function changeThemeMode(){
    const currentTheme = localStorage.getItem("theme")
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const page = document.querySelector("html")
    if(!currentTheme){
        localStorage.setItem("theme" , systemDark? "dark" : "light")
        page.setAttribute("data-mode" , "light")
    }

    if(currentTheme === "light"){
        localStorage.setItem("theme" , "dark")
        page.setAttribute("data-mode" , "dark")
    }else{
        localStorage.setItem("theme" , "light")
        page.setAttribute("data-mode" , "light")
    }
     
}

export default function ThemeToggle() {
    useEffect(() => {
          const page = document.querySelector("html")
           const currentTheme = localStorage.getItem("theme")

               if(currentTheme === "light"){

        page.setAttribute("data-mode" , "light")
    }else{

        page.setAttribute("data-mode" , "dark")
    }
    },[])
  return (
    <div className='flex p-1 md:p-0 justify-center items-center fixed h-7 w-7 rounded-full bottom-1 right-1 md:right-2 md:bottom-2 md:h-10 md:w-10 bg-stone-500 dark:bg-stone-700 border border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900 text-stone-800 dark:text-neutral-200 dark:border-neutral-400 dark:shadow-[0px_0px_10px_1px] dark:shadow-neutral-300 dark:red:text-red-200 dark:red:border-red-400 dark:red:shadow-red-300 dark:amber:text-amber-200 dark:amber:border-amber-400 dark:amber:shadow-amber-300 dark:emerald:text-emerald-200 dark:emerald:border-emerald-400 dark:emerald:shadow-emerald-300 dark:cyan:text-cyan-200 dark:cyan:border-cyan-400 dark:cyan:shadow-cyan-300 dark:purple:text-purple-300 dark:purple:border-purple-400 dark:purple:shadow-purple-300 dark:fuchsia:text-fuchsia-300 dark:fuchsia:border-fuchsia-400 dark:fuchsia:shadow-fuchsia-300  click-gc-tween-[y:5] ease-none time-0.2' onClick={changeThemeMode} onMouseDown={() => playSound("/togglepress.mp3")} onMouseUp={() => playSound("/togglerelease.mp3")}>
        <Moon></Moon>
    </div>
  )
}
