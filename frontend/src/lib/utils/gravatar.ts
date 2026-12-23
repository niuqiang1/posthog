import { LOCAL_PLACEHOLDER_IMAGE } from 'lib/utils/externalAssetPlaceholder'

export const GRAVATAR_MANAGE_URL = 'https://gravatar.com/profile/avatars'

// Gravatar is an external service; return a local avatar so no request leaves the instance.
export function gravatarUrl(_identifier: string, _refreshKey?: number): string {
    return LOCAL_PLACEHOLDER_IMAGE
}

export function probeImage(url: string): Promise<boolean> {
    return new Promise((resolve) => {
        const image = new Image()
        image.onload = () => resolve(true)
        image.onerror = () => resolve(false)
        image.src = url
    })
}
