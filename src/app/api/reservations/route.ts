import { NextRequest, NextResponse } from 'next/server'
import { createReservation, getReservations } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const venueId = searchParams.get('venueId') || undefined
  const reservations = await getReservations(venueId)
  // Sort newest first
  return NextResponse.json(reservations.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ))
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, date, time, guests, venueId, notes, source } = body

    if (!name || !phone || !date || !time || !guests || !venueId) {
      return NextResponse.json({ error: 'Λείπουν υποχρεωτικά πεδία' }, { status: 400 })
    }

    const reservation = await createReservation({
      name,
      phone,
      date,
      time,
      guests: Number(guests),
      venueId,
      notes: notes || '',
      source: source || 'manual',
    })

    return NextResponse.json(reservation, { status: 201 })
  } catch (error) {
    console.error('Reservation POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
