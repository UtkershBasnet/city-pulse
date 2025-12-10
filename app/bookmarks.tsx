import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { NewsCard } from '../components/NewsCard';
import { StorageService } from '../services/storage';
import { NewsArticle } from '../types';

export default function BookmarksScreen() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    const saved = await StorageService.getBookmarks();
    setBookmarks(saved);
  };

  const removeBookmark = async (article: NewsArticle) => {
    await StorageService.removeBookmark(article.id);
    setBookmarks(prev => prev.filter(b => b.id !== article.id));
  };

  if (bookmarks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Bookmark size={64} color="#ccc" />
        <Text style={styles.emptyText}>No bookmarks yet</Text>
        <Text style={styles.emptySubtext}>Save articles to read them later</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            onPress={() => router.push(`/article/${item.id}`)}
            onBookmark={() => removeBookmark(item)}
            isBookmarked={true}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#f8fafc'
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8
  }
});