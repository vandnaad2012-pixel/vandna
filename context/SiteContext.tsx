
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteData, Service, Post, GalleryImage, SEOConfig, ThemeConfig, ContactInfo } from '../types';
import { INITIAL_DATA } from '../constants';

interface SiteContextType {
  data: SiteData;
  updateServices: (services: Service[]) => void;
  updatePosts: (posts: Post[]) => void;
  updateGallery: (gallery: GalleryImage[]) => void;
  updateSEO: (seo: SEOConfig) => void;
  updateTheme: (theme: ThemeConfig) => void;
  updateContact: (contact: ContactInfo) => void;
  updateGeneral: (businessName: string, tagline: string) => void;
  resetToDefaults: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('monika_site_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('monika_site_data', JSON.stringify(data));
  }, [data]);

  const updateServices = (services: Service[]) => setData(prev => ({ ...prev, services }));
  const updatePosts = (posts: Post[]) => setData(prev => ({ ...prev, posts }));
  const updateGallery = (gallery: GalleryImage[]) => setData(prev => ({ ...prev, gallery }));
  const updateSEO = (seo: SEOConfig) => setData(prev => ({ ...prev, seo }));
  const updateTheme = (theme: ThemeConfig) => setData(prev => ({ ...prev, theme }));
  const updateContact = (contact: ContactInfo) => setData(prev => ({ ...prev, contact }));
  const updateGeneral = (businessName: string, tagline: string) => setData(prev => ({ ...prev, businessName, tagline }));
  const resetToDefaults = () => setData(INITIAL_DATA);

  return (
    <SiteContext.Provider value={{ 
      data, 
      updateServices, 
      updatePosts, 
      updateGallery, 
      updateSEO, 
      updateTheme, 
      updateContact,
      updateGeneral,
      resetToDefaults 
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within a SiteProvider");
  return context;
};
