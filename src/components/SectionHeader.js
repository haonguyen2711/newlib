import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const SectionHeader = ({ title, onPressSeeAll }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onPressSeeAll}>
        <Text style={styles.seeAll}>Xem tất cả</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  
 title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#3498db',
  },
});
export default SectionHeader;