"use client"
import { Moon } from 'lucide-react'
import React, { useEffect } from 'react'




export default function ThemeChange({theme=""}) {
    useEffect(() => {
          const page = document.querySelector("html")
           const currentTheme = localStorage.getItem("theme")

            

        page.setAttribute("data-theme" , theme)

    },[])
  return null
    
  
}
