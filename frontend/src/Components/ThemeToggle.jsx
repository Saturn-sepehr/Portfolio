"use client"
import { Moon } from 'lucide-react'
import React, { useEffect } from 'react'


function changeThemeMode(){
    const currentTheme = localStorage.getItem("theme")
    const page = document.querySelector("html")
    if(!currentTheme){
        localStorage.setItem("theme" , "light")
        page.setAttribute("data-mode" , "light")
    }

    if(currentTheme === "light"){
        localStorage.setItem("theme" , "dark")
        page.setAttribute("data-mode" , "dark")
    }else{
        localStorage.setItem("theme" , "light")
        page.setAttribute("data-mode" , "light")
    }
        const a = new Audio("/button.mp3")
        a.volume = 0.2
    a.play()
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
    <div className='flex justify-center items-center fixed h-5 w-5 rounded-full bottom-1 right-1 md:right-2 md:bottom-2 md:h-8 md:w-8 bg-stone-500 dark:bg-stone-700 border border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900 text-stone-800 dark:text-emerald-500 dark:border-emerald-500 dark:shadow-[0px_0px_10px_1px] dark:shadow-emerald-300  click-gc-tween-[y:5] ease-none time-0.2' onClick={changeThemeMode}>
        <Moon></Moon>
    </div>
  )
}
