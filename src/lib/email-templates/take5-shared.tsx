import React from 'react'
import { Section, Text } from '@react-email/components'

export type Take5Response = { question: string; answer: string }
export const Responses = ({ responses }: { responses?: Take5Response[] | undefined }) => (
  <Section style={card}>
    {(responses ?? []).map((r) => (
      <React.Fragment key={r.question}>
        <Text style={label}>{r.question}</Text>
        <Text style={{ ...value, whiteSpace: 'pre-wrap' }}>{r.answer || '(No answer)'}</Text>
      </React.Fragment>
    ))}
  </Section>
)
export const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif', color: '#1a1a18' }
export const container = { padding: '32px 24px', maxWidth: '560px' }
export const eyebrow = { fontSize: '12px', letterSpacing: '2px', color: '#7B9E8A', fontFamily: 'Arial, sans-serif', fontWeight: 600 }
export const h1 = { fontSize: '28px', fontWeight: 400, margin: '8px 0 24px' }
export const card = { backgroundColor: '#F6F1E8', padding: '20px 24px', borderRadius: '4px', marginBottom: '16px' }
export const label = { fontSize: '12px', color: '#7B9E8A', fontFamily: 'Arial, sans-serif', margin: '14px 0 4px', textTransform: 'uppercase' as const }
export const value = { fontSize: '16px', margin: 0, lineHeight: '1.5' }
export const body = { fontSize: '16px', lineHeight: '1.6', margin: '0 0 20px' }
export const footer = { fontSize: '12px', color: '#888', fontFamily: 'Arial, sans-serif' }
