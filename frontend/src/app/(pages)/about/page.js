import { Box } from '@/Components/CRT/Common'
import ThemeChange from '@/Components/CRT/ThemeChanger'
import React from 'react'

export default function page() {
  return (
    <div>
        <ThemeChange theme='purple'></ThemeChange>
        <Box>test</Box>
    </div>
  )
}
