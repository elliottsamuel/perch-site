import type { ComponentType } from 'react'
import { template as contactNotificationTemplate } from './contact-notification'
import { template as familyInterestTemplate } from './family-interest-notification'
import { template as take5NotificationTemplate } from './take5-notification'
import { template as take5CopyTemplate } from './take5-copy'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'contact-notification': contactNotificationTemplate,
  'family-interest-notification': familyInterestTemplate,
  'take5-notification': take5NotificationTemplate,
  'take5-copy': take5CopyTemplate,
}
