"use client"
import { playSound } from '@/lib/sound'
import React from 'react'

export function Box({children , className}) {
  return (
    <div className= {`${className} p-2 border-y border-x-4 border-neutral-400 red:border-red-400 amber:border-amber-400 emerald:border-emerald-400 cyan:border-cyan-400 purple:border-purple-400 fuchsia:border-fuchsia-400`} >
        {children}
    </div>
  )
}
export function FilledBox({children , className}) {
  return (
    <div className= {`${className} p-2 border-y border-x-4 border-neutral-400 bg-neutral-700 red:border-red-400 red:bg-red-800 amber:border-amber-400 amber:bg-amber-800 emerald:border-emerald-400 emerald:bg-emerald-800 cyan:border-cyan-400 cyan:bg-cyan-800 purple:border-purple-400 purple:bg-purple-800 fuchsia:border-fuchsia-400 fuchsia:bg-fuchsia-800`} >
        {children}
    </div>
  )
}
export function Divider() {
  return (
    <div className= {`p-2 h-1 border-b border-neutral-400 red:border-red-400 amber:border-amber-400 emerald:border-emerald-400 cyan:border-cyan-400 purple:border-purple-400 fuchsia:border-fuchsia-400`} >
     
    </div>
  )
}

export function BigTitle({children , className}) {
  return (
    <div className= {`${className} font-mono text-4xl`} >
        {children}
    </div>
  )
}

export function MdTitle({children , className}) {
  return (
    <div className= {`${className} font-mono text-3xl`} >
        {children}
    </div>
  )
}
export function SmTitle({children , className}) {
  return (
    <div className={`${className} font-mono text-2xl`}>
        {children}
    </div>
  )
}

export function Text({children , className}) {
  return (
    <div className={`${className} font-mono `}>
        {children}
    </div>
  )
}
export function Note({children , className}) {
  return (
    <div className={`${className} font-mono text-sm 
    
    `}>
        {children}
    </div>
  )
}

export function TextBtn({children , className , fn , sound}) {
  return (
    <div onClick={() => {fn?.(); if (sound) playSound(sound)}} className={`${className} inline-block select-none cursor-pointer font-mono text-sm 
    hover:bg-neutral-200 hover:text-neutral-900 red:hover:bg-red-200 red:hover:text-red-700 amber:hover:bg-amber-200 amber:hover:text-amber-700 emerald:hover:bg-emerald-200 emerald:hover:text-emerald-700 cyan:hover:bg-cyan-200 cyan:hover:text-cyan-700 purple:hover:bg-purple-300 purple:hover:text-purple-700 fuchsia:hover:bg-fuchsia-300 fuchsia:hover:text-fuchsia-700
    
    `}>
        {children}
    </div>
  )
}
export function BoxBtn({children , className , fn , sound}) {
  return (
    <div onClick={() => {fn?.(); if (sound) playSound(sound)}} className= {`${className}
     hover:bg-neutral-200 hover:text-neutral-900 red:hover:bg-red-200 red:hover:text-red-700 amber:hover:bg-amber-200 amber:hover:text-amber-700 emerald:hover:bg-emerald-200 emerald:hover:text-emerald-700 cyan:hover:bg-cyan-200 cyan:hover:text-cyan-700 purple:hover:bg-purple-300 purple:hover:text-purple-700 fuchsia:hover:bg-fuchsia-300 fuchsia:hover:text-fuchsia-700
    
    p-2 select-none cursor-pointer border-y border-x-4 border-neutral-400 red:border-red-400 amber:border-amber-400 emerald:border-emerald-400 cyan:border-cyan-400 purple:border-purple-400 fuchsia:border-fuchsia-400`} >
        {children}
    </div>
  )
}

