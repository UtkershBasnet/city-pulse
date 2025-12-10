import AsyncStorage from '@react-native-async-storage/async-storage';
import { NewsArticle } from '../types';

const BOOKMARKS_KEY = '@city_pulse_bookmarks';
const SELECTED_CITY_KEY = '@city_pulse_selected_city';

export const StorageService = {
  // Bookmarks
  async getBookmarks(): Promise<NewsArticle[]> {
    try {
      const bookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);
      return bookmarks ? JSON.parse(bookmarks) : [];
    } catch (error) {
      console.error('Error loading bookmarks:', error);
      return [];
    }
  },

  async saveBookmarks(bookmarks: NewsArticle[]): Promise<void> {
    try {
      await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Error saving bookmarks:', error);
    }
  },

  async addBookmark(article: NewsArticle): Promise<void> {
    const bookmarks = await this.getBookmarks();
    const updated = [...bookmarks, article];
    await this.saveBookmarks(updated);
  },

  async removeBookmark(articleId: string): Promise<void> {
    const bookmarks = await this.getBookmarks();
    const updated = bookmarks.filter(b => b.id !== articleId);
    await this.saveBookmarks(updated);
  },

  async isBookmarked(articleId: string): Promise<boolean> {
    const bookmarks = await this.getBookmarks();
    return bookmarks.some(b => b.id === articleId);
  },

  // Selected City
  async getSelectedCity(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(SELECTED_CITY_KEY);
    } catch (error) {
      console.error('Error loading selected city:', error);
      return null;
    }
  },

  async saveSelectedCity(city: string): Promise<void> {
    try {
      await AsyncStorage.setItem(SELECTED_CITY_KEY, city);
    } catch (error) {
      console.error('Error saving selected city:', error);
    }
  }
};
