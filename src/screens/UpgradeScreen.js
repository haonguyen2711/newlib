import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const packages = [
  { id: '1', name: '1 Tháng', price: '99.000đ', discount: null, perks: ['Không quảng cáo', 'Tải tài liệu'] },
  { id: '2', name: '6 Tháng', price: '499.000đ', discount: '15%', perks: ['Không quảng cáo', 'Tải tài liệu', 'Chế độ đọc ban đêm'] },
  { id: '3', name: '12 Tháng', price: '899.000đ', discount: '25%', perks: ['Tất cả tính năng VIP', 'Hỗ trợ ưu tiên', 'Tài liệu độc quyền'] },
];

const paymentMethods = [
  { id: 'momo', name: 'Ví MoMo', icon: 'phone-portrait' },
  { id: 'vnpay', name: 'VNPay', icon: 'card' },
  { id: 'bank', name: 'Chuyển khoản ngân hàng', icon: 'business' },
];

const UpgradeScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [selectedPackage, setSelectedPackage] = useState(packages[0]);
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0]);

  const handlePayment = () => {
    // Xử lý thanh toán
    navigation.navigate('PaymentSuccess');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Nâng cấp Tài khoản VIP</Text>
        <Text style={styles.subtitle}>Tận hưởng trải nghiệm đọc không giới hạn</Text>
      </View>
      
      {/* Packages */}
      <Text style={styles.sectionTitle}>Chọn gói</Text>
      <View style={styles.packagesContainer}>
        {packages.map((pkg) => (
          <TouchableOpacity
            key={pkg.id}
            style={[
              styles.packageCard,
              selectedPackage.id === pkg.id && styles.selectedPackageCard,
            ]}
            onPress={() => setSelectedPackage(pkg)}
          >
            <View style={styles.packageHeader}>
              <Text style={styles.packageName}>{pkg.name}</Text>
              {pkg.discount && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>Tiết kiệm {pkg.discount}</Text>
                </View>
              )}
            </View>
            <Text style={styles.packagePrice}>{pkg.price}</Text>
            <View style={styles.perksContainer}>
              {pkg.perks.map((perk, index) => (
                <View key={index} style={styles.perkItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                  <Text style={styles.perkText}>{perk}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Payment Methods */}
      <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
      <View style={styles.paymentMethodsContainer}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentMethod,
              selectedMethod.id === method.id && styles.selectedPaymentMethod,
            ]}
            onPress={() => setSelectedMethod(method)}
          >
            <Ionicons name={method.icon} size={24} color={theme.colors.primary} />
            <Text style={styles.paymentMethodName}>{method.name}</Text>
            {selectedMethod.id === method.id && (
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* VIP Benefits */}
      <Text style={styles.sectionTitle}>Lợi ích VIP</Text>
      <View style={styles.benefitsContainer}>
        <BenefitItem icon="book" title="Tải tài liệu" description="Tải xuống không giới hạn các tài liệu chất lượng cao" />
        <BenefitItem icon="eye-off" title="Không quảng cáo" description="Trải nghiệm đọc liền mạch không bị gián đoạn" />
        <BenefitItem icon="moon" title="Chế độ ban đêm" description="Bảo vệ mắt với chế độ đọc tối" />
        <BenefitItem icon="star" title="Nội dung độc quyền" description="Truy cập vào các tài liệu VIP đặc biệt" />
      </View>

      {/* Payment Button */}
      <TouchableOpacity 
        style={styles.paymentButton} 
        onPress={handlePayment}
      >
        <Text style={styles.paymentButtonText}>Thanh toán {selectedPackage.price}</Text>
      </TouchableOpacity>

      {/* Terms */}
      <Text style={styles.termsText}>
        Bằng việc nhấn Thanh toán, bạn đồng ý với 
        <Text style={styles.linkText}> Điều khoản sử dụng </Text> 
        của chúng tôi
      </Text>
    </ScrollView>
  );
};

const BenefitItem = ({ icon, title, description }) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.benefitItem}>
      <View style={styles.benefitIcon}>
        <Ionicons name={icon} size={20} color={theme.colors.primary} />
      </View>
      <View style={styles.benefitContent}>
        <Text style={styles.benefitTitle}>{title}</Text>
        <Text style={styles.benefitDescription}>{description}</Text>
      </View>
    </View>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  packagesContainer: {
    marginBottom: theme.spacing.lg,
  },
  packageCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedPackageCard: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.light,
  },
  packageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  packageName: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  discountBadge: {
    backgroundColor: '#FF4081',
    borderRadius: 12,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  discountText: {
    color: 'white',
    fontSize: theme.fontSize.small,
    fontWeight: 'bold',
  },
  packagePrice: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.md,
  },
  perksContainer: {
    marginLeft: theme.spacing.xs,
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  perkText: {
    marginLeft: theme.spacing.sm,
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
  },
  paymentMethodsContainer: {
    marginBottom: theme.spacing.lg,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedPaymentMethod: {
    borderColor: theme.colors.primary,
  },
  paymentMethodName: {
    flex: 1,
    marginLeft: theme.spacing.md,
    fontSize: theme.fontSize.medium,
    color: theme.colors.text,
  },
  benefitsContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  benefitDescription: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.textSecondary,
  },
  paymentButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    padding: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  paymentButtonText: {
    color: 'white',
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
  },
  termsText: {
    textAlign: 'center',
    fontSize: theme.fontSize.small,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl,
  },
  linkText: {
    color: theme.colors.primary,
  },
});

export default UpgradeScreen;