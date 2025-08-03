import { useEffect, useState } from 'react';
import { FlatList, Image, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { mockBanners, mockBooks } from '../../data/mockData';
import BookCard from '../components/BookCard';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SreachBar';
import { useTheme } from '../context/ThemeContext';

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [banners] = useState(mockBanners);
  const [activeBanner, setActiveBanner] = useState(0);

   const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBanner(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderBanner = ({ item, index }) => (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={() => navigation.navigate('DocumentDetail', { document: mockBooks[index] })}
      style={styles.bannerContainer}
    >
      <Image source={{ uri: item }} style={styles.banner} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar placeholder="Tìm sách, tài liệu..." onFocus={() => navigation.navigate('Search')} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner Carousel */}
        <View style={styles.bannerWrapper}>
          <FlatList
            data={banners}
            renderItem={renderBanner}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / theme.windowWidth);
              setActiveBanner(index);
            }}
          />
          <View style={styles.pagination}>
            {banners.map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.paginationDot, 
                  i === activeBanner && styles.paginationDotActive
                ]} 
              />
            ))}
          </View>
        </View>

        {/* Sections */}
        <SectionHeader 
          title="Sách mới nhất" 
          onPressSeeAll={() => navigation.navigate('CategoryDetail', { category: { name: 'Sách mới nhất' } })}
        />
        <FlatList
          data={mockBooks}
          renderItem={({ item }) => (
            <BookCard 
              item={item} 
              onPress={() => navigation.navigate('DocumentDetail', { document: item })} 
            />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        <SectionHeader 
          title="Được xem nhiều" 
          onPressSeeAll={() => navigation.navigate('CategoryDetail', { category: { name: 'Phổ biến' } })}
        />
        <FlatList
          data={mockBooks.slice().reverse()}
          renderItem={({ item }) => (
            <BookCard 
              item={item} 
              onPress={() => navigation.navigate('DocumentDetail', { document: item })} 
            />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        <SectionHeader 
          title="Dành cho bạn" 
          onPressSeeAll={() => navigation.navigate('CategoryDetail', { category: { name: 'Đề xuất' } })}
        />
        <FlatList
          data={mockBooks.slice(0, 3)}
          renderItem={({ item }) => (
            <BookCard 
              item={item} 
              onPress={() => navigation.navigate('DocumentDetail', { document: item })} 
              style={styles.largeCard}
            />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchContainer: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  bannerWrapper: {
    height: 200,
    position: 'relative',
  },
  bannerContainer: {
    width: theme.windowWidth,
    height: 200,
  },
  banner: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  pagination: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    margin: 3,
  },
  paginationDotActive: {
    backgroundColor: theme.colors.primary,
    width: 12,
  },
  horizontalList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  largeCard: {
    width: 180,
    height: 280,
  },
  spacer: {
    height: 80,
  },
});

export default HomeScreen;