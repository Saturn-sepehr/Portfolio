"use client"
import React, { useEffect, useRef } from 'react'
import { FilledBox } from './CRT/Common'
import { playSound } from '@/lib/sound'
import { Volume2 } from 'lucide-react'

export default function Settings() {
    const volumeRef = useRef(null)
    function volumeSetter (Volume){
        localStorage.setItem("volume" , Volume)
        console.log(Volume)
    }
    useEffect(() => {
        const currentVolume = localStorage.getItem("volume")
        volumeRef.current.value = currentVolume ?? "0.5"
        console.log(currentVolume)
    },[])
  return (
    <div className='fixed right-2 bottom-12 md:right-4 md:bottom-14 z-50'>
      <Volume2 className='fixed bottom-[250] md:bottom-[260] md:right-2 right-[0.4] md:scale-100 scale-[0.5] text-neutral-200 red:text-red-200 amber:text-amber-200 emerald:text-emerald-200 cyan:text-cyan-200 purple:text-purple-300 fuchsia:text-fuchsia-300'></Volume2>
        <input ref={volumeRef} className='appearance-none w-2 h-48 md:h-48 cursor-pointer
    [writing-mode:vertical-lr] [direction:rtl]
    bg-stone-900
    [&::-webkit-slider-thumb]:appearance-none
    [&::-webkit-slider-thumb]:h-6
    [&::-webkit-slider-thumb]:w-3
    [&::-webkit-slider-thumb]:bg-stone-500
    dark:[&::-webkit-slider-thumb]:bg-stone-700
    [&::-webkit-slider-thumb]:shadow-[0px_0px_2px_1px]
    [&::-webkit-slider-thumb]:shadow-stone-900
    [&::-webkit-slider-thumb]:border-0
 

    [&::-moz-range-thumb]:h-6
    [&::-moz-range-thumb]:w-3
    [&::-moz-range-thumb]:bg-stone-500
    [&::-moz-range-thumb]:shadow-[0px_0px_2px_1px]
    [&::-moz-range-thumb]:shadow-stone-900
    dark:[&::-moz-range-thumb]:bg-stone-700
    [&::-moz-range-thumb]:border-0
    [&::-moz-range-thumb]:rounded-none


  "' type='range' id='volume' min="0" max="1" step="0.1" onChange={(e) => {volumeSetter(e.target.value) , playSound('/slider.wav')}}></input>
    </div>
  )
}
