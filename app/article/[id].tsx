// FILE: app/article/[id].tsx

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Linking,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Bookmark, BookmarkCheck, ExternalLink, Share2 } from 'lucide-react-native';
import { StorageService } from '../../services/storage';
import { NewsApiService } from '../../services/newsApi';
import { NewsArticle } from '../../types';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticle();
    checkBookmarkStatus();
  }, [id]);

  const loadArticle = async () => {
    setLoading(true);
    
    // First, check if article is in bookmarks
    const bookmarks = await StorageService.getBookmarks();
    const bookmarkedArticle = bookmarks.find(b => b.id === id);
    
    if (bookmarkedArticle) {
      setArticle(bookmarkedArticle);
      setLoading(false);
      return;
    }

    // Fetch from the news API service by getting the article from stored city news
    const savedCity = await StorageService.getSelectedCity();
    if (savedCity) {
      const cityNews = await NewsApiService.fetchNews(savedCity);
      const foundArticle = cityNews.find(a => a.id === id);
      
      if (foundArticle) {
        setArticle(foundArticle);
        setLoading(false);
        return;
      }
    }

    // Fallback: Article not found
    setArticle(null);
    setLoading(false);
  };

  const checkBookmarkStatus = async () => {
    const bookmarked = await StorageService.isBookmarked(id as string);
    setIsBookmarked(bookmarked);
  };

  const toggleBookmark = async () => {
    if (!article) return;

    if (isBookmarked) {
      await StorageService.removeBookmark(article.id);
      setIsBookmarked(false);
      Alert.alert('Removed', 'Article removed from bookmarks');
    } else {
      await StorageService.addBookmark(article);
      setIsBookmarked(true);
      Alert.alert('Saved', 'Article saved to bookmarks');
    }
  };

  const openInBrowser = async () => {
    if (!article?.url) return;
    
    const supported = await Linking.canOpenURL(article.url);
    if (supported) {
      await Linking.openURL(article.url);
    } else {
      Alert.alert('Error', 'Cannot open this URL');
    }
  };

  const shareArticle = async () => {
    if (!article) return;
    
    // In a real app, you'd use Share API from react-native
    Alert.alert(
      'Share Article',
      `Share: ${article.title}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Copy Link', onPress: () => Alert.alert('Link copied!') }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Loading article...</Text>
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Article not found</Text>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Actions */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={toggleBookmark}
        >
          {isBookmarked ? (
            <BookmarkCheck size={24} color="#3b82f6" />
          ) : (
            <Bookmark size={24} color="#333" />
          )}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={shareArticle}
        >
          <Share2 size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Article Image */}
        <Image 
          source={{ uri: article.image }} 
          style={styles.image}
          resizeMode="cover"
        />

        {/* Article Content */}
        <View style={styles.articleContent}>
          {/* City Badge */}
          {article.city && (
            <View style={styles.cityBadge}>
              <Text style={styles.cityBadgeText}>📍 {article.city}</Text>
            </View>
          )}

          {/* Title */}
          <Text style={styles.title}>{article.title}</Text>

          {/* Date */}
          <Text style={styles.date}>{article.date}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description/Content */}
          <Text style={styles.description}>{article.description}</Text>

          {/* Full Article Content (Mock) */}
          <Text style={styles.body}>
            {`In today's rapidly evolving urban landscape, technology continues to play a pivotal role in transforming how cities operate and serve their citizens. From smart traffic management systems to AI-powered public services, the integration of cutting-edge technology is reshaping metropolitan areas worldwide.

Recent developments have shown significant improvements in infrastructure efficiency, with data-driven approaches leading to better resource allocation and improved citizen satisfaction. Municipal authorities are increasingly adopting digital solutions to address long-standing urban challenges.

The implementation of these technologies has not only improved operational efficiency but has also contributed to enhanced quality of life for residents. Smart sensors, IoT devices, and advanced analytics are enabling real-time monitoring and rapid response to various urban issues.

Looking ahead, experts predict that the convergence of artificial intelligence, machine learning, and urban planning will continue to drive innovation in city management. As these technologies mature, we can expect to see even more sophisticated solutions that address complex urban challenges while promoting sustainability and inclusivity.

This transformation represents a significant shift in how we conceptualize and manage urban spaces, marking a new era in city development and governance.`}
          </Text>

          {/* Source Link */}
          <TouchableOpacity 
            style={styles.sourceButton}
            onPress={openInBrowser}
          >
            <ExternalLink size={20} color="#3b82f6" />
            <Text style={styles.sourceButtonText}>Read full article on source website</Text>
          </TouchableOpacity>

          {/* Related Section */}
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>About this article</Text>
            <View style={styles.metaInfo}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Published</Text>
                <Text style={styles.metaValue}>{article.date}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Location</Text>
                <Text style={styles.metaValue}>{article.city || 'N/A'}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    gap: 12,
  },
  actionButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#e5e7eb',
  },
  articleContent: {
    padding: 20,
  },
  cityBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  cityBadgeText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    lineHeight: 36,
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 20,
  },
  description: {
    fontSize: 18,
    color: '#374151',
    lineHeight: 28,
    fontWeight: '500',
    marginBottom: 20,
  },
  body: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 26,
    marginBottom: 24,
  },
  sourceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    marginBottom: 24,
  },
  sourceButtonText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: '600',
  },
  relatedSection: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  relatedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  metaInfo: {
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  metaLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  metaValue: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});