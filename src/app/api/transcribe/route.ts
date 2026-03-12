import { NextRequest, NextResponse } from 'next/server'
import { transcribeFromBytes } from '@/services/ai/whisperTranscriber'

export const maxDuration = 300
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const openaiKey = process.env.OPENAI_API_KEY
    if (!openaiKey) {
      return NextResponse.json({ error: 'NO_API_KEY', retryable: false }, { status: 500 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File | null
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const arrayBuffer = await file.arrayBuffer()
    const bytes = new Uint8Array(arrayBuffer)
    const ext = file.name.split('.').pop()?.toLowerCase() || 'mp4'

    const transcript = await transcribeFromBytes(bytes, ext, openaiKey)
    return NextResponse.json({ success: true, transcript })
  } catch (err: any) {
    return NextResponse.json({ error: err.message, retryable: true }, { status: 500 })
  }
}
