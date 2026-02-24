'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

function SettingsNav({ projectId }: { projectId: string }) {
  const pathname = usePathname()
  const links = [
    { label: 'AWS Accounts', href: `/dashboard/projects/${projectId}/settings/aws` },
    { label: 'GitHub',       href: `/dashboard/projects/${projectId}/settings/github` },
  ]
  return (
    <div className="flex gap-1 mb-6 border-b border-slate-200">
      {links.map(l => (
        <Link key={l.href} href={l.href}
          className={`tab-item ${pathname === l.href ? 'active' : ''}`}>
          {l.label}
        </Link>
      ))}
    </div>
  )
}

export default function GitHubSettingsPage({ params }: { params: { projectId: string } }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ owner: '', repo: '', token: '' })
  const [saved, setSaved] = useState(false)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
    setShowForm(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Settings</h1>
        <p className="page-sub">prod-platform · Configure AWS accounts and integrations</p>
      </div>

      <SettingsNav projectId={params.projectId} />

      {saved && (
        <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 animate-slide-up">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          GitHub integration saved successfully
        </div>
      )}

      {/* Connected repos */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <p className="card-title">GitHub Integration</p>
            <p className="text-xs text-slate-400 mt-0.5">Tokens stored encrypted · AES-256</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm">+ Connect Repo</button>
        </div>

        {/* Existing integration */}
        <div className="p-5 flex items-start gap-4">
          <div className="w-10 h-10 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-slate-800 font-mono">acme-corp / prod-platform</span>
              <span className="badge badge-green">● Connected</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span>PAT authentication</span>
              <span>Last synced: 4 minutes ago</span>
              <span>10 runs cached</span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="btn-secondary btn-sm">↻ Sync</button>
            <button className="btn-secondary btn-sm text-red-600">Disconnect</button>
          </div>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card animate-slide-up">
          <div className="card-header">
            <p className="card-title">Connect GitHub Repository</p>
          </div>
          <form onSubmit={handleSave} className="card-body space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed">
              Create a GitHub Personal Access Token with <strong>repo</strong> and <strong>actions:read</strong> scopes.
              Tokens are stored encrypted and never logged or exposed in API responses.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Owner / Organization</label>
                <input required className="form-input" placeholder="acme-corp"
                  value={form.owner} onChange={e => setForm(f => ({ ...f, owner: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Repository Name</label>
                <input required className="form-input" placeholder="prod-platform"
                  value={form.repo} onChange={e => setForm(f => ({ ...f, repo: e.target.value }))} />
              </div>
            </div>
            <div>
              <label className="form-label">Personal Access Token</label>
              <input required type="password" className="form-input font-mono text-xs" placeholder="ghp_••••••••••••••••••••••••••••••••••••••"
                value={form.token} onChange={e => setForm(f => ({ ...f, token: e.target.value }))} />
              <p className="form-hint">Requires: repo, actions:read · Stored encrypted · AES-256</p>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Connect Repository</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
