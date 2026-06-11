import NavBar from '@/components/NavBar'
import SummaryCards from '@/components/dashboard/SummaryCards'
import DailyLineChart from '@/components/dashboard/DailyLineChart'
import MonthlyBarChart from '@/components/dashboard/MonthlyBarChart'
import RecentList from '@/components/dashboard/RecentList'

export default function DashboardPage() {
  return (
    <>
      <NavBar />
      <main className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-medium text-slate uppercase tracking-[0.12em] mb-2">
            현황 대시보드
          </p>
          <h1
            className="gradient-text font-light"
            style={{ fontSize: 48, lineHeight: 1.07, letterSpacing: '-1.2px' }}
          >
            제안 현황 분석
          </h1>
        </div>

        {/* Summary cards */}
        <section className="mb-8">
          <SummaryCards />
        </section>

        {/* Charts */}
        <section className="mb-8">
          <h2
            className="text-midnight-ink font-normal mb-4"
            style={{ fontSize: 20, letterSpacing: '-0.18px' }}
          >
            통계 차트
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DailyLineChart />
            <MonthlyBarChart />
          </div>
        </section>

        {/* Recent list */}
        <section>
          <h2
            className="text-midnight-ink font-normal mb-4"
            style={{ fontSize: 20, letterSpacing: '-0.18px' }}
          >
            최근 제안
          </h2>
          <RecentList />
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
