"use client"
import React from 'react'
import Display from './Display'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { playSound } from '@/lib/sound'
import { isActivePath } from '@/lib/path'

export default function NavBar() {
    const pathname = usePathname()
    const categories = [
        {title : "About" , items : [
            {title : "About me" , link : "/about"},
            {title : "Resume" ,  link : "/resume"},
  
        ]},
                {title : "Web" , items : [
            {title : "Frontend" , link : "/frontend"},
            {title : "Full stack" , link : "/fullstack"},

        ]},
                        {title : "Art" , items : [
            {title : "Digital drawings" , link : "/drawings"},
            {title : "Vector illustrations" , link : "/vectors"},

        ]},
                                {title : "Contact" , items : [
            {title : "Contact forum" , link : "/contact"},
     

        ]},

    ]
  return (
   <aside className="h-full w-[10%] hidden lg:block shrink-0 md:w-64">
        
        <nav aria-label="Main" className="flex h-full flex-col gap-2 bg-stone-600 dark:bg-stone-700 p-3 rounded-3xl border-4  border-l-stone-700 border-r-stone-400 border-t-stone-700 border-b-stone-400 dark:border-b-stone-500 dark:border-r-stone-500 dark:border-l-stone-800 dark:border-t-stone-800 inset-shadow-sm inset-shadow-black">
            <Link onMouseDown={() => playSound("/shallowbuttonpress.mp3")} onMouseUp={() => playSound("/shallowbuttonrelease.mp3")} className='click-gc-tween-[y:5] text-slate-700/80 dark:text-slate-900 font-extrabold bg-linear-to-br from-gray-500 to-gray-400 dark:from-gray-700 dark:to-gray-600  shadow-md shadow-stone-800 click-btndown dark:shadow-stone-950 border-2 border-r-gray-700 border-l-gray-400 border-b-gray-700 border-t-gray-400 dark:border-l-gray-500 dark:border-t-gray-500 dark:border-r-gray-800 dark:border-b-gray-800 rounded-sm  text-center m-2'  href="/">
            {isActivePath(pathname, "/") ? <div className='w-2 h-2  bg-neutral-200 red:bg-red-400 amber:bg-amber-400 emerald:bg-emerald-400 cyan:bg-cyan-400 purple:bg-purple-400 fuchsia:bg-fuchsia-400 absolute rounded-full'/> : <div className='w-2 h-2 bg-slate-900 absolute rounded-full'/>}
            Back to home</Link>
            {categories.map((category) => (
                <div key={category.title} className='p-2 text-center border-4  border-l-stone-700 border-r-stone-400 border-t-stone-700 border-b-stone-400 dark:border-b-stone-500 dark:border-r-stone-500 dark:border-l-stone-800 dark:border-t-stone-800 flex flex-col gap-1 rounded-xl inset-shadow-sm inset-shadow-black'>
                <p className='text-stone-800 dark:text-stone-900'>{category.title}</p>
                {category.items.map((item) => (
                    <Link onMouseDown={() => playSound("/shallowbuttonpress.mp3")} onMouseUp={() => playSound("/shallowbuttonrelease.mp3")} className='click-gc-tween-[y:5] text-slate-700/80 dark:text-slate-900 font-extrabold  items-center justify-center bg-linear-to-br from-gray-500 to-gray-400 dark:from-gray-700 dark:to-gray-600  shadow-md shadow-stone-800 click-btndown dark:shadow-stone-950 border-2 border-r-gray-700 border-l-gray-400 border-b-gray-700 border-t-gray-400 dark:border-l-gray-500 dark:border-t-gray-500 dark:border-r-gray-800 dark:border-b-gray-800 rounded-sm ' key={item.title} href={item.link}>
                       {isActivePath(pathname, item.link) ? <div className='w-2 h-2 bg-neutral-200 red:bg-red-400 amber:bg-amber-400 emerald:bg-emerald-400 cyan:bg-cyan-400 purple:bg-purple-400 fuchsia:bg-fuchsia-400 absolute rounded-full'/> : <div className='w-2 h-2 bg-slate-900 absolute rounded-full'/>}
                        {item.title}
                        </Link>
                ))}
                </div>
            ))}
                <div className='flex items-end w-32 h-full text-stone-700 dark:text-stone-900'>
    <svg
      viewBox="0 0 54.493111 9.5860271"
      role="img"
      aria-label="Signature"
      className=""
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      
      <g transform="translate(-62.693399,-86.07343)">
        <path
          d="m 66.328286,92.619809 -3.557235,0.953159 c 0,0 23.712114,1.311574 28.606974,0 0,0 1.95754,4.026097 4.28201,0 0,0 7.694665,2.949417 12.803205,0 5.10854,-2.949417 8.52119,-0.482137 8.52119,-0.482137 0,0 -11.35203,-10.346357 -19.993455,-5.357231 l -1.71211,0.988485 c 0,0 4.43487,0.0051 3.8419,2.218122 -0.59297,2.212999 1.939805,3.696895 1.939805,3.696895"
          stroke="currentColor"
          strokeWidth={0.600001}
          strokeLinecap="square"
          strokeLinejoin="miter"
          paintOrder="stroke fill markers"
        />
      </g>
    </svg>
    </div>
  
        </nav>
       
    </aside>
  )
}
