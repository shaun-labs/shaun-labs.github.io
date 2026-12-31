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

export interface AppEntry {
  slug: string;
  name: string;
  category: string;
  platform: string;
  status: string;
  packageId: string;
  icon?: string;
  video?: AppVideo;
  summary: string;
  overview: string;
  features: string[];
  playStoreUrl?: string;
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
  effectiveDate: 'December 31, 2026',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Apps', href: '/apps/' },
    { label: 'About', href: '/about/' },
    { label: 'Support', href: '/support/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],
  legalNav: [
    { label: 'Privacy Policy', href: '/privacy/' },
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
      slug: 'gpx-finder',
      name: 'GPX Finder',
      category: 'Navigation & Outdoors',
      platform: 'Android (Kotlin / Jetpack Compose)',
      status: 'Active development',
      packageId: 'com.shaunhossain.gpxfinder',
      icon: '/apps/gpx-finder-icon.png',
      video: {
        youtubeId: '7yGS2W9-X8U',
        url: 'https://www.youtube.com/shorts/7yGS2W9-X8U',
        title: 'GPX Finder — Offline Trail & GPS Companion for Android',
        caption:
          '20-second demo covering MapLibre vector maps, live weather and waypoint alerts, elevation and slope telemetry, 7-format export, and bilingual trip reports.',
      },
      summary:
        'Offline-first trail and GPS companion for hiking, walking, jogging, and biking on Android.',
      overview:
        'GPX Finder helps hikers, runners, cyclists, and explorers navigate trails, record routes, and inspect elevation and speed telemetry without relying on constant mobile coverage. Built with Kotlin, Jetpack Compose, and MapLibre, it combines vector and offline maps, live weather and waypoint proximity alerts, 7-format track import/export, and shareable bilingual trip reports.',
      features: [
        'Vector and offline map explorer with live weather pill, follow-GPS mode, and waypoint proximity alerts',
        'Real-time GPS track recorder with Android foreground service and boot-safe session recovery',
        'Interactive dual-axis elevation, speed, and slope % telemetry charts',
        'Import and export across 7 spatial formats: GPX, GPZ, KML, KMZ, TCX, GeoJSON, and FIT',
        'Bilingual trip reports (English & বাংলা) and an organized on-device track library',
      ],
      dataPractices: {
        collectsPersonalData:
          'No account registration or advertising profile is required to use GPX Finder.',
        localStorageOnly:
          'Recorded tracks, imported GPX/KML/FIT files, waypoints, and trip reports are stored locally on your device.',
        permissionsNote:
          'Fine, coarse, and optional background location plus activity recognition and foreground service permissions are used only when recording tracks or displaying live GPS telemetry. Notification and storage access are requested only for active recording alerts and file import/export.',
        thirdPartyServices:
          'Map tiles and optional live weather lookups send map viewport or trail coordinates to configured map and weather providers when online.',
      },
    },
    {
      slug: 'sprout',
      name: 'Sprout',
      category: 'Productivity & Finance',
      platform: 'Android & iOS (Flutter / Native)',
      status: 'In development',
      packageId: 'com.shaunlabs.sprout',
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
