import { SetupTaskId } from 'lib/components/ProductSetup'
import { AnthropicLogo } from 'lib/onboarding/logos/AnthropicLogo'
import geminiImage from 'lib/onboarding/logos/gemini.svg'
import { LangChainLogo } from 'lib/onboarding/logos/LangChainLogo'
import { OpenAILogo } from 'lib/onboarding/logos/OpenAILogo'
import { OpenRouterLogo } from 'lib/onboarding/logos/OpenRouterLogo'
import { LOCAL_PLACEHOLDER_IMAGE } from 'lib/utils/externalAssetPlaceholder'
import type { WizardBadgeItem } from 'lib/onboarding/wizard-command/WizardModeShell'
import {
    AIObservabilitySDKInstructions,
    AIObservabilitySDKTagOverrides,
} from 'scenes/onboarding/flows/control/sdks/ai-observability/AIObservabilitySDKInstructions'
import { VERIFY_AI_EVENTS } from 'scenes/onboarding/flows/control/sdks/hooks/useInstallationComplete'
import { OnboardingInstallStep } from 'scenes/onboarding/flows/control/sdks/OnboardingInstallStep'
import { type ProductOnboardingProvider } from 'scenes/onboarding/flows/control/types'

import { ProductKey } from '~/queries/schema/schema-general'
import { OnboardingStepKey } from '~/types'

// Headline picks from the ~40 variants of the context-mill ai-observability skill group.
const AIO_WIZARD_SUPPORTS: WizardBadgeItem[] = [
    { name: 'OpenAI', icon: OpenAILogo },
    { name: 'Anthropic', icon: AnthropicLogo },
    { name: 'Google Gemini', icon: geminiImage },
    { name: 'AWS Bedrock', icon: LOCAL_PLACEHOLDER_IMAGE },
    { name: 'Azure OpenAI', icon: LOCAL_PLACEHOLDER_IMAGE },
    { name: 'LangChain', icon: LangChainLogo },
    { name: 'LlamaIndex', icon: LOCAL_PLACEHOLDER_IMAGE },
    { name: 'Vercel AI SDK', icon: LOCAL_PLACEHOLDER_IMAGE },
    {
        name: 'LiteLLM',
        icon: LOCAL_PLACEHOLDER_IMAGE,
    },
    { name: 'Ollama', icon: LOCAL_PLACEHOLDER_IMAGE },
    { name: 'Mistral', icon: LOCAL_PLACEHOLDER_IMAGE },
    { name: 'OpenRouter', icon: OpenRouterLogo },
    { name: '+ 30 more' },
]

export const aiObservabilityOnboarding: ProductOnboardingProvider = {
    steps: (ctx) => [
        {
            id: `${OnboardingStepKey.INSTALL}:${ProductKey.AI_OBSERVABILITY}`,
            productKey: ProductKey.AI_OBSERVABILITY,
            stepKey: OnboardingStepKey.INSTALL,
            role: ctx.role,
            setupTaskId: SetupTaskId.IngestFirstLlmEvent,
            render: () => (
                <OnboardingInstallStep
                    sdkInstructionMap={AIObservabilitySDKInstructions}
                    sdkTagOverrides={AIObservabilitySDKTagOverrides}
                    listeningForName="LLM generation"
                    teamPropertyToVerify={VERIFY_AI_EVENTS}
                    wizardOverrides={{
                        subcommand: 'ai-observability',
                        intro: 'The setup agent detects your LLM provider, installs the PostHog AI SDK, and instruments your AI calls automatically.',
                        description:
                            "Detects your LLM SDK and wires up tracing so generations, costs, and latency show up in AI observability. Commit the changes and open a PR when you're ready.",
                        supports: AIO_WIZARD_SUPPORTS,
                    }}
                />
            ),
        },
    ],
}
