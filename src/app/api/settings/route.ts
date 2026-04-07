import { NextRequest, NextResponse } from 'next/server'
import { getAllVenueSettings, updateVenueSettings } from '@/lib/db'

export async function GET() {
  const settings = await getAllVenueSettings()
  return NextResponse.json(settings)
}

export async function PATCH(req: NextRequest) {
  try {
    const { venueId, ...updates } = await req.json()
    if (!venueId) return NextResponse.json({ error: 'venueId required' }, { status: 400 })
    const updated = await updateVenueSettings(venueId, updates)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
