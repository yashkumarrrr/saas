'use client'

import { useState, useRef, useEffect } from 'react'

interface Message { role: 'user' | 'assistant'; content: string; ts: string }

const INITIAL: Message[] = [
  {
    role: 'assistant',
    content: `Hello! I'm your DevOps assistant with full context of **prod-platform**.

**Current snapshot injected:**
- 12 EC2 instances (10 running, 2 stopped)
- 3 RDS databases (all available)
- 2 EKS clusters (8 nodes total)
- 2 VPCs configured
- Latest CI/CD: 2 passed, 1 failed (security scan on feature/auth)
- CPU avg 24h: 34% · Peak: 78%

Ask me anything about your infrastructure.`,
    ts: 'Just now',
  },
]

const SUGGESTIONS = [
  'Why did the security scan fail?',
  'Is my CPU usage normal?',
  'What EC2 instances are stopped?',
  'How do I reduce RDS costs?',
]

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0">⚡</div>
      <div className="chat-bubble-ai flex items-center gap-1 py-4">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(text?: string) {
    const content = text || input.trim()
    if (!content || loading) return
    setInput('')
    const userMsg: Message = { role: 'user', content, ts: 'Just now' }
    setMessages(m => [...m, userMsg])
    setLoading(true)

    try {
      const res = await fetch(`/api/projects/proj-1/ai/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('access_token')}` },
        body: JSON.stringify({ message: content, conversationId: 'conv-1' }),
      })
      const data = await res.json()
      const reply = data?.data?.reply || "I couldn't reach the AI service. Please check your API key configuration."
      setMessages(m => [...m, { role: 'assistant', content: reply, ts: 'Just now' }])
    } catch {
      setMessages(m => [...m, {
        role: 'assistant',
        content: "⚠️ I couldn't connect to the AI backend. Make sure `ANTHROPIC_API_KEY` is set in your environment.",
        ts: 'Just now',
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col" style={{ height: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h1 className="page-title">AI DevOps Assistant</h1>
          <p className="page-sub">Context-aware · Powered by Claude · prod-platform snapshot loaded</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-green">⚡ Context loaded</span>
          <button onClick={() => setMessages(INITIAL)} className="btn-secondary btn-sm">New chat</button>
        </div>
      </div>

      {/* Context banner */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-blue-50 border border-blue-100 rounded-xl mb-4 flex-shrink-0">
        <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs text-blue-700">
          <strong>Snapshot injected:</strong> 12 EC2 · 3 RDS · 2 EKS · 4 workflow runs · 24h CloudWatch metrics
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-start gap-3 animate-fade-in ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 font-bold ${
              m.role === 'assistant'
                ? 'bg-blue-600 text-white'
                : 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
            }`}>
              {m.role === 'assistant' ? '⚡' : 'JD'}
            </div>
            <div className={m.role === 'assistant' ? 'chat-bubble-ai' : 'chat-bubble-user'}>
              <p className="whitespace-pre-wrap leading-relaxed text-sm">{m.content}</p>
              <p className={`text-[10px] mt-2 ${m.role === 'assistant' ? 'text-slate-400' : 'text-blue-200'}`}>{m.ts}</p>
            </div>
          </div>
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 mb-3 flex-shrink-0">
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => send(s)}
              className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 flex-shrink-0">
        <textarea
          rows={1}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Ask about your infrastructure... (Enter to send)"
          className="form-input flex-1 resize-none py-3 min-h-[48px]"
          disabled={loading}
        />
        <button onClick={() => send()} disabled={loading || !input.trim()}
          className="btn-primary px-4 flex-shrink-0 self-end disabled:opacity-50 disabled:cursor-not-allowed">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  )
}
