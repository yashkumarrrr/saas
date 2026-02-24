import Link from 'next/link'

const PROJECT = { id: 'proj-1', name: 'prod-platform', desc: 'Main production infrastructure', color: '#2563eb' }

const STATS = [
  { label: 'EC2 Instances', value: 12, sub: '10 running · 2 stopped', icon: '🖥️',  color: 'blue'   },
  { label: 'RDS Databases', value: 3,  sub: 'All available',           icon: '🗄️',  color: 'green'  },
  { label: 'EKS Clusters',  value: 2,  sub: '8 nodes total',           icon: '☸️',  color: 'purple' },
  { label: 'VPCs',          value: 2,  sub: '2 configured',            icon: '🔗',  color: 'amber'  },
]

const WORKFLOW_RUNS = [
  { name: 'CI / Build & Test',    branch: 'main',         status: 'success',     ago: '4m',  duration: '2m 31s' },
  { name: 'Deploy to Production', branch: 'main',         status: 'success',     ago: '12m', duration: '5m 08s' },
  { name: 'Security Scan',        branch: 'feature/auth', status: 'failure',     ago: '1h',  duration: '45s' },
  { name: 'CI / Build & Test',    branch: 'feature/auth', status: 'in_progress', ago: 'now', duration: '—' },
]

const METRICS = [
  { label: 'CPU avg (24h)',  value: 34, color: '#2563eb' },
  { label: 'CPU peak',      value: 78, color: '#d97706' },
  { label: 'Memory avg',    value: 61, color: '#7c3aed' },
  { label: 'Disk I/O',      value: 22, color: '#16a34a' },
]

const colorMap: Record<string, string> = {
  blue:   'bg-blue-50 text-blue-600',
  green:  'bg-green-50 text-green-600',
  purple: 'bg-purple-50 text-purple-600',
  amber:  'bg-amber-50 text-amber-600',
}

function RunStatus({ status }: { status: string }) {
  const cfg: Record<string, { cls: string; icon: string; label: string }> = {
    success:     { cls: 'badge-green',  icon: '✓', label: 'Passed'  },
    failure:     { cls: 'badge-red',    icon: '✕', label: 'Failed'  },
    in_progress: { cls: 'badge-yellow', icon: '◌', label: 'Running' },
  }
  const c = cfg[status] || { cls: 'badge-gray', icon: '—', label: status }
  return <span className={`badge ${c.cls}`}>{c.icon} {c.label}</span>
}

export default function ProjectDashboardPage({ params }: { params: { projectId: string } }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-10 rounded-full" style={{ background: PROJECT.color }} />
          <div>
            <h1 className="page-title font-mono">{PROJECT.name}</h1>
            <p className="page-sub">{PROJECT.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/projects/${params.projectId}/infrastructure`} className="btn-secondary btn-sm">View Infrastructure</Link>
          <Link href={`/dashboard/projects/${params.projectId}/ai`} className="btn-primary btn-sm">Ask AI Assistant</Link>
        </div>
      </div>

      {/* Section 1: Infrastructure Overview */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Infrastructure Overview</h2>
          <Link href={`/dashboard/projects/${params.projectId}/infrastructure`} className="text-xs text-blue-600 font-medium hover:underline">View details →</Link>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {STATS.map(s => (
            <div key={s.label} className="stat-card">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg mb-3 ${colorMap[s.color]}`}>{s.icon}</div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">{s.value}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-0.5">{s.label}</div>
              <div className="text-xs text-slate-400 mt-1.5">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-5 gap-4">
        {/* Section 2: CI/CD */}
        <section className="col-span-3 card">
          <div className="card-header">
            <div>
              <p className="card-title">CI/CD Overview</p>
              <p className="text-xs text-slate-400 mt-0.5">GitHub · acme-corp/prod-platform</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge badge-green animate-pulse-soft">● Live</span>
              <Link href={`/dashboard/projects/${params.projectId}/cicd`} className="btn-secondary btn-sm">All runs</Link>
            </div>
          </div>
          <div className="divide-y divide-slate-50">
            {WORKFLOW_RUNS.map((run, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${
                  run.status === 'success' ? 'bg-green-50 text-green-600' :
                  run.status === 'failure' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {run.status === 'success' ? '✓' : run.status === 'failure' ? '✕' : '◌'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{run.name}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">⎇ {run.branch} · {run.duration}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <RunStatus status={run.status} />
                  <span className="text-xs text-slate-300">{run.ago}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Metrics */}
        <section className="col-span-2 card">
          <div className="card-header">
            <div>
              <p className="card-title">Metrics Summary</p>
              <p className="text-xs text-slate-400 mt-0.5">24h average · CloudWatch</p>
            </div>
            <span className="badge badge-green">Healthy</span>
          </div>
          <div className="card-body space-y-4">
            {METRICS.map(m => (
              <div key={m.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-600">{m.label}</span>
                  <span className="text-xs font-bold" style={{ color: m.color }}>{m.value}%</span>
                </div>
                <div className="metric-bar-bg">
                  <div className="metric-bar-fill" style={{ width: `${m.value}%`, background: m.color }} />
                </div>
              </div>
            ))}
            <div className="mt-4 p-3 bg-green-50 border border-green-100 rounded-lg">
              <p className="text-xs text-green-700 font-medium">✓ All thresholds normal</p>
              <p className="text-xs text-green-600 mt-0.5">No anomalies in the last 24h</p>
            </div>
          </div>
        </section>
      </div>

      {/* Section 4: AI Assistant teaser */}
      <section className="card border-blue-100 bg-gradient-to-r from-blue-50/60 to-white">
        <div className="p-5 flex items-center gap-5">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl shadow-brand flex-shrink-0">⚡</div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-900">AI DevOps Assistant</p>
            <p className="text-sm text-slate-500 mt-0.5">Ask questions about your infrastructure. Context from EC2, RDS, EKS, workflow runs, and metrics is automatically injected.</p>
          </div>
          <Link href={`/dashboard/projects/${params.projectId}/ai`} className="btn-primary flex-shrink-0">
            Open Assistant →
          </Link>
        </div>
      </section>
    </div>
  )
}
