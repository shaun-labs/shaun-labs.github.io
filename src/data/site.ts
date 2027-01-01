export interface NavItem {
  label: string;
  href: string;
}

export interface AppVideo {
  youtubeId: string;
  url: string;
  title: string;
  caption?: string;
}

export interface AppScreenshot {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export interface AppFeatureGroup {
  title: string;
  description: string;
  bullets: string[];
}

export interface AppEntry {
  slug: string;
  aliases?: string[];
  name: string;
  shortName?: string;
  category: string;
  platform: string;
  status: string;
  packageId: string;
  icon?: string;
  featureGraphic?: string;
  video?: AppVideo;
  screenshots?: AppScreenshot[];
  supportedFormats?: string[];
  ecosystems?: string[];
  featureGroups?: AppFeatureGroup[];
  summary: string;
  overview: string;
  features: string[];
  playStoreUrl?: string;
  privacyPath: string;
  dataPractices: {
    collectsPersonalData: string;
    localStorageOnly: string;
    permissionsNote: string;
    thirdPartyServices: string;
  };
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export const site = {
  brand: 'Shaun Labs',
  founder: 'Md. Shaun Hossain',
  founderRole: 'Founder & Principal Mobile Engineer',
  location: 'Dhaka, Bangladesh',
  tagline: 'Thoughtful software. Built for everyday life.',
  description:
    'Shaun Labs is an independent mobile software studio building offline-first Android, iOS, and Flutter applications for navigation, personal finance, and connected devices.',
  url: 'https://shaun-labs.github.io',
  githubUsername: 'shaun-labs',
  githubUrl: 'https://github.com/shaun-labs',
  youtubeHandle: '@shaunlabs',
  youtubeUrl: 'https://www.youtube.com/@shaunlabs',
  founderGithubUrl: 'https://github.com/shaunhossain',
  founderLinkedinUrl: 'https://www.linkedin.com/in/shaunhossain/',
  repoUrl: 'https://github.com/shaun-labs/shaun-labs.github.io',
  email: 'shaunlabs.dev@gmail.com',
  effectiveDate: 'January 2, 2027',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Apps', href: '/apps/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'About', href: '/about/' },
    { label: 'Support', href: '/support/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],
  legalNav: [
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'GPX Tracker Privacy', href: '/apps/gpx-tracker/privacy/' },
    { label: 'Terms of Use', href: '/terms/' },
  ] satisfies NavItem[],
  focusAreas: [
    {
      title: 'Navigation & Mobility',
      description:
        'Turn-by-turn routing, offline map tiles, geofencing, and battery-efficient background GPS telemetry using MapLibre and native location services.',
    },
    {
      title: 'Offline-First Utilities',
      description:
        'Personal finance, habit tracking, and everyday tools backed by local SQLite, Room, and GRDB databases with conflict-free sync.',
    },
    {
      title: 'Connected Hardware & Systems',
      description:
        'Local Wi-Fi peer-to-peer utilities, Bluetooth Low Energy integrations, USB biometrics, Android TV, and Android Automotive OS.',
    },
  ],
  principles: [
    {
      title: 'Offline-first reliability',
      description:
        'Apps run fast on local storage and queue updates cleanly when connectivity drops.',
    },
    {
      title: 'Battery & OS discipline',
      description:
        'Background services respect Android Doze Mode, modern permission scopes, and tight memory budgets.',
    },
    {
      title: 'Native & Flutter craft',
      description:
        'We match each product to Kotlin Jetpack Compose, Swift 6 SwiftUI, or Flutter Clean Architecture.',
    },
    {
      title: 'Privacy by default',
      description:
        'Data stays on your device first, with plain-language permission prompts and per-app disclosures.',
    },
  ],
  apps: [
    {
      slug: 'gpx-tracker',
      aliases: ['gpx-finder'],
      name: 'GPX Tracker: Hike & Bike Maps',
      shortName: 'GPX Tracker',
      category: 'Maps & Navigation',
      platform: 'Android (Kotlin / Jetpack Compose)',
      status: 'Release Candidate',
      packageId: 'com.shaunhossain.gpxfinder',
      icon: '/apps/gpx-tracker/icon-512.png',
      featureGraphic: '/apps/gpx-tracker/feature-graphic.png',
      privacyPath: '/apps/gpx-tracker/privacy/',
      supportedFormats: ['GPX', 'GPZ', 'KML', 'KMZ', 'TCX', 'GeoJSON', 'FIT'],
      ecosystems: ['Garmin', 'OsmAnd', 'Strava', 'Komoot', 'AllTrails'],
      video: {
        youtubeId: '7yGS2W9-X8U',
        url: 'https://www.youtube.com/shorts/7yGS2W9-X8U',
        title: 'GPX Tracker — Offline Trail & GPS Companion for Android',
        caption:
          '20-second demo covering MapLibre vector maps, live weather and waypoint alerts, elevation and slope telemetry, 7-format export, and bilingual trip reports.',
      },
      screenshots: [
        {
          src: '/apps/gpx-tracker/01-hero.png',
          title: 'Offline Topo Maps & Live GPS HUD',
          caption: 'Dark OLED MapLibre canvas with live coordinates, weather pill, and route preview.',
          alt: 'GPX Tracker dark OLED map overview showing active trail route and live HUD',
        },
        {
          src: '/apps/gpx-tracker/02-two-devices.png',
          title: 'Daylight, Dark & Satellite Styles',
          caption: 'Switch cleanly between Auto, Dark OLED, Light Daylight, Topo, and Satellite layers.',
          alt: 'GPX Tracker side-by-side comparison of daylight topographic and satellite map styles',
        },
        {
          src: '/apps/gpx-tracker/03-device-top.png',
          title: 'Live GPS Track Recorder Cockpit',
          caption: 'Moving time, distance, speed, cadence, steps, calories, and live elevation sparkline.',
          alt: 'GPX Tracker live GPS track recording cockpit screen with telemetry metrics',
        },
        {
          src: '/apps/gpx-tracker/04-device-bottom.png',
          title: 'Dual-Axis Elevation & Speed Charts',
          caption: 'Interactive chart scrubber to inspect every climb, descent, and grade percentage.',
          alt: 'GPX Tracker interactive dual-axis elevation and speed chart with zoom detail',
        },
        {
          src: '/apps/gpx-tracker/05-device-top.png',
          title: 'Shareable Trip Reports & Peak Stats',
          caption: 'Route map snapshots, 4-metric summary strip, viewpoints timeline, and bilingual reports.',
          alt: 'GPX Tracker trip report sheet with fitted route map preview and peak metrics',
        },
        {
          src: '/apps/gpx-tracker/06-device-bottom.png',
          title: 'Route Planner & Multi-Track Pinning',
          caption: 'Plan multi-point paths on terrain, measure distance, reverse tracks, or compare routes.',
          alt: 'GPX Tracker multi-point route planner on topographic map',
        },
        {
          src: '/apps/gpx-tracker/07-device-top.png',
          title: 'Offline Safety Check-In & SOS',
          caption: 'Prepare compact 2G-friendly GPS + MGRS SMS check-ins without background tracking.',
          alt: 'GPX Tracker safety check-in bottom sheet with emergency contact and timer',
        },
        {
          src: '/apps/gpx-tracker/08-device-bottom.png',
          title: 'Local Trackbook & SAF Folders',
          caption: 'Organize tracks, plans, and external SD card, Garmin, or Drive folders in Room SQLite.',
          alt: 'GPX Tracker local library and external folder sync view',
        },
      ],
      featureGroups: [
        {
          title: '7-Format Spatial Engine',
          description: 'Open, inspect, edit, and export routes across seven standard formats.',
          bullets: [
            'Supports GPX, GPZ, KML, KMZ, TCX, GeoJSON, and FIT files',
            'Export recorded trips in multiple spatial formats simultaneously',
            'Works smoothly with Garmin, OsmAnd, Strava, Komoot, and AllTrails exports',
          ],
        },
        {
          title: 'Offline Vector Maps & DEM Terrain',
          description: 'Powered by MapLibre for smooth zero-signal mountain and backcountry navigation.',
          bullets: [
            'Download regional MBTiles, custom trail packs, and DEM elevation tiles',
            'Segmented offline storage budget tracker with Wi-Fi-only download control',
            'Switch between Auto, Dark (OLED), Light (Daylight), Topo, and Satellite styles',
          ],
        },
        {
          title: 'Trail HUD & Live Navigation',
          description: 'Contextual field instrumentation designed for one-handed outdoor visibility.',
          bullets: [
            'Distance-aware waypoint proximity banners for turns, summits, and campsites',
            'Color-code routes by elevation, slope, or speed and pin multiple tracks at once',
            'Live weather pill, north compass, scale bar, route planner, and Keep Screen Awake',
          ],
        },
        {
          title: 'Live GPS Recorder & Cockpit',
          description: 'Dedicated activity profiles for hiking, trail running, biking, walking, and driving.',
          bullets: [
            'Tracks moving time, distance, speed, pace, altitude gain, steps, cadence, and calories',
            'Foreground service with boot-safe crash recovery for unfinished sessions',
            'One-tap viewpoint and photo waypoint pinning while recording',
          ],
        },
        {
          title: 'Telemetry Charts & Trip Reports',
          description: 'Turn raw GPS logs into readable elevation profiles and shareable summaries.',
          bullets: [
            'Dual-axis elevation and speed/grade chart with interactive scrubber',
            'Automatic Trip Report with route snapshot, peak badge, notes, and viewpoint timeline',
            'Bilingual English and Bangla (বাংলা) report toggle with JPG and GPX export',
          ],
        },
        {
          title: 'Local-First Trackbook & SAF',
          description: 'Fast Room SQLite storage with external folder mounting and zero forced accounts.',
          bullets: [
            'Browse Tracks, Plans, Folders, and lifetime Trackbook climb and distance totals',
            'Mount SD cards, OsmAnd, Garmin, or Drive folders via Storage Access Framework',
            'WAL integrity checks, one-tap database backup, and compact tools on device',
          ],
        },
      ],
      summary:
        'Offline GPS route viewer, multi-format track recorder, and topo map navigator for hiking, biking, and trail running.',
      overview:
        'GPX Tracker: Hike & Bike Maps helps hikers, mountain bikers, trail runners, and overland explorers navigate routes, record live GPS telemetry, and inspect elevation profiles even with zero cell signal. Built natively in Kotlin and Jetpack Compose around MapLibre vector rendering and Room SQLite, it supports 7 spatial formats, downloadable MBTiles and DEM terrain, proximity alerts, bilingual trip reports, and local external folder mounting via Android SAF.',
      features: [
        'Offline MapLibre vector maps, regional MBTiles, trail packs, and DEM elevation terrain',
        'Import, edit, and export across 7 spatial formats: GPX, GPZ, KML, KMZ, TCX, GeoJSON, and FIT',
        'Live GPS recorder cockpit with Hiking, Trail Run, Biking, Walking, and Driving profiles',
        'Interactive dual-axis elevation, speed, and slope % telemetry charts with LTTB downsampling',
        'Waypoint proximity alerts, multi-track pinning, route planning, and 2G-friendly SMS safety check-ins',
        'Bilingual trip reports (English & বাংলা) with MapSnapshotter previews and JPG/GPX export',
      ],
      dataPractices: {
        collectsPersonalData:
          'No account registration, cloud login, or advertising profile is required to use GPX Tracker.',
        localStorageOnly:
          'Recorded tracks, imported GPX/KML/KMZ/FIT/TCX/GeoJSON/GPZ files, waypoints, photos, and trip reports are stored locally on your device in Room SQLite and DataStore.',
        permissionsNote:
          'Foreground and optional background location, activity recognition, notifications, and Storage Access Framework (SAF) folder access are requested only for live GPS tracking, step/cadence telemetry, proximity alerts, and local file management.',
        thirdPartyServices:
          'When online, optional map tiles, rounded-coordinate weather forecasts, place search, trail routing, and elevation lookups send coordinates or queries over HTTPS to configured providers.',
      },
    },
    {
      slug: 'sprout',
      name: 'Sprout',
      category: 'Productivity & Finance',
      platform: 'Android & iOS (Flutter / Native)',
      status: 'In development',
      packageId: 'com.shaunlabs.sprout',
      privacyPath: '/apps/sprout/privacy/',
      summary:
        'Offline-first personal finance, investment, and habit tracker with encrypted local storage and optional sync.',
      overview:
        'Sprout helps individuals track daily expenses, investments, and habits without requiring a cloud account to start. Built around local SQLite/Room/GRDB storage, it supports biometric and PIN protection alongside optional backup and multi-device sync.',
      features: [
        'Local-first expense, investment, and habit tracking that works completely offline',
        'Optional natural-language transaction entry and structured statement import',
        'Biometric and PBKDF2-protected PIN lock for sensitive financial records',
        'Optional encrypted backup and Last-Write-Wins multi-device sync',
      ],
      dataPractices: {
        collectsPersonalData:
          'No account registration or advertising profile is required to use Sprout.',
        localStorageOnly:
          'Financial entries, budgets, and habit logs are stored locally on your device by default.',
        permissionsNote:
          'Optional biometric or backup features request device permissions only when you enable them.',
        thirdPartyServices:
          'If you enable cloud backup or AI entry assistance, only the data needed for that action is sent to the selected service.',
      },
    },
    {
      slug: 'wifi-camera-shutter',
      name: 'Wi-Fi Camera Shutter',
      category: 'Utilities & Media',
      platform: 'Android',
      status: 'Independent project',
      packageId: 'com.shaunlabs.camerashutter',
      privacyPath: '/apps/wifi-camera-shutter/privacy/',
      summary:
        'Zero-cloud peer-to-peer remote camera shutter and live viewfinder streaming over a local Wi-Fi hotspot.',
      overview:
        'Wi-Fi Camera Shutter lets one Android device act as a remote viewfinder and shutter controller for another over a direct local Wi-Fi connection, with no internet server or external account.',
      features: [
        'Live viewfinder preview streamed over local Wi-Fi TCP/UDP sockets',
        'Fast QR-code device pairing without cloud relays',
        'Remote pinch-to-zoom, exposure compensation, burst capture, and video toggle',
        'Quick Settings tile and low-power screen dimming for extended shoots',
      ],
      dataPractices: {
        collectsPersonalData:
          'Wi-Fi Camera Shutter does not collect personal data, analytics, or account details.',
        localStorageOnly:
          'Photos and videos remain in local device storage; viewfinder frames stay on your local Wi-Fi network.',
        permissionsNote:
          'Camera, local network, and foreground service permissions are used solely to stream the local viewfinder and capture media.',
        thirdPartyServices:
          'No third-party analytics, ad SDKs, or external cloud streaming servers are used.',
      },
    },
  ] satisfies AppEntry[],
  trackRecord: [
    '5+ years shipping production Flutter, Native Android (Kotlin / Jetpack Compose), and Native iOS (Swift 6 / SwiftUI) software.',
    'Authored cross-platform location telemetry and geofencing SDKs across Android, iOS, and Flutter with 99.4% Doze-mode tracking uptime.',
    'Led large-scale mobile migrations across GIS navigation, high-traffic e-commerce, enterprise HR with USB biometrics, and connected IoT.',
  ],
} as const;
