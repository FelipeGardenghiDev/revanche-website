export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface Partner {
  name: string;
  instagram: string;
  image: string;
}

export interface ShowPhoto {
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
}

export interface ShowPhotoAlbum {
  id: string;
  eventName: string;
  date: string;
  isoDate: string;
  venue: string;
  city: string;
  coverImage: string;
  photoCount: number;
  photos: ShowPhoto[];
  youtubeShortId?: string;
}

export interface ShowVideoRecap {
  id: string;
  title: string;
  date: string;
  venue: string;
  city: string;
  youtubeId: string;
  isShort?: boolean;
  galleryId?: string;
}

export interface MerchItem {
  id: string;
  name: string;
  category: string;
  estimatedPrice: string;
  image: string;
  status: 'em_breve' | 'em_producao' | 'disponivel';
  sizes?: string[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  contact: {
    email: string;
    phoneFormatted: string;
    whatsappNumber: string;
    whatsappUrl: string;
  };
  socials: {
    instagram: string;
    tiktok: string;
    spotifyPlaylist: string;
    spotifyEmbed: string;
  };
  mediaKitUrl: string;
  googleAnalyticsId: string;
}
