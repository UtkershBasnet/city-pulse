export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  date: string;
  city?: string;
}

export interface EmergencyAlert {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
}

export type City = string;