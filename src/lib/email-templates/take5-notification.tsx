import React from 'react'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { Responses, type Take5Response, main, container, eyebrow, h1, card, label, value, footer } from './take5-shared'

interface Props { responses?: Take5Response[]; stayConnected?: boolean; name?: string; email?: string; phone?: string; method?: string; time?: string }

const Take5Notification = ({ responses, stayConnected, name, email, phone, method, time }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New Take 5 reflections${name ? ` from ${name}` : ''}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>PERCH · TAKE 5</Text>
        <Heading style={h1}>New caregiver reflections</Heading>
        <Responses responses={responses} />
        <Section style={card}>
          <Text style={label}>Stay connected</Text>
          <Text style={value}>{stayConnected ? 'Yes' : 'No'}</Text>
          {stayConnected && (<>
            <Text style={label}>Name</Text><Text style={value}>{name || '—'}</Text>
            <Text style={label}>Email</Text><Text style={value}>{email || '—'}</Text>
            <Text style={label}>Phone</Text><Text style={value}>{phone || '(Not provided)'}</Text>
            <Text style={label}>Preferred contact</Text><Text style={value}>{[method, time].filter(Boolean).join(' · ') || '—'}</Text>
          </>)}
        </Section>
        <Hr />
        <Text style={footer}>Sent from my-perch.com/take5</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Take5Notification,
  subject: (d: Record<string, any>) => `Take 5 reflections${d['name'] ? ` from ${d['name']}` : ''}`,
  displayName: 'Take 5 submission notification',
  previewData: { responses: [{ question: 'Who do you care for?', answer: 'My son.' }], stayConnected: true, name: 'Jane Doe', email: 'jane@example.com', method: 'Email', time: 'Morning' },
} satisfies TemplateEntry
