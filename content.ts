import { TranslationStrings } from './types';

export const content: Record<'EN' | 'IT', TranslationStrings> = {
  EN: {
    systemLoader: {
      init: "BOOTING_SYSTEM...",
      auth: "SYNCING_MODULES...",
      complete: "SYSTEM_ONLINE"
    },
    header: {
      home: "HOME",
      build: "MAINFRAME_V4.2",
      sessionTotal: "SESSIONS_TOTAL",
      blog: "DATABASE_LOGS"
    },
    manifest: {
      title: "DEV & HARDWARE",
      alias: "GIUSEPPE ROSSI",
      handle: "@fugato",
      status: "SYSTEMS & COMMUNITY ENG",
      bio: "RuntimeItalia Community Admin. Front-end dev passionate about systems, bots, and homelabbing.",
      editBtn: "Edit Neural Profile",
      followers: "followers",
      following: "following",
      location: "Cyber Space / Florence, Italy",
      badgesTitle: "Clearance_Badges",
      badgeStatus: "CERTIFIED",
      livePreview: "LIVE_PREVIEW",
      communityRole: "RUNTIME_ITALIA_ADMIN"
    },
    tech: {
      title: "CORE_SKILLS",
      hardwareStack: "Hardware_Stack",
      hardwareItems: ["Ryzen 7 Cluster / 96GB RAM", "Cisco 2960X Switch", "ESP32 IoT Gateway"],
      endorsementsTitle: "Skills & Endorsements",
      quizAction: "Take skill quiz",
      endorsementsSuffix: "endorsements",
      endorsedBy: "Endorsed by RuntimeItalia Core + 4 connections",
      workflowTitle: "OPERATIONAL_WORKFLOW",
      metricsTitle: "LIVE_METRICS",
      items: [
        { 
          name: "FRONTEND_DEV", 
          desc: "Pixel-perfect interactive UIs with React + modern stacks.", 
          longDesc: "Immersive experiences blending perf + aesthetics. Complex state, 60fps animations, 3D integration.",
          tags: ["React", "TypeScript", "Tailwind", "Three.js"],
          methodology: "Atomic design + strict typing + motion-first UI. Bundle opt + LCP focus.",
          tools: ["Vite", "Framer Motion", "Zustand", "PostCSS"],
          metrics: [
            { label: "FPS", value: "60", suffix: "" },
            { label: "LOAD", value: "0.8s", suffix: "" },
            { label: "A11Y", value: "100", suffix: "" }
          ],
          workflow: [
            { label: "WIREFRAME", desc: "High-fidelity interaction models." },
            { label: "BUILD", desc: "Modular component architecture." },
            { label: "OPTIMIZE", desc: "Asset delivery + runtime perf." }
          ],
          caseStudy: {
            title: "Mainframe UI v4",
            description: "High-perf dashboard w/ real-time telemetry + 3D sync."
          }
        },
        { 
          name: "IT_CONSULTING", 
          desc: "Digital transformation, community building, infra scaling.", 
          longDesc: "Bridge business needs + tech reality. Automation, growth, system hardening for orgs + communities.",
          tags: ["Strategy", "Community", "Scalability"],
          methodology: "System analysis + agile roadmaps + KPI tracking.",
          tools: ["Roadmunk", "Jira", "Notion", "Audit-Tools"],
          metrics: [
            { label: "ROI", value: "35%", suffix: "" },
            { label: "CLIENTS", value: "12+", suffix: "" },
            { label: "SAT", value: "4.9/5", suffix: "" }
          ],
          workflow: [
            { label: "AUDIT", desc: "Tech stack + process review." },
            { label: "ROADMAP", desc: "Phased optimization plan." },
            { label: "EXECUTE", desc: "Implementation + team training." }
          ],
          caseStudy: {
            title: "RuntimeItalia Expansion",
            description: "10x community growth in 12 months."
          }
        },
        { 
          name: "BOT_ENGINEERING", 
          desc: "Complex automation: Selenium, APIs, high-freq scrapers.", 
          longDesc: "Legacy → modern API bridges. Horizontal scale + anti-detection for massive extraction.",
          tags: ["Python", "AsyncIO", "Puppeteer", "AI-Agents"],
          methodology: "Redis async queues + distributed workers.",
          tools: ["Selenium Grid", "Docker Swarm", "Scrapy", "FastAPI"],
          metrics: [
            { label: "UPTIME", value: "99.9%", suffix: "" },
            { label: "REQ/H", value: "50K", suffix: "" },
            { label: "LATENCY", value: "120ms", suffix: "" }
          ],
          workflow: [
            { label: "REVERSE_ENG", desc: "API + security analysis." },
            { label: "CRAWLERS", desc: "Proxy rotation logic." },
            { label: "DEPLOY", desc: "Docker cluster scaling." }
          ],
          caseStudy: {
            title: "Market Arbitrage Bot",
            description: "50k+ req/hr w/ rotating residential proxies."
          }
        },
        { 
          name: "COMMUNITY_MGMT", 
          desc: "RuntimeItalia Admin: ecosystems, moderation, events.", 
          longDesc: "Italy's active tech community. Safe, inclusive, high-growth dev environment.",
          tags: ["Leadership", "Moderation", "Events"],
          methodology: "Democratic governance + auto-moderation + Discord bots.",
          tools: ["Discord API", "Ghost CMS", "Custom Bots"],
          metrics: [
            { label: "MEMBERS", value: "5K+", suffix: "" },
            { label: "MSG/DAY", value: "1.2K", suffix: "" },
            { label: "EVENTS/YR", value: "24", suffix: "" }
          ],
          workflow: [
            { label: "ENGAGE", desc: "Weekly challenges + AMAs." },
            { label: "GOVERN", desc: "Guidelines + mod teams." },
            { label: "PARTNER", desc: "Tech cos + universities." }
          ],
          caseStudy: {
            title: "RuntimeItalia Scale",
            description: "500 → 5K+ members via content + automation."
          }
        }
      ]
    },
    blog: {
      title: "SYSTEM_DATABASE",
      subtitle: "Technical logs + articles archived in mainframe.",
      readMore: "ACCESS_FILE",
      backToList: "BACK_TO_DIRECTORY",
      filesFound: "LOG_FILES_LOCATED",
      allCategories: "ALL_SYSTEMS",
      filterBy: "FILTER_BY_MODULE",
      posts: [
        {
          id: "log-001",
          title: "Hardening Proxmox for Production",
          date: "2026-01-15",
          author: "Giuseppe Rossi",
          category: "Security",
          excerpt: "Secure homelab nodes vs intrusion while maintaining cluster perf.",
          content: "# Proxmox Hardening\n\n**Reliable homelab** starts with hypervisor security.\n\n## Steps\n- **Fail2Ban** SSH protection\n- **ZFS encryption** data at rest\n- Dedicated **VLAN** mgmt traffic\n\n```bash\nsudo apt install fail2ban\n```\n\n-85% intrusion attempts in my cluster."
        },
        {
          id: "log-002",
          title: "RuntimeItalia Vision",
          date: "2026-01-10",
          author: "Admin",
          category: "Community",
          excerpt: "Italian devs sharing knowledge democratically, no barriers.",
          content: "# RuntimeItalia\n\n**Open Knowledge** mission.\n\n1. Weekly **code reviews**\n2. **Systems deep dives**\n3. Junior **DevOps** job help\n\n[Discord](https://runtimeitalia.it)"
        },
        {
          id: "log-003",
          title: "React Opt for Low-End Devices",
          date: "2026-01-05",
          author: "Giuseppe Rossi",
          category: "Frontend",
          excerpt: "Reduce TBT + 60fps on restricted hardware.",
          content: "# React Perf\n\nFast sites = **security feature**.\n\n- **React.lazy** code splitting\n- **Memoization** re-render prevention\n- **WebP/AVIF** compression\n\nGPU animations via **Framer Motion**."
        }
      ]
    },
    projects: {
      title: "Pinned Projects",
      subtitle: "Customize neural pins",
      badge: "Public",
      items: [
        { id: "PROJ-771", title: "infra-hardening-toolkit", desc: "OS hardening automation.", lang: "Shell", color: "#89e051", stars: 452, forks: 89 }
      ]
    },
    bootLog: {
      title: "ENGINEERING_PATH",
      showCredentials: "Show credentials",
      viewProjectLog: "View project log",
      history: [
        { year: "2021-PRESENT", role: "Admin/Founder", company: "RuntimeItalia", desc: "5K+ devs, events, infra.", logo: "RI" },
        { year: "2019-2021", role: "Security Architect", company: "CyberDyne", desc: "Threat intel automation.", logo: "CD" }
      ]
    },
    activity: {
      title: "Neural_Activity_Log",
      subtitle: "Deployments last year",
      less: "Less",
      more: "More"
    },
    terminal: {
      title: "System_Diagnostics",
      version: "Console_v4.2",
      modules: ["KERNEL", "NETWORK", "COMMUNITY", "BOT_ENGINE"],
      messages: [
        "RuntimeItalia nodes: SCANNING...",
        "Node 0xBF82: HANDSHAKE OK",
        "Engagement: HIGH",
        "Intrusion: BLOCKED"
      ]
    },
    ui: {
      backBtn: "Back_to_Mainframe",
      summaryTitle: "Executive_Summary",
      architectureTitle: "Technical_Architecture",
      resourceTitle: "Resource_Arsenal",
      outcomeTitle: "Critical_Outcome",
      diagnostics: "System_Diagnostics",
      footerBuild: "Mainframe_Build_2026",
      footerHash: "Kernel_Hash",
      footerLinks: {
        safety: "Safety_Protocols",
        encryption: "Encryption_Layer",
        backbone: "Global_Backbone"
      }
    }
  },
  IT: {
    systemLoader: {
      init: "AVVIO_SISTEMA...",
      auth: "SINCRONIZZAZIONE_MODULI...",
      complete: "SISTEMA_ONLINE"
    },
    header: {
      home: "HOME",
      build: "MAINFRAME_V4.2",
      sessionTotal: "SESSIONI_TOTALI",
      blog: "LOG_DATABASE"
    },
    manifest: {
      title: "DEV & HARDWARE",
      alias: "GIUSEPPE ROSSI",
      handle: "@fugato",
      status: "SISTEMISTA & COMMUNITY",
      bio: "Admin RuntimeItalia. Frontend dev appassionato di sistemi, bot e homelab.",
      editBtn: "Modifica Profilo Neurale",
      followers: "follower",
      following: "seguaci",
      location: "Cyber Space / Firenze, Italia",
      badgesTitle: "Badge_Autorizzazione",
      badgeStatus: "CERTIFICATO",
      livePreview: "LIVE_PREVIEW",
      communityRole: "RUNTIME_ITALIA_ADMIN"
    },
    tech: {
      title: "COMPETENZE_CORE",
      hardwareStack: "Stack_Hardware",
      hardwareItems: ["Cluster Ryzen 7 / 96GB RAM", "Switch Cisco 2960X", "Gateway IoT ESP32"],
      endorsementsTitle: "Competenze & Endorsement",
      quizAction: "Fai quiz competenze",
      endorsementsSuffix: "endorsement",
      endorsedBy: "Approvato da RuntimeItalia Core + 4 connessioni",
      workflowTitle: "WORKFLOW_OPERATIVO",
      metricsTitle: "METRICHE_LIVE",
      items: [
        { 
          name: "FRONTEND_DEV", 
          desc: "Interfacce interattive pixel-perfect con React + stack moderni.", 
          longDesc: "Esperienze immersive che fondono performance + estetica. Stato complesso, animazioni 60fps, integrazione 3D.",
          tags: ["React", "TypeScript", "Tailwind", "Three.js"],
          methodology: "Design atomico + typing rigoroso + UI motion-first. Ottimizzazione bundle + focus LCP.",
          tools: ["Vite", "Framer Motion", "Zustand", "PostCSS"],
          metrics: [
            { label: "FPS", value: "60", suffix: "" },
            { label: "CARICAMENTO", value: "0.8s", suffix: "" },
            { label: "A11Y", value: "100", suffix: "" }
          ],
          workflow: [
            { label: "WIREFRAME", desc: "Modelli interattivi ad alta fedeltà." },
            { label: "SVILUPPO", desc: "Architettura componenti modulare." },
            { label: "OTTIMIZZAZIONE", desc: "Consegna asset + performance runtime." }
          ],
          caseStudy: {
            title: "Mainframe UI v4",
            description: "Dashboard ad alte performance con telemetria real-time + sync 3D."
          }
        },
        { 
          name: "IT_CONSULTING", 
          desc: "Trasformazione digitale, community building, scaling infra.", 
          longDesc: "Ponte tra esigenze business + realtà tecnica. Automazione, crescita, hardening sistemi per org + community.",
          tags: ["Strategia", "Community", "Scalabilità"],
          methodology: "Analisi sistemi + roadmap agili + tracciamento KPI.",
          tools: ["Roadmunk", "Jira", "Notion", "Audit-Tools"],
          metrics: [
            { label: "ROI", value: "35%", suffix: "" },
            { label: "CLIENTI", value: "12+", suffix: "" },
            { label: "SODDISFAZIONE", value: "4.9/5", suffix: "" }
          ],
          workflow: [
            { label: "AUDIT", desc: "Revisione stack tech + processi." },
            { label: "ROADMAP", desc: "Piano ottimizzazione fasi." },
            { label: "ESECUZIONE", desc: "Implementazione + formazione team." }
          ],
          caseStudy: {
            title: "Espansione RuntimeItalia",
            description: "Crescita community 10x in 12 mesi."
          }
        },
        { 
          name: "BOT_ENGINEERING", 
          desc: "Automazione complessa: Selenium, API, scraper ad alta frequenza.", 
          longDesc: "Ponti legacy → API moderne. Scale orizzontale + anti-detection per estrazioni massicce.",
          tags: ["Python", "AsyncIO", "Puppeteer", "AI-Agents"],
          methodology: "Code async Redis + worker distribuiti.",
          tools: ["Selenium Grid", "Docker Swarm", "Scrapy", "FastAPI"],
          metrics: [
            { label: "UPTIME", value: "99.9%", suffix: "" },
            { label: "REQ/H", value: "50K", suffix: "" },
            { label: "LATENZA", value: "120ms", suffix: "" }
          ],
          workflow: [
            { label: "REVERSE_ENG", desc: "Analisi API + sicurezza." },
            { label: "CRAWLER", desc: "Logica rotazione proxy." },
            { label: "DEPLOY", desc: "Scaling cluster Docker." }
          ],
          caseStudy: {
            title: "Market Arbitrage Bot",
            description: "50k+ req/ora con proxy residenziali rotanti."
          }
        },
        { 
          name: "COMMUNITY_MGMT", 
          desc: "Admin RuntimeItalia: ecosistemi, moderazione, eventi.", 
          longDesc: "Community tech italiana attiva. Ambiente sicuro, inclusivo, ad alta crescita.",
          tags: ["Leadership", "Moderazione", "Eventi"],
          methodology: "Governance democratica + moderazione auto + bot Discord.",
          tools: ["Discord API", "Ghost CMS", "Custom Bots"],
          metrics: [
            { label: "MEMBRI", value: "5K+", suffix: "" },
            { label: "MSG/GIORNO", value: "1.2K", suffix: "" },
            { label: "EVENTI/ANNO", value: "24", suffix: "" }
          ],
          workflow: [
            { label: "IMPEGNO", desc: "Sfide settimanali + AMA." },
            { label: "GOVERNANCE", desc: "Linee guida + team mod." },
            { label: "PARTNER", desc: "Aziende tech + università." }
          ],
          caseStudy: {
            title: "Scalata RuntimeItalia",
            description: "500 → 5K+ membri via contenuti + automazione."
          }
        }
      ]
    },
    blog: {
      title: "DATABASE_SISTEMA",
      subtitle: "Log tecnici + articoli archiviati nel mainframe.",
      readMore: "ACCEDI_FILE",
      backToList: "TORNA_DIRECTORY",
      filesFound: "FILE_LOG_TROVATI",
      allCategories: "TUTTI_SISTEMI",
      filterBy: "FILTRO_MODULO",
      posts: [
        {
          id: "log-001",
          title: "Hardening Proxmox per Produzione",
          date: "2026-01-15",
          author: "Giuseppe Rossi",
          category: "Sicurezza",
          excerpt: "Proteggi nodi homelab da intrusioni mantenendo perf cluster.",
          content: "# Hardening Proxmox\n\n**Homelab affidabile** parte dalla sicurezza hypervisor.\n\n## Step\n- **Fail2Ban** protezione SSH\n- **ZFS encryption** dati a riposo\n- **VLAN dedicata** traffico gestione\n\n```bash\nsudo apt install fail2ban\n```\n\n-85% tentativi intrusione nel mio cluster."
        },
        {
          id: "log-002",
          title: "Visione RuntimeItalia",
          date: "2026-01-10",
          author: "Admin",
          category: "Community",
          excerpt: "Dev italiani condividono conoscenza democraticamente, senza barriere.",
          content: "# RuntimeItalia\n\nMissione **Conoscenza Aperta**.\n\n1. **Code review** settimanali\n2. **Deep dive** sui sistemi\n3. Aiuto lavoro **DevOps** junior\n\n[Discord](https://runtimeitalia.it)"
        },
        {
          id: "log-003",
          title: "Ottimizza React per Dispositivi Low-End",
          date: "2026-01-05",
          author: "Giuseppe Rossi",
          category: "Frontend",
          excerpt: "Riduci TBT + 60fps su hardware limitato.",
          content: "# Performance React\n\nSiti veloci = **feature sicurezza**.\n\n- **React.lazy** code splitting\n- **Memoization** evita re-render\n- **WebP/AVIF** compressione\n\nAnimazioni GPU via **Framer Motion**."
        }
      ]
    },
    projects: {
      title: "Progetti_Fissi",
      subtitle: "Personalizza pin neurali",
      badge: "Pubblico",
      items: [
        { id: "PROJ-771", title: "infra-hardening-toolkit", desc: "Automazione hardening OS.", lang: "Shell", color: "#89e051", stars: 452, forks: 89 }
      ]
    },
    bootLog: {
      title: "PERCORSO_TECNICO",
      showCredentials: "Mostra certificazioni",
      viewProjectLog: "Vedi log progetti",
      history: [
        { year: "2021-OGGI", role: "Admin/Fondatore", company: "RuntimeItalia", desc: "5K+ dev, eventi, infra.", logo: "RI" },
        { year: "2019-2021", role: "Security Architect", company: "CyberDyne", desc: "Automazione threat intel.", logo: "CD" }
      ]
    },
    activity: {
      title: "Log_Attività_Neurale",
      subtitle: "Deploy ultimi 12 mesi",
      less: "Meno",
      more: "Più"
    },
    terminal: {
      title: "Diagnostica_Sistema",
      version: "Console_v4.2",
      modules: ["KERNEL", "RETE", "COMMUNITY", "BOT_ENGINE"],
      messages: [
        "Nodi RuntimeItalia: SCANSIONE...",
        "Nodo 0xBF82: HANDSHAKE OK",
        "Engagement: ALTO",
        "Intrusione: BLOCCATA"
      ]
    },
    ui: {
      backBtn: "Torna_al_Mainframe",
      summaryTitle: "Riepilogo_Esecutivo",
      architectureTitle: "Architettura_Tecnica",
      resourceTitle: "Arsenale_Risorse",
      outcomeTitle: "Risultato_Critico",
      diagnostics: "Diagnostica_Sistema",
      footerBuild: "Mainframe_Build_2026",
      footerHash: "Kernel_Hash",
      footerLinks: {
        safety: "Protocolli_Sicurezza",
        encryption: "Layer_Cifratura",
        backbone: "Global_Backbone"
      }
    }
  }
};