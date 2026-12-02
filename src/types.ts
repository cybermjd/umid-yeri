export type Lang = 'az' | 'en' | 'ru';

export type LocalizedText = {
  az: string;
  en: string;
  ru: string;
};

export type PageRoute =
  | 'home'
  | 'about'
  | 'activities'
  | 'projects'
  | 'results'
  | 'partners'
  | 'media'
  | 'rubrics'
  | 'pathway'
  | 'shop'
  | 'support'
  | 'contact'
  | 'admin';

export interface SiteStats {
  supportedTotal: string;
  rehabilitatedCount: string;
  yearsExperience: string;
  partnersCount: string;
  projectsCount: string;
  currentResidents: number;
  daycareChildren: number;
  schoolAttendance: string;
  reintegratedFamilies: string;
}

export interface ActivityItem {
  id: string;
  icon: string;
  image: string;
  metric: string;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
}

export interface DevelopmentStage {
  step: number;
  title: LocalizedText;
  shortTitle: LocalizedText;
  duration: LocalizedText;
  specialist: LocalizedText;
  description: LocalizedText;
}

export interface FreeRubricItem {
  id: string;
  slug: string;
  icon: string;
  author: string;
  readTime: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  content: LocalizedText;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText;
}

export interface ProjectItem {
  id: string;
  status: 'ongoing' | 'completed' | 'future';
  badge?: string;
  date: string;
  beneficiaries: string;
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  results: LocalizedText;
}

export interface ProductItem {
  id: string;
  price: number;
  stock: number;
  maker: string;
  category: string;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ReportItem {
  id: string;
  type: 'monthly' | 'annual' | 'legal';
  year: string;
  pages: string;
  fileUrl: string;
  totalIncome: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface PartnerItem {
  id: string;
  name: string;
  shortCode: string;
  category: 'government' | 'foundation' | 'international' | 'corporate' | 'ngo';
  role: LocalizedText;
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: LocalizedText;
}

export interface VideoItem {
  id: string;
  duration: string;
  date: string;
  thumbnail: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface PressItem {
  id: string;
  outlet: string;
  date: string;
  title: LocalizedText;
}

export interface BootstrapData {
  stats: SiteStats;
  activities: ActivityItem[];
  developmentPath: DevelopmentStage[];
  freeRubrics: FreeRubricItem[];
  news: NewsItem[];
  projects: ProjectItem[];
  products: ProductItem[];
  reports: ReportItem[];
  partners: PartnerItem[];
  mediaGallery: GalleryItem[];
  mediaVideos: VideoItem[];
  pressMentions: PressItem[];
  transparencySummary: {
    onlineDonationsCount: number;
    onlineDonationsTotal: number;
    shopOrdersCount: number;
    shopSalesTotal: number;
  };
}

export interface CartItem {
  product: ProductItem;
  qty: number;
}
