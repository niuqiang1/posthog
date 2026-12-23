import { useValues } from 'kea'

import * as levelUpHogPng from '@posthog/brand/hoggies/png/level-up'
import { LemonModal } from '@posthog/lemon-ui'

import { pngHoggie } from 'lib/brand/hoggies'
import { BillingAddonFeaturesList } from 'scenes/billing/BillingAddonFeaturesList'
import { BillingProductAddonActions } from 'scenes/billing/BillingProductAddonActions'
import { billingProductLogic } from 'scenes/billing/billingProductLogic'

import { BillingProductV2AddonType } from '~/types'

const HedgehogLevelUp = pngHoggie(levelUpHogPng)

type AddonTrialModalProps = {
    product: BillingProductV2AddonType
    isOpen: boolean
    onClose: () => void
}

export function AddonTrialModal({ product, isOpen, onClose }: AddonTrialModalProps): JSX.Element {
    const { currentAndUpgradePlans } = useValues(billingProductLogic({ product }))

    const addonFeatures =
        currentAndUpgradePlans?.upgradePlan?.features ||
        currentAndUpgradePlans?.currentPlan?.features ||
        product.features?.filter((f) => f.name !== product.name)

    return (
        <LemonModal isOpen={isOpen} onClose={onClose} title={product.name} description={product.description}>
            <div className="flex flex-col">
                <div className="bg-surface-secondary rounded p-6 flex flex-col">
                    <div className="hidden sm:flex [@media(max-height:850px)]:hidden justify-center my-2">
                        <HedgehogLevelUp className="h-auto w-auto max-w-full max-h-[250px]" />
                    </div>
                    <BillingAddonFeaturesList
                        addonFeatures={addonFeatures?.filter((f: any) => !f.entitlement_only) || []}
                        addonType={product.type}
                    />
                </div>
                <div className="flex justify-between mt-2 items-start">
                    <BillingProductAddonActions addon={product} buttonSize="medium" ctaTextOverride="Confirm" />
                </div>
            </div>
        </LemonModal>
    )
}
