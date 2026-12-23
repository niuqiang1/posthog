import posthog from 'posthog-js'
import { useEffect, useState } from 'react'

import { FeatureFlagKey } from 'lib/constants'

const runningOnPosthog = !!window.POSTHOG_APP_CONTEXT
const isSelfHosted = window.POSTHOG_APP_CONTEXT?.run_mode === 'HOBBY'
const isExternalHost = (host: string | undefined): boolean => {
    if (!host) {
        return false
    }
    try {
        return new URL(host, window.location.origin).origin !== window.location.origin
    } catch {
        return false
    }
}
const useInjectedConfig = !(isSelfHosted && isExternalHost(window.JS_POSTHOG_HOST))
const pagePosthogConfig = (window as any).posthog?.config
const apiKey = runningOnPosthog
    ? (useInjectedConfig && window.JS_POSTHOG_API_KEY) || 'phc_self_hosted_disabled'
    : pagePosthogConfig?.token || 'phc_self_hosted_disabled'
const apiHost = runningOnPosthog
    ? (useInjectedConfig && window.JS_POSTHOG_HOST) || window.location.origin
    : pagePosthogConfig?.api_host || window.location.origin
// Manifest V3 forbids remote code in an extension, and the browser stores reject it.
const runningInBrowserExtension = !!(globalThis as { chrome?: { runtime?: { id?: string } } }).chrome?.runtime?.id

const initResult = posthog.init(
    apiKey,
    {
        api_host: apiHost,
        opt_out_capturing_by_default: true, // must call .opt_in_capturing() before any events are sent
        persistence: 'memory', // We don't want to persist anything, all events are in-memory
        persistence_name: apiKey + '_toolbar', // We don't need this but it ensures we don't accidentally mess with the standard persistence
        bootstrap: {
            featureFlags: {},
        },
        // The web app imports toolbar modules, which creates this instance on every app page load.
        // Only a mounted toolbar reads these flags, so the toolbar loads them and starts the refresh when it mounts.
        advanced_disable_feature_flags_on_first_load: true,
        remote_config_refresh_interval_ms: 0,
        autocapture: false,
        // The toolbar runs on customer pages and must not install global exception handlers.
        capture_exceptions: false,
        capture_pageview: false,
        capture_pageleave: false,
        disable_surveys: true,
        disable_scroll_properties: true,
        disable_product_tours: true,
        disable_session_recording: true,
        disable_external_dependency_loading: runningInBrowserExtension,
        // Left unset, these fall back to remote config, which would capture clicks and web vitals of the host page.
        capture_heatmaps: false,
        capture_dead_clicks: false,
        capture_performance: false,
        // The logs extension wraps the global console when remote config enables console capture,
        // and a local config cannot turn that off. Leave it out so the host page's console stays its own.
        __extensionClasses: { logs: undefined },
        session_recording: {
            // we want to capture the toolbar (which is marked with ph-no-capture
            // so customer sessions don't see it), but also respect the customer's
            // ph-no-capture marks
            blockClass: 'ph-internal-no-capture',
            blockSelector: '.ph-no-capture:not(#__POSTHOG_TOOLBAR__):not(#__POSTHOG_TOOLBAR__ *)',
            maskAllInputs: true,
        },
    },
    'ph_toolbar_internal'
)
if (!initResult) {
    throw new Error('Failed to initialize PostHog toolbar instance')
}
export const toolbarPosthogJS = initResult

if (runningOnPosthog && window.JS_POSTHOG_SELF_CAPTURE) {
    toolbarPosthogJS.debug()
}

/** Capture an exception with a required toolbar context tag for filtering. */
export function captureToolbarException(
    error: unknown,
    context: string,
    additionalProperties?: Record<string, unknown>
): void {
    toolbarPosthogJS.captureException(error, {
        toolbar_context: context,
        ...additionalProperties,
    })
}

export const useToolbarFeatureFlag = (flag: FeatureFlagKey, match?: string): boolean => {
    const [flagValue, setFlagValue] = useState<boolean | string | undefined>(() =>
        toolbarPosthogJS.getFeatureFlag(flag)
    )

    useEffect(() => {
        return toolbarPosthogJS.onFeatureFlags(() => setFlagValue(toolbarPosthogJS.getFeatureFlag(flag)))
    }, [flag, match])

    if (match) {
        return flagValue === match
    }

    return !!flagValue
}
