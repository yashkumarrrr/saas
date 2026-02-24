import Link from 'next/link'

const PROJECTS = [
  { id: 'proj-1', name: 'prod-platform', desc: 'Main production infrastructure', ec2: 12, rds: 3, eks: 2, vpc: 2, status: 'healthy',  color: '#2563eb', accounts: 1 },
  { id: 'proj-2', name: 'staging-env',   desc: 'QA and staging workloads',       ec2: 6,  rds: 2, eks: 1, vpc: 1, status: 'healthy',  color: '#16a34a', accounts: 1 },
  { id: 'proj-3', name: 'data-pipeline', desc: 'ETL, analytics and ML workloads', ec2: 8, rds: 4, eks: 0, vpc: 1, status: 'warning',  color: '#7c3aed', accounts: 2 },
]

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-sub">Manage and monitor your infrastructure projects</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {PROJECTS.map(p => (
          <Link key={p.id} href={`/dashboard/projects/${p.id}`}
            className="card hover:shadow-card-hover transition-all duration-200 group block">
            <div className="p-5 flex items-center gap-5">
              {/* Color stripe */}
              <div className="w-1.5 h-16 rounded-full flex-shrink-0" style={{ background: p.color }} />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-base font-bold text-slate-900 font-mono">{p.name}</span>
                  {p.status === 'healthy'
                    ? <span className="badge badge-green">Healthy</span>
                    : <span className="badge badge-yellow">Warning</span>}
                </div>
                <p className="text-sm text-slate-500">{p.desc}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {p.accounts} AWS account{p.accounts !== 1 ? 's' : ''} connected
                </div>
              </div>

              {/* Resource counts */}
              <div className="flex items-center gap-6">
                {[
                  { label: 'EC2', value: p.ec2 },
                  { label: 'RDS', value: p.rds },
                  { label: 'EKS', value: p.eks },
                  { label: 'VPC', value: p.vpc },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <div className="text-xl font-bold text-slate-900">{s.value}</div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>

              <svg className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
