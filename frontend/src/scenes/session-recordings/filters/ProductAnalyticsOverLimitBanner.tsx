import { useValues } from 'kea'

import { LemonBanner } from '@posthog/lemon-ui'
import { PostHogCaptureOnViewed } from '@posthog/react'

import { billingLogic } from 'lib/logic/billing/billingLogic'

import { ProductKey } from '~/queries/schema/schema-general'

export function ProductAnalyticsOverLimitBanner(): JSX.Element | null {
    const { isProductAtOrOverUsageLimit } = useValues(billingLogic)

    if (!isProductAtOrOverUsageLimit(ProductKey.PRODUCT_ANALYTICS)) {
        return null
    }

    return (
        <PostHogCaptureOnViewed name="replay-filters-pa-over-limit-banner-shown">
            <LemonBanner type="warning" className="mx-2 mt-2">
                Session recordings are filtered using your events. While you've reached the Product analytics limit, new
                events aren't processed, so recent recordings may not show up when you filter.
            </LemonBanner>
        </PostHogCaptureOnViewed>
    )
}
