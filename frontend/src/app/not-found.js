"use client"
import { Box, Note, Text, TextBtn } from '@/Components/CRT/Common'
import SiteLayout from '@/Components/SiteLayout'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import packageJson from "../../package.json"
const name = packageJson.username
export default function NotFound() {
  const pathname = usePathname()
  const nav = useRouter()
  return (
    <SiteLayout>
      <>
        <Text>~/home/{name}{pathname} x</Text>
        <Note>Congratulations! It appears that you managed to find a page that does not exist!</Note>
        <TextBtn className="w-max grow-0 shrink-0" fn={() => nav.back()} sound="/terminalerror">[ return ]</TextBtn>
      </>
    </SiteLayout>
  )
}
