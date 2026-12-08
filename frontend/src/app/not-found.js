"use client"
import { Box, Note, Text, TextBtn } from '@/Components/CRT/Common'
import Display from '@/Components/Display'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'

export default function NotFound() {
  const pathname = usePathname()
  const nav = useRouter()
  return (
  
        <Box className="max-w-[50%] text-center">
          <Text>~/home/sepehr{pathname} x</Text>
          <Note>Congratulations! It appears that you managed to find a page that does not exist!</Note>
          <TextBtn fn={() => nav.back()}>[ return ]</TextBtn>
        </Box>

  )
}
