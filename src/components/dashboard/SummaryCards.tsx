'use client'

import { useMemo } from 'react'
import { useProposals } from '@/store/ProposalsProvider'

function Card({ label, value, sub }: { label: string; value: number; sub?: string }) {
  return (
    <div
      className="bg-snow border border-mist rounded-[4px] p-6 flex flex-col gap-2"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <p className="text-xs font-medium text-slate uppercase tracking-[0.12em]">{label}</p>
      <p
        className="text-electric-iris font-light"
        style={{ fontSize: 48, lineHeight: 1.07, letterSpacing: '-1.2px' }}
      >
        {value.toLocaleString()}
      </p>
      {sub && <p className="text-xs text-pewter">{sub}</p>}
    </div>
  )
}

export default function SummaryCards() {
  const { proposals } = useProposals()

  const { total, today, thisMonth } = useMemo(() => {
    const now = new Date()
    const todayStr = now.toISOString().split('T')[0]
    const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

    return {
      total: proposals.length,
      today: proposals.filter(p => p.created_at.startsWith(todayStr)).length,
      thisMonth: proposals.filter(p => p.created_at.startsWith(monthStr)).length,
    }
  }, [proposals])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card label="전체 제안 건수" value={total} sub="누적 접수" />
      <Card label="오늘 들어온 건수" value={today} sub={new Date().toLocaleDateString('ko-KR')} />
      <Card label="이번 달 들어온 건수" value={thisMonth} sub={`${new Date().getFullYear()}년 ${new Date().getMonth() + 1}월`} />
    </div>
  )
}
