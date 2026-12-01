(function () {
  "use strict";

  /* ==========================================================================
     TRANSLATIONS (DE & EN) – ZERO COOKIES, ZERO STORAGE, ZERO EXTERNAL CALLS
     ========================================================================== */
  const i18n = {
    de: {
      page_title: "JetCore – Im Kern privat. Lokal auf deinem Gerät.",
      page_desc: "JetCore – Unabhängiges Android-Studio. Durchdachte Android-Apps für Sicherheit, IT, Fokus und Gesundheit – werbefrei, ohne Tracking und Local-First.",
      skip_content: "Direkt zum Inhalt",
      nav_apps: "Apps",
      nav_principles: "Prinzipien",
      nav_contact: "Kontakt",

      hero_badge: "Unabhängiges Android-Studio",
      hero_badge_tag: "Keine Werbung & kein Tracking",
      hero_title_line1: "Im Kern privat.",
      hero_title_line2: "Lokal auf deinem Gerät.",
      hero_subtitle: "Innovative Android-Apps für Sicherheit, IT, Fokus und Gesundheit – vollständig werbefrei, ohne Tracking und ohne eigene Datensammel-Server.",
      hero_cta_primary: "Apps entdecken",
      hero_cta_secondary: "Unsere Prinzipien",

      tile_tresorex: "Zero-Knowledge Tresor",
      tile_certlynx: "SSL/TLS & X.509 Toolkit",
      tile_brainclear: "Fokus & Bildschirmzeit",
      tile_wassertracker: "3D-Trinktracker & Hain",

      metric_1_val: "100 % Werbefrei",
      metric_1: "Ohne Banner, Pop-ups oder Ablenkung",
      metric_2_val: "0 % Tracking",
      metric_2: "Keine Analyse- oder Werbe-SDKs",
      metric_3_val: "Local-First",
      metric_3: "Ohne JetCore-Server und ohne Account-Zwang",

      apps_eyebrow: "Portfolio",
      apps_title: "Unsere Android-Apps",
      apps_desc: "Vier eigenständige Anwendungen mit großem Funktionsumfang – entwickelt für Zuverlässigkeit, Datenschutz und eine klare, moderne Bedienung.",
      filter_all: "Alle",
      filter_security: "Sicherheit",
      filter_dev: "IT & Profis",
      filter_wellbeing: "Fokus & Gesundheit",

      app_status_soon: "Demnächst bei Google Play",
      app_btn_details: "Mehr erfahren",
      app_privacy_link: "Datenschutz",

      /* Tags */
      tag_byo_cloud: "Eigene Cloud",
      tag_disguise: "App-Tarnung",
      tag_cert_vault: "Tresor & Alerts",
      tag_offline: "100 % Offline",
      tag_screentime: "Bildschirmzeit",
      tag_focus_zen: "Fokus & Zen",
      tag_planets: "18 Planeten",
      tag_3d: "Interaktives 3D",
      tag_trees: "9 Baumarten",

      /* Tresorex */
      tresorex_cat: "Sicherheit & Datenschutz",
      tresorex_tagline: "Zero-Knowledge Android-Tresor",
      tresorex_desc: "Clientseitige Ende-zu-Ende-Verschlüsselung für Dateien, Fotos, Sprachnotizen und sensible Einträge – lokal auf deinem Gerät oder synchronisiert über deine eigene Cloud.",
      tresorex_b1: "Starke Geräte-Verschlüsselung (AES-256 & Argon2id), Biometrie-Sperre & 24-Wörter-Backup",
      tresorex_b2: "Zero-Gallery In-App-Kamera ohne Metadaten und ohne Spuren in der Smartphone-Galerie",
      tresorex_b3: "Optionaler E2E-Cloud-Sync (WebDAV, Seafile, Drive, OneDrive, Dropbox) & App-Tarnung",

      /* CertLynx */
      certlynx_cat: "IT & Administration",
      certlynx_tagline: "SSL/TLS- & X.509-Zertifikats-Toolkit",
      certlynx_desc: "Präzise Analyse von PEM-, DER-, Base64-, CSR- und PKCS#12-Dateien direkt auf dem Smartphone – inklusive lokalem Zertifikats-Tresor, Ablaufwarnungen und Opt-In Live-TLS-Prüfung.",
      certlynx_b1: "Vollständiger Zertifikats- & CSR-Inspektor mit SANs, Fingerprints & SPKI-Pin",
      certlynx_b2: "Opt-In Live-URL-Prüfung per direktem SNI-Handshake inkl. Kette & System-Trust",
      certlynx_b3: "Lokaler Tresor, Ablauf-Erinnerungen, Key-Matcher & Format-Konverter",

      /* BrainClear */
      brainclear_cat: "Digital Wellbeing",
      brainclear_tagline: "Achtsame Bildschirmzeit & Fokus-Begleiter",
      brainclear_desc: "Übersetzt deine tägliche Bildschirmzeit lokal in einen verständlichen Klarheits-Score – kombiniert mit Fokus-Sessions, Atemübungen und 18 liebevoll gestalteten Planeten-Welten.",
      brainclear_b1: "Lokale Bildschirmzeit-Auswertung direkt auf dem Gerät – ganz ohne Internetzugriff",
      brainclear_b2: "Fokus-Timer, geführte Atem-Resets & Meditation mit Klangschale",
      brainclear_b3: "Motivierende Streak-Reise durch bis zu 18 animierte Planeten-Welten",

      /* WasserTracker */
      wassertracker_cat: "Gesundheit & Gewohnheiten",
      wassertracker_tagline: "3D-Botanik-Trinktracker mit eigenem Hain",
      wassertracker_desc: "Mit jedem Glas Wasser wächst ein interaktiver 3D-Baum über sieben Wachstumsstufen – von der Keimung bis zur vollen Krone in deinem persönlichen 3D-Hain.",
      wassertracker_b1: "Interaktive 3D-Bäume zum Drehen & Zoomen – 9 Baumarten & dynamischer Tageshimmel",
      wassertracker_b2: "Tages-, Wochen- & Lebensbäume, Foto-Studio und dein persönlicher 3D-Hain",
      wassertracker_b3: "Homescreen-Widgets, lokale Trinkerinnerungen & vollständiger CSV-/JSON-Export",

      /* Principles */
      principles_eyebrow: "Werte & Anspruch",
      principles_title: "Wie wir Software entwickeln",
      principles_desc: "Gute Software verzichtet nicht auf Funktionen – sondern auf Werbung, Tracking und unnötige Abhängigkeiten von fremden Servern.",
      p1_title: "100 % Werbefrei & transparent",
      p1_text: "Keine Werbebanner, keine Vollbild-Unterbrechungen und keine künstlichen Hürden. Jede App bietet eine vollwertige kostenlose Basisversion sowie ein klar kommuniziertes, optionales Pro-Upgrade.",
      p2_title: "Datenschutz als Grundprinzip",
      p2_text: "Keine Analyse-SDKs, keine Werbe-IDs und keine versteckte Telemetrie. Wo kein Internet benötigt wird – etwa in BrainClear und WasserTracker – wird nicht einmal eine Netzwerk-Berechtigung angefordert.",
      p3_title: "Local-First & ohne eigenes Backend",
      p3_text: "Wir betreiben keine eigenen Datensammel-Server und verlangen kein Benutzerkonto. Alle Daten bleiben lokal auf deinem Gerät – optionale Netzwerkfunktionen wie der eigene Cloud-Sync in Tresorex oder die Opt-In-TLS-Prüfung in CertLynx verbinden sich direkt mit deinem gewählten Ziel.",
      p4_title: "Moderne Qualität für den Alltag",
      p4_text: "Flüssige Bedienung, durchdachter Dark Mode, sparsamer Akkuverbrauch und zuverlässige Offline-Nutzung – alle Apps sind speziell für moderne Android-Geräte konzipiert und vollständig auf Deutsch und Englisch verfügbar.",

      arch_device: "Dein Android-Gerät",
      arch_device_sub: "Lokale Daten & Schlüssel",
      arch_zero_mid: "Kein JetCore-Server",
      arch_target: "Dein Ziel (optional)",
      arch_target_sub: "Eigene Cloud / Wunsch-Host",
      kpi_ads: "Werbebanner",
      kpi_dark: "Dark Patterns",
      kpi_trackers: "Tracker",
      kpi_perms: "Minimale Rechte",

      q_dark: "Nativer Dark Mode",
      q_lang: "Deutsch & Englisch",
      q_offline: "Jederzeit offline nutzbar",
      q_android: "Für Android 11+ optimiert",

      /* Contact */
      contact_eyebrow: "Kontakt",
      contact_title: "Anfragen & App-Support",
      contact_desc: "Fragen zu Tresorex, CertLynx, BrainClear oder WasserTracker, technisches Feedback oder geschäftliche Anfragen? Wir sind direkt per E-Mail erreichbar.",
      contact_general_title: "Allgemeine Anfragen",
      contact_general_desc: "Für geschäftliche Nachrichten, Partnerschaften, Presse und allgemeine Rückfragen zum Studio.",
      contact_support_title: "Technischer App-Support",
      contact_support_desc: "Hilfe zu unseren Android-Apps, Fehlerberichte, Datenschutzanfragen oder Funktionswünsche.",
      btn_copy: "Kopieren",
      btn_copied: "Kopiert",

      /* Footer & Modals */
      footer_imprint: "Impressum",
      footer_privacy: "Datenschutzerklärung",
      imprint_modal_title: "Impressum",
      privacy_modal_title: "Datenschutzerklärung (Website & Android-Apps)",
      modal_close_label: "Schließen",

      detail_free_title: "Kostenlose Basisversion",
      detail_pro_title: "Optionales Pro-Upgrade",
      detail_tech_title: "Sicherheit & Highlights",
      detail_perms_title: "Berechtigungen – transparent erklärt",
      detail_open_privacy: "Datenschutz für diese App ansehen",
      detail_status_note: "Status: Vorbereitung für Google Play · Android 11+"
    },

    en: {
      page_title: "JetCore – Private at the Core. Local on Your Device.",
      page_desc: "JetCore – Independent Android studio. Thoughtful Android apps for security, IT, focus, and health — ad-free, zero tracking, and local-first.",
      skip_content: "Skip to content",
      nav_apps: "Apps",
      nav_principles: "Principles",
      nav_contact: "Contact",

      hero_badge: "Independent Android Studio",
      hero_badge_tag: "No Ads & No Tracking",
      hero_title_line1: "Private at the Core.",
      hero_title_line2: "Local on Your Device.",
      hero_subtitle: "Innovative Android apps for security, IT, focus, and daily habits — completely ad-free, zero tracking, and free from central data-harvesting servers.",
      hero_cta_primary: "Explore Apps",
      hero_cta_secondary: "Our Principles",

      tile_tresorex: "Zero-Knowledge Vault",
      tile_certlynx: "SSL/TLS & X.509 Toolkit",
      tile_brainclear: "Focus & Screen Time",
      tile_wassertracker: "3D Water Tracker & Grove",

      metric_1_val: "100% Ad-Free",
      metric_1: "No banners, pop-ups, or distractions",
      metric_2_val: "0% Tracking",
      metric_2: "Zero analytics or ad SDKs",
      metric_3_val: "Local-First",
      metric_3: "No JetCore servers and no mandatory accounts",

      apps_eyebrow: "Portfolio",
      apps_title: "Our Android Apps",
      apps_desc: "Four dedicated applications built with real depth — crafted for reliability, privacy, and a clean, modern user experience.",
      filter_all: "All",
      filter_security: "Security",
      filter_dev: "IT & Pros",
      filter_wellbeing: "Focus & Health",

      app_status_soon: "Coming Soon to Google Play",
      app_btn_details: "Learn More",
      app_privacy_link: "Privacy",

      /* Tags */
      tag_byo_cloud: "Own Cloud",
      tag_disguise: "App Disguise",
      tag_cert_vault: "Vault & Alerts",
      tag_offline: "100% Offline",
      tag_screentime: "Screen Time",
      tag_focus_zen: "Focus & Zen",
      tag_planets: "18 Planets",
      tag_3d: "Interactive 3D",
      tag_trees: "9 Tree Species",

      /* Tresorex */
      tresorex_cat: "Security & Privacy",
      tresorex_tagline: "Zero-Knowledge Android Vault",
      tresorex_desc: "Client-side end-to-end encryption for files, photos, voice notes, and structured secrets — kept strictly on-device or synced via your own cloud storage.",
      tresorex_b1: "Strong on-device encryption (AES-256 & Argon2id), biometric lock & 24-word backup",
      tresorex_b2: "Zero-Gallery in-app camera without metadata and without leaving traces in your gallery",
      tresorex_b3: "Optional E2E cloud sync (WebDAV, Seafile, Drive, OneDrive, Dropbox) & App Disguise",

      /* CertLynx */
      certlynx_cat: "IT & Administration",
      certlynx_tagline: "SSL/TLS & X.509 Certificate Toolkit",
      certlynx_desc: "Inspect PEM, DER, Base64, CSR, and PKCS#12 files directly on Android — complemented by a local certificate vault, expiry alerts, and opt-in live TLS diagnostics.",
      certlynx_b1: "Full certificate & CSR inspector with SANs, fingerprints & SPKI pin",
      certlynx_b2: "Opt-in live URL check via direct SNI handshake including chain & system trust",
      certlynx_b3: "Local vault, expiry reminders, Key Matcher & format converter",

      /* BrainClear */
      brainclear_cat: "Digital Wellbeing",
      brainclear_tagline: "Mindful Screen-Time & Focus Companion",
      brainclear_desc: "Translates daily screen time locally into a clear mental-clarity score — paired with focus sessions, guided breathing resets, and 18 handcrafted planet worlds.",
      brainclear_b1: "Strictly on-device screen-time analysis with zero internet permission",
      brainclear_b2: "Focus timer, guided breathing resets & singing-bowl meditation",
      brainclear_b3: "Motivating streak journey unlocking up to 18 animated planet worlds",

      /* WasserTracker */
      wassertracker_cat: "Health & Habits",
      wassertracker_tagline: "3D Botanical Water Tracker & Grove",
      wassertracker_desc: "Every glass of water grows an interactive 3D tree across seven botanical stages — from sprouting seed to full canopy inside your personal 3D forest grove.",
      wassertracker_b1: "Interactive 3D trees to orbit & zoom — 9 tree species & dynamic time-of-day sky",
      wassertracker_b2: "Daily, weekly & eternal trees, Photo Studio and your personal 3D grove",
      wassertracker_b3: "Home-screen widgets, local hydration reminders & full CSV/JSON export",

      /* Principles */
      principles_eyebrow: "Values & Standards",
      principles_title: "How We Build Software",
      principles_desc: "Great software never compromises on capability — only on ads, trackers, and unnecessary reliance on third-party servers.",
      p1_title: "100% Ad-Free & Transparent",
      p1_text: "No ad banners, no full-screen interruptions, and no artificial roadblocks. Every app ships with a capable free edition and a clearly communicated, optional Pro upgrade.",
      p2_title: "Privacy as a Core Principle",
      p2_text: "Zero analytics SDKs, zero advertising IDs, and zero silent telemetry. Where connectivity is unnecessary — such as BrainClear and WasserTracker — no network permission is requested at all.",
      p3_title: "Local-First & Zero-Backend",
      p3_text: "We operate no central data-collecting servers and never require an account. Your data stays locally on your device — optional network features such as BYO-Cloud in Tresorex or opt-in TLS in CertLynx connect directly to your chosen target.",
      p4_title: "Modern Quality for Everyday Use",
      p4_text: "Smooth performance, thoughtful dark mode, low battery impact, and reliable offline operation — all apps are built for modern Android devices and come fully localized in German and English.",

      arch_device: "Your Android Device",
      arch_device_sub: "Local data & keys",
      arch_zero_mid: "No JetCore Server",
      arch_target: "Your Target (Optional)",
      arch_target_sub: "Own cloud / target host",
      kpi_ads: "Ad Banners",
      kpi_dark: "Dark Patterns",
      kpi_trackers: "Trackers",
      kpi_perms: "Minimal Permissions",

      q_dark: "Native Dark Mode",
      q_lang: "German & English",
      q_offline: "Works Offline Anytime",
      q_android: "Built for Android 11+",

      /* Contact */
      contact_eyebrow: "Contact",
      contact_title: "Inquiries & App Support",
      contact_desc: "Questions about Tresorex, CertLynx, BrainClear, or WasserTracker, technical feedback, or business inquiries? Reach us directly by email.",
      contact_general_title: "General Inquiries",
      contact_general_desc: "For business messages, partnerships, press, and general questions regarding the studio.",
      contact_support_title: "Technical App Support",
      contact_support_desc: "Assistance with our Android apps, bug reports, privacy requests, or feature suggestions.",
      btn_copy: "Copy",
      btn_copied: "Copied",

      /* Footer & Modals */
      footer_imprint: "Legal Notice (Impressum)",
      footer_privacy: "Privacy Policy",
      imprint_modal_title: "Legal Notice (Impressum)",
      privacy_modal_title: "Privacy Policy (Website & Android Apps)",
      modal_close_label: "Close",

      detail_free_title: "Free Edition",
      detail_pro_title: "Optional Pro Upgrade",
      detail_tech_title: "Security & Highlights",
      detail_perms_title: "Permissions — Explained Transparently",
      detail_open_privacy: "View Privacy Policy for this app",
      detail_status_note: "Status: Preparing for Google Play · Android 11+"
    }
  };

  /* ==========================================================================
     PRODUCT-FOCUSED APP CATALOG (ZERO INTERNAL DEV-STACK JARGON)
     ========================================================================== */
  const appCatalog = {
    tresorex: {
      name: "Tresorex",
      icon: "assets/icon-tresorex.png",
      tags: ["Zero-Knowledge", "AES-256", "Argon2id", "BIP-39"],
      de: {
        category: "Sicherheit & Datenschutz",
        tagline: "Zero-Knowledge Android-Tresor für Dateien, Fotos & Geheimnisse",
        summary: "Tresorex schützt sensible Dokumente, Fotos, Sprachnotizen und strukturierte Einträge mit moderner clientseitiger Verschlüsselung. Dateinamen bleiben vollständig verborgen – ob rein lokal auf dem Smartphone oder synchronisiert über deinen eigenen Cloud-Speicher.",
        free: [
          "Lokaler Zero-Knowledge-Tresor (bis zu 75 Medien & 5 strukturierte Einträge)",
          "Zero-Gallery In-App-Kamera (EXIF-/GPS-Daten entfernt, niemals in der Galerie gespeichert)",
          "Sichere In-App-Vorschau für Bilder, Notizen & PDFs ohne temporäre Dateien im Speicher",
          "24-Wörter-Papier-Backup (BIP-39), portables Schlüssel-Backup & QR-Gerätetransfer",
          "Biometrie-Sperre, automatisches Sperren & Screenshot-Schutz"
        ],
        pro: [
          "Unbegrenzte Dateien, Medien und strukturierte Geheimnisse",
          "Ende-zu-Ende-verschlüsselter Cloud-Sync (WebDAV/Nextcloud, Seafile, Google Drive, OneDrive, Dropbox & lokale Ordner)",
          "App-Tarnung mit alternativen Symbolen (Rechner, Notizen, Wetter, Einheiten, Geräte-Info)",
          "Versteckte Tresore, Notfall-Modus & sicheres Teilen"
        ],
        specs: [
          ["Verschlüsselung", "Moderne Ende-zu-Ende-Verschlüsselung (AES-256-GCM & Argon2id) gekoppelt an den Hardware-Sicherheitschip deines Geräts"],
          ["Backup & Umzug", "24-Wörter-Wiederherstellung, passwortgeschützte Schlüsseldatei (.safekey) und verschlüsselter QR-Gerätetransfer"],
          ["Cloud-Datenschutz", "Klarnamen verlassen niemals dein Gerät – in der Cloud liegen ausschließlich verschlüsselte Dateien mit zufälligen IDs und Manipulationsschutz"],
          ["Schutz im Alltag", "Automatisches Sperren bei Inaktivität oder ausgeschaltetem Bildschirm sowie blockierte Screenshots"]
        ],
        permissions: [
          ["Kamera & Mikrofon", "Optional für die Zero-Gallery In-App-Kamera und verschlüsselte Sprachnotizen – Aufnahmen landen niemals unverschlüsselt in der Galerie."],
          ["Netzwerk (optional)", "Ausschließlich aktiv, wenn du selbst einen eigenen Cloud-Speicher für den verschlüsselten Sync einrichtest."],
          ["Geräte in der Nähe / NFC", "Optional für den direkten, verschlüsselten Schlüsseltransfer auf ein zweites Gerät ohne Cloud."],
          ["Biometrie", "Direkt an die Hardware-Sicherheit deines Smartphones gekoppelt."]
        ]
      },
      en: {
        category: "Security & Privacy",
        tagline: "Zero-Knowledge Android Vault for Files, Photos & Secrets",
        summary: "Tresorex protects sensitive documents, photos, voice notes, and structured secrets with modern client-side encryption. Real filenames stay completely hidden — whether kept strictly local or synced through your own cloud provider.",
        free: [
          "Local Zero-Knowledge vault (up to 75 media items & 5 structured secrets)",
          "Zero-Gallery in-app camera (EXIF/GPS stripped, never saved to your photo gallery)",
          "Secure in-app preview for images, notes & PDFs without leaving temporary files behind",
          "24-word paper backup (BIP-39), portable key backup & encrypted QR device transfer",
          "Biometric lock, automatic locking & screenshot protection"
        ],
        pro: [
          "Unlimited files, media items, and structured secrets",
          "End-to-end encrypted Cloud Sync (WebDAV/Nextcloud, Seafile, Google Drive, OneDrive, Dropbox & local folders)",
          "App Disguise icons (Calculator, Notes, Weather, Units, Device Info)",
          "Hidden Vaults, Duress Mode & Secure Share"
        ],
        specs: [
          ["Encryption", "Modern end-to-end encryption (AES-256-GCM & Argon2id) bound to your device's hardware security module"],
          ["Backup & Migration", "24-word recovery phrase, password-protected key export (.safekey), and encrypted QR device pairing"],
          ["Cloud Privacy", "Plaintext filenames never leave your device — your cloud only sees encrypted files with random IDs and tamper protection"],
          ["Everyday Hardening", "Auto-lock on inactivity or screen off, plus built-in screenshot blocking"]
        ],
        permissions: [
          ["Camera & Microphone", "Optional for the Zero-Gallery in-app camera and encrypted voice notes — captures never touch the system gallery."],
          ["Network (Optional)", "Only active when you explicitly connect your own cloud provider for encrypted sync."],
          ["Nearby Devices / NFC", "Optional for direct, encrypted device-to-device key transfer without any cloud intermediary."],
          ["Biometrics", "Bound directly to your smartphone's hardware security."]
        ]
      }
    },

    certlynx: {
      name: "CertLynx",
      icon: "assets/icon-certlynx.png",
      tags: ["Local-First", "X.509 & TLS", "PKCS#12", "Opt-In SNI"],
      de: {
        category: "IT & Administration",
        tagline: "SSL/TLS- & X.509-Zertifikats-Toolkit für Android",
        summary: "CertLynx ist ein präzises Analyse- und Verwaltungs-Werkzeug für Systemadministration, IT-Sicherheit und Entwicklung. Prüfe Zertifikate und CSRs offline über das Android-Teilen-Menü oder inspiziere auf Wunsch Live-Endpunkte per direktem SNI-Handshake.",
        free: [
          "PEM-, DER-, Base64- & CSR-(PKCS#10)-Inspektor mit Subject, Issuer, SANs, Extensions, SHA-256/SHA-1 & SPKI-Pin",
          "Zertifikats-Tresor mit Status-Übersicht (Gültig / Läuft bald ab / Abgelaufen), Ordnern, Suche & Notizen",
          "Opt-In Live-URL-Prüfung per direktem TLS-/SNI-Handshake (Protokoll, Cipher, Kette & System-Trust)",
          "Teilen-Menü & „Öffnen mit“ für .pem, .crt, .cer, .der, .csr, .p12, .pfx & .key",
          "Lokale JSON-Backups & konfigurierbare Ablaufwarnungen (7 / 14 / 30 / 60 Tage vorher)"
        ],
        pro: [
          "PKCS#12-Inspektor: verschlüsselte Container lokal öffnen sowie Schlüssel & Ketten prüfen (Einmalkauf)",
          "Key-Matcher: Private Key ↔ Zertifikat/CSR zuverlässig gegeneinander verifizieren",
          "Ketten-Validierung: Sortierung, Signaturen, BasicConstraints, System-CA-Store & Hostname (RFC 6125)",
          "Format-Konverter: PEM ↔ DER, PKCS#12 → PEM, PEM + Key → PKCS#12 & Public-Key-Export"
        ],
        specs: [
          ["Lokale Analyse", "Sämtliche Prüfungen, Schlüsselvergleiche und Konvertierungen laufen zu 100 % direkt auf dem Gerät"],
          ["Opt-In Netzwerk", "Standardmäßig vollständig offline – Live-URL-Abrufe erfolgen nur nach ausdrücklicher Aktivierung direkt zum Ziel-Host"],
          ["Ablaufwarnungen", "Rein lokale Erinnerungen ohne Push-Server oder Cloud-Anbindung"],
          ["Direkt einsatzbereit", "Nahtlose Integration ins Android-Teilen-Menü sowie lokales Demo-Portfolio zum Ausprobieren"]
        ],
        permissions: [
          ["Netzwerk (Opt-In)", "Standardmäßig inaktiv – wird ausschließlich nach expliziter Aktivierung für direkte TLS-/SNI-Prüfungen deiner angegebenen Hosts verwendet."],
          ["Benachrichtigungen", "Optional für rein lokale Erinnerungen, bevor gespeicherte Zertifikate ablaufen."]
        ]
      },
      en: {
        category: "IT & Administration",
        tagline: "SSL/TLS & X.509 Certificate Toolkit for Android",
        summary: "CertLynx is a precision diagnostic and vault tool for system administration, security teams, and developers. Inspect certificates and CSRs offline from the Android share sheet, or optionally run direct SNI handshakes against live endpoints.",
        free: [
          "PEM, DER, Base64 & CSR (PKCS#10) inspector with Subject, Issuer, SANs, extensions, SHA-256/SHA-1 & SPKI pin",
          "Certificate vault with status overview (Valid / Expiring Soon / Expired), colored folders, search & notes",
          "Opt-in live URL check via direct TLS/SNI handshake (protocol, cipher, chain & system trust)",
          "Android Share Sheet & Open-With support for .pem, .crt, .cer, .der, .csr, .p12, .pfx & .key",
          "Local JSON backups & configurable expiry alerts (7 / 14 / 30 / 60 days ahead)"
        ],
        pro: [
          "PKCS#12 Inspector: decrypt containers locally to inspect keys and chains (one-time purchase)",
          "Key Matcher: reliably verify Private Key ↔ Certificate/CSR pairs",
          "Chain Validation: ordering, signatures, BasicConstraints, Android CA store & hostname (RFC 6125)",
          "Format Converter: PEM ↔ DER, PKCS#12 → PEM, PEM + Key → PKCS#12 & Public Key export"
        ],
        specs: [
          ["On-Device Analysis", "All parsing, key matching, validation, and format conversions run 100% locally on your device"],
          ["Opt-In Network", "Strictly offline by default — live URL lookups only run after explicit opt-in directly to your target host"],
          ["Expiry Alerts", "Purely local reminders without push servers or cloud services"],
          ["Ready to Use", "Seamless Android Share Sheet integration plus a locally generated demo portfolio"]
        ],
        permissions: [
          ["Network (Opt-In)", "Dormant by default — used strictly after explicit opt-in to perform direct TLS/SNI handshakes to hosts you specify."],
          ["Notifications", "Optional for purely local reminders before certificates in your vault expire."]
        ]
      }
    },

    brainclear: {
      name: "BrainClear",
      icon: "assets/icon-brainclear.svg",
      tags: ["100 % Offline", "Bildschirmzeit", "Fokus & Zen", "18 Planeten"],
      de: {
        category: "Digital Wellbeing",
        tagline: "Achtsame Bildschirmzeit, Fokus-Timer & 18 Planeten-Welten",
        summary: "BrainClear macht digitale Überlastung unmittelbar greifbar: Deine tägliche Bildschirmzeit wird rein lokal in einen Klarheits-Score (0–100 %) übersetzt. Ein reaktives Maskottchen spiegelt deinen aktuellen Zustand wider und reist mit wachsendem Streak über 18 liebevoll animierte Planeten-Welten.",
        free: [
          "Visueller Klarheits-Score (0–100 %) & 10 reaktive Ausdrücke des animierten Begleiters",
          "Lokale Bildschirmzeit-Auswertung & Überwachung von bis zu 5 ausgewählten Ablenkungs-Apps",
          "Fokus-Sessions zum mentalen Aufladen & geführte Atem-Resets",
          "Starter-Auswahl animierter Planeten-Welten (Mond, Blumenwiese, Lavendelfelder, Sonnen-Dünen u. v. m.)"
        ],
        pro: [
          "Alle 18 Planeten-Welten bis hin zu Polarlicht-Gipfel, Himmelsinseln & Astral-Palast",
          "7-Tage-Wochenverlauf (Gesamte Bildschirmzeit im Vergleich zu Ablenkungs-Apps)",
          "Unbegrenzte Auswahl überwachter Apps & alle Fokus-Dauern (10 / 45 / 60 Min.)",
          "Geführte Meditation mit Klangschale & Gong"
        ],
        specs: [
          ["100 % Offline", "Fordert keinerlei Internet-Berechtigung an – deine Nutzungsdaten verlassen niemals dein Smartphone"],
          ["Visuelles Feedback", "Lebendige Animationen und 18 atmosphärische Welten statt trockener Tabellen"],
          ["Achtsame Pausen", "Fokus-Timer, Atemübungen und sanfte Meditationsklänge direkt integriert"],
          ["Zweisprachig", "Vollständig auf Deutsch und Englisch verfügbar"]
        ],
        permissions: [
          ["Nutzungsstatistiken", "Erforderlich, um deine tägliche Bildschirmzeit und ausgewählte Ablenkungs-Apps rein lokal zu berechnen – keine Daten verlassen das Gerät."],
          ["Kein Internetzugriff", "BrainClear fordert keinerlei Netzwerk-Berechtigung an."]
        ]
      },
      en: {
        category: "Digital Wellbeing",
        tagline: "Mindful Screen-Time, Focus Timer & 18 Planet Worlds",
        summary: "BrainClear turns abstract screen-time numbers into a tangible daily Clarity Score (0–100%) entirely on-device. A reactive companion reflects your mental load in real time and progresses across 18 handcrafted animated planet worlds as your focus streak grows.",
        free: [
          "Visual Clarity Score (0–100%) & 10 reactive mascot expressions",
          "On-device screen-time analysis & tracking of up to 5 distracting apps",
          "Focus recharge sessions & guided breathing resets",
          "Starter animated planet worlds (Moon, Meadow, Lavender Fields, Sunset Dunes & more)"
        ],
        pro: [
          "All 18 planet worlds up to Aurora Peak, Sky Islands & Astral Palace",
          "7-day weekly trend comparing total screen time against distracting apps",
          "Unlimited tracked distracting apps & all focus durations (10 / 45 / 60 min)",
          "Guided meditation with singing bowl & gong audio"
        ],
        specs: [
          ["100% Offline", "Requests zero internet permission — your usage statistics never leave your phone"],
          ["Visual Feedback", "Expressive animations and 18 atmospheric worlds instead of dry spreadsheets"],
          ["Mindful Breaks", "Focus timer, guided breathing resets, and calm meditation sounds built right in"],
          ["Bilingual", "Fully localized in German and English"]
        ],
        permissions: [
          ["Usage Statistics", "Required by Android to compute your daily screen time and selected distracting apps locally — no data ever leaves your phone."],
          ["No Internet Access", "BrainClear does not request any network permission."]
        ]
      }
    },

    wassertracker: {
      name: "WasserTracker",
      icon: "assets/icon-wassertracker.png",
      tags: ["100 % Offline", "Interaktives 3D", "9 Baumarten", "Widgets"],
      de: {
        category: "Gesundheit & Gewohnheiten",
        tagline: "3D-Botanik-Trinktracker mit wachsenden Bäumen & eigenem Hain",
        summary: "Statt nüchterner Balkendiagramme wächst mit jedem Glas Wasser ein eigener, interaktiver 3D-Baum über sieben botanische Wachstumsstufen. Ausgewachsene Bäume füllen deinen persönlichen 3D-Hain – inklusive dynamischem Tageshimmel, Eichhörnchen und Baum-Foto-Studio.",
        free: [
          "Interaktiver 3D-Baum (Drehen, Zoomen, Zeitraffer-Vorschau) mit Eiche & Trauerweide",
          "Tages-, Wochen- (7 Ziele) & Lebensbaum-Modus (20 Ziele) sowie 12 Getränke- & Gefäßtypen",
          "Persönlicher 3D-Hain, Verlauf, Baum-Foto-Studio & frei konfigurierbare Schnellmengen",
          "2 Homescreen-Widgets (Schnell-Widget & Übersichts-Karte), lokale Erinnerungen & CSV-/JSON-Export"
        ],
        pro: [
          "Schaltet alle 9 3D-Baumarten nacheinander frei: Eiche, Trauerweide, Kirschblüte, Gold-Ginkgo, Blauregen, Birke, Fächerahorn, Bergkiefer & Affenbrotbaum",
          "Werbefrei und ohne Cloud-Bindung – dein kompletter Verlauf bleibt dauerhaft lokal bei dir"
        ],
        specs: [
          ["Interaktives 3D", "Jeder Baum wächst organisch in Echtzeit-3D – frei drehbar, zoombar und mit Zeitraffer-Vorschau"],
          ["Lebendiger Hain", "Tageszeitabhängiger Himmel, sanfter Nebel, Wiesen-Insel, animierte Eichhörnchen & Foto-Studio"],
          ["100 % Offline", "Keinerlei Internet-Berechtigung – dein Trinkverlauf und CSV-/JSON-Exporte bleiben allein auf deinem Gerät"],
          ["Alltagstauglich", "Zwei Homescreen-Widgets, lokale Erinnerungen, Hell-/Dunkelmodus & Deutsch/Englisch"]
        ],
        permissions: [
          ["Benachrichtigungen", "Optional für rein lokale Trinkerinnerungen im von dir festgelegten Zeitfenster."],
          ["Kein Internetzugriff", "WasserTracker fordert weder Netzwerk- noch Standortberechtigungen an."]
        ]
      },
      en: {
        category: "Health & Habits",
        tagline: "3D Botanical Water Tracker with Growing Trees & Grove",
        summary: "Instead of plain bar charts, every glass of water grows an interactive 3D tree across seven botanical stages. Mature trees populate your personal 3D forest grove — complete with time-of-day skies, animated squirrels, and a Tree Photo Studio.",
        free: [
          "Interactive 3D tree (orbit, pinch-zoom, timelapse preview) with Oak & Weeping Willow",
          "Daily, Weekly (7 goals) & Eternal (20 goals) tree modes plus 12 drink & vessel presets",
          "Personal 3D Forest Grove, history, Tree Photo Studio & customizable quick amounts",
          "2 Home-screen widgets (Quick & Card), local hydration reminders & CSV/JSON export"
        ],
        pro: [
          "Unlocks all 9 3D tree species progressively: Oak, Weeping Willow, Sakura, Gold Ginkgo, Wisteria, Birch, Japanese Maple, Mountain Pine & Baobab",
          "Ad-free with no cloud lock-in — your hydration history and grove stay permanently local"
        ],
        specs: [
          ["Interactive 3D", "Every tree grows organically in real-time 3D — freely rotatable, zoomable, with timelapse preview"],
          ["Living Grove", "Time-of-day skies, atmospheric mist, sculpted grass island, animated squirrels & Photo Studio"],
          ["100% Offline", "Zero internet permission — your hydration history and CSV/JSON exports stay exclusively on your device"],
          ["Everyday Ready", "Two home-screen widgets, local reminders, Light/Dark mode & German/English"]
        ],
        permissions: [
          ["Notifications", "Optional for purely local hydration reminders during your chosen schedule."],
          ["No Internet Access", "WasserTracker requests neither network nor location permissions."]
        ]
      }
    }
  };

  /* ==========================================================================
     BILINGUAL LEGAL CONTENT (FORMAL GERMAN "SIE" & CLEAR ENGLISH)
     ========================================================================== */
  function getImprintHtml(lang) {
    if (lang === "en") {
      return `
        <h3>Information pursuant to § 5 DDG (German Digital Services Act)</h3>
        <p>
          <strong>JetCore</strong><br />
          Owner: Jan Trauernicht-Isibor<br />
          Lindenstr. 29<br />
          26123 Oldenburg<br />
          Germany
        </p>

        <h3>Contact</h3>
        <p>
          Phone: <a href="tel:+4915679845009">+49 1567 9845009</a><br />
          General Inquiries: <a href="mailto:contact@jetcore.de">contact@jetcore.de</a><br />
          Technical App Support: <a href="mailto:support@jetcore.de">support@jetcore.de</a><br />
          Web: https://jetcore.de
        </p>

        <h3>VAT Notice</h3>
        <p>
          No VAT is charged pursuant to § 19 UStG (German small-business regulation / Kleinunternehmerregelung).
        </p>

        <h3>Responsible for Content pursuant to § 18 (2) MStV</h3>
        <p>
          Jan Trauernicht-Isibor<br />
          Address as stated above.
        </p>

        <h3>Dispute Resolution</h3>
        <p>
          We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.
        </p>
      `;
    }

    return `
      <h3>Angaben gemäß § 5 DDG</h3>
      <p>
        <strong>JetCore</strong><br />
        Inh. Jan Trauernicht-Isibor<br />
        Lindenstr. 29<br />
        26123 Oldenburg<br />
        Deutschland
      </p>

      <h3>Kontakt</h3>
      <p>
        Telefon: <a href="tel:+4915679845009">+49 1567 9845009</a><br />
        E-Mail (Allgemein): <a href="mailto:contact@jetcore.de">contact@jetcore.de</a><br />
        E-Mail (App-Support): <a href="mailto:support@jetcore.de">support@jetcore.de</a><br />
        Web: https://jetcore.de
      </p>

      <h3>Umsatzsteuer-Hinweis</h3>
      <p>
        Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).
      </p>

      <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p>
        Jan Trauernicht-Isibor<br />
        Anschrift wie oben.
      </p>

      <h3>Verbraucherstreitbeilegung</h3>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    `;
  }

  function getPrivacyHtml(lang) {
    if (lang === "en") {
      return `
        <h3>1. Data Controller</h3>
        <p>
          Responsible for data processing on this website (<strong>jetcore.de</strong>) and in the Android applications published by <strong>JetCore</strong> under the GDPR:<br />
          <strong>JetCore – Owner: Jan Trauernicht-Isibor</strong>,
          Lindenstr. 29, 26123 Oldenburg, Germany,
          Email: <a href="mailto:contact@jetcore.de">contact@jetcore.de</a>.
        </p>

        <h3>2. Studio-Wide Privacy Principles for Android Apps</h3>
        <p>
          All JetCore Android applications follow strict data-minimization and <strong>Local-First</strong> principles:
        </p>
        <ul>
          <li><strong>No JetCore Backend &amp; No Accounts:</strong> We do not operate servers storing your files, hydration logs, certificates, or device usage data.</li>
          <li><strong>No Ads &amp; No Analytics SDKs:</strong> None of our apps integrate advertising networks, tracking SDKs, behavioral profiling, or third-party telemetry libraries.</li>
          <li><strong>Google Play Store &amp; In-App Purchases:</strong> Downloads and optional Pro upgrades are processed independently by Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) under Google's privacy policy.</li>
        </ul>

        <h3>3. App-Specific Privacy Information</h3>

        <div class="privacy-app-block" id="privacy-section-tresorex">
          <h4><span>Tresorex</span><code>Zero-Knowledge Vault</code></h4>
          <p>
            All vault contents (files, photos, voice notes, structured secrets) are encrypted locally on your device using modern encryption (AES-256-GCM and Argon2id) backed by your device's hardware security. The optional in-app camera strips EXIF/GPS metadata and encrypts directly in memory without saving to the system gallery.
          </p>
          <p>
            Only if you optionally configure <strong>Cloud Sync</strong> does your device connect directly to your chosen provider (e.g. WebDAV/Nextcloud, Seafile, Google Drive, Microsoft OneDrive, Dropbox, or a local folder). Exclusively client-side encrypted files with opaque random filenames are transmitted — never plaintext data and never via JetCore servers.
          </p>
        </div>

        <div class="privacy-app-block" id="privacy-section-certlynx">
          <h4><span>CertLynx</span><code>SSL/TLS &amp; X.509 Toolkit</code></h4>
          <p>
            Certificate inspection (PEM, DER, CSR, PKCS#12), the local certificate vault, JSON backups, and local expiry alerts run 100% on your device.
          </p>
          <p>
            Only when you explicitly enable the <strong>Opt-In Live URL Lookup</strong> does CertLynx establish a direct TLS/SNI connection from your device to the hostname you enter in order to retrieve its certificate chain. No queries are routed through JetCore.
          </p>
        </div>

        <div class="privacy-app-block" id="privacy-section-brainclear">
          <h4><span>BrainClear</span><code>Digital Wellbeing</code></h4>
          <p>
            BrainClear requests no internet permission and operates 100% offline. Access to Android Usage Statistics is used exclusively on-device to calculate your Clarity Score, focus sessions, and streaks. No usage data ever leaves your device.
          </p>
        </div>

        <div class="privacy-app-block" id="privacy-section-wassertracker">
          <h4><span>WasserTracker</span><code>3D Hydration Tracker</code></h4>
          <p>
            WasserTracker requests no internet permission and operates 100% offline. Hydration logs, your 3D grove, preferences, and optional CSV/JSON exports stay exclusively on your device. Notification permission is used solely for local hydration reminders.
          </p>
        </div>

        <h3>4. Website Hosting (jetcore.de)</h3>
        <p>
          This website sets zero cookies, performs zero local-storage tracking, includes zero analytics scripts, and loads zero external fonts or third-party assets.
        </p>
        <p>
          When accessing the site, our hosting provider (GitHub Pages / CDN) processes technically necessary connection data in server log files (e.g. IP address, timestamp, browser type) to deliver and secure the website (legal basis: Art. 6 (1) lit. f GDPR).
        </p>

        <h3>5. Contact via Email</h3>
        <p>
          If you contact us by email (<code>contact@jetcore.de</code> or <code>support@jetcore.de</code>), your details are processed exclusively to respond to your inquiry (Art. 6 (1) lit. b or lit. f GDPR) and are not disclosed to third parties without your consent.
        </p>

        <h3>6. Your Rights under the GDPR</h3>
        <p>
          You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), and the right to lodge a complaint with a supervisory authority (Art. 77 GDPR).
        </p>
      `;
    }

    return `
      <h3>1. Verantwortlicher</h3>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website (<strong>jetcore.de</strong>) sowie in den von <strong>JetCore</strong> veröffentlichten Android-Applikationen im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:<br />
        <strong>JetCore – Inh. Jan Trauernicht-Isibor</strong>,
        Lindenstr. 29, 26123 Oldenburg,
        E-Mail: <a href="mailto:contact@jetcore.de">contact@jetcore.de</a>.
      </p>

      <h3>2. Datenschutz-Grundsätze für alle JetCore Android-Apps</h3>
      <p>
        Alle Android-Applikationen von JetCore folgen konsequent den Prinzipien der Datensparsamkeit und einer <strong>Local-First</strong>-Architektur:
      </p>
      <ul>
        <li><strong>Kein JetCore-Backend &amp; kein Benutzerkonto:</strong> Wir betreiben keine eigenen Server zur Speicherung Ihrer Dateien, Trinkprotokolle, Zertifikate oder Nutzungsstatistiken.</li>
        <li><strong>Keine Werbung &amp; keine Analyse-SDKs:</strong> Unsere Apps enthalten weder Werbenetzwerke noch Tracking-, Profilbildungs- oder Drittanbieter-Telemetrie-Bibliotheken.</li>
        <li><strong>Google Play Store &amp; In-App-Käufe:</strong> Downloads sowie optionale Pro-Upgrades werden eigenverantwortlich über Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland) gemäß der Google-Datenschutzerklärung abgewickelt.</li>
      </ul>

      <h3>3. Datenschutzhinweise pro App</h3>

      <div class="privacy-app-block" id="privacy-section-tresorex">
        <h4><span>Tresorex</span><code>Zero-Knowledge Tresor</code></h4>
        <p>
          Sämtliche Tresor-Inhalte (Dateien, Fotos, Sprachnotizen, strukturierte Einträge) werden lokal auf Ihrem Endgerät mittels moderner Verschlüsselung (AES-256-GCM und Argon2id) sowie geräteseitiger Hardware-Sicherheit geschützt. Die optionale In-App-Kamera entfernt EXIF-/GPS-Metadaten und verschlüsselt direkt im Arbeitsspeicher ohne Speicherung in der System-Galerie.
        </p>
        <p>
          Ausschließlich wenn Sie optional den <strong>Cloud-Sync</strong> einrichten, kommuniziert Ihr Gerät direkt mit dem von Ihnen gewählten Speicheranbieter (z. B. WebDAV/Nextcloud, Seafile, Google Drive, Microsoft OneDrive, Dropbox oder lokaler Ordner). Es werden ausschließlich clientseitig verschlüsselte Dateien mit zufälligen, verschleierten Dateinamen übertragen – niemals Klartextdaten und niemals über Server von JetCore.
        </p>
      </div>

      <div class="privacy-app-block" id="privacy-section-certlynx">
        <h4><span>CertLynx</span><code>SSL/TLS &amp; X.509 Toolkit</code></h4>
        <p>
          Zertifikats-Inspektion (PEM, DER, CSR, PKCS#12), lokaler Tresor, JSON-Backups sowie lokale Ablaufwarnungen erfolgen zu 100 % auf Ihrem Endgerät.
        </p>
        <p>
          Ausschließlich nach Ihrem ausdrücklichen <strong>Opt-In für die Live-URL-Prüfung</strong> baut CertLynx eine direkte TLS-/SNI-Verbindung von Ihrem Gerät zum angegebenen Host auf, um dessen Zertifikatskette auszulesen. Es werden keine Abfragen über JetCore geleitet.
        </p>
      </div>

      <div class="privacy-app-block" id="privacy-section-brainclear">
        <h4><span>BrainClear</span><code>Digital Wellbeing</code></h4>
        <p>
          BrainClear besitzt keine Internet-Berechtigung und arbeitet vollständig offline. Der Zugriff auf Android-Nutzungsstatistiken erfolgt ausschließlich lokal auf dem Endgerät zur Berechnung von Klarheits-Score, Fokus-Sessions und Streaks. Es verlassen zu keinem Zeitpunkt Nutzungsdaten Ihr Gerät.
        </p>
      </div>

      <div class="privacy-app-block" id="privacy-section-wassertracker">
        <h4><span>WasserTracker</span><code>3D-Trinktracker</code></h4>
        <p>
          WasserTracker besitzt keine Internet-Berechtigung und arbeitet vollständig offline. Trinkprotokolle, Ihr 3D-Hain, Einstellungen sowie optionale CSV-/JSON-Exporte verbleiben ausschließlich auf Ihrem Gerät. Die Benachrichtigungs-Berechtigung dient rein lokalen Trinkerinnerungen.
        </p>
      </div>

      <h3>4. Datenverarbeitung beim Besuch dieser Website (jetcore.de)</h3>
      <p>
        Diese Website setzt keine Cookies ein, nutzt kein Local-Storage-Tracking, bindet keine Analyse-Werkzeuge ein und lädt keine externen Schriftarten oder Skripte von Drittanbietern nach.
      </p>
      <p>
        Beim Abruf der Website verarbeitet der Hosting-Anbieter (GitHub Pages / CDN) technisch notwendige Verbindungsdaten in Server-Logfiles (z. B. IP-Adresse, Zeitpunkt des Abrufs, Browsertyp), um Auslieferung und Sicherheit zu gewährleisten (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO).
      </p>

      <h3>5. Kontaktaufnahme per E-Mail</h3>
      <p>
        Wenn Sie uns per E-Mail (<code>contact@jetcore.de</code> oder <code>support@jetcore.de</code>) kontaktieren, werden Ihre Angaben ausschließlich zur Bearbeitung Ihres Anliegens verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO) und ohne Ihre Einwilligung nicht an Dritte weitergegeben.
      </p>

      <h3>6. Ihre Rechte nach der DSGVO</h3>
      <p>
        Ihnen stehen im Rahmen der gesetzlichen Vorgaben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO) sowie ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO) zu.
      </p>
    `;
  }

  /* ==========================================================================
     STATE & INITIALIZATION
     ========================================================================== */
  const browserPrefersEn =
    typeof navigator !== "undefined" &&
    navigator.language &&
    navigator.language.toLowerCase().startsWith("en");

  let currentLang = browserPrefersEn ? "en" : "de";
  let activeModalId = null;
  let activeAppDetailId = null;
  let lastFocusedElement = null;

  const siteHeader = document.getElementById("siteHeader");
  const langToggle = document.getElementById("langToggle");
  const langDeSpan = document.getElementById("langDe");
  const langEnSpan = document.getElementById("langEn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const liveAnnouncer = document.getElementById("liveAnnouncer");

  function announce(msg) {
    if (!liveAnnouncer) return;
    liveAnnouncer.textContent = "";
    setTimeout(() => {
      liveAnnouncer.textContent = msg;
    }, 20);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "de";
    const dict = i18n[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.page_desc);

    langDeSpan.classList.toggle("active", currentLang === "de");
    langEnSpan.classList.toggle("active", currentLang === "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".modal-close").forEach((btn) => {
      btn.setAttribute("aria-label", dict.modal_close_label);
    });

    const imprintBody = document.getElementById("imprint-body");
    if (imprintBody) imprintBody.innerHTML = getImprintHtml(currentLang);

    const privacyBody = document.getElementById("privacy-body");
    if (privacyBody) privacyBody.innerHTML = getPrivacyHtml(currentLang);

    if (activeModalId === "app-detail" && activeAppDetailId) {
      renderAppDetail(activeAppDetailId);
    }
  }

  /* ==========================================================================
     HEADER SCROLL DEPTH & CURSOR SPOTLIGHT GLOW
     ========================================================================== */
  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });

    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal-ready");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );

      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    }
  }

  /* ==========================================================================
     CATEGORY FILTERING
     ========================================================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const appCards = document.querySelectorAll(".app-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      appCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const matches = filter === "all" || cat === filter;
        card.classList.toggle("hidden-by-filter", !matches);
        if (matches) card.classList.add("is-visible");
      });
    });
  });

  /* ==========================================================================
     APP DETAIL MODAL RENDERER
     ========================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAppDetail(appId) {
    const app = appCatalog[appId];
    if (!app) return;

    const dict = i18n[currentLang];
    const data = app[currentLang];

    const titleEl = document.getElementById("app-detail-heading");
    const bodyEl = document.getElementById("app-detail-body");
    if (!titleEl || !bodyEl) return;

    titleEl.textContent = app.name;

    const tagsHtml = app.tags
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    const freeHtml = data.free
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const proHtml = data.pro
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const specsHtml = data.specs
      .map(
        ([k, v]) => `
        <div class="spec-row">
          <div class="spec-key">${escapeHtml(k)}</div>
          <div class="spec-val">${escapeHtml(v)}</div>
        </div>`
      )
      .join("");

    const permsHtml = data.permissions
      .map(
        ([k, v]) => `
        <div class="spec-row">
          <div class="spec-key">${escapeHtml(k)}</div>
          <div class="spec-val">${escapeHtml(v)}</div>
        </div>`
      )
      .join("");

    bodyEl.innerHTML = `
      <div class="detail-hero">
        <div class="app-icon-frame">
          <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} Icon" width="72" height="72" />
        </div>
        <div>
          <div class="app-category" style="color: var(--accent-bright);">${escapeHtml(data.category)}</div>
          <h3 style="margin: 0 0 0.25rem; font-size: 1.32rem;">${escapeHtml(app.name)}</h3>
          <p style="margin: 0; color: var(--text-secondary);">${escapeHtml(data.tagline)}</p>
          <div class="detail-meta-row">${tagsHtml}</div>
        </div>
      </div>

      <p>${escapeHtml(data.summary)}</p>

      <div class="detail-grid">
        <div class="detail-box">
          <div class="detail-box-title">${escapeHtml(dict.detail_free_title)}</div>
          <ul>${freeHtml}</ul>
        </div>
        <div class="detail-box">
          <div class="detail-box-title">${escapeHtml(dict.detail_pro_title)}</div>
          <ul>${proHtml}</ul>
        </div>
      </div>

      <h3>${escapeHtml(dict.detail_tech_title)}</h3>
      <div class="spec-list">${specsHtml}</div>

      <h3>${escapeHtml(dict.detail_perms_title)}</h3>
      <div class="spec-list">${permsHtml}</div>

      <div class="detail-footer-actions">
        <span class="status-tag">${escapeHtml(dict.detail_status_note)}</span>
        <button type="button" class="btn-card-detail" data-open-privacy-app="${escapeHtml(appId)}">
          ${escapeHtml(dict.detail_open_privacy)}
        </button>
      </div>
    `;

    const privacyJumpBtn = bodyEl.querySelector("[data-open-privacy-app]");
    if (privacyJumpBtn) {
      privacyJumpBtn.addEventListener("click", () => {
        openPrivacyForApp(appId);
      });
    }
  }

  /* ==========================================================================
     MODALS & FOCUS MANAGEMENT
     ========================================================================== */
  function openModal(type) {
    closeAllModals(false);
    const modal = document.getElementById("modal-" + type);
    if (!modal) return;

    lastFocusedElement = document.activeElement;
    activeModalId = type;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function openAppDetail(appId) {
    if (!appCatalog[appId]) return;
    activeAppDetailId = appId;
    renderAppDetail(appId);
    openModal("app-detail");
  }

  function openPrivacyForApp(appId) {
    openModal("privacy");
    const privacyBody = document.getElementById("privacy-body");
    if (!privacyBody) return;

    privacyBody.querySelectorAll(".privacy-app-block").forEach((el) => {
      el.classList.remove("highlighted");
    });

    if (appId) {
      const target = document.getElementById("privacy-section-" + appId);
      if (target) {
        target.classList.add("highlighted");
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
    }
  }

  function closeAllModals(restoreFocus = true) {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
    activeModalId = null;
    activeAppDetailId = null;

    if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      const type = el.getAttribute("data-open-modal");
      const appScope = el.getAttribute("data-privacy-app");
      if (type === "privacy" && appScope) {
        openPrivacyForApp(appScope);
      } else {
        openModal(type);
      }
    });
  });

  document.querySelectorAll("[data-open-app]").forEach((el) => {
    el.addEventListener("click", () => {
      const appId = el.getAttribute("data-open-app");
      openAppDetail(appId);
    });
  });

  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", () => closeAllModals(true));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals(true);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeModalId) closeAllModals(true);
      if (mobileNav && mobileNav.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    }
  });

  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  function toggleMobileMenu(forceState) {
    if (!mobileMenuBtn || !mobileNav) return;
    const willOpen = typeof forceState === "boolean" ? forceState : !mobileNav.classList.contains("open");
    mobileNav.classList.toggle("open", willOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  }

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  /* ==========================================================================
     HERO SHOWCASE JUMP (RESETS FILTER SO TARGET APP IS ALWAYS VISIBLE)
     ========================================================================== */
  document.querySelectorAll("[data-jump-app]").forEach((link) => {
    link.addEventListener("click", () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn && !allBtn.classList.contains("active")) {
        allBtn.click();
      }
    });
  });

  /* ==========================================================================
     LANGUAGE TOGGLE
     ========================================================================== */
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "de" ? "en" : "de");
    });
  }

  /* ==========================================================================
     COPY TO CLIPBOARD WITH FALLBACK
     ========================================================================== */
  function fallbackCopy(text, callback) {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      callback();
    } catch (err) {
      console.error("Copy failed", err);
    }
    document.body.removeChild(tempInput);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      const labelSpan = btn.querySelector("span");

      const showFeedback = () => {
        btn.classList.add("copied");
        if (labelSpan) labelSpan.textContent = i18n[currentLang].btn_copied;
        announce(textToCopy + " – " + i18n[currentLang].btn_copied);
        setTimeout(() => {
          btn.classList.remove("copied");
          if (labelSpan) labelSpan.textContent = i18n[currentLang].btn_copy;
        }, 1800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(showFeedback)
          .catch(() => fallbackCopy(textToCopy, showFeedback));
      } else {
        fallbackCopy(textToCopy, showFeedback);
      }
    });
  });

  /* ==========================================================================
     URL HASH DEEP-LINKS (GOOGLE PLAY CONSOLE PRIVACY LINKS & APP DETAILS)
     ========================================================================== */
  function handleHash() {
    const raw = window.location.hash.replace(/^#/, "").toLowerCase();
    if (!raw) return;

    if (raw === "privacy" || raw === "datenschutz") {
      openPrivacyForApp(null);
    } else if (raw.startsWith("privacy-")) {
      const appId = raw.replace("privacy-", "");
      openPrivacyForApp(appCatalog[appId] ? appId : null);
    } else if (raw === "imprint" || raw === "impressum") {
      openModal("imprint");
    } else if (raw.startsWith("app-")) {
      const appId = raw.replace("app-", "");
      if (appCatalog[appId]) openAppDetail(appId);
    }
  }

  applyLanguage(currentLang);
  window.addEventListener("hashchange", handleHash);
  handleHash();
})();
