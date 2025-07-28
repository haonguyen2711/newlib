import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CommentSection from '../components/CommentSection';
import VIPBadge from '../components/VIPBadge';
import { useTheme } from '../context/ThemeContext';
import { getDocumentDetails } from '../services/documentService';

const DocumentDetailScreen = ({ route, navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const { documentId } = route.params;
  const [document, setDocument] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const doc = await getDocumentDetails(documentId);
        setDocument(doc);
      } catch (error) {
        console.error('Error fetching document details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [documentId]);

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this document: ${document.title}\n${document.description}`,
      });
    } catch (error) {
      console.error('Error sharing document:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Cover Image */}
      <Image source={{ uri: document.cover }} style={styles.cover} />

      {/* Title and Author */}
      <View style={styles.header}>
        <Text style={styles.title}>{document.title}</Text>
        <Text style={styles.author}>Tác giả: {document.author}</Text>
        <View style={styles.metaContainer}>
          <View style={styles.rating}>
            <Ionicons name="star" size={20} color="#FFD700" />
            <Text style={styles.ratingText}>{document.rating}</Text>
          </View>
          <Text style={styles.metaText}>{document.pages} trang</Text>
          <Text style={styles.metaText}>{document.publishedYear}</Text>
        </View>
        <VIPBadge isVip={document.isVip} />
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => navigation.navigate('Reader', { document })}
        >
          <Ionicons name="book" size={20} color="white" />
          <Text style={styles.primaryButtonText}>Đọc tài liệu</Text>
        </TouchableOpacity>
        
        <View style={styles.secondaryActions}>
          <TouchableOpacity style={styles.iconButton} onPress={toggleBookmark}>
            <Ionicons 
              name={isBookmarked ? "bookmark" : "bookmark-outline"} 
              size={24} 
              color={theme.colors.primary} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={handleShare}>
            <Ionicons name="share-social" size={24} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mô tả</Text>
        <Text style={styles.description}>{document.description}</Text>
      </View>

      {/* Details */}
      <View style={styles.details}>
        <DetailItem title="Thể loại" value={document.category} />
        <DetailItem title="Nhà xuất bản" value={document.publisher} />
        <DetailItem title="Ngôn ngữ" value={document.language} />
        <DetailItem title="Định dạng" value={document.format} />
      </View>

      {/* Comments Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Bình luận ({document.comments.length})</Text>
        <CommentSection comments={document.comments} />
      </View>
    </ScrollView>
  );
};

const DetailItem = ({ title, value }) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.detailItem}>
      <Text style={styles.detailTitle}>{title}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingBottom: theme.spacing.xl,
  },
  cover: {
    width: '100%',
    height: 300,
    backgroundColor: theme.colors.border,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  author: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  ratingText: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
  },
  metaText: {
    marginRight: theme.spacing.lg,
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: theme.fontSize.large,
    marginLeft: theme.spacing.sm,
  },
  secondaryActions: {
    flexDirection: 'row',
    marginLeft: theme.spacing.md,
  },
  iconButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 10,
    marginLeft: theme.spacing.sm,
  },
  section: {
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  description: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
    lineHeight: 24,
  },
  details: {
    padding: theme.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  detailTitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
    fontWeight: '500',
  },
});

export default DocumentDetailScreen;