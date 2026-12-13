'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function AutoLangRedirect() {
  const router = useRouter()
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem('v2-lang')
    } catch {}
    if (saved === 'en') return
    if (saved === 'ko' || navigator.language.toLowerCase().startsWith('ko')) {
      router.replace('/ko/')
    }
  }, [router])
  return null
}
