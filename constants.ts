
import { SiteData } from './types';

export const INITIAL_DATA: SiteData = {
  businessName: "MONIKA ADVERTISING",
  tagline: "Creative Printing for Powerful Advertising",
  services: [
    {
      id: "1",
      title: "Flex Printing",
      description: "High-quality large format flex printing for outdoor banners and billboards.",
      image: "https://picsum.photos/seed/flex/800/600",
      icon: "Printer",
      category: "Outdoor"
    },
    {
      id: "2",
      title: "UV Printing Machine",
      description: "Advanced UV printing technology for vibrant, durable prints on various substrates.",
      image: "https://picsum.photos/seed/uv/800/600",
      icon: "Cpu",
      category: "Advanced"
    },
    {
      id: "3",
      title: "Vinyl Printing",
      description: "Self-adhesive vinyl prints for signage, vehicles, and wall graphics.",
      image: "https://picsum.photos/seed/vinyl/800/600",
      icon: "Layers",
      category: "Indoor/Outdoor"
    },
    {
      id: "4",
      title: "Oneway Printing",
      description: "Perforated window film printing for privacy and branding without blocking the view.",
      image: "https://picsum.photos/seed/oneway/800/600",
      icon: "Eye",
      category: "Branding"
    },
    {
      id: "5",
      title: "Digital Printing",
      description: "Fast and crisp digital printing for brochures, flyers, and business cards.",
      image: "https://picsum.photos/seed/digital/800/600",
      icon: "FileText",
      category: "Commercial"
    },
    {
      id: "6",
      title: "Banner Printing",
      description: "Durable and weather-resistant banner solutions for all your event needs.",
      image: "https://picsum.photos/seed/banner/800/600",
      icon: "Flag",
      category: "Events"
    },
    {
      id: "7",
      title: "Glow Sign Boards",
      description: "Illuminated signs that make your business visible day and night.",
      image: "https://picsum.photos/seed/glow/800/600",
      icon: "Sun",
      category: "Signage"
    },
    {
      id: "8",
      title: "LED Letter Boards",
      description: "Modern 3D LED letters for a premium and professional storefront look.",
      image: "https://picsum.photos/seed/led/800/600",
      icon: "Type",
      category: "Signage"
    },
    {
      id: "9",
      title: "Standy Printing",
      description: "Portable roll-up standees for exhibitions and store displays.",
      image: "https://picsum.photos/seed/standy/800/600",
      icon: "Maximize",
      category: "Events"
    },
    {
      id: "10",
      title: "Canopy Printing",
      description: "Custom printed promotional canopies and tents for outdoor marketing.",
      image: "https://picsum.photos/seed/canopy/800/600",
      icon: "Umbrella",
      category: "Outdoor"
    }
  ],
  posts: [
    {
      id: "1",
      title: "The Importance of Brand Visibility in 2024",
      content: "Brand visibility is more than just having a logo; it's about being present where your customers are. High-quality printing solutions play a vital role in this...",
      image: "https://picsum.photos/seed/blog1/800/500",
      date: "2024-03-15",
      category: "Marketing",
      author: "Admin"
    },
    {
      id: "2",
      title: "Why UV Printing is Changing the Industry",
      content: "UV printing offers unparalleled durability and color accuracy. In this post, we explore why businesses are switching to UV technology for their signage...",
      image: "https://picsum.photos/seed/blog2/800/500",
      date: "2024-03-20",
      category: "Technology",
      author: "Admin"
    }
  ],
  gallery: [
    { id: "1", url: "https://picsum.photos/seed/gal1/800/600", title: "Outdoor Billboard", category: "Outdoor" },
    { id: "2", url: "https://picsum.photos/seed/gal2/800/600", title: "Indoor Branding", category: "Indoor" },
    { id: "3", url: "https://picsum.photos/seed/gal3/800/600", title: "Vehicle Wrap", category: "Vinyl" },
    { id: "4", url: "https://picsum.photos/seed/gal4/800/600", title: "Event Backdrop", category: "Banners" },
    { id: "5", url: "https://picsum.photos/seed/gal5/800/600", title: "LED Signage", category: "Signage" },
    { id: "6", url: "https://picsum.photos/seed/gal6/800/600", title: "Storefront Glow", category: "Signage" }
  ],
  contact: {
    phone1: "9837902629",
    phone2: "9719400228",
    email: "vandna.ad2012@gmail.com",
    address: "39-B/142, Sky Tower, Sanjay Place, Agra – 282002 (U.P.), India",
    whatsapp: "9837902629",
    facebook: "https://facebook.com/monikaadvertising",
    instagram: "https://instagram.com/monikaadvertising",
    linkedin: "https://linkedin.com/company/monikaadvertising"
  },
  seo: {
    metaTitle: "MONIKA ADVERTISING - Best Printing Agency in Agra",
    metaDescription: "Professional Printing & Indoor-Outdoor Advertising Agency in Agra. Flex, UV, Vinyl, Digital Printing and more.",
    keywords: "printing agra, flex printing, uv printing, advertising agency agra, glow sign boards"
  },
  theme: {
    primaryColor: "#DC2626", // red-600
    secondaryColor: "#000000",
    headingFont: "Montserrat",
    bodyFont: "Inter",
    isBoxed: false
  }
};
