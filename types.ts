
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  category: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface ContactInfo {
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  linkedin: string;
}

export interface SEOConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  headingFont: string;
  bodyFont: string;
  isBoxed: boolean;
}

export interface SiteData {
  businessName: string;
  tagline: string;
  services: Service[];
  posts: Post[];
  gallery: GalleryImage[];
  contact: ContactInfo;
  seo: SEOConfig;
  theme: ThemeConfig;
}
