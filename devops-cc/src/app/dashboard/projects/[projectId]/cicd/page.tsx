const RUNS = [
  { id: 1, name: 'CI / Build & Test',    branch: 'main',           trigger: 'push',              status: 'success',     duration: '2m 31s', ago: '4m',  commit: 'feat: add rate limiting' },
  { id: 2, name: 'Deploy to Production', branch: 'main',           trigger: 'workflow_dispatch', status: 'success',     duration: '5m 08s', ago: '12m', commit: 'chore: bump deps' },
  { id: 3, name: 'Security Scan',        branch: 'feature/auth',   trigger: 'pull_request',      status: 'failure',     duration: '45s',    ago: '1h',  commit: 'feat: jwt refresh' },
  { id: 4, name: 'CI / Build & Test',    branch: 'feature/auth',   trigger: 'pull_request',      status: 'in_progress', duration: '—',      ago: 'now', commit: 'fix: token validation' },
  { id: 5, name: 'Nightly E2E Tests',    branch: 'main',           trigger: 'schedule',          status: 'success',     duration: '12m 42s',ago: '8h',  commit: 'main' },
  { id: 6, name: 'CI / Build & Test',    branch: 'feature/infra',  trigger: 'push',              status: 'success',     duration: '2m 18s', ago: '1d',  commit: 'feat: aws service' },
]

function RunStatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { cls: string; icon: string; label: string }> = {
    success:     { cls: 'badge-green',  icon: '✓', label: 'Passed'  },
    failure:     { cls: 'badge-red',    icon: '✕', label: 'Failed'  },
    in_progress: { cls: 'badge-yellow', icon: '◌', label: 'Running' },
    cancelled:   { cls: 'badge-gray',   icon: '—', label: 'Cancelled' },
  }
  const c = cfg[status] || { cls: 'badge-gray', icon: '—', label: status }
  return <span className={`badge ${c.cls} gap-1`}>{c.icon} {c.label}</span>
}

function TriggerBadge({ trigger }: { trigger: string }) {
  const labels: Record<string, string> = {
    push: 'Push', pull_request: 'PR', workflow_dispatch: 'Manual', schedule: 'Scheduled',
  }
  return <span className="badge badge-blue">{labels[trigger] || trigger}</span>
}

export default function CiCdPage() {
  const passed  = RUNS.filter(r => r.status === 'success').length
  const failed  = RUNS.filter(r => r.status === 'failure').length
  const running = RUNS.filter(r => r.status === 'in_progress').length

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">CI/CD Pipeline</h1>
          <p className="page-sub">acme-corp / prod-platform · GitHub Actions</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-green animate-pulse-soft">● Live sync</span>
          <button className="btn-secondary btn-sm">↻ Sync now</button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Passed',  value: passed,  cls: 'border-green-200 bg-green-50',  text: 'text-green-700'  },
          { label: 'Failed',  value: failed,  cls: 'border-red-200 bg-red-50',      text: 'text-red-700'    },
          { label: 'Running', value: running, cls: 'border-amber-200 bg-amber-50',  text: 'text-amber-700'  },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.cls}`}>
            <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
            <div className={`text-xs font-semibold mt-0.5 ${s.text} opacity-70 uppercase tracking-wide`}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Runs table */}
      <div className="card">
        <div className="card-header">
          <p className="card-title">Workflow Runs</p>
          <span className="text-xs text-slate-400">Last {RUNS.length} runs</span>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr>
              <th>#</th><th>Workflow</th><th>Branch</th><th>Trigger</th>
              <th>Status</th><th>Duration</th><th>Commit</th><th>Started</th>
            </tr></thead>
            <tbody>
              {RUNS.map(run => (
                <tr key={run.id}>
                  <td className="font-mono text-xs text-slate-400">#{run.id}</td>
                  <td className="font-semibold text-slate-800">{run.name}</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600">
                      ⎇ {run.branch}
                    </span>
                  </td>
                  <td><TriggerBadge trigger={run.trigger} /></td>
                  <td><RunStatusBadge status={run.status} /></td>
                  <td className="font-mono text-xs text-slate-500">{run.duration}</td>
                  <td className="text-xs text-slate-500 max-w-[180px] truncate">{run.commit}</td>
                  <td className="text-xs text-slate-400">{run.ago} ago</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
