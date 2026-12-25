import { NextRequest, NextResponse } from 'next/server'
import { sendInquiry } from '@/lib/contact'

// .server.ts: only the build for a server has this route (next.config.ts). The plain-files build uses cloudflare/worker.ts.
export async function POST(req: NextRequest) {
  const { status, answer } = await sendInquiry(await req.json().catch(() => null), process.env.RESEND_API_KEY)
  return NextResponse.json(answer, { status })
}
