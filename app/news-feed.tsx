import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, RefreshControl, ActivityIndicator ,Text} from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, AlertTriangle } from 'lucide-react-native';
import { NewsCard } from '../components/NewsCard';
import { CitySelector } from '../components/CitySelector';
import { StorageService } from '../services/storage';
import { NewsApiService } from '../services/newsApi';
import { NewsArticle } from '../types';

export default function NewsFeedScreen() {
  const router = useRouter();
  const [city, setCity] = useState('');
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const savedCity = await StorageService.getSelectedCity();
    if (savedCity) {
      setCity(savedCity);
      await fetchNews(savedCity);
    }
    
    const savedBookmarks = await StorageService.getBookmarks();
    setBookmarks(savedBookmarks.map(b => b.id));
  };

  const fetchNews = async (selectedCity: string) => {
    setLoading(true);
    const articles = await NewsApiService.fetchNews(selectedCity);
    setNews(articles);
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNews(city);
    setRefreshing(false);
  };

  const handleCityChange = async (newCity: string) => {
    setCity(newCity);
    await StorageService.saveSelectedCity(newCity);
    await fetchNews(newCity);
  };

  const toggleBookmark = async (article: NewsArticle) => {
    const isCurrentlyBookmarked = bookmarks.includes(article.id);
    
    if (isCurrentlyBookmarked) {
      await StorageService.removeBookmark(article.id);
      setBookmarks(prev => prev.filter(id => id !== article.id));
    } else {
      await StorageService.addBookmark(article);
      setBookmarks(prev => [...prev, article.id]);
    }
  };

  if (loading && news.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setShowCityModal(true)}>
          <Text style={styles.cityTitle}>{city} 📍</Text>
        </TouchableOpacity>
        <View style={styles.icons}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/bookmarks')}
          >
            <Bookmark size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/alerts')}
          >
            <AlertTriangle size={24} color="#f59e0b" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            onPress={() => router.push(`/article/${item.id}`)}
            onBookmark={() => toggleBookmark(item)}
            isBookmarked={bookmarks.includes(item.id)}
          />
        )}
      />

      <CitySelector
        visible={showCityModal}
        selectedCity={city}
        onClose={() => setShowCityModal(false)}
        onSelectCity={handleCityChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb'
  },
  cityTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  icons: {
    flexDirection: 'row',
    gap: 12
  },
  iconButton: {
    padding: 8
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
