import type { Metadata } from 'next'
import { PrivacyPage, privacyMetadata } from '@/components/privacy/PrivacyPage'

export const metadata: Metadata = privacyMetadata('ko')

export default function Page() {
  return <PrivacyPage locale="ko" />
}
