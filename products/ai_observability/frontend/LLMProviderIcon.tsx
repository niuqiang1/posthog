import { IconCloud, IconGlobe } from '@posthog/icons'

import { AnthropicLogo } from 'lib/onboarding/logos/AnthropicLogo'
import geminiImage from 'lib/onboarding/logos/gemini.svg'
import { OpenAILogo } from 'lib/onboarding/logos/OpenAILogo'
import { OpenRouterLogo } from 'lib/onboarding/logos/OpenRouterLogo'
import { LOCAL_PLACEHOLDER_IMAGE } from 'lib/utils/externalAssetPlaceholder'

import azureImage from 'public/services/azure.png'

import { LLMProvider, LLM_PROVIDER_LABELS } from './settings/llmProviderKeysLogic'

const PROVIDER_IMAGES: Partial<Record<LLMProvider, string>> = {
    gemini: geminiImage,
    together_ai: LOCAL_PLACEHOLDER_IMAGE,
    fireworks: LOCAL_PLACEHOLDER_IMAGE,
    minimax: LOCAL_PLACEHOLDER_IMAGE,
    azure_openai: azureImage,
}

const PROVIDER_COMPONENTS: Partial<Record<LLMProvider, React.ComponentType>> = {
    openai: OpenAILogo,
    openrouter: OpenRouterLogo,
    anthropic: AnthropicLogo,
    system_one: IconCloud,
    // No vendor logo: this provider represents any user-configured OpenAI-compatible endpoint.
    openai_compatible: IconGlobe,
}

export function LLMProviderIcon({
    provider,
    className = 'size-4',
}: {
    provider: LLMProvider
    className?: string
}): JSX.Element | null {
    const imageUrl = PROVIDER_IMAGES[provider]
    if (imageUrl) {
        return <img src={imageUrl} className={className} alt={provider} />
    }

    const Component = PROVIDER_COMPONENTS[provider]
    if (Component) {
        return (
            <span className={`${className} inline-flex items-center justify-center overflow-hidden`}>
                <Component />
            </span>
        )
    }

    return null
}

export const LLM_PROVIDER_SELECT_OPTIONS = (Object.keys(LLM_PROVIDER_LABELS) as LLMProvider[]).map((provider) => ({
    value: provider,
    label: LLM_PROVIDER_LABELS[provider],
    icon: <LLMProviderIcon provider={provider} />,
}))
