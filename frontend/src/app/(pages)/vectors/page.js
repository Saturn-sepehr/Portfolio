import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function Vectors() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme="amber"></ThemeChange>
      <SmTitle>Vector illustrations</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">Check back soon for vector illustrations.</Note>
      </Box>
    </div>
  )
}
