import Link from 'next/link'

const STATS = [
  { label: 'Total EC2',      value: 26,  change: '+2 this week', icon: '🖥️',  color: 'blue',   href: '#' },
  { label: 'RDS Databases',  value: 9,   change: 'All available', icon: '🗄️',  color: 'green',  href: '#' },
  { label: 'EKS Clusters',   value: 3,   change: '24 nodes total', icon: '☸️',  color: 'purple', href: '#' },
  { label: 'VPCs',           value: 6,   change: '3 projects',    icon: '🔗',  color: 'amber',  href: '#' },
]

const PROJECTS = [
  { id: 'proj-1', name: 'prod-platform', desc: 'Main production infrastructure', ec2: 12, rds: 3, eks: 2, status: 'healthy', color: '#2563eb' },
  { id: 'proj-2', name: 'staging-env',   desc: 'QA and staging workloads',       ec2: 6,  rds: 2, eks: 1, status: 'healthy', color: '#16a34a' },
  { id: 'proj-3', name: 'data-pipeline', desc: 'ETL and analytics',              ec2: 8,  rds: 4, eks: 0, status: 'warning', color: '#7c3aed' },
]

const RECENT_RUNS = [
  { project: 'prod-platform', workflow: 'CI / Build & Test',    branch: 'main',         status: 'success',     ago: '4m' },
  { project: 'prod-platform', workflow: 'Deploy to Production', branch: 'main',         status: 'success',     ago: '12m' },
  { project: 'staging-env',   workflow: 'Security Scan',        branch: 'feature/auth', status: 'failure',     ago: '1h' },
  { project: 'data-pipeline', workflow: 'Nightly ETL Run',      branch: 'main',         status: 'in_progress', ago: 'now' },
]

const colorMap: Record<string, string> = {
  blue:   'bg-blue-50 text-blue-700 ring-1 ring-blue-100',
  green:  'bg-green-50 text-green-700 ring-1 ring-green-100',
  purple: 'bg-purple-50 text-purple-700 ring-1 ring-purple-100',
  amber:  'bg-amber-50 text-amber-700 ring-1 ring-amber-100',
}

function StatusDot({ status }: { status: string }) {
  const s: Record<string, string> = {
    success:     'bg-green-500',
    failure:     'bg-red-500',
    in_progress: 'bg-amber-500 animate-pulse-soft',
    healthy:     'bg-green-500',
    warning:     'bg-amber-500',
  }
  return <span className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${s[status] || 'bg-slate-300'}`} />
}

function RunBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    success:     'badge-green',
    failure:     'badge-red',
    in_progress: 'badge-yellow',
  }
  const labels: Record<string, string> = {
    success: 'Passed', failure: 'Failed', in_progress: 'Running',
  }
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{labels[status] || status}</span>
}

export default function OverviewPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Command Center</h1>
          <p className="page-sub">All projects · Last refreshed just now</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 text-xl ${colorMap[s.color]}`}>
              {s.icon}
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-0.5 tracking-tight">{s.value}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</div>
            <div className="mt-2 text-xs text-slate-400">{s.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Projects */}
        <div className="col-span-2 card">
          <div className="card-header">
            <div>
              <p className="card-title">Projects</p>
              <p className="text-xs text-slate-400 mt-0.5">{PROJECTS.length} active projects</p>
            </div>
            <Link href="/dashboard/projects" className="btn-secondary btn-sm">View all</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {PROJECTS.map(p => (
              <Link key={p.id} href={`/dashboard/projects/${p.id}`}
                className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/60 transition-colors group">
                <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800 font-mono">{p.name}</span>
                    <StatusDot status={p.status} />
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{p.desc}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span><b className="text-slate-700">{p.ec2}</b> EC2</span>
                  <span><b className="text-slate-700">{p.rds}</b> RDS</span>
                  <span><b className="text-slate-700">{p.eks}</b> EKS</span>
                </div>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent CI/CD */}
        <div className="card">
          <div className="card-header">
            <p className="card-title">Recent Runs</p>
            <span className="badge-green badge animate-pulse-soft">Live</span>
          </div>
          <div className="divide-y divide-slate-50">
            {RECENT_RUNS.map((r, i) => (
              <div key={i} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">{r.workflow}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{r.project} · ⎇ {r.branch}</p>
                  </div>
                  <RunBadge status={r.status} />
                </div>
                <p className="text-[10px] text-slate-300 mt-1">{r.ago} ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
