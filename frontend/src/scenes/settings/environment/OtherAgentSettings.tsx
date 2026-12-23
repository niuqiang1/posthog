import { Text } from '@posthog/quill'

export function OtherAgentSettings(): JSX.Element {
    return (
        <ul className="m-0 flex flex-col gap-2 max-w-200 list-disc pl-5">
            <Text size="xs" render={<li />}>
                Workspaces, worktrees, local environments, the terminal, harness permission rules, keep awake, Discord,
                and app updates stay in PostHog Desktop, because they need your computer.
            </Text>
        </ul>
    )
}
