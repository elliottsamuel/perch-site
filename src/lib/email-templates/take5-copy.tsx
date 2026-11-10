import React from 'react'
import { Body, Container, Head, Heading, Hr, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { Responses, type Take5Response, main, container, eyebrow, h1, body, footer } from './take5-shared'

const Take5Copy = ({ responses, name }: { responses?: Take5Response[]; name?: string }) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>A copy of the reflections you shared with Perch</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>PERCH</Text>
        <Heading style={h1}>Your reflections</Heading>
        <Text style={body}>{name ? `Dear ${name}, thank` : 'Thank'} you so much for taking the time to share your thoughts and reflections with us. Here is a copy of what you wrote.</Text>
        <Responses responses={responses} />
        <Hr />
        <Text style={footer}>Perch · Giving caregivers a place to land · www.my-perch.com</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Take5Copy,
  subject: 'A copy of your reflections for Perch',
  displayName: 'Take 5 copy for respondent',
  previewData: { name: 'Jane', responses: [{ question: 'Who do you care for?', answer: 'My son.' }] },
} satisfies TemplateEntry
