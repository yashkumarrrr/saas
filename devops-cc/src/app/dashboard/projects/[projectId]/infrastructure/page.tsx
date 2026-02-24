'use client'

import { useState } from 'react'

const EC2 = [
  { id: 'i-0a1b2c3d4e', name: 'web-server-01',  type: 't3.large',  state: 'running', az: 'us-east-1a', ip: '10.0.1.10',  pubIp: '54.21.3.10' },
  { id: 'i-1b2c3d4e5f', name: 'api-server-02',  type: 't3.xlarge', state: 'running', az: 'us-east-1b', ip: '10.0.1.11',  pubIp: '—' },
  { id: 'i-2c3d4e5f6a', name: 'worker-03',      type: 't3.medium', state: 'stopped', az: 'us-east-1a', ip: '10.0.2.5',   pubIp: '—' },
  { id: 'i-3d4e5f6a7b', name: 'bastion-01',     type: 't2.micro',  state: 'running', az: 'us-east-1c', ip: '10.0.3.100', pubIp: '54.21.3.101' },
]

const RDS = [
  { id: 'prod-pg-01',       engine: 'PostgreSQL 15.3', class: 'db.r6g.large',  status: 'available',   multiAz: true,  storage: '500 GB' },
  { id: 'prod-mysql-rep',   engine: 'MySQL 8.0.32',    class: 'db.t3.medium',  status: 'available',   multiAz: false, storage: '100 GB' },
  { id: 'staging-pg',       engine: 'PostgreSQL 15.3', class: 'db.t3.small',   status: 'maintenance', multiAz: false, storage: '50 GB'  },
]

const EKS = [
  { name: 'prod-cluster', version: '1.28', status: 'ACTIVE', nodes: 8,  region: 'us-east-1' },
  { name: 'ml-cluster',   version: '1.27', status: 'ACTIVE', nodes: 4,  region: 'us-west-2' },
]

const VPCS = [
  { id: 'vpc-0a1b2c3d', name: 'main-vpc', cidr: '10.0.0.0/16',   subnets: 6, isDefault: false },
  { id: 'vpc-4e5f6a7b', name: 'default',  cidr: '172.31.0.0/16', subnets: 3, isDefault: true  },
]

function StateBadge({ state }: { state: string }) {
  const m: Record<string, string> = {
    running: 'badge-green', stopped: 'badge-gray', available: 'badge-green',
    maintenance: 'badge-yellow', ACTIVE: 'badge-green',
  }
  return <span className={`badge ${m[state] || 'badge-gray'}`}>● {state}</span>
}

const TABS = ['EC2', 'RDS', 'EKS', 'VPC']

export default function InfrastructurePage() {
  const [tab, setTab] = useState('EC2')

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Infrastructure</h1>
          <p className="page-sub">AWS resources · prod-platform · us-east-1</p>
        </div>
        <button className="btn-secondary btn-sm gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {/* Resource summary strip */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: 'EC2', value: EC2.length,  icon: '🖥️' },
          { label: 'RDS', value: RDS.length,  icon: '🗄️' },
          { label: 'EKS', value: EKS.length,  icon: '☸️' },
          { label: 'VPC', value: VPCS.length, icon: '🔗' },
        ].map(s => (
          <button key={s.label} onClick={() => setTab(s.label)}
            className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
              tab === s.label
                ? 'bg-blue-50 border-blue-200 text-blue-700'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
            }`}>
            <span className="text-lg">{s.icon}</span>
            <div className="text-left">
              <div className="text-lg font-bold leading-none">{s.value}</div>
              <div className="text-xs font-medium mt-0.5 opacity-70">{s.label}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="card">
        {/* Tab bar */}
        <div className="flex border-b border-slate-100 px-2">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`tab-item ${tab === t ? 'active' : ''}`}>{t}</button>
          ))}
        </div>

        {/* EC2 */}
        {tab === 'EC2' && (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>Instance ID</th><th>Name</th><th>Type</th>
                <th>State</th><th>AZ</th><th>Private IP</th><th>Public IP</th>
              </tr></thead>
              <tbody>
                {EC2.map(i => (
                  <tr key={i.id}>
                    <td className="font-mono text-xs text-slate-500">{i.id}</td>
                    <td className="font-semibold text-slate-800">{i.name}</td>
                    <td className="font-mono text-xs">{i.type}</td>
                    <td><StateBadge state={i.state} /></td>
                    <td className="font-mono text-xs text-slate-500">{i.az}</td>
                    <td className="font-mono text-xs">{i.ip}</td>
                    <td className="font-mono text-xs text-slate-400">{i.pubIp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* RDS */}
        {tab === 'RDS' && (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>DB Identifier</th><th>Engine</th><th>Instance Class</th>
                <th>Status</th><th>Multi-AZ</th><th>Storage</th>
              </tr></thead>
              <tbody>
                {RDS.map(db => (
                  <tr key={db.id}>
                    <td className="font-semibold font-mono text-slate-800">{db.id}</td>
                    <td className="text-slate-600">{db.engine}</td>
                    <td className="font-mono text-xs">{db.class}</td>
                    <td><StateBadge state={db.status} /></td>
                    <td>{db.multiAz
                      ? <span className="badge badge-blue">Multi-AZ</span>
                      : <span className="badge badge-gray">Single</span>}
                    </td>
                    <td className="text-slate-600">{db.storage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* EKS */}
        {tab === 'EKS' && (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>Cluster Name</th><th>Kubernetes Version</th><th>Status</th><th>Nodes</th><th>Region</th>
              </tr></thead>
              <tbody>
                {EKS.map(c => (
                  <tr key={c.name}>
                    <td className="font-semibold font-mono text-slate-800">{c.name}</td>
                    <td className="font-mono text-xs">v{c.version}</td>
                    <td><StateBadge state={c.status} /></td>
                    <td>{c.nodes} nodes</td>
                    <td className="font-mono text-xs text-slate-500">{c.region}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* VPC */}
        {tab === 'VPC' && (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>VPC ID</th><th>Name</th><th>CIDR Block</th><th>Subnets</th><th>Type</th>
              </tr></thead>
              <tbody>
                {VPCS.map(v => (
                  <tr key={v.id}>
                    <td className="font-mono text-xs text-slate-500">{v.id}</td>
                    <td className="font-semibold text-slate-800">{v.name}</td>
                    <td className="font-mono text-xs">{v.cidr}</td>
                    <td>{v.subnets} subnets</td>
                    <td>{v.isDefault
                      ? <span className="badge badge-yellow">Default</span>
                      : <span className="badge badge-blue">Custom</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
