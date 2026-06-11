'use client'

import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useProposals } from '@/store/ProposalsProvider'

export default function MonthlyBarChart() {
  const { proposals } = useProposals()

  const data = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date()
      d.setDate(1)
      d.setMonth(d.getMonth() - (5 - i))
      const monthStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const label = `${d.getMonth() + 1}월`
      const count = proposals.filter(p => p.created_at.startsWith(monthStr)).length
      return { month: label, 건수: count }
    })
  }, [proposals])

  return (
    <div
      className="bg-snow border border-mist rounded-[4px] p-6"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <h3 className="text-base font-normal text-midnight-ink mb-1" style={{ letterSpacing: '-0.2px' }}>
        월별 제안 추이
      </h3>
      <p className="text-xs text-slate mb-6">최근 6개월 월별 제안 수</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5edf5" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#50617a', fontSize: 12, fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#50617a', fontSize: 12, fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#f8fafd',
              border: '1px solid #e5edf5',
              borderRadius: 4,
              fontSize: 12,
              fontFamily: 'inherit',
            }}
            cursor={{ fill: 'rgba(80,97,122,0.05)' }}
          />
          <Bar dataKey="건수" fill="#50617a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
