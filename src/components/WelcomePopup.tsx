'use client'

import { useEffect, useState } from 'react'

export default function WelcomePopup() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const shown = localStorage.getItem('welcomeShown')
    if (!shown) setShow(true)
  }, [])

  const handlePropose = () => {
    localStorage.setItem('welcomeShown', '1')
    setShow(false)
    setTimeout(() => {
      document.getElementById('proposal-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleClose = () => {
    localStorage.setItem('welcomeShown', '1')
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(6, 27, 49, 0.6)' }}
      onClick={handleClose}
    >
      <div
        className="relative bg-paper rounded-[4px] max-w-md w-full p-8 overflow-hidden"
        style={{ boxShadow: 'rgba(0, 0, 0, 0.2) 0px 0px 32px 8px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Gradient halo */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(127,125,252,0.3) 0%, rgba(244,75,204,0.15) 50%, transparent 70%)',
          }}
        />

        <div className="relative">
          <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-4">
            시민 제안 게시판
          </p>
          <h2
            className="gradient-text font-light mb-3 leading-[1.2]"
            style={{ fontSize: 34, letterSpacing: '-0.68px' }}
          >
            시민 여러분의 소중한<br />제안을 기다립니다!
          </h2>
          <p className="text-steel text-base font-normal leading-relaxed mb-8">
            여러분의 아이디어가 더 나은 도시를 만듭니다.<br />
            불편하셨던 점, 개선이 필요한 부분을 알려주세요.
          </p>

          <div className="flex gap-3">
            <button
              onClick={handlePropose}
              className="flex-1 bg-electric-iris text-white text-sm font-normal px-4 py-3 rounded-[4px] hover:opacity-90 transition-opacity"
            >
              제안하기 →
            </button>
            <button
              onClick={handleClose}
              className="px-4 py-3 border border-midnight-ink text-midnight-ink text-sm font-normal rounded-[4px] hover:bg-midnight-ink hover:text-white transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
