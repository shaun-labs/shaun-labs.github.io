---
title: "Inside GPX Tracker: Foreground GPS Recording, LTTB Charts, and Local-First Architecture"
description: "Engineering notes on building reliable Android foreground track recording, dual-axis telemetry charts, and Room SQLite storage in Kotlin."
pubDate: "2026-12-30"
category: "Engineering"
readingTime: "6 min read"
coverImage: "/apps/gpx-tracker/04-device-bottom.png"
coverAlt: "GPX Tracker interactive dual-axis elevation and speed telemetry chart"
appSlug: "gpx-tracker"
tags: ["Kotlin", "Jetpack Compose", "MapLibre", "Android Architecture"]
---

Building an outdoor GPS tracker on modern Android requires balancing three competing constraints: continuous location accuracy under Doze restrictions, responsive UI rendering across tens of thousands of track points, and strict user privacy with zero required cloud backend.

Here is how **GPX Tracker** handles those constraints in Kotlin and Jetpack Compose.

## 1. Boot-Safe Foreground Recording

Active track recording runs inside a dedicated Android `foregroundServiceType="location"` service (`TrackingForegroundService`). Rather than keeping raw coordinates only in memory:

- Incoming location fixes and activity-recognition step/cadence updates are persisted incrementally to the local **Room SQLite** database.
- Multi-segment pause/resume state survives process restarts.
- A boot receiver (`RecordingBootReceiver`) handles crash and reboot recovery so an unfinished trail session is never silently lost mid-hike.

## 2. Keeping Dual-Axis Charts Smooth with LTTB Downsampling

A full-day mountain trek at 1 Hz GPS sampling easily exceeds 30,000 track points. Plotting every raw point directly on a Compose Canvas causes frame drops during pan and scrub gestures.

GPX Tracker uses **Largest-Triangle-Three-Buckets (LTTB)** downsampling to reduce dense coordinate streams into visually faithful chart series while preserving true elevation peaks, valleys, and steep grade transitions. Users can scrub along the dual-axis chart to inspect exact **Elevation + Speed / Grade %** values at every kilometer.

## 3. Bilingual Trip Reports and MapSnapshotter Previews

Instead of uploading tracks to a server to generate summary cards, GPX Tracker renders fitted route previews directly on-device using MapLibre's `MapSnapshotter` (with an offline Route Grid fallback when tiles are unavailable). Reports support switching between **English and Bangla (বাংলা)** and export straight to JPG or GPX via Android's `FileProvider` and share sheet.

## 4. Zero Forced Cloud Accounts

All trackbooks, route plans, body profile calibration values (used locally for calorie estimation), and SAF folder bookmarks stay on your device. External network requests are limited strictly to optional user-facing lookups such as map tiles, rounded-grid weather forecasts, place search, trail routing, and elevation queries.
