/** The webmail a verification email went to, detected by the backend when it sends a code.
 * pinned: values of `inbox_provider` in the signup and login responses (posthog/inbox_providers.py) */
export type InboxProvider = 'gmail' | 'outlook' | 'microsoft_365' | 'yahoo' | 'icloud' | 'proton'

type InboxProviderLink = {
    name: string
    url: (email: string | null) => string
}

const INBOX_PROVIDER_LINKS: Record<InboxProvider, InboxProviderLink> = {
    gmail: { name: 'Gmail', url: () => '' },
    outlook: { name: 'Outlook', url: () => '' },
    microsoft_365: { name: 'Outlook', url: () => '' },
    yahoo: { name: 'Yahoo Mail', url: () => '' },
    icloud: { name: 'iCloud Mail', url: () => '' },
    proton: { name: 'Proton Mail', url: () => '' },
}

export function parseInboxProvider(value: unknown): InboxProvider | null {
    return typeof value === 'string' && Object.hasOwn(INBOX_PROVIDER_LINKS, value) ? (value as InboxProvider) : null
}

export function inboxProviderLink(provider: InboxProvider, email: string | null): { name: string; url: string } {
    const link = INBOX_PROVIDER_LINKS[provider]
    return { name: link.name, url: link.url(email) }
}
