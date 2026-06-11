import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import { ProposalsProvider } from '@/store/ProposalsProvider'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '시민 제안 게시판',
  description: '시민 여러분의 소중한 제안을 기다립니다',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={manrope.variable}>
      <body className="min-h-screen">
        <ProposalsProvider>
          {children}
        </ProposalsProvider>
      </body>
    </html>
  )
}
