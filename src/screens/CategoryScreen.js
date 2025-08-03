import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { mockCategories } from '../../data/mockData';
const CategoryScreen = ({ navigation }) => {
  return (
    <FlatList
      data={mockCategories}
      numColumns={2}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
          <TouchableOpacity
          style={styles.categoryItem}
          onPress={() => navigation.navigate('CategoryDetail', { category: item })}
        >
          <Text style={styles.categoryName}>{item.name}</Text>
          <Text style={styles.count}>{item.count} tài liệu</Text>
        </TouchableOpacity>
      )}
    />
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  categoryItem: {
    flex: 1,
    margin: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  count: {
    color: '#666',
  },
});
export default CategoryScreen;
