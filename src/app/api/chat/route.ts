import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'
import { getVenueSettings } from '@/lib/db'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { venueId, messages } = await req.json()

    if (!venueId || !messages?.length) {
      return NextResponse.json({ error: 'Missing venueId or messages' }, { status: 400 })
    }

    const settings = await getVenueSettings(venueId)

    const systemPrompt = `Είσαι ο AI assistant του ${settings.name}, ενός εστιατορίου/καφέ στην Πάτρα.

Πληροφορίες καταστήματος:
- Όνομα: ${settings.name}
- Διεύθυνση: ${settings.address}
- Τηλέφωνο: ${settings.phone}
- Ώρες λειτουργίας: ${settings.hours}
- Αριθμός τραπεζιών: ${settings.tables}
- Μέγιστο άτομα ανά τραπέζι: ${settings.maxPerTable}
${settings.extraInfo ? `- Επιπλέον πληροφορίες: ${settings.extraInfo}` : ''}

Απαντάς πάντα στα Ελληνικά. Είσαι φιλικός, επαγγελματικός και σύντομος.

Αν ο πελάτης θέλει να κάνει κράτηση, συλλέγεις:
1. Όνομα
2. Τηλέφωνο
3. Ημερομηνία (dd/mm/yyyy)
4. Ώρα
5. Αριθμό ατόμων (max ${settings.maxPerTable} ανά τραπέζι)

Όταν έχεις ΟΛΑ τα παραπάνω στοιχεία, επιβεβαίωσε την κράτηση και γράψε ΑΚΡΙΒΩΣ στο τέλος:
ΚΡΑΤΗΣΗ_ΟΛΟΚΛΗΡΩΘΗΚΕ:{"name":"ΟΝΟΜΑ","phone":"ΤΗΛΕΦΩΝΟ","date":"YYYY-MM-DD","time":"HH:MM","guests":ΑΡΙΘΜΟΣ}

Μην γράψεις το ΚΡΑΤΗΣΗ_ΟΛΟΚΛΗΡΩΘΗΚΕ αν δεν έχεις συλλέξει ΟΛΑ τα στοιχεία.`

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const assistantMessage = response.choices[0]?.message?.content || ''

    // Έλεγχος αν ολοκληρώθηκε κράτηση
    if (assistantMessage.includes('ΚΡΑΤΗΣΗ_ΟΛΟΚΛΗΡΩΘΗΚΕ:')) {
      const match = assistantMessage.match(/ΚΡΑΤΗΣΗ_ΟΛΟΚΛΗΡΩΘΗΚΕ:(\{.*?\})/)
      if (match) {
        try {
          const reservationData = JSON.parse(match[1])
          await saveReservation({ ...reservationData, venueId })
          const cleanMessage = assistantMessage.replace(/ΚΡΑΤΗΣΗ_ΟΛΟΚΛΗΡΩΘΗΚΕ:\{.*?\}/, '').trim()
          return NextResponse.json({
            message: cleanMessage || '✅ Η κράτησή σας καταχωρήθηκε επιτυχώς! Θα επικοινωνήσουμε μαζί σας για επιβεβαίωση.',
            reservationSaved: true,
          })
        } catch {
          // JSON parse failed, return as-is
        }
      }
    }

    return NextResponse.json({ message: assistantMessage })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function saveReservation(data: {
  name: string
  phone: string
  date: string
  time: string
  guests: number
  venueId: string
}) {
  try {
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, notes: '', source: 'chat' }),
    })
  } catch (error) {
    console.error('Failed to save reservation:', error)
  }
}
