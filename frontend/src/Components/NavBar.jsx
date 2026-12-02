import React from 'react'
import Display from './Display'
import Link from 'next/link'

export default function NavBar() {

    const categories = [
        {title : "Introduction" , items : [
            {title : "placeholder1" , link : "/placeholder"},
            {title : "placeholder2" ,  link : "/placeholder"},
            {title : "placeholder3" , link : "/placeholder"},
        ]},
                {title : "Introduction2" , items : [
            {title : "placeholder4" , link : "/placeholder"},
            {title : "placeholder5" , link : "/placeholder"},
            {title : "placeholder6" , link : "/placeholder"},
        ]},
                {title : "Introduction3" , items : [
            {title : "placeholder7" , link : "/placeholder"},
            {title : "placeholder8" , link : "/placeholder"},
            {title : "placeholder9" , link : "/placeholder"},
        ]},
    ]
  return (
   <aside className="h-full w-[10%] hidden lg:block shrink-0 md:w-64">
   
        <nav aria-label="Main" className="flex h-full flex-col gap-2 p-3 inset-shadow-sm rounded-3xl inset-shadow-stone-900">
            <Link className='bg-gray-600 rounded-sm text-center m-2'  href="/">Reset</Link>
            {categories.map((category) => (
                <div key={category.title} className='p-2 text-center border border-stone-900 flex flex-col gap-1 rounded-xl'>
                <p className='text-stone-700 dark:text-stone-900'>{category.title}</p>
                {category.items.map((item) => (
                    <Link className='bg-gray-600 rounded-sm' key={item.title} href={item.link}>{item.title}</Link>
                ))}
                </div>
            ))}
        </nav>

    </aside>
  )
}
