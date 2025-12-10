// FILE: services/newsApi.ts

import axios from 'axios';
import { NewsArticle } from '../types';

// Mock data - replace with actual API
const MOCK_NEWS: Record<string, NewsArticle[]> = {
  bangalore: [
    {
      id: 'blr-1',
      title: 'Bengaluru Metro Extends Green Line to Whitefield',
      description: 'The new extension will connect major IT hubs and reduce traffic congestion significantly. The project, which took three years to complete, includes five new stations.',
      image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=400',
      url: 'https://example.com/metro-extension',
      date: '2024-12-10',
      city: 'Bangalore'
    },
    {
      id: 'blr-2',
      title: 'Tech Park Announces New Innovation Hub',
      description: 'A state-of-the-art facility to support startups and tech entrepreneurs in the city. The hub will feature co-working spaces, mentorship programs, and funding opportunities.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
      url: 'https://example.com/innovation-hub',
      date: '2024-12-09',
      city: 'Bangalore'
    },
    {
      id: 'blr-3',
      title: 'City Plans 50 New Parks by 2025',
      description: 'Green initiative aims to improve air quality and recreational spaces. Each park will feature walking trails, children\'s play areas, and native plant gardens.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
      url: 'https://example.com/parks',
      date: '2024-12-08',
      city: 'Bangalore'
    }
  ],
  mumbai: [
    {
      id: 'mum-1',
      title: 'Mumbai Coastal Road Project Nears Completion',
      description: 'The ambitious project will reduce travel time between South and North Mumbai by 40%. Expected to open to public traffic next month.',
      image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400',
      url: 'https://example.com/coastal-road',
      date: '2024-12-10',
      city: 'Mumbai'
    },
    {
      id: 'mum-2',
      title: 'New Film City Complex Announced',
      description: 'Bollywood gets a modern production facility with international standards. The complex will include 15 sound stages and post-production facilities.',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
      url: 'https://example.com/film-city',
      date: '2024-12-09',
      city: 'Mumbai'
    }
  ],
  delhi: [
    {
      id: 'del-1',
      title: 'Delhi Metro Pink Line Extension Opens',
      description: 'Connecting more residential areas to the city center. The new stretch adds 10 kilometers and 6 new stations.',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400',
      url: 'https://example.com/pink-line',
      date: '2024-12-10',
      city: 'Delhi'
    },
    {
      id: 'del-2',
      title: 'Air Quality Improvement Initiative Launched',
      description: 'Government announces comprehensive plan to tackle pollution. Includes vehicle restrictions, industrial monitoring, and green infrastructure development.',
      image: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=400',
      url: 'https://example.com/air-quality',
      date: '2024-12-09',
      city: 'Delhi'
    }
  ],
  hyderabad: [
    {
      id: 'hyd-1',
      title: 'Hyderabad IT Sector Records 25% Growth',
      description: 'The city continues to attract major tech companies with favorable policies and infrastructure.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
      url: 'https://example.com/it-growth',
      date: '2024-12-10',
      city: 'Hyderabad'
    }
  ],
  chennai: [
    {
      id: 'che-1',
      title: 'Chennai Port Expansion Project Approved',
      description: 'Major infrastructure upgrade to handle increased cargo volume and modernize facilities.',
      image: 'https://images.unsplash.com/photo-1605648916319-cf082f7524a1?w=400',
      url: 'https://example.com/port-expansion',
      date: '2024-12-10',
      city: 'Chennai'
    }
  ],
  kolkata: [
    {
      id: 'kol-1',
      title: 'Kolkata Metro Underwater Tunnel Operational',
      description: 'India\'s first underwater metro tunnel begins commercial operations under the Hooghly River.',
      image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=400',
      url: 'https://example.com/underwater-metro',
      date: '2024-12-10',
      city: 'Kolkata'
    }
  ],
  pune: [
    {
      id: 'pun-1',
      title: 'Pune Smart City Project Wins National Award',
      description: 'Recognition for innovative use of technology in urban planning and citizen services.',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400',
      url: 'https://example.com/smart-city-award',
      date: '2024-12-10',
      city: 'Pune'
    }
  ]
};

