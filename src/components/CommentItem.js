import { StyleSheet, Text, View } from 'react-native';
const CommentItem = ({ comment }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.user}>{comment.user}</Text>
      <Text style={styles.content}>{comment.content}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  user: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  content: {
    color: '#333',
  },
});
export default CommentItem;
