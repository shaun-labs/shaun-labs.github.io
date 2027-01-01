---
title: "GPX, KML, KMZ, FIT, TCX, GeoJSON & GPZ: Which GPS Format Should You Use?"
description: "A practical comparison of the 7 spatial file formats supported in GPX Tracker and when to export each one."
pubDate: "2027-01-01"
category: "Guides"
readingTime: "4 min read"
coverImage: "/apps/gpx-tracker/08-device-bottom.png"
coverAlt: "GPX Tracker library view showing multi-format GPX, KML, and FIT file support"
appSlug: "gpx-tracker"
tags: ["GPX", "FIT", "KML", "GeoJSON", "File Formats"]
---

Outdoor GPS devices, cycling computers, web route planners, and GIS tools all export slightly different spatial files. Having to run desktop conversion scripts just to open a trail file on your phone slows down trip prep.

**GPX Tracker** reads, edits, and exports **seven spatial formats** natively on Android: **GPX, GPZ, KML, KMZ, TCX, GeoJSON, and FIT**. Here is when to use each format.

## Quick Format Comparison

| Format | Best For | Key Strength |
| :--- | :--- | :--- |
| **GPX** | Universal trail sharing (OsmAnd, Komoot, AllTrails) | Open XML standard with tracks, routes, waypoints, and extensions |
| **GPZ** | Compact GPX archives | Compressed GPX packaging for large multi-day trackbooks |
| **FIT** | Garmin watches & bike computers | Compact binary format preserving sensor, cadence, and lap telemetry |
| **TCX** | Training & fitness logs (Strava, Garmin) | XML activity schema with heart-rate, cadence, and split metrics |
| **KML / KMZ** | Google Earth & visual overlays | Rich styling, folders, and zipped media attachments (`KMZ`) |
| **GeoJSON** | Web maps, QGIS & developer workflows | Clean JSON geometry for `LineString` tracks and `Point` waypoints |

## Multi-Format Export in Practice

When you finish recording a hike or gravel ride in GPX Tracker, you can save or export the trip in multiple formats simultaneously:

- Keep a **GPX** copy for universal archiving and sharing with trail partners.
- Export **FIT** or **TCX** when moving workouts into training platforms.
- Share **KML/KMZ** or **GeoJSON** when inspecting routes in Google Earth or GIS desktop software.
- Export a **Trip Report JPG** when you want a visual map snapshot, elevation peak badge, and viewpoint timeline ready to message friends.
