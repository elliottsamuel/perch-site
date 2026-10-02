import React from 'react'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  message?: string
}

const ContactNotification = ({ name, email, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New message from ${name || 'a visitor'} on Perch`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>PERCH</Text>
        <Heading style={h1}>New contact message</Heading>
        <Section style={card}>
          <Text style={label}>Name</Text>
          <Text style={value}>{name || '—'}</Text>
          <Text style={label}>Email</Text>
          <Text style={value}>{email || '—'}</Text>
          <Text style={label}>Message</Text>
          <Text style={{ ...value, whiteSpace: 'pre-wrap' }}>{message || '(No message)'}</Text>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>Sent from the Stay connected form on my-perch.com</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotification,
  subject: (d: Record<string, any>) => `New Perch message from ${d['name'] || 'a visitor'}`,
  displayName: 'Contact form notification',
  to: 'elliottlemberger@gmail.com',
  previewData: { name: 'Jane Doe', email: 'jane@example.com', message: 'I would love to learn more about Perch.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif', color: '#1a1a18' }
const container = { padding: '32px 24px', maxWidth: '560px' }
const eyebrow = { fontSize: '12px', letterSpacing: '2px', color: '#7B9E8A', fontFamily: 'Arial, sans-serif', fontWeight: 600 }
const h1 = { fontSize: '28px', fontWeight: 400, margin: '8px 0 24px' }
const card = { backgroundColor: '#F6F1E8', padding: '20px 24px', borderRadius: '4px' }
const label = { fontSize: '12px', color: '#7B9E8A', fontFamily: 'Arial, sans-serif', margin: '12px 0 2px', textTransform: 'uppercase' as const }
const value = { fontSize: '16px', margin: 0, lineHeight: '1.5' }
const hr = { borderColor: '#e5e0d5', margin: '28px 0 16px' }
const footer = { fontSize: '12px', color: '#888', fontFamily: 'Arial, sans-serif' }
