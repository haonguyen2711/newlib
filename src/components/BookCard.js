import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import VIPBadge from './VIPBadge';

const BookCard = ({ item, onPress, style }) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
      <Image source={{ uri: item.cover }} style={styles.cover} />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{item.author}</Text>
        <View style={styles.rating}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <VIPBadge isVip={item.isVip} />
      </View>
    </TouchableOpacity>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    width: 140,
    marginRight: theme.spacing.md,
  },
  cover: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: theme.colors.border,
  },
  details: {
    marginTop: theme.spacing.sm,
  },
  title: {
    fontSize: theme.fontSize.medium,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  author: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: theme.fontSize.small,
    color: theme.colors.text,
  },
});

export default BookCard;