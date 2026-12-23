import { useValues } from 'kea'

import { LemonButton, LemonModal, Link } from '@posthog/lemon-ui'

import api from 'lib/api'
import { IconSlack } from 'lib/lemon-ui/icons'

import { SlackSetupModalLogicProps, slackSetupModalLogic } from './slackSetupModalLogic'

export const SlackSetupModal = (props: SlackSetupModalLogicProps): JSX.Element => {
    const logic = slackSetupModalLogic(props)
    const { slackAvailable } = useValues(logic)

    return (
        <LemonModal
            title={
                <div className="flex items-center gap-2">
                    <IconSlack />
                    <span>Configure Slack integration</span>
                </div>
            }
            footer={
                <div className="flex justify-end">
                    <LemonButton type="secondary" onClick={props.onClose}>
                        Close
                    </LemonButton>
                </div>
            }
            onClose={props.onClose}
        >
            <div className="max-w-[400px]">
                {slackAvailable ? (
                    <Link
                        to={api.integrations.authorizeUrl({ kind: 'slack' })}
                        onClick={() => props.onComplete()}
                        disableClientSideRouting
                    >
                        <span className="inline-flex h-10 items-center justify-center rounded bg-[#4A154B] px-4 text-sm font-semibold text-white">Add to Slack</span>
                    </Link>
                ) : (
                    <p className="text-secondary">
                        This PostHog instance is not configured for Slack. Please contact the instance owner to
                        configure it.
                    </p>
                )}
            </div>
        </LemonModal>
    )
}
