'use client'

import { useProposals } from '@/store/ProposalsProvider'
import ProposalCard from './ProposalCard'

export default function ProposalList() {
  const { proposals, loading } = useProposals()

  if (loading) {
    return (
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-snow border border-mist rounded-[4px] p-6 animate-pulse"
            style={{ height: 140 }}
          >
            <div className="h-3 bg-mist rounded w-16 mb-4" />
            <div className="h-4 bg-mist rounded w-3/4 mb-2" />
            <div className="h-3 bg-mist rounded w-full mb-1" />
            <div className="h-3 bg-mist rounded w-2/3" />
          </div>
        ))}
      </div>
    )
  }

  if (proposals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-12 h-12 rounded-full bg-periwinkle-tint flex items-center justify-center mb-4">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12M4 10h12" stroke="#533afd" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-steel text-base mb-1">아직 제안이 없습니다</p>
        <p className="text-sm text-pewter">첫 번째 제안을 작성해보세요!</p>
      </div>
    )
  }

  return (
    <div
      id="proposal-list"
      className="grid gap-4 scroll-mt-20"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
    >
      {proposals.map(p => (
        <ProposalCard key={p.id} proposal={p} />
      ))}
    </div>
  )
}
