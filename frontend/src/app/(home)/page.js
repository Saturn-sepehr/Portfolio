"use client"
import { Box, BoxBtn, MdTitle, Note, SmTitle, Text, TextBtn } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'
import packageJson from "../../../package.json"
import Image from 'next/image'
import mobileguide from '../../../public/mobile guide.svg'
import desktopguide from '../../../public/desktop guide.svg'
import { useRouter } from 'next/navigation'
import { FileUser, Info } from 'lucide-react'


export default function Home() {
  const nav = useRouter()
const name = packageJson.username
  return (
    <div className='preserve'>
      <ThemeChange></ThemeChange>
      <Note className="typewriter">{name}@keihani:~$</Note>
      <div className='mt-10'>
      <MdTitle className="priority-7 typewriter time-1">Welcome to Portfolio OS</MdTitle>
      <Text className="priority-8 typewriter time-1 block lg:hidden">Portfolio sections are available in the menu.</Text>
      <Text className="priority-8 typewriter time-1 lg:block hidden">Portfolio sections are available in the sidebar.</Text>
      <Note className="priority-9 typewriter  time-1 mt-2">Personal information is available on the <TextBtn fn={() => nav.push("/about")} sound="/terminalbeep.ogg">[ About ]</TextBtn> page.</Note>


      <BoxBtn className="w-fit max-w-full h-20 mt-5 flex items-center justify-between flex-col curtain-horizontal priority-9" fn={() => nav.push("/about")} sound="/terminalbeep.ogg"><p>Go to About page</p><Info></Info></BoxBtn>
      <BoxBtn className="w-fit max-w-full h-20 mt-5 flex items-center justify-between flex-col priority-9 curtain-horizontal" fn={() => nav.push("/resume")} sound="/terminalbeep.ogg"><p>Go to Resume</p><FileUser></FileUser></BoxBtn>

      </div>

      <div className="">
        <Box className="w-fit max-w-full mt-10 priority-9 curtain-horizontal">
          <SmTitle>Controls</SmTitle>
          <Image src={mobileguide} alt='Portfolio OS mobile guide ' className="h-auto w-auto block lg:hidden max-w-full"></Image>
          <Image src={desktopguide} alt='Portfolio OS desktop guide' className="h-auto w-auto hidden lg:block max-w-full"></Image>
        </Box>

      </div>
    </div>
  )
}
