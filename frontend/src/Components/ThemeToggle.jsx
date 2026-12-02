"use client"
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
    <div className='fixed h-5 w-5 rounded-full bottom-1 right-1 md:right-2 md:bottom-2 md:h-8 md:w-8 bg-stone-500 dark:bg-stone-700 border border-stone-900 shadow-[0px_0px_2px_1px] shadow-stone-900 dark:border-emerald-500 dark:shadow-[0px_0px_10px_1px] dark:shadow-emerald-300 click-expand amount-11' onClick={changeThemeMode}>

    </div>
  )
}
