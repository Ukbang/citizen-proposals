'use client'

import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useProposals } from '@/store/ProposalsProvider'

export default function DailyLineChart() {
  const { proposals } = useProposals()

  const data = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const dateStr = d.toISOString().split('T')[0]
      const label = `${d.getMonth() + 1}/${d.getDate()}`
      const count = proposals.filter(p => p.created_at.startsWith(dateStr)).length
      return { date: label, 건수: count }
    })
  }, [proposals])

  return (
    <div
      className="bg-snow border border-mist rounded-[4px] p-6"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <h3 className="text-base font-normal text-midnight-ink mb-1" style={{ letterSpacing: '-0.2px' }}>
        최근 7일 제안 추이
      </h3>
      <p className="text-xs text-slate mb-6">일별 신규 제안 수</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5edf5" vertical={false} />
          <XAxis
            dataKey="date"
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
          />
          <Line
            type="monotone"
            dataKey="건수"
            stroke="#8087ff"
            strokeWidth={2}
            dot={{ fill: '#8087ff', r: 3 }}
            activeDot={{ r: 5, fill: '#533afd' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
