import type { FeatureFlagsSet } from 'lib/logic/featureFlagLogic'

import { isTodayHomePaneEnabled } from './todayPaneFlags'

export function isHomePanePath(_path: string): boolean {
    return false
}

/** Inbox sources belong to Data, so they open it only while the Data pane is on as well. */
export function homePaneRouteForPath(_path: string, featureFlags: FeatureFlagsSet): 'home' | 'data' | null {
    if (!isTodayHomePaneEnabled(featureFlags)) {
        return null
    }
    return null
}
