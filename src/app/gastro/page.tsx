import VenuePage from '@/components/VenuePage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Scalino All Day Gastro | Ρήγα Φεραίου, Πάτρα',
  description: 'Scalino All Day Gastro — Ρήγα Φεραίου 149, Πάτρα. Γαστρονομία, κρατήσεις, all day dining.',
}

export default function GastroPage() {
  return (
    <VenuePage venue={{
      id: 'gastro',
      name: 'Scalino All Day Gastro',
      subtitle: 'Γαστρονομία από πρωί ως βράδυ',
      description: 'Ένας χώρος που μεταμορφώνεται από πρωί ως αργά το βράδυ. Brunch, μεσημεριανό, ή βραδινό — πάντα με υλικά που σεβόμαστε.',
      address: 'Ρήγα Φεραίου 149, Πάτρα',
      phone: '2610 335 000',
      hours: 'Καθημερινά 09:00 – 00:00',
      instagramUrl: 'https://www.instagram.com',
      facebookUrl: 'https://www.facebook.com',
      accentColor: 'gastro',
      menuItems: [
        {
          category: 'Ορεκτικά',
          items: [
            { name: 'Ταραμοσαλάτα', description: 'Σπιτική συνταγή, φρέσκο ψωμί', price: '6.50€' },
            { name: 'Τυροπιτάκια', description: 'Χειροποίητα, τυρί φέτα & μυζήθρα', price: '7.00€' },
            { name: 'Μεζεδοπιατέλα', description: 'Επιλογή τοπικών τυριών & αλλαντικών', price: '12.00€' },
            { name: 'Μελιτζανοσαλάτα', description: 'Ψητή μελιτζάνα, σκόρδο, ελαιόλαδο', price: '6.00€' },
          ],
        },
        {
          category: 'Κυρίως Πιάτα',
          items: [
            { name: 'Μπιφτέκι Scalino', description: '200γρ beef, ψωμί brioche, fries', price: '14.00€' },
            { name: 'Σπαγγέτι με θαλασσινά', description: 'Γαρίδες, μύδια, σάλτσα ντομάτας', price: '16.50€' },
            { name: 'Σολομός στη σχάρα', description: 'Με λαχανικά εποχής & lemon butter', price: '17.00€' },
            { name: 'Risotto μανιταριών', description: 'Porcini, παρμεζάνα, τρούφα', price: '15.00€' },
          ],
        },
        {
          category: 'Brunch (09:00–14:00)',
          items: [
            { name: 'Eggs Benedict', description: 'Ποσέ αυγά, hollandaise, prosciutto', price: '11.00€' },
            { name: 'Pancakes', description: 'Με maple syrup & φρέσκα φρούτα', price: '9.50€' },
            { name: 'Πλήρες Αγγλικό', description: 'Αυγά, μπέικον, λουκάνικο, φασόλια', price: '13.00€' },
          ],
        },
        {
          category: 'Επιδόρπια',
          items: [
            { name: 'Κρέμα καταλάνα', description: 'Κλασική, με κρούστα καραμέλας', price: '6.50€' },
            { name: 'Σοκολατένιο fondant', description: 'Ζεστό, με παγωτό βανίλια', price: '7.50€' },
            { name: 'Cheesecake New York', description: 'Με coulis βατόμουρου', price: '6.50€' },
          ],
        },
      ],
    }} />
  )
}
