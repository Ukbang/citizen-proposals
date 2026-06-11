import Link from 'next/link'

export default function NavBar() {
  return (
    <nav
      className="sticky top-0 z-40 bg-paper border-b border-mist"
      style={{ height: 64 }}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-midnight-ink no-underline">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect width="22" height="22" rx="4" fill="#533afd" />
            <path d="M6 11h10M11 6l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-normal text-midnight-ink">시민 제안 게시판</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-sm font-normal text-steel hover:text-midnight-ink transition-colors"
          >
            대시보드
          </Link>
          <Link
            href="/#proposal-form"
            className="inline-flex items-center gap-1 bg-electric-iris text-white text-sm font-normal px-4 py-2 rounded-[4px] hover:opacity-90 transition-opacity"
          >
            제안하기 →
          </Link>
        </div>
      </div>
    </nav>
  )
}
