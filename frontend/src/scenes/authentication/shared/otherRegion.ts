import { Region } from '~/types'

export function otherRegionOf(region: Region): Region {
    return region === Region.US ? Region.EU : Region.US
}

// Preserve the query string (e.g. `next`) but always land on the local login page.
export function otherRegionLoginUrl(region: Region, search: string): string {
    return `/login${search}`
}
