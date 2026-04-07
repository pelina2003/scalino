import VenuePage from '@/components/VenuePage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Scalino Caffe | Αγίου Νικολάου, Πάτρα',
  description: 'Scalino Caffe — Αγίου Νικολάου 67-69, Πάτρα. Καφέ, γλυκά, all day snacks.',
}

export default function CaffePage() {
  return (
    <VenuePage venue={{
      id: 'caffe',
      name: 'Scalino Caffe',
      subtitle: 'Η τέχνη του καφέ',
      description: 'Ξεκινήστε τη μέρα σας με τον τέλειο καφέ. Στο Scalino Caffe κάθε φλιτζάνι είναι μια υπόσχεση ποιότητας και φροντίδας.',
      address: 'Αγίου Νικολάου 67-69, Πάτρα',
      phone: '2610 222 226',
      hours: 'Καθημερινά 09:00 – 00:00',
      instagramUrl: 'https://www.instagram.com',
      facebookUrl: 'https://www.facebook.com',
      accentColor: 'caffe',
      menuItems: [
        {
          category: 'Καφέδες',
          items: [
            { name: 'Espresso', description: 'Single shot, 100% Arabica', price: '2.50€' },
            { name: 'Cappuccino', description: 'Espresso με αφρόγαλα', price: '3.50€' },
            { name: 'Latte', description: 'Espresso με steamed milk', price: '4.00€' },
            { name: 'Cold Brew', description: '12ωρη εκχύλιση, σερβίρεται παγωμένο', price: '4.50€' },
          ],
        },
        {
          category: 'Γλυκά & Snacks',
          items: [
            { name: 'Croissant βουτύρου', description: 'Φρέσκο κάθε μέρα', price: '2.80€' },
            { name: 'Cheesecake', description: 'Με coulis φράουλα', price: '5.50€' },
            { name: 'Toast αβοκάντο', description: 'Sourdough, αβοκάντο, ποσέ αυγό', price: '7.00€' },
            { name: 'Smoothie bowl', description: 'Μπανάνα, μύρτιλα, granola', price: '7.50€' },
          ],
        },
        {
          category: 'Χυμοί & Αναψυκτικά',
          items: [
            { name: 'Φρέσκος χυμός πορτοκάλι', description: 'Στυμμένος την ώρα', price: '4.00€' },
            { name: 'Smoothie φρούτων', description: 'Εποχιακά φρούτα', price: '5.50€' },
            { name: 'Λεμονάδα σπιτική', description: 'Με φρέσκο λεμόνι και μέντα', price: '4.50€' },
          ],
        },
        {
          category: 'Specialty Coffees',
          items: [
            { name: 'Flat White', description: 'Double ristretto με microfoam', price: '4.00€' },
            { name: 'Pour Over', description: 'Filter coffee, single origin', price: '5.00€' },
            { name: 'Matcha Latte', description: 'Premium matcha, oat milk', price: '5.50€' },
          ],
        },
      ],
    }} />
  )
}