// In-memory cache to avoid redundant API calls
let newsCache: Record<string, { data: NewsArticle[], timestamp: number }> = {};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const NewsApiService = {
  /**
   * Fetch news articles for a specific city
   */
  async fetchNews(city: string): Promise<NewsArticle[]> {
    const cityKey = city.toLowerCase();
    
    // Check cache first
    const cached = newsCache[cityKey];
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      console.log('Returning cached news for', city);
      return cached.data;
    }

    // Mock API call - replace with real implementation
    // return new Promise((resolve) => {
    //   setTimeout(() => {
    //     const articles = MOCK_NEWS[cityKey] || MOCK_NEWS.bangalore;
        
    //     // Update cache
    //     newsCache[cityKey] = {
    //       data: articles,
    //       timestamp: Date.now()
    //     };
        
    //     resolve(articles);
    //   }, 800);
    // });

    
    try {
      const API_KEY = '53e57c5107d94338a4762788bac13e9e';
      const response = await axios.get(
        `https://newsapi.org/v2/everything`,
        {
          params: {
            q: city,
            apiKey: API_KEY,
            pageSize: 20,
            language: 'en',
            sortBy: 'publishedAt'
          }
        }
      );
      
      const articles = response.data.articles.map((article: any, index: number) => ({
        id: `${cityKey}-${index}`,
        title: article.title,
        description: article.description || article.content,
        image: article.urlToImage || 'https://via.placeholder.com/400',
        url: article.url,
        date: new Date(article.publishedAt).toLocaleDateString(),
        city
      }));

      // Update cache
      newsCache[cityKey] = {
        data: articles,
        timestamp: Date.now()
      };

      return articles;
    } catch (error) {
      console.error('Error fetching news:', error);
      return [];
    }
    
  },

  /**
   * Fetch a single article by ID
   * Searches through all cached cities or makes a new API call
   */
  async fetchArticleById(articleId: string): Promise<NewsArticle | null> {
    // First, search through cache
    for (const cityKey in newsCache) {
      const article = newsCache[cityKey].data.find(a => a.id === articleId);
      if (article) {
        return article;
      }
    }

    // Search through all mock data
    for (const cityKey in MOCK_NEWS) {
      const article = MOCK_NEWS[cityKey].find(a => a.id === articleId);
      if (article) {
        return article;
      }
    }

    // In real app, make API call to fetch specific article
    console.log('Article not found:', articleId);
    return null;
  },

  /**
   * Search news across all cities
   */
  async searchNews(query: string): Promise<NewsArticle[]> {
    // const allArticles: NewsArticle[] = [];
    
    // Search through all mock data
    // for (const cityKey in MOCK_NEWS) {
    //   const cityArticles = MOCK_NEWS[cityKey].filter(article => 
    //     article.title.toLowerCase().includes(query.toLowerCase()) ||
    //     article.description.toLowerCase().includes(query.toLowerCase())
    //   );
    //   allArticles.push(...cityArticles);
    // }

    // return allArticles;

    
    try {
      const API_KEY = '53e57c5107d94338a4762788bac13e9e';
      const response = await axios.get(
        `https://newsapi.org/v2/everything`,
        {
          params: {
            q: query,
            apiKey: API_KEY,
            pageSize: 20,
            language: 'en',
            sortBy: 'relevancy'
          }
        }
      );
      
      return response.data.articles.map((article: any, index: number) => ({
        id: `search-${index}`,
        title: article.title,
        description: article.description,
        image: article.urlToImage,
        url: article.url,
        date: new Date(article.publishedAt).toLocaleDateString()
      }));
    } catch (error) {
      console.error('Error searching news:', error);
      return [];
    }
    
  },

  /**
   * Clear cache (useful for manual refresh)
   */
  clearCache(): void {
    newsCache = {};
    console.log('News cache cleared');
  }
};