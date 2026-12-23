import { Scene } from 'scenes/sceneTypes'
import { urls } from 'scenes/urls'

import { FileSystemIconType } from '~/queries/schema/schema-general'

export interface TodayExploreItem {
    product: string
    name: string
    description: string
    icon: FileSystemIconType
    sceneKey: Scene
    to: () => string
}

export const EXPLORE_ITEMS: TodayExploreItem[] = [
    {
        product: 'product_analytics',
        name: 'Product analytics',
        description: 'Trends and funnels',
        icon: 'product_analytics',
        sceneKey: Scene.SavedInsights,
        to: () => urls.savedInsights(),
    },
    {
        product: 'session_replay',
        name: 'Session replay',
        description: 'Watch sessions',
        icon: 'session_replay',
        sceneKey: Scene.Replay,
        to: () => urls.replay(),
    },
    {
        product: 'feature_flags',
        name: 'Feature flags',
        description: 'Roll out safely',
        icon: 'feature_flag',
        sceneKey: Scene.FeatureFlags,
        to: () => urls.featureFlags(),
    },
    {
        product: 'error_tracking',
        name: 'Error tracking',
        description: 'Catch exceptions',
        icon: 'error_tracking',
        sceneKey: Scene.ErrorTracking,
        to: () => urls.errorTracking(),
    },
    {
        product: 'experiments',
        name: 'Experiments',
        description: 'Test your changes',
        icon: 'experiment',
        sceneKey: Scene.Experiments,
        to: () => urls.experiments(),
    },
    {
        product: 'web_analytics',
        name: 'Web analytics',
        description: 'Traffic and top pages',
        icon: 'web_analytics',
        sceneKey: Scene.WebAnalytics,
        to: () => urls.webAnalytics(),
    },
    {
        product: 'logs',
        name: 'Logs',
        description: 'Search your app logs',
        icon: 'logs',
        sceneKey: Scene.Logs,
        to: () => urls.logs(),
    },
]
