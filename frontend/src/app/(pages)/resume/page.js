import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function Resume() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme="fuchsia"></ThemeChange>
      <SmTitle>Resume</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">My resume will be available here soon.</Note>
      </Box>
    </div>
  )
}
