'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2 } from 'lucide-react'
import clsx from 'clsx'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatWidgetProps {
  venueId: string
  venueName: string
}

export default function ChatWidget({ venueId, venueName }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Γεια σας! 👋 Είμαι το AI assistant του **${venueName}**.\n\nΜπορώ να σας βοηθήσω με:\n• 📅 **Κρατήσεις** τραπεζιού\n• 🍽️ Πληροφορίες για το **μενού**\n• 🕐 **Ώρες** λειτουργίας\n• 📍 Οδηγίες **τοποθεσίας**\n\nΠώς μπορώ να σας εξυπηρετήσω;`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: Message = { role: 'user', content: text, timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          venueId,
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await res.json()
      if (data.message) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
        }])
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Λυπάμαι, κάτι πήγε στραβά. Παρακαλώ επικοινωνήστε μαζί μας στο τηλέφωνο.',
        timestamp: new Date(),
      }])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const quickActions = [
    { label: '📅 Κράτηση τραπεζιού', text: 'Θέλω να κάνω κράτηση τραπεζιού' },
    { label: '🍽️ Δείτε μενού', text: 'Τι έχετε στο μενού;' },
    { label: '🕐 Ώρες λειτουργίας', text: 'Ποιες είναι οι ώρες σας;' },
    { label: '📍 Πώς να έρθω', text: 'Πού βρίσκεστε;' },
  ]

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden max-w-2xl mx-auto">

      {/* Header */}
      <div className="bg-scalino-black p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-scalino-gold flex items-center justify-center">
          <Bot className="w-5 h-5 text-scalino-black" />
        </div>
        <div>
          <p className="text-white font-semibold">{venueName}</p>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <p className="text-green-400 text-xs">Online τώρα</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={clsx('flex gap-3 animate-slide-up', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
            {/* Avatar */}
            <div className={clsx(
              'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
              msg.role === 'assistant' ? 'bg-scalino-gold' : 'bg-scalino-black'
            )}>
              {msg.role === 'assistant'
                ? <Bot className="w-4 h-4 text-scalino-black" />
                : <User className="w-4 h-4 text-white" />
              }
            </div>

            {/* Bubble */}
            <div className={clsx(
              'max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
              msg.role === 'assistant'
                ? 'bg-white text-scalino-black shadow-sm rounded-tl-sm border border-gray-100'
                : 'bg-scalino-black text-white rounded-tr-sm'
            )}>
              {msg.content.split('\n').map((line, j) => (
                <p key={j} className={j > 0 ? 'mt-1' : ''}>
                  {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                </p>
              ))}
              <p className={clsx('text-xs mt-2', msg.role === 'assistant' ? 'text-gray-400' : 'text-gray-400')}>
                {msg.timestamp.toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-scalino-gold flex items-center justify-center">
              <Bot className="w-4 h-4 text-scalino-black" />
            </div>
            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-100 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-scalino-gold" />
              <span className="text-sm text-gray-500">Γράφω...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick actions */}
      {messages.length <= 1 && (
        <div className="px-4 py-3 bg-white border-t border-gray-100 flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => { setInput(action.text); inputRef.current?.focus() }}
              className="text-xs bg-gray-100 hover:bg-scalino-gold/20 hover:text-scalino-black text-gray-600 px-3 py-1.5 rounded-full transition-all"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100 flex gap-3">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Γράψτε το μήνυμά σας..."
          className="flex-1 bg-gray-100 rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-scalino-gold/50 transition-all"
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="w-11 h-11 bg-scalino-black rounded-full flex items-center justify-center hover:bg-scalino-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  )
}
