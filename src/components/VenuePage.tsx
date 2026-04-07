'use client'

import Link from 'next/link'
import { MapPin, Phone, Clock, Instagram, Facebook, ArrowLeft, Calendar } from 'lucide-react'
import ChatWidget from './ChatWidget'

export interface VenueConfig {
  id: string
  name: string
  subtitle: string
  description: string
  address: string
  phone: string
  hours: string
  instagramUrl: string
  facebookUrl: string
  accentColor: 'caffe' | 'gastro'
  menuItems: { category: string; items: { name: string; description: string; price: string }[] }[]
}

export default function VenuePage({ venue }: { venue: VenueConfig }) {
  const isCaffe = venue.accentColor === 'caffe'

  return (
    <div className="min-h-screen bg-scalino-white">

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-scalino-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-scalino-black transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> Scalino
          </Link>
          <span className="font-display text-lg font-semibold">{venue.name}</span>
          <div className="flex items-center gap-3">
            <a href={venue.instagramUrl} target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-scalino-black transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={venue.facebookUrl} target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-scalino-black transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="pt-20 min-h-[60vh] bg-scalino-black text-scalino-white flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>
        <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
          <p className="text-scalino-gold text-sm tracking-[0.3em] uppercase mb-4">Πάτρα, Ελλάδα</p>
          <h1 className="font-display text-5xl md:text-7xl font-semibold mb-4">{venue.name}</h1>
          <p className="text-scalino-gold font-display text-xl italic mb-6">{venue.subtitle}</p>
          <p className="text-gray-400 max-w-lg text-lg leading-relaxed mb-10">{venue.description}</p>
          <button
            onClick={() => document.getElementById('chat-widget')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold"
          >
            <Calendar className="w-5 h-5" />
            Κράτηση τώρα
          </button>
        </div>
      </section>

      {/* ── Info Bar ── */}
      <section className="bg-scalino-gold py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center text-scalino-black">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium">{venue.address}</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-scalino-black/20" />
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 flex-shrink-0" />
            <a href={`tel:${venue.phone}`} className="font-medium hover:underline">{venue.phone}</a>
          </div>
          <div className="hidden md:block w-px h-6 bg-scalino-black/20" />
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium">{venue.hours}</span>
          </div>
        </div>
      </section>

      {/* ── Menu ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-scalino-gold text-sm tracking-[0.3em] uppercase mb-3">Γεύσεις</p>
            <h2 className="section-title">Ο κατάλογός μας</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {venue.menuItems.map((section) => (
              <div key={section.category} className="card p-6">
                <h3 className="font-display text-xl font-semibold mb-6 pb-4 border-b border-gray-100 text-scalino-gold">
                  {section.category}
                </h3>
                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div key={item.name} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-gray-500 text-sm">{item.description}</p>
                      </div>
                      <span className="font-semibold text-scalino-gold flex-shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chat / Reservation section ── */}
      <section id="chat-widget" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-scalino-gold text-sm tracking-[0.3em] uppercase mb-3">AI Assistant</p>
            <h2 className="section-title mb-4">Κράτηση & Πληροφορίες</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Το AI assistant μας είναι διαθέσιμο 24/7. Ρωτήστε ό,τι θέλετε ή κάντε κράτηση αμέσως.
            </p>
          </div>
          <ChatWidget venueId={venue.id} venueName={venue.name} />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-scalino-black py-10 px-6 text-center">
        <Link href="/" className="font-display text-2xl text-scalino-white hover:text-scalino-gold transition-colors">
          Scalino
        </Link>
        <p className="text-gray-600 text-sm mt-2">
          © {new Date().getFullYear()} Scalino · {venue.address}
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <a href={venue.instagramUrl} target="_blank" rel="noopener noreferrer"
            className="text-gray-600 hover:text-scalino-gold transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={venue.facebookUrl} target="_blank" rel="noopener noreferrer"
            className="text-gray-600 hover:text-scalino-gold transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
