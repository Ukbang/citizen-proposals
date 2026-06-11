'use client'

import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import NavBar from '@/components/NavBar'
import { useProposals } from '@/store/ProposalsProvider'

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

export default function ProposalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { getProposal, loading } = useProposals()
  const proposal = getProposal(id)

  if (loading) {
    return (
      <>
        <NavBar />
        <main className="max-w-[800px] mx-auto px-6 py-16">
          <div className="bg-paper border border-mist rounded-[4px] p-8 animate-pulse">
            <div className="h-3 bg-mist rounded w-20 mb-6" />
            <div className="h-6 bg-mist rounded w-3/4 mb-4" />
            <div className="h-px bg-mist mb-6" />
            <div className="space-y-2">
              <div className="h-4 bg-mist rounded w-full" />
              <div className="h-4 bg-mist rounded w-5/6" />
              <div className="h-4 bg-mist rounded w-4/6" />
            </div>
          </div>
        </main>
      </>
    )
  }

  if (!proposal) {
    return (
      <>
        <NavBar />
        <main className="max-w-[1200px] mx-auto px-6 py-20 text-center">
          <p className="text-steel text-base mb-4">제안을 찾을 수 없습니다.</p>
          <Link href="/" className="text-electric-iris text-sm hover:underline">
            ← 목록으로 돌아가기
          </Link>
        </main>
      </>
    )
  }

  return (
    <>
      <NavBar />
      <main className="max-w-[800px] mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-steel hover:text-midnight-ink transition-colors mb-8 no-underline"
        >
          ← 목록으로 돌아가기
        </Link>

        <article
          className="bg-paper border border-mist rounded-[4px] p-8"
          style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
        >
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="text-xs text-pewter">{formatDate(proposal.created_at)}</span>
            <span className="text-xs text-pewter ml-auto">익명</span>
          </div>

          <h1
            className="text-midnight-ink font-normal mb-6"
            style={{ fontSize: 26, lineHeight: 1.2, letterSpacing: '-0.52px' }}
          >
            {proposal.title}
          </h1>

          <div className="h-px bg-mist mb-6" />

          <p className="text-steel text-base font-normal leading-relaxed whitespace-pre-wrap">
            {proposal.content}
          </p>
        </article>
      </main>
    </>
  )
}
