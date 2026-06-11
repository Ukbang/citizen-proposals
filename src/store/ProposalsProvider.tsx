'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Proposal } from '@/lib/types'
import { supabase } from '@/lib/supabase'

interface ProposalsContextType {
  proposals: Proposal[]
  loading: boolean
  addProposal: (title: string, content: string) => Promise<void>
  getProposal: (id: string) => Proposal | undefined
}

const ProposalsContext = createContext<ProposalsContextType | null>(null)

export function ProposalsProvider({ children }: { children: ReactNode }) {
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProposals() {
      const { data, error } = await supabase
        .from('proposals')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Failed to fetch proposals:', error)
      } else {
        setProposals((data ?? []) as Proposal[])
      }
      setLoading(false)
    }

    fetchProposals()
  }, [])

  const addProposal = useCallback(async (title: string, content: string) => {
    const { data, error } = await supabase
      .from('proposals')
      .insert({ title, content })
      .select()
      .single()

    if (error) {
      console.error('Failed to insert proposal:', error)
      throw error
    }
    if (data) {
      setProposals(prev => [data as Proposal, ...prev])
    }
  }, [])

  const getProposal = useCallback(
    (id: string) => proposals.find(p => p.id === id),
    [proposals],
  )

  return (
    <ProposalsContext.Provider value={{ proposals, loading, addProposal, getProposal }}>
      {children}
    </ProposalsContext.Provider>
  )
}

export function useProposals() {
  const ctx = useContext(ProposalsContext)
  if (!ctx) throw new Error('useProposals must be used within ProposalsProvider')
  return ctx
}
