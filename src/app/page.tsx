'use client'

import Link from 'next/link'
import { Coffee, UtensilsCrossed, MapPin, Phone, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-scalino-black text-scalino-white">

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Gold line top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-scalino-gold" />

        <div className="relative z-10 animate-fade-in">
          <p className="text-scalino-gold text-sm tracking-[0.3em] uppercase mb-6">Πάτρα, Ελλάδα</p>
          <h1 className="font-display text-6xl md:text-8xl font-semibold mb-6 tracking-tight">
            Scalino
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed">
            Δύο μοναδικές εμπειρίες. Μία φιλοσοφία.
          </p>

          {/* Two venue cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Link href="/caffe" className="group relative overflow-hidden rounded-2xl border border-white/10 p-8 hover:border-scalino-gold/50 transition-all duration-500 hover:bg-white/5 text-left">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scalino-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Coffee className="w-8 h-8 text-scalino-gold mb-4" />
              <h2 className="font-display text-2xl font-semibold mb-2">Scalino Caffe</h2>
              <p className="text-gray-400 text-sm mb-4">Αγίου Νικολάου 67-69</p>
              <span className="inline-flex items-center gap-1 text-scalino-gold text-sm group-hover:gap-2 transition-all">
                Ανακαλύψτε <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link href="/gastro" className="group relative overflow-hidden rounded-2xl border border-white/10 p-8 hover:border-scalino-gold/50 transition-all duration-500 hover:bg-white/5 text-left">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scalino-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <UtensilsCrossed className="w-8 h-8 text-scalino-gold mb-4" />
              <h2 className="font-display text-2xl font-semibold mb-2">Scalino Gastro</h2>
              <p className="text-gray-400 text-sm mb-4">Ρήγα Φεραίου 149</p>
              <span className="inline-flex items-center gap-1 text-scalino-gold text-sm group-hover:gap-2 transition-all">
                Ανακαλύψτε <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Gold line bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-transparent to-scalino-gold opacity-30" />

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent animate-bounce-subtle" />
        </div>
      </section>

      {/* ── About section ── */}
      <section className="py-24 px-6 bg-scalino-white text-scalino-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-scalino-gold text-sm tracking-[0.3em] uppercase mb-4">Η ιστορία μας</p>
              <h2 className="section-title mb-6">Πάθος για<br />γεύση & ποιότητα</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Στο Scalino πιστεύουμε ότι κάθε στιγμή αξίζει να γίνει ανάμνηση.
                Από τον πρώτο καφέ το πρωί ως το τελευταίο γεύμα της νύχτας,
                είμαστε εδώ για να δημιουργήσουμε εμπειρίες που μένουν.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-scalino-black hover:text-scalino-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span className="text-sm">Instagram</span>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-scalino-black hover:text-scalino-gold transition-colors">
                  <Facebook className="w-5 h-5" />
                  <span className="text-sm">Facebook</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-scalino-black text-scalino-white rounded-2xl p-6 col-span-2">
                <p className="font-display text-4xl font-semibold text-scalino-gold mb-2">2</p>
                <p className="text-gray-300">Μοναδικοί χώροι στην Πάτρα</p>
              </div>
              <div className="border border-gray-200 rounded-2xl p-6">
                <Coffee className="w-6 h-6 text-scalino-gold mb-3" />
                <p className="font-semibold">Caffe</p>
                <p className="text-gray-500 text-sm">Αγ. Νικολάου 67-69</p>
              </div>
              <div className="border border-gray-200 rounded-2xl p-6">
                <UtensilsCrossed className="w-6 h-6 text-scalino-gold mb-3" />
                <p className="font-semibold">All Day Gastro</p>
                <p className="text-gray-500 text-sm">Ρήγα Φεραίου 149</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Reservations ── */}
      <section className="py-24 px-6 bg-scalino-gold">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-scalino-black mb-6">
            Κάντε κράτηση τώρα
          </h2>
          <p className="text-scalino-black/70 mb-10 text-lg">
            Το AI assistant μας είναι διαθέσιμο 24/7 για κρατήσεις και ερωτήσεις.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/caffe" className="bg-scalino-black text-white px-8 py-4 rounded-full font-medium hover:opacity-80 transition-all hover:scale-105 inline-flex items-center gap-2">
              <Coffee className="w-5 h-5" /> Scalino Caffe
            </Link>
            <Link href="/gastro" className="bg-scalino-black text-white px-8 py-4 rounded-full font-medium hover:opacity-80 transition-all hover:scale-105 inline-flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5" /> All Day Gastro
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-scalino-black py-12 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-gray-400 text-sm">
          <div>
            <h3 className="font-display text-xl text-white mb-3">Scalino</h3>
            <p>Πάτρα, Ελλάδα</p>
          </div>
          <div>
            <p className="text-white font-medium mb-3">Scalino Caffe</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Αγίου Νικολάου 67-69</p>
            <p className="flex items-center gap-2 mt-1"><Phone className="w-4 h-4" /> 2610 222 226</p>
            <p className="flex items-center gap-2 mt-1"><Clock className="w-4 h-4" /> 09:00 – 00:00</p>
          </div>
          <div>
            <p className="text-white font-medium mb-3">All Day Gastro</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Ρήγα Φεραίου 149</p>
            <p className="flex items-center gap-2 mt-1"><Phone className="w-4 h-4" /> 2610 335 000</p>
            <p className="flex items-center gap-2 mt-1"><Clock className="w-4 h-4" /> 09:00 – 00:00</p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 pt-8 border-t border-white/10 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} Scalino. Designed with care in Πάτρα.
          <span className="mx-4">·</span>
          <Link href="/admin/login" className="hover:text-gray-400 transition-colors">Είσοδος διαχειριστή</Link>
        </div>
      </footer>
    </main>
  )
}
