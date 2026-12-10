import { Box, Divider, Note, SmTitle, Text } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function Frontend() {
  return (
    <div className="flex flex-col gap-4">
      <ThemeChange theme="cyan"></ThemeChange>
      <SmTitle>Frontend</SmTitle>
      <Divider></Divider>
      <Box>
        <Text>This page is under construction.</Text>
        <Note className="mt-2 text-neutral-500">Check back soon for frontend projects.</Note>
      </Box>
    </div>
  )
}
