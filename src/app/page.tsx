import NavBar from '@/components/NavBar'
import WelcomePopup from '@/components/WelcomePopup'
import ProposalForm from '@/components/ProposalForm'
import ProposalList from '@/components/ProposalList'

export default function HomePage() {
  return (
    <>
      <NavBar />
      <WelcomePopup />

      {/* Hero section */}
      <section className="relative overflow-hidden bg-mist py-20 px-6">
        {/* Right-edge gradient halo */}
        <div
          className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 50%, rgba(127,125,252,0.22) 0%, rgba(244,75,204,0.12) 35%, transparent 65%)',
          }}
        />
        <div className="relative max-w-[1200px] mx-auto">
          <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-4">
            시민 참여 플랫폼
          </p>
          <h1
            className="gradient-text font-light mb-6 max-w-2xl"
            style={{ fontSize: 56, lineHeight: 1.03, letterSpacing: '-1.68px' }}
          >
            시민의 목소리가<br />도시를 바꿉니다
          </h1>
          <p
            className="text-steel font-normal mb-8 max-w-lg"
            style={{ fontSize: 18, lineHeight: 1.6, letterSpacing: '-0.009em' }}
          >
            여러분의 아이디어가 더 나은 도시를 만듭니다.
            <br />
            불편하셨던 점, 개선이 필요한 부분을 알려주세요.
          </p>
          <a
            href="#proposal-form"
            className="inline-flex items-center gap-2 bg-electric-iris text-white text-sm font-normal px-5 py-3 rounded-[4px] hover:opacity-90 transition-opacity"
          >
            제안하기 →
          </a>
        </div>
      </section>

      <main className="max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-16">
        {/* Proposal form */}
        <section>
          <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-3">
            새 제안 작성
          </p>
          <ProposalForm />
        </section>

        {/* Proposal list */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-1">
                시민 제안
              </p>
              <h2
                className="text-midnight-ink font-light"
                style={{ fontSize: 34, lineHeight: 1.15, letterSpacing: '-0.68px' }}
              >
                전체 제안 목록
              </h2>
            </div>
          </div>
          <ProposalList />
        </section>
      </main>

      <footer className="bg-paper border-t border-mist mt-16">
        <div className="max-w-[1200px] mx-auto px-6 py-16">
          <p className="text-sm text-pewter">© 2026 시민 제안 게시판. 모든 제안은 익명으로 처리됩니다.</p>
        </div>
      </footer>
    </>
  )
}
