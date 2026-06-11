'use client'

import { useState } from 'react'
import { useProposals } from '@/store/ProposalsProvider'

export default function ProposalForm() {
  const { addProposal } = useProposals()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      await addProposal(title.trim(), content.trim())
      setTitle('')
      setContent('')
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setTimeout(() => {
        document.getElementById('proposal-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } catch {
      setError('제출 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputBase =
    'w-full border border-mist rounded-[4px] px-4 py-3 text-base text-midnight-ink bg-paper placeholder-pewter outline-none transition-all focus:border-electric-iris focus:ring-2 focus:ring-electric-iris/10'

  return (
    <div
      id="proposal-form"
      className="bg-paper rounded-[4px] border border-mist p-6 scroll-mt-20"
      style={{ boxShadow: 'rgba(23, 23, 23, 0.06) 0px 3px 6px 0px' }}
    >
      <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-2">익명 제출</p>
      <h2 className="text-[22px] font-normal text-midnight-ink mb-6" style={{ letterSpacing: '-0.2px' }}>
        새 제안 작성
      </h2>

      {submitted && (
        <div className="mb-4 px-4 py-3 bg-periwinkle-tint border border-iris-glow rounded-[4px] text-electric-iris text-sm font-normal">
          제안이 성공적으로 등록되었습니다.
        </div>
      )}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-[4px] text-red-600 text-sm font-normal">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-normal text-steel mb-2">
            제목 <span className="text-electric-iris">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="제안 제목을 입력해주세요"
            className={inputBase}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-normal text-steel mb-2">
            내용 <span className="text-electric-iris">*</span>
          </label>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="제안 내용을 자세하게 작성해주세요"
            className={`${inputBase} resize-none`}
            rows={5}
            maxLength={1000}
            required
          />
          <p className="text-right text-xs text-pewter mt-1">{content.length} / 1000</p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={!title.trim() || !content.trim() || submitting}
            className="inline-flex items-center gap-2 bg-electric-iris text-white text-sm font-normal px-5 py-3 rounded-[4px] hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting ? '제출 중...' : '제출하기 →'}
          </button>
        </div>
      </form>
    </div>
  )
}
