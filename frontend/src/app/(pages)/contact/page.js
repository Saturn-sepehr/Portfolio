import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function Contact() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme=""></ThemeChange>
      <SmTitle>Contact forum</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">The contact form will be available soon.</Note>
      </Box>
    </div>
  )
}
