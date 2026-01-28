
export type Language = 'EN' | 'JP';

export interface WorkflowStep {
  label: string;
  desc: string;
}

export interface SkillMetric {
  label: string;
  value: string;
  suffix: string;
}

export interface SkillDetail {
  name: string;
  desc: string;
  longDesc: string;
  tags: string[];
  methodology: string;
  tools: string[];
  metrics: SkillMetric[];
  workflow: WorkflowStep[];
  caseStudy: {
    title: string;
    description: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  content: string; // Markdown format
}

export interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  lang: string;
  color: string;
  stars: number;
  forks: number;
}

export interface HistoryItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  logo: string;
}

export interface TranslationStrings {
  systemLoader: {
    init: string;
    auth: string;
    complete: string;
  };
  header: {
    home: string;
    build: string;
    sessionTotal: string;
    blog: string;
  };
  manifest: {
    title: string;
    alias: string;
    handle: string;
    status: string;
    bio: string;
    editBtn: string;
    followers: string;
    following: string;
    location: string;
    badgesTitle: string;
    badgeStatus: string;
    livePreview: string;
    communityRole: string;
  };
  tech: {
    title: string;
    items: SkillDetail[];
    hardwareStack: string;
    hardwareItems: string[];
    endorsementsTitle: string;
    quizAction: string;
    endorsementsSuffix: string;
    endorsedBy: string;
    workflowTitle: string;
    metricsTitle: string;
  };
  blog: {
    title: string;
    subtitle: string;
    readMore: string;
    backToList: string;
    filesFound: string;
    allCategories: string;
    filterBy: string;
    posts: BlogPost[];
  };
  projects: {
    title: string;
    subtitle: string;
    badge: string;
    items: ProjectItem[];
  };
  bootLog: {
    title: string;
    history: HistoryItem[];
    showCredentials: string;
    viewProjectLog: string;
  };
  activity: {
    title: string;
    subtitle: string;
    less: string;
    more: string;
  };
  terminal: {
    title: string;
    version: string;
    modules: string[];
    messages: string[];
  };
  ui: {
    backBtn: string;
    summaryTitle: string;
    architectureTitle: string;
    resourceTitle: string;
    outcomeTitle: string;
    diagnostics: string;
    footerBuild: string;
    footerHash: string;
    footerLinks: {
      safety: string;
      encryption: string;
      backbone: string;
    };
  };
}

export type ViewState = 'DASHBOARD' | 'SKILL_DETAIL' | 'BLOG_LIST' | 'BLOG_POST';
