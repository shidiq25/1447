
export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  rating: string;
  year: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
}

export type ViewType = 'home' | 'search' | 'movies' | 'tv' | 'settings';
