import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function About() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme="purple"></ThemeChange>
      <SmTitle>About me</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">A little about me will live here soon.</Note>
      </Box>
    </div>
  )
}
