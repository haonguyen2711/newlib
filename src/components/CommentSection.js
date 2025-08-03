import { FlatList, StyleSheet, Text, View } from 'react-native';
import CommentItem from './CommentItem';

const CommentSection = ({ comments }) => {
  if (!comments || comments.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Bình luận</Text>
        <Text style={styles.noComments}>Chưa có bình luận nào</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bình luận ({comments.length})</Text>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CommentItem comment={item} />}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  noComments: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
});

export default CommentSection;
