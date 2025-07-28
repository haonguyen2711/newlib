import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VIPBadge from '../components/VIPBadge';
import { useTheme } from '../context/ThemeContext';

const ProfileScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [user, setUser] = useState({
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    isVip: false,
    vipExpiry: null,
    readingHours: 15,
    booksRead: 24,
    documentsDownloaded: 12,
  });

  const menuItems = [
    { icon: 'time', title: 'Lịch sử đọc' },
    { icon: 'bookmark', title: 'Yêu thích', count: 8 },
    { icon: 'download', title: 'Đã tải', count: user.isVip ? user.documentsDownloaded : 0, disabled: !user.isVip },
    { icon: 'card', title: user.isVip ? 'Gia hạn VIP' : 'Nâng cấp VIP', onPress: () => navigation.navigate('Upgrade') },
    { icon: 'settings', title: 'Cài đặt' },
    { icon: 'help-circle', title: 'Trợ giúp' },
    { icon: 'log-out', title: 'Đăng xuất' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://via.placeholder.com/150' }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <VIPBadge isVip={user.isVip} expiry={user.vipExpiry} />
        </View>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => console.log('Edit profile')}
        >
          <Ionicons name="create" size={20} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.readingHours}</Text>
          <Text style={styles.statLabel}>Giờ đọc</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.booksRead}</Text>
          <Text style={styles.statLabel}>Sách đọc</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.isVip ? user.documentsDownloaded : '0'}</Text>
          <Text style={styles.statLabel}>Tài liệu tải</Text>
        </View>
      </View>

      {/* Upgrade Banner */}
      {!user.isVip && (
        <TouchableOpacity 
          style={styles.upgradeBanner}
          onPress={() => navigation.navigate('Upgrade')}
        >
          <View style={styles.upgradeContent}>
            <View>
              <Text style={styles.upgradeTitle}>Nâng cấp VIP ngay</Text>
              <Text style={styles.upgradeSubtitle}>Trải nghiệm không giới hạn</Text>
            </View>
            <Ionicons name="rocket" size={32} color="white" />
          </View>
        </TouchableOpacity>
      )}

      {/* Menu */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem, 
              item.disabled && styles.disabledMenuItem
            ]}
            onPress={item.onPress}
            disabled={item.disabled}
          >
            <Ionicons 
              name={item.icon} 
              size={24} 
              color={item.disabled ? theme.colors.textSecondary : theme.colors.primary} 
            />
            <Text style={[
              styles.menuItemText,
              item.disabled && styles.disabledText
            ]}>
              {item.title}
            </Text>
            {item.count !== undefined && (
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{item.count}</Text>
              </View>
            )}
            <Ionicons 
              name="chevron-forward" 
              size={20} 
              color={theme.colors.textSecondary} 
            />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  profileHeader: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: theme.spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  userEmail: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: theme.spacing.lg,
    marginHorizontal: theme.spacing.md,
    borderRadius: 16,
    backgroundColor: theme.colors.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  statLabel: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  upgradeBanner: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    margin: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  upgradeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upgradeTitle: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  upgradeSubtitle: {
    fontSize: theme.fontSize.medium,
    color: 'rgba(255,255,255,0.8)',
  },
  menuContainer: {
    marginTop: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    borderRadius: 16,
    backgroundColor: theme.colors.card,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  menuItemText: {
    flex: 1,
    marginLeft: theme.spacing.md,
    fontSize: theme.fontSize.large,
    color: theme.colors.text,
  },
  countBadge: {
    backgroundColor: theme.colors.accent,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  countText: {
    color: 'white',
    fontSize: theme.fontSize.small,
    fontWeight: 'bold',
  },
  disabledMenuItem: {
    opacity: 0.5,
  },
  disabledText: {
    color: theme.colors.textSecondary,
  },
});

export default ProfileScreen;