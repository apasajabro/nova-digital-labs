export type PrivacySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type AppPrivacyPolicy = {
  slug: string;
  appName: string;
  developerName: string;
  companyWebsite: string;
  contactEmail: string;
  effectiveDate: string;
  lastUpdated: string;
  country: string;
  platform: string;
  packageId?: string;
  shortDescription: string;
  dataCollectionSummary: string;
  features: {
    localStorage: boolean;
    ads: boolean;
    analytics: boolean;
    crashReporting: boolean;
    inAppPurchases: boolean;
    subscriptions: boolean;
    notifications: boolean;
    location: boolean;
    camera: boolean;
    mediaFiles: boolean;
    accountSystem: boolean;
    cloudSync: boolean;
  };
  sections: PrivacySection[];
};

export const privacyPolicies: AppPrivacyPolicy[] = [
  {
    slug: 'rutinara',
    appName: 'Rutinara',
    developerName: 'Nova Digital Labs',
    companyWebsite: 'https://novadigital.my.id',
    contactEmail: 'adminnovadigital@proton.me',
    effectiveDate: '2026-12-17',
    lastUpdated: '2026-12-17',
    country: 'Indonesia',
    platform: 'Android',
    packageId: 'com.novadigitallabs.rutinara',
    shortDescription:
      'Rutinara is an offline rhythm companion for planning routines, checking in on progress, and reflecting on your day.',
    dataCollectionSummary:
      'Rutinara stores routine content and preferences locally on your device. The current release does not operate an account system, cloud sync, advertising SDK, analytics SDK, or developer-operated data server.',
    features: {
      localStorage: true,
      ads: false,
      analytics: false,
      crashReporting: false,
      inAppPurchases: false,
      subscriptions: false,
      notifications: true,
      location: false,
      camera: false,
      mediaFiles: false,
      accountSystem: false,
      cloudSync: false
    },
    sections: [
      {
        title: '1. Scope and developer',
        paragraphs: [
          'This Privacy Policy applies to Rutinara ("the App") and explains how Nova Digital Labs handles information when you use the App.',
          'Rutinara is designed as an offline routine companion. The core experience is intended to operate on your device without an account or developer-operated cloud storage.'
        ]
      },
      {
        title: '2. Information stored on your device',
        paragraphs: [
          'You may create routine names, descriptions, categories, schedules, targets, completion records, notes, reflections, mood entries, archive status, reminder settings, theme choices, accent choices, and language preferences.',
          'This information is stored in the App\'s local application storage and is used to provide the features you request.'
        ]
      },
      {
        title: '3. Information sent to Nova Digital Labs',
        paragraphs: [
          'The current release does not automatically send your routines, reflections, mood entries, device contacts, location, advertising identifier, or browsing history to Nova Digital Labs.',
          'If you contact support by email, Nova Digital Labs receives the information you choose to include in that message, such as your email address, name, message, and attachments.'
        ]
      },
      {
        title: '4. Notifications',
        paragraphs: [
          'If you enable a daily reminder, Rutinara schedules a local notification on your device. Notification permission is controlled by Android, and you can disable the reminder in the App or through Android settings.',
          'The reminder does not transmit your routine data to Nova Digital Labs.'
        ],
        bullets: [
          'Notifications are optional.',
          'Notification scheduling is performed locally.',
          'Rutinara does not use notifications for advertising or unsolicited messages.'
        ]
      },
      {
        title: '5. Backup and sharing',
        paragraphs: [
          'When you choose Export Backup, Rutinara creates a JSON backup locally. Android\'s file picker or share sheet may copy that file to a destination you select.',
          'The selected destination or recipient processes the copy under its own terms and privacy policy. Nova Digital Labs does not receive or access an exported backup unless you voluntarily send it to us.'
        ]
      },
      {
        title: '6. Internet and third-party services',
        paragraphs: [
          'Rutinara is designed to work offline for routine creation, editing, completion, insights, reminders, backup, and restoration.',
          'The App does not include advertising SDKs, analytics SDKs, crash-reporting services, account infrastructure, or cloud synchronization in the current release. Google Play and the Android operating system may process technical or security information under their own policies.'
        ]
      },
      {
        title: '7. Retention and deletion',
        paragraphs: [
          'Local data remains on your device until you delete it in the App, clear the App storage, or uninstall Rutinara. Exported backups and copies shared outside the App may remain with the destination you selected.',
          'Because the current release has no developer-operated cloud database, Nova Digital Labs cannot remotely access, recover, modify, or delete your local routine data.'
        ]
      },
      {
        title: '8. Children',
        paragraphs: [
          'Rutinara is a general-purpose productivity app and is not designed or marketed specifically for children. Nova Digital Labs does not knowingly collect children\'s personal information through the App.'
        ]
      },
      {
        title: '9. Changes to this policy',
        paragraphs: [
          'This policy may be updated when Rutinara, its data practices, or applicable requirements change. The effective date and last-updated date will be revised when a new version is published.'
        ]
      },
      {
        title: '10. Contact',
        paragraphs: [
          'Privacy questions or requests can be sent to adminnovadigital@proton.me. Please identify Rutinara and describe your request. Do not include sensitive routine content unless it is necessary for your support request.'
        ]
      }
    ]
  },
  {
    slug: 'calyra-notes',
    appName: 'Calyra Notes',
    developerName: 'Nova Digital Labs',
    companyWebsite: 'https://novadigital.my.id',
    contactEmail: 'adminnovadigital@proton.me',
    effectiveDate: '2026-12-17',
    lastUpdated: '2026-12-17',
    country: 'Indonesia',
    platform: 'Android, iOS, and other supported platforms',
    packageId: 'com.novadigitallabs.calyra',
    shortDescription:
      'Calyra Notes is a local-first workspace for notes, ideas, audio, sketches, and attachments.',
    dataCollectionSummary:
      'Calyra Notes stores the content you create or select locally on your device. The current release does not operate an account system, cloud note database, advertising SDK, or analytics SDK.',
    features: {
      localStorage: true,
      ads: false,
      analytics: false,
      crashReporting: false,
      inAppPurchases: false,
      subscriptions: false,
      notifications: false,
      location: false,
      camera: true,
      mediaFiles: true,
      accountSystem: false,
      cloudSync: false
    },
    sections: [
      {
        title: '1. Scope and developer',
        paragraphs: [
          'This Privacy Policy applies to Calyra Notes ("the App") and explains how Nova Digital Labs handles information when you use the App.',
          'The App is designed as a local-first workspace. Unless you choose an external action such as sharing content or opening a file in another app, the core note experience is intended to operate on your device.'
        ]
      },
      {
        title: '2. Information stored on your device',
        paragraphs: [
          'The App stores information you create or select in its private application storage where supported. This can include note titles and text, creation and update dates, pinned and locked status, categories, tags, sketches, audio recordings, and copies of selected attachments such as images, videos, PDFs, and other files.',
          'The App also stores preferences such as language, theme, accent color, text size, and contrast. This information is used on the device to provide the features you request.'
        ]
      },
      {
        title: '3. Information sent to Nova Digital Labs',
        paragraphs: [
          'The current release does not automatically send your notes, attachments, contacts, location, advertising identifier, or browsing history to Nova Digital Labs. There is no Calyra Notes account, developer-operated cloud sync, advertising SDK, or analytics SDK in the current release.',
          'If you contact support by email, Nova Digital Labs receives the information you choose to include in that message, such as your email address, name, message, and attachments.'
        ]
      },
      {
        title: '4. Camera, microphone, files, and biometric access',
        paragraphs: [
          'The App requests or opens device features only when you select the related action. The operating system controls permission prompts and access to these features.'
        ],
        bullets: [
          'Camera access is used when you choose to capture a photo or video for an attachment.',
          'Microphone access is used when you choose to record audio.',
          'System media and file pickers are used when you choose an existing attachment.',
          'Device credentials or biometric authentication are requested when you open or enable a locked note. Biometric matching is handled by the operating system; the App does not receive or store your biometric template.'
        ]
      },
      {
        title: '5. Sharing and external applications',
        paragraphs: [
          'When you use Share, open an attachment in another app, open a website, send an email, or use another external action, the selected content or link may leave the App and be processed by the destination you choose.',
          'External recipients and platforms process information under their own privacy policies. Review the destination before sharing sensitive content. Copies created outside the App are not controlled by Nova Digital Labs.'
        ]
      },
      {
        title: '6. Internet and third-party services',
        paragraphs: [
          'Core note creation, organization, search, and viewing are designed to work locally. The current Android release does not request the Internet permission and does not upload local notes to a Nova Digital Labs server.',
          'The operating system, Google Play, Apple, device manufacturers, or an external application you choose may process technical, purchase, security, or diagnostic information independently under their own terms.'
        ]
      },
      {
        title: '7. Locked notes and security',
        paragraphs: [
          'Locked notes use device authentication as an access check. Locked notes are not the same as encrypted notes: note text and attachment files are not encrypted by Calyra Notes itself.',
          'The App uses private application storage and platform security controls where supported. These measures reduce risk but do not guarantee security. A compromised, rooted, jailbroken, or unlocked device, malicious software, operating-system defects, backups, screenshots made outside protected builds, or external copies may expose content.'
        ]
      },
      {
        title: '8. Retention and deletion',
        paragraphs: [
          'Local data remains until you delete it, clear the App storage, or uninstall the App. Deleting a note or attachment removes its Calyra Notes database record and the private copy associated with it.',
          'Deleting an attachment from Calyra Notes does not delete the original photo, video, audio, or document selected from another location. Temporary files, caches, backups, storage hardware, and external recipients may prevent immediate or forensic deletion.'
        ]
      },
      {
        title: '9. Children',
        paragraphs: [
          'Calyra Notes is a general-purpose productivity app and is not designed or marketed specifically for children. Nova Digital Labs does not knowingly collect children’s personal information through the App.'
        ]
      },
      {
        title: '10. Your choices and rights',
        paragraphs: [
          'You can create, edit, and delete local content; deny or revoke device permissions; clear the App storage; or uninstall the App. Because the current release has no developer-operated note account or cloud database, Nova Digital Labs cannot remotely access, recover, modify, or delete your local notes.',
          'For personal information contained in direct support correspondence, you may contact us to request access, correction, or deletion, subject to identity verification and applicable legal exceptions.'
        ]
      },
      {
        title: '11. Changes to this policy',
        paragraphs: [
          'This policy may be updated when the App, its data practices, its service providers, or applicable requirements change. The effective date and last-updated date will be revised when a new version is published.'
        ]
      },
      {
        title: '12. Contact',
        paragraphs: [
          'Privacy questions or requests can be sent to adminnovadigital@proton.me. Please identify Calyra Notes and describe your request. Do not include sensitive note content unless it is necessary for your support request.'
        ]
      }
    ]
  },
  {
    slug: 'nova-numerica',
    appName: 'Nova Numerica: Math & Logic',
    developerName: 'Nova Digital Labs',
    companyWebsite: 'https://novadigital.my.id',
    contactEmail: 'adminnovadigital@proton.me',
    effectiveDate: '2026-12-17',
    lastUpdated: '2026-12-17',
    country: 'Indonesia',
    platform: 'Android',
    packageId: 'com.novadigitallabs.novanumerica',
    shortDescription:
      'Nova Numerica is a playful offline math and logic game for practicing reasoning through short interactive challenges.',
    dataCollectionSummary:
      'Nova Numerica stores gameplay progress and preferences locally on your device. The current release does not operate an account system, cloud sync, advertising SDK, analytics SDK, crash-reporting service, or developer-operated data server.',
    features: {
      localStorage: true,
      ads: false,
      analytics: false,
      crashReporting: false,
      inAppPurchases: false,
      subscriptions: false,
      notifications: false,
      location: false,
      camera: false,
      mediaFiles: false,
      accountSystem: false,
      cloudSync: false
    },
    sections: [
      {
        title: '1. Scope and developer',
        paragraphs: [
          'This Privacy Policy applies to Nova Numerica: Math & Logic ("the App") and explains how Nova Digital Labs handles information when you use the App.',
          'Nova Numerica is designed as an offline game. The core experience is intended to operate on your device without an account or developer-operated cloud storage.'
        ]
      },
      {
        title: '2. Information stored on your device',
        paragraphs: [
          'You may provide a player name and create gameplay data such as quiz progress, scores, stars, XP, streaks, badges, session history, onboarding state, and app preferences.',
          'This information is stored in the App\'s local application storage and is used to provide gameplay, save progress, display statistics, and remember your preferences.'
        ]
      },
      {
        title: '3. Information sent to Nova Digital Labs',
        paragraphs: [
          'The current release does not automatically send your player name, gameplay progress, scores, device contacts, location, advertising identifier, or browsing history to Nova Digital Labs.',
          'If you contact support by email, Nova Digital Labs receives the information you choose to include in that message, such as your email address, name, message, and attachments.'
        ]
      },
      {
        title: '4. External links and sharing',
        paragraphs: [
          'When you choose to open a support, privacy policy, terms, or Google Play link, the link is handled by an external browser or the relevant app. When you choose to share the App, Android\'s system share sheet or an installed sharing app handles that action.',
          'Those external services may process information under their own terms and privacy policies. Nova Digital Labs does not receive the content of those external interactions.'
        ]
      },
      {
        title: '5. Internet and third-party services',
        paragraphs: [
          'Nova Numerica is designed to work offline for gameplay, progress tracking, and preferences.',
          'The current release does not include advertising SDKs, analytics SDKs, crash-reporting services, account infrastructure, or cloud synchronization. Google Play and the Android operating system may process technical or security information under their own policies.'
        ]
      },
      {
        title: '6. Retention and deletion',
        paragraphs: [
          'Local data remains on your device until you reset progress in the App, clear the App storage, or uninstall Nova Numerica. These actions may permanently remove local progress and settings.',
          'Because the current release has no developer-operated cloud database, Nova Digital Labs cannot remotely access, recover, modify, or delete your local gameplay data.'
        ]
      },
      {
        title: '7. Children',
        paragraphs: [
          'Nova Numerica is a general-purpose game and is not designed to collect personal information from children. Nova Digital Labs does not knowingly collect children\'s personal information through the App. Parents and guardians should supervise app use and review device privacy and parental-control settings where appropriate.'
        ]
      },
      {
        title: '8. Changes to this policy',
        paragraphs: [
          'This policy may be updated when Nova Numerica, its data practices, or applicable requirements change. The effective date and last-updated date will be revised when a new version is published.'
        ]
      },
      {
        title: '9. Contact',
        paragraphs: [
          'Privacy questions or requests can be sent to adminnovadigital@proton.me. Please identify Nova Numerica and describe your request. Do not include sensitive information unless it is necessary for your support request.'
        ]
      }
    ]
  },
  {
    slug: 'herdwise',
    appName: 'Herdwise: Feed Planner',
    developerName: 'Nova Digital Labs',
    companyWebsite: 'https://novadigital.my.id',
    contactEmail: 'adminnovadigital@proton.me',
    effectiveDate: '2026-12-18',
    lastUpdated: '2026-12-18',
    country: 'Indonesia',
    platform: 'Android',
    packageId: 'com.novadigitallabs.herdwise',
    shortDescription:
      'Herdwise: Feed Planner is an offline livestock feeding workspace for herd records, ration planning, targets, formulas, and local routines.',
    dataCollectionSummary:
      'Herdwise: Feed Planner stores the records and preferences you create locally on your device. The current release has no account system, cloud sync, advertising SDK, analytics SDK, or developer-operated data server.',
    features: {
      localStorage: true,
      ads: false,
      analytics: false,
      crashReporting: false,
      inAppPurchases: false,
      subscriptions: false,
      notifications: true,
      location: false,
      camera: true,
      mediaFiles: true,
      accountSystem: false,
      cloudSync: false
    },
    sections: [
      {
        title: '1. Scope and developer',
        paragraphs: [
          'This Privacy Policy applies to Herdwise: Feed Planner ("the App") and explains how Nova Digital Labs handles information when you use it.',
          'Herdwise: Feed Planner is designed as an offline livestock feeding workspace. The core experience is intended to operate on your device without an account or developer-operated cloud storage.'
        ]
      },
      {
        title: '2. Information stored on your device',
        paragraphs: [
          'You may enter herd names, species, breed, gender, weight, dates, origin, notes, optional photos, target programs, ration plans, blend formulas, feeding routines, and language preferences.',
          'This information is stored in the App\'s local application storage and is used to provide the features you request.'
        ]
      },
      {
        title: '3. Camera, photos, files, and notifications',
        paragraphs: [
          'Camera or photo access is requested only when you choose to add or change a herd photo. File access is used only when you explicitly import or export a backup.',
          'Notification permission is requested only when you enable a feeding routine. Notifications are scheduled locally on your device.'
        ],
        bullets: [
          'These permissions are optional.',
          'Denying a permission only affects the related feature.',
          'Herdwise: Feed Planner does not use notifications for advertising or unsolicited messages.'
        ]
      },
      {
        title: '4. Information sent to Nova Digital Labs',
        paragraphs: [
          'The current release does not automatically send your herd records, photos, formulas, targets, routines, calculations, contacts, location, advertising identifier, or browsing history to Nova Digital Labs.',
          'If you contact support by email, Nova Digital Labs receives the information you choose to include in that message.'
        ]
      },
      {
        title: '5. Backups, sharing, and external services',
        paragraphs: [
          'When you export a backup, Herdwise: Feed Planner creates the file locally and the operating system file picker or share sheet may copy it to a destination you select. The selected destination processes the copy under its own terms and privacy policy.',
          'The App does not include advertising, analytics, tracking, account infrastructure, or cloud synchronization. Google Play, Android, and external apps may process technical or security information under their own policies.'
        ]
      },
      {
        title: '6. Retention and deletion',
        paragraphs: [
          'Local records remain on your device until you edit or delete them, clear App storage, or uninstall the App. Exported backups remain wherever you save or share them and must be deleted by you.',
          'Because the current release has no developer-operated cloud database, Nova Digital Labs cannot remotely access, recover, modify, or delete your local records.'
        ]
      },
      {
        title: '7. Children',
        paragraphs: [
          'Herdwise: Feed Planner is a general-purpose productivity and planning app and is not designed to collect personal information from children. Nova Digital Labs does not knowingly collect children\'s personal information through the App.'
        ]
      },
      {
        title: '8. Changes to this policy',
        paragraphs: [
          'This policy may be updated when Herdwise: Feed Planner, its data practices, or applicable requirements change. The effective date and last-updated date will be revised when a new version is published.'
        ]
      },
      {
        title: '9. Contact',
        paragraphs: [
          'Privacy questions or requests can be sent to adminnovadigital@proton.me. Please identify Herdwise: Feed Planner and describe your request. Do not include sensitive herd information unless it is necessary for your support request.'
        ]
      }
    ]
  },
  {
    slug: 'trovana',
    appName: 'Trovana: Asset Inventory',
    developerName: 'Nova Digital Labs',
    companyWebsite: 'https://novadigital.my.id',
    contactEmail: 'adminnovadigital@proton.me',
    effectiveDate: '2026-12-18',
    lastUpdated: '2026-12-18',
    country: 'Indonesia',
    platform: 'Android',
    packageId: 'com.novadigitallabs.trovana',
    shortDescription:
      'Trovana is an offline-first workspace for cataloging, valuing, and finding personal assets.',
    dataCollectionSummary:
      'Trovana stores catalog records, optional photos, and preferences locally on your device. The current release has no account system, cloud sync, advertising SDK, analytics SDK, or developer-operated data server.',
    features: {
      localStorage: true,
      ads: false,
      analytics: false,
      crashReporting: false,
      inAppPurchases: false,
      subscriptions: false,
      notifications: false,
      location: false,
      camera: true,
      mediaFiles: true,
      accountSystem: false,
      cloudSync: false
    },
    sections: [
      {
        title: '1. Scope and developer',
        paragraphs: [
          'This Privacy Policy applies to Trovana: Asset Inventory ("the App") and explains how Nova Digital Labs handles information when you use the App.',
          'Trovana is designed as an offline-first asset catalog. The core experience operates on your device without an account or developer-operated cloud storage.'
        ]
      },
      {
        title: '2. Information stored on your device',
        paragraphs: [
          'You may create storage zones, storage units, storage bins, asset names, descriptions, quantities, photos, barcode values, condition notes, tags, purchase details, valuation records, warranty dates, document links, and preferences.',
          'This information is stored in the App\'s local application storage and is used to provide the features you request.'
        ]
      },
      {
        title: '3. Camera, photos, and files',
        paragraphs: [
          'Camera access is requested only when you choose to take an asset photo or scan a barcode/QR code. Photo and file access is requested only when you choose to select media, import, export, or restore a file.',
          'These permissions are optional. Denying a permission affects only the related feature; the core catalog can still be used without it.'
        ],
        bullets: [
          'Trovana does not use the camera in the background.',
          'Selected photos remain in local app storage unless you export or share them.',
          'A backup or report may contain the records and media you explicitly include.'
        ]
      },
      {
        title: '4. Information sent to Nova Digital Labs',
        paragraphs: [
          'The current release does not automatically send your asset records, photos, contacts, location, advertising identifier, or browsing history to Nova Digital Labs.',
          'If you contact support by email, Nova Digital Labs receives the information you choose to include in that message, such as your email address, message, and attachments.'
        ]
      },
      {
        title: '5. Export, backup, sharing, and external links',
        paragraphs: [
          'When you choose to export, back up, share, open a document link, or open a support link, Android or an app you select may transfer or display the selected content. The receiving app, website, or service processes that copy under its own terms and privacy policy.',
          'Trovana does not control copies that you save or share outside the App. Review the destination before sharing reports, backups, photos, or other sensitive asset information.'
        ]
      },
      {
        title: '6. Internet and third-party services',
        paragraphs: [
          'The core catalog, search, valuation history, and local organization features are designed to work offline. If you enter an external image or document URL, your device may contact that destination when you open it or when the App attempts to display the resource.',
          'The current release does not include advertising SDKs, analytics SDKs, crash-reporting services, account infrastructure, or cloud synchronization. Google Play, Android, external apps, and linked websites may process technical or security information under their own policies.'
        ]
      },
      {
        title: '7. Retention and deletion',
        paragraphs: [
          'Local records remain on your device until you edit or delete them, clear App storage, or uninstall Trovana. Exported reports, backups, and shared copies remain wherever you save or send them and must be deleted from those destinations by you.',
          'Because the current release has no developer-operated cloud database, Nova Digital Labs cannot remotely access, recover, modify, or delete your local catalog.'
        ]
      },
      {
        title: '8. Children',
        paragraphs: [
          'Trovana is a general-purpose organization app and is not designed to collect personal information from children. Nova Digital Labs does not knowingly collect children\'s personal information through the App.'
        ]
      },
      {
        title: '9. Changes to this policy',
        paragraphs: [
          'This policy may be updated when Trovana, its data practices, or applicable requirements change. The effective date and last-updated date will be revised when a new version is published.'
        ]
      },
      {
        title: '10. Contact',
        paragraphs: [
          'Privacy questions or requests can be sent to adminnovadigital@proton.me. Please identify Trovana: Asset Inventory and describe your request. Do not include sensitive asset information unless it is necessary for your support request.'
        ]
      }
    ]
  }
];

export function getPrivacyPolicyBySlug(slug: string) {
  return privacyPolicies.find((policy) => policy.slug === slug);
}
