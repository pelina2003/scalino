'use client'

import { useState, useEffect } from 'react'
import { Calendar, Settings, LogOut, Coffee, UtensilsCrossed, Check, X, Trash2, Clock, Users, Phone, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import clsx from 'clsx'

interface Reservation {
  id: string
  venueId: string
  name: string
  phone: string
  date: string
  time: string
  guests: number
  notes: string
  status: 'pending' | 'confirmed' | 'cancelled'
  source: string
  createdAt: string
}

interface VenueSettings {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  tables: number
  maxPerTable: number
  extraInfo: string
  instagramUrl: string
  facebookUrl: string
}

type Tab = 'reservations' | 'settings'
type VenueFilter = 'all' | 'caffe' | 'gastro'

export default function AdminDashboard() {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('reservations')
  const [venueFilter, setVenueFilter] = useState<VenueFilter>('all')
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [settings, setSettings] = useState<Record<string, VenueSettings>>({})
  const [editingVenue, setEditingVenue] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<VenueSettings>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    setLoading(true)
    const [resData, settingsData] = await Promise.all([
      fetch('/api/reservations').then(r => r.json()),
      fetch('/api/settings').then(r => r.json()),
    ])
    setReservations(resData)
    setSettings(settingsData)
    setLoading(false)
  }

  async function updateStatus(id: string, status: Reservation['status']) {
    const res = await fetch(`/api/reservations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r))
      toast.success(status === 'confirmed' ? '✅ Επιβεβαιώθηκε!' : '❌ Ακυρώθηκε')
    }
  }

  async function deleteReservation(id: string) {
    if (!confirm('Να διαγραφεί η κράτηση;')) return
    const res = await fetch(`/api/reservations/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setReservations(prev => prev.filter(r => r.id !== id))
      toast.success('Διαγράφηκε')
    }
  }

  async function saveSettings(venueId: string) {
    const res = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ venueId, ...editForm }),
    })
    if (res.ok) {
      const updated = await res.json()
      setSettings(prev => ({ ...prev, [venueId]: updated }))
      setEditingVenue(null)
      toast.success('Αποθηκεύτηκε!')
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' })
    router.push('/admin/login')
  }

  const filteredReservations = reservations.filter(r =>
    venueFilter === 'all' ? true : r.venueId === venueFilter
  )

  const pendingCount = reservations.filter(r => r.status === 'pending').length

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  }
  const statusLabels = { pending: 'Εκκρεμεί', confirmed: 'Επιβεβαιωμένη', cancelled: 'Ακυρωμένη' }
  const sourceLabels: Record<string, string> = { chat: '🤖 Chat', manual: '✍️ Χειροκίνητη', instagram: '📸 Instagram' }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Sidebar ── */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-scalino-black text-white flex flex-col z-30">
        <div className="p-6 border-b border-white/10">
          <h1 className="font-display text-2xl">Scalino</h1>
          <p className="text-gray-500 text-xs mt-1">Πάνελ Διαχείρισης</p>
        </div>

        <nav className="p-4 flex-1 space-y-1">
          <button
            onClick={() => setTab('reservations')}
            className={clsx('w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all', tab === 'reservations' ? 'bg-scalino-gold text-scalino-black font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5')}
          >
            <Calendar className="w-5 h-5" />
            Κρατήσεις
            {pendingCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setTab('settings')}
            className={clsx('w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all', tab === 'settings' ? 'bg-scalino-gold text-scalino-black font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5')}
          >
            <Settings className="w-5 h-5" />
            Ρυθμίσεις
          </button>
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <a href="/caffe" target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-gray-300 text-xs px-2 py-1.5 transition-colors">
            <Coffee className="w-4 h-4" /> Caffe site
          </a>
          <a href="/gastro" target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-gray-300 text-xs px-2 py-1.5 transition-colors">
            <UtensilsCrossed className="w-4 h-4" /> Gastro site
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 text-gray-500 hover:text-red-400 text-xs px-2 py-1.5 transition-colors mt-2">
            <LogOut className="w-4 h-4" /> Αποσύνδεση
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="ml-64 p-8">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-scalino-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : tab === 'reservations' ? (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-semibold">Κρατήσεις</h2>
                <p className="text-gray-500 text-sm mt-1">{filteredReservations.length} σύνολο · {pendingCount} εκκρεμούν</p>
              </div>
              {/* Venue filter */}
              <div className="flex bg-white rounded-xl border border-gray-200 p-1 gap-1">
                {(['all', 'caffe', 'gastro'] as VenueFilter[]).map(v => (
                  <button key={v} onClick={() => setVenueFilter(v)}
                    className={clsx('px-4 py-1.5 rounded-lg text-sm transition-all', venueFilter === v ? 'bg-scalino-black text-white' : 'text-gray-500 hover:text-gray-700')}>
                    {v === 'all' ? 'Όλα' : v === 'caffe' ? '☕ Caffe' : '🍽️ Gastro'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredReservations.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Δεν υπάρχουν κρατήσεις ακόμα</p>
                </div>
              ) : filteredReservations.map(r => (
                <div key={r.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{r.name}</h3>
                        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', statusColors[r.status])}>
                          {statusLabels[r.status]}
                        </span>
                        <span className="text-xs text-gray-400">{sourceLabels[r.source] || r.source}</span>
                        <span className="text-xs text-gray-400 ml-auto">
                          {r.venueId === 'caffe' ? '☕ Caffe' : '🍽️ Gastro'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-scalino-gold" />
                          {new Date(r.date).toLocaleDateString('el-GR', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-scalino-gold" />
                          {r.time}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-scalino-gold" />
                          {r.guests} άτομα
                        </span>
                        <a href={`tel:${r.phone}`} className="flex items-center gap-1.5 hover:text-scalino-black">
                          <Phone className="w-4 h-4 text-scalino-gold" />
                          {r.phone}
                        </a>
                      </div>
                      {r.notes && <p className="mt-2 text-sm text-gray-400 italic">{r.notes}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {r.status === 'pending' && (
                        <>
                          <button onClick={() => updateStatus(r.id, 'confirmed')}
                            className="w-9 h-9 bg-green-100 hover:bg-green-200 text-green-600 rounded-xl flex items-center justify-center transition-colors" title="Επιβεβαίωση">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => updateStatus(r.id, 'cancelled')}
                            className="w-9 h-9 bg-red-100 hover:bg-red-200 text-red-500 rounded-xl flex items-center justify-center transition-colors" title="Ακύρωση">
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button onClick={() => deleteReservation(r.id)}
                        className="w-9 h-9 bg-gray-100 hover:bg-red-100 text-gray-400 hover:text-red-500 rounded-xl flex items-center justify-center transition-colors" title="Διαγραφή">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Settings Tab */
          <div>
            <h2 className="text-2xl font-semibold mb-8">Ρυθμίσεις Καταστημάτων</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.values(settings).map(venue => (
                <div key={venue.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-scalino-black p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-white">
                      {venue.id === 'caffe' ? <Coffee className="w-5 h-5 text-scalino-gold" /> : <UtensilsCrossed className="w-5 h-5 text-scalino-gold" />}
                      <h3 className="font-semibold">{venue.name}</h3>
                    </div>
                    <button
                      onClick={() => { setEditingVenue(venue.id); setEditForm(venue) }}
                      className="text-scalino-gold hover:text-scalino-gold-light text-sm flex items-center gap-1 transition-colors"
                    >
                      Επεξεργασία <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {editingVenue === venue.id ? (
                    <div className="p-5 space-y-4">
                      {[
                        { key: 'name', label: 'Όνομα', type: 'text' },
                        { key: 'address', label: 'Διεύθυνση', type: 'text' },
                        { key: 'phone', label: 'Τηλέφωνο', type: 'text' },
                        { key: 'hours', label: 'Ώρες λειτουργίας', type: 'text' },
                        { key: 'tables', label: 'Αριθμός τραπεζιών', type: 'number' },
                        { key: 'maxPerTable', label: 'Μέγιστο άτομα/τραπέζι', type: 'number' },
                        { key: 'instagramUrl', label: 'Instagram URL', type: 'text' },
                        { key: 'facebookUrl', label: 'Facebook URL', type: 'text' },
                      ].map(field => (
                        <div key={field.key}>
                          <label className="text-xs text-gray-500 font-medium mb-1 block">{field.label}</label>
                          <input
                            type={field.type}
                            value={(editForm as Record<string, string | number>)[field.key] || ''}
                            onChange={e => setEditForm(prev => ({ ...prev, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }))}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-scalino-gold/50"
                          />
                        </div>
                      ))}
                      <div>
                        <label className="text-xs text-gray-500 font-medium mb-1 block">Επιπλέον πληροφορίες για το AI</label>
                        <textarea
                          value={editForm.extraInfo || ''}
                          onChange={e => setEditForm(prev => ({ ...prev, extraInfo: e.target.value }))}
                          rows={3}
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-scalino-gold/50 resize-none"
                          placeholder="πχ. Πάρκινγκ διαθέσιμο, Pet friendly, Ειδικό μενού για αλλεργίες..."
                        />
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button onClick={() => saveSettings(venue.id)} className="btn-primary text-sm py-2">
                          Αποθήκευση
                        </button>
                        <button onClick={() => setEditingVenue(null)} className="btn-outline text-sm py-2">
                          Ακύρωση
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 space-y-2 text-sm text-gray-600">
                      <p><span className="text-gray-400">Διεύθυνση:</span> {venue.address}</p>
                      <p><span className="text-gray-400">Τηλέφωνο:</span> {venue.phone}</p>
                      <p><span className="text-gray-400">Ώρες:</span> {venue.hours}</p>
                      <p><span className="text-gray-400">Τραπέζια:</span> {venue.tables} · Μέγιστο {venue.maxPerTable} άτομα/τραπέζι</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
