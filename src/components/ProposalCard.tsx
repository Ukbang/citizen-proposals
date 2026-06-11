import Link from 'next/link'
import type { Proposal } from '@/lib/types'

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export default function ProposalCard({ proposal }: { proposal: Proposal }) {
  return (
    <Link
      href={`/proposals/${proposal.id}`}
      className="block bg-snow border border-mist rounded-[4px] p-6 hover:border-lumen-violet transition-colors group no-underline"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs text-pewter shrink-0">{formatDate(proposal.created_at)}</span>
      </div>

      <h3
        className="text-midnight-ink font-normal mb-2 group-hover:text-electric-iris transition-colors line-clamp-2"
        style={{ fontSize: 16, lineHeight: 1.5 }}
      >
        {proposal.title}
      </h3>

      <p className="text-sm text-steel leading-relaxed line-clamp-2">
        {proposal.content}
      </p>
    </Link>
  )
}
