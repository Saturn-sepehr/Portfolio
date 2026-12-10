import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function Fullstack() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme="emerald"></ThemeChange>
      <SmTitle>Full stack</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">Check back soon for full stack projects.</Note>
      </Box>
    </div>
  )
}
