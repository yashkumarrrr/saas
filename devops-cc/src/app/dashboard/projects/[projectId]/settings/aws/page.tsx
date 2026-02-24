'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const AWS_ACCOUNTS = [
  { id: 'acc-1', name: 'Production Account', accountId: '123456789012', arn: 'arn:aws:iam::123456789012:role/DevOpsCommandCenterRole', region: 'us-east-1', status: 'connected', verifiedAt: '2h ago' },
  { id: 'acc-2', name: 'Staging Account',    accountId: '987654321098', arn: 'arn:aws:iam::987654321098:role/DevOpsCommandCenterRole', region: 'us-east-1', status: 'error',     verifiedAt: 'Never' },
]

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

export default function AwsSettingsPage({ params }: { params: { projectId: string } }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', arn: '', externalId: '', region: 'us-east-1' })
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
          AWS account connected successfully
        </div>
      )}

      {/* Connected accounts */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <p className="card-title">Connected AWS Accounts</p>
            <p className="text-xs text-slate-400 mt-0.5">Role ARN only — access keys are never stored</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm">+ Connect Account</button>
        </div>
        <div className="divide-y divide-slate-50">
          {AWS_ACCOUNTS.map(acc => (
            <div key={acc.id} className="p-5 flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">☁️</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-slate-800">{acc.name}</span>
                  {acc.status === 'connected'
                    ? <span className="badge badge-green">● Connected</span>
                    : <span className="badge badge-red">● Error</span>}
                </div>
                <p className="text-xs font-mono text-slate-500 truncate">{acc.arn}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                  <span>Account: {acc.accountId}</span>
                  <span>Region: {acc.region}</span>
                  <span>Verified: {acc.verifiedAt}</span>
                </div>
                {acc.status === 'error' && (
                  <p className="text-xs text-red-600 mt-1.5">⚠ AssumeRole failed — check IAM trust policy</p>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="btn-secondary btn-sm">Verify</button>
                <button className="btn-secondary btn-sm text-red-600 hover:text-red-700 hover:border-red-200">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card animate-slide-up">
          <div className="card-header">
            <p className="card-title">Connect New AWS Account</p>
          </div>
          <form onSubmit={handleSave} className="card-body space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-700 leading-relaxed">
              <strong>Security note:</strong> We use IAM Role assumption (STS AssumeRole). You never share access keys.
              Create a role in your AWS account with an external ID trust policy, then paste the ARN below.
            </div>
            <div>
              <label className="form-label">Display Name</label>
              <input required className="form-input" placeholder="e.g. Production Account"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="form-label">Role ARN</label>
              <input required className="form-input font-mono text-xs" placeholder="arn:aws:iam::123456789012:role/DevOpsCommandCenterRole"
                value={form.arn} onChange={e => setForm(f => ({ ...f, arn: e.target.value }))} />
              <p className="form-hint">The IAM role ARN to assume. Must have a trust policy allowing your EC2 instance role.</p>
            </div>
            <div>
              <label className="form-label">External ID</label>
              <input required className="form-input font-mono text-xs" placeholder="Stored encrypted · AES-256"
                value={form.externalId} onChange={e => setForm(f => ({ ...f, externalId: e.target.value }))} />
              <p className="form-hint">Must match the ExternalId condition in your IAM trust policy. Stored encrypted — never logged.</p>
            </div>
            <div>
              <label className="form-label">Default Region</label>
              <select className="form-input" value={form.region} onChange={e => setForm(f => ({ ...f, region: e.target.value }))}>
                {['us-east-1','us-east-2','us-west-1','us-west-2','eu-west-1','eu-central-1','ap-southeast-1'].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="button" className="btn-secondary">Test Connection</button>
              <button type="submit" className="btn-primary">Connect Account</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
