'use client'

import Link from 'next/link'
import { useProposals } from '@/store/ProposalsProvider'

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export default function RecentList() {
  const { proposals } = useProposals()
  const recent = proposals.slice(0, 20)

  return (
    <div
      className="bg-snow border border-mist rounded-[4px] p-6"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <div className="mb-4">
        <h3 className="text-base font-normal text-midnight-ink mb-1" style={{ letterSpacing: '-0.2px' }}>
          최근 제안 목록
        </h3>
        <p className="text-xs text-slate">최근 접수된 제안 최대 20건</p>
      </div>

      {recent.length === 0 ? (
        <p className="py-8 text-center text-sm text-pewter">아직 접수된 제안이 없습니다.</p>
      ) : (
        <div className="divide-y divide-mist">
          {recent.map(p => (
            <Link
              key={p.id}
              href={`/proposals/${p.id}`}
              className="flex items-center gap-4 py-3 hover:bg-mist/50 transition-colors rounded-[4px] px-2 -mx-2 no-underline"
            >
              <span className="flex-1 text-sm text-midnight-ink truncate">{p.title}</span>
              <span className="shrink-0 text-xs text-pewter">{formatDate(p.created_at)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
