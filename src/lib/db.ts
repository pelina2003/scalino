/**
 * Simple file-based database using JSON files.
 * For production, replace with Supabase/PostgreSQL.
 */

import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function readJSON<T>(filename: string, defaultValue: T): T {
  ensureDataDir()
  const filepath = path.join(DATA_DIR, filename)
  if (!fs.existsSync(filepath)) {
    writeJSON(filename, defaultValue)
    return defaultValue
  }
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf-8'))
  } catch {
    return defaultValue
  }
}

function writeJSON<T>(filename: string, data: T): void {
  ensureDataDir()
  const filepath = path.join(DATA_DIR, filename)
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8')
}

// ── Types ──────────────────────────────────────────────────────────

export interface VenueSettings {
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
  updatedAt: string
}

export interface Reservation {
  id: string
  venueId: string
  name: string
  phone: string
  date: string
  time: string
  guests: number
  notes: string
  status: 'pending' | 'confirmed' | 'cancelled'
  source: 'chat' | 'manual' | 'instagram'
  createdAt: string
}

// ── Default Settings ────────────────────────────────────────────────

const defaultSettings: Record<string, VenueSettings> = {
  caffe: {
    id: 'caffe',
    name: 'Scalino Caffe',
    address: 'Αγίου Νικολάου 67-69, Πάτρα',
    phone: '2610 222 226',
    hours: 'Καθημερινά 09:00 – 00:00',
    tables: 12,
    maxPerTable: 6,
    extraInfo: 'Specialty coffee bar. Διαθέσιμες κρατήσεις για 2+ άτομα.',
    instagramUrl: 'https://www.instagram.com/scalino_caffe',
    facebookUrl: 'https://www.facebook.com/scalino',
    updatedAt: new Date().toISOString(),
  },
  gastro: {
    id: 'gastro',
    name: 'Scalino All Day Gastro',
    address: 'Ρήγα Φεραίου 149, Πάτρα',
    phone: '2610 335 000',
    hours: 'Καθημερινά 09:00 – 00:00',
    tables: 20,
    maxPerTable: 8,
    extraInfo: 'All day dining. Brunch 09:00-14:00. Κρατήσεις δεκτές για 2-8 άτομα.',
    instagramUrl: 'https://www.instagram.com/scalino_gastro',
    facebookUrl: 'https://www.facebook.com/scalino',
    updatedAt: new Date().toISOString(),
  },
}

// ── Venue Settings CRUD ────────────────────────────────────────────

export async function getVenueSettings(venueId: string): Promise<VenueSettings> {
  const allSettings = readJSON<Record<string, VenueSettings>>('settings.json', defaultSettings)
  return allSettings[venueId] || defaultSettings[venueId] || defaultSettings['caffe']
}

export async function getAllVenueSettings(): Promise<Record<string, VenueSettings>> {
  return readJSON<Record<string, VenueSettings>>('settings.json', defaultSettings)
}

export async function updateVenueSettings(venueId: string, updates: Partial<VenueSettings>): Promise<VenueSettings> {
  const allSettings = readJSON<Record<string, VenueSettings>>('settings.json', defaultSettings)
  const current = allSettings[venueId] || defaultSettings[venueId]
  const updated = { ...current, ...updates, id: venueId, updatedAt: new Date().toISOString() }
  allSettings[venueId] = updated
  writeJSON('settings.json', allSettings)
  return updated
}

// ── Reservations CRUD ──────────────────────────────────────────────

export async function getReservations(venueId?: string): Promise<Reservation[]> {
  const all = readJSON<Reservation[]>('reservations.json', [])
  if (venueId) return all.filter(r => r.venueId === venueId)
  return all
}

export async function createReservation(data: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Promise<Reservation> {
  const all = readJSON<Reservation[]>('reservations.json', [])
  const reservation: Reservation = {
    ...data,
    id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  all.push(reservation)
  writeJSON('reservations.json', all)
  return reservation
}

export async function updateReservationStatus(id: string, status: Reservation['status']): Promise<Reservation | null> {
  const all = readJSON<Reservation[]>('reservations.json', [])
  const idx = all.findIndex(r => r.id === id)
  if (idx === -1) return null
  all[idx] = { ...all[idx], status }
  writeJSON('reservations.json', all)
  return all[idx]
}

export async function deleteReservation(id: string): Promise<boolean> {
  const all = readJSON<Reservation[]>('reservations.json', [])
  const filtered = all.filter(r => r.id !== id)
  if (filtered.length === all.length) return false
  writeJSON('reservations.json', filtered)
  return true
}

// ── Admin Auth ─────────────────────────────────────────────────────

export function verifyAdminPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD || 'scalino2024'
  return password === adminPassword
}
