"use client"

import { Button } from '@/components/ui/button'
import { createVideo } from '@/app/create/actions'

export default function TestPage() {
    const handleTest = async () => {
        const video = await createVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
        console.log(video)
    }
  return (
    <div>
        <Button onClick={handleTest}>Test</Button>
    </div>
  )
}
