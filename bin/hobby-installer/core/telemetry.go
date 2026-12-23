package core

// Install telemetry is disabled in this fork so installs do not call PostHog Cloud.

func SendInstallStartEvent(domain string) {}

func SendInstallCompleteEvent(domain string) {}

func CloseTelemetry() {}
